import { doc, setDoc } from 'firebase/firestore';
import { db, firebaseAuth } from './firebase';

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const buffer = new ArrayBuffer(rawData.length);
  const outputArray = new Uint8Array(buffer);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

function keysEqual(a: ArrayBuffer | null | undefined, b: Uint8Array): boolean {
  if (!a) return false;
  const view = new Uint8Array(a);
  if (view.length !== b.length) return false;
  for (let i = 0; i < view.length; i++) {
    if (view[i] !== b[i]) return false;
  }
  return true;
}

function makeDeviceId(uid: string, endpoint: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < endpoint.length; i++) {
    const ch = endpoint.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ ch, 0x85ebca6b) >>> 0;
  }
  const safeUid = uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24) || 'user';
  return `sub_${safeUid}_${h1.toString(36)}${h2.toString(36)}`;
}

export function isRunningInIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function detectInAppBrowser(): string | null {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent || '';
  if (/FBAN|FBAV|FB_IAB|Messenger/i.test(ua)) return 'Facebook / Messenger';
  if (/Instagram/i.test(ua)) return 'Instagram';
  if (/WhatsApp/i.test(ua)) return 'WhatsApp';
  if (/Telegram/i.test(ua)) return 'Telegram';
  if (/Snapchat/i.test(ua)) return 'Snapchat';
  if (/BytedanceWebview|TikTok/i.test(ua)) return 'TikTok';
  if (/Line\//i.test(ua)) return 'Line';
  return null;
}

export async function registerPushServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' });
    void reg.update().catch(() => {});
    return reg;
  } catch (err) {
    console.warn('Service worker registration skipped:', err);
    return null;
  }
}

async function fetchVapidPublicKey(): Promise<string> {
  const res = await fetch('/api/push/vapid-key', { cache: 'no-store' });
  if (!res.ok) throw new Error('Could not fetch push key');
  const data = (await res.json()) as { publicKey?: string };
  return (data.publicKey || '').trim();
}

async function ensureMatchingPushSubscription(
  reg: ServiceWorkerRegistration,
  vapidPublicKey: string
): Promise<PushSubscription> {
  const expectedKey = urlBase64ToUint8Array(vapidPublicKey);
  let sub = await reg.pushManager.getSubscription();

  if (sub && !keysEqual(sub.options?.applicationServerKey, expectedKey)) {
    await sub.unsubscribe().catch(() => {});
    sub = null;
  }

  if (!sub) {
    sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: expectedKey,
    });
  }
  return sub;
}

async function persistSubscriptionEverywhere(
  subscription: PushSubscription,
  vapidPublicKey: string
): Promise<void> {
  const user = firebaseAuth.currentUser;
  if (!user) throw new Error('Sign in required to save notification device.');

  const subJson = subscription.toJSON();
  const endpoint = String(subJson.endpoint || '').trim();
  const p256dh = String(subJson.keys?.p256dh || '').trim();
  const auth = String(subJson.keys?.auth || '').trim();
  if (!endpoint || !p256dh || !auth) {
    throw new Error('Incomplete browser push subscription keys.');
  }

  const deviceId = makeDeviceId(user.uid, endpoint);
  const ua = (typeof navigator !== 'undefined' ? navigator.userAgent : '').slice(0, 200);

  // 1. Persist durably in Firestore so Cloud Run restarts never lose subscriptions
  await setDoc(doc(db, 'push_devices', deviceId), {
    uid: user.uid,
    endpoint: endpoint.slice(0, 2048),
    p256dh: p256dh.slice(0, 512),
    auth: auth.slice(0, 256),
    vapid_key: vapidPublicKey.slice(0, 256),
    user_agent: ua,
    updated_at: new Date().toISOString(),
  });

  // 2. Also register in server SQLite cache
  const token = await user.getIdToken();
  const res = await fetch('/api/push/subscribe', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ subscription: subJson }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Push server error (${res.status}): ${errText.slice(0, 120)}`);
  }
}

export async function syncExistingPushSubscription(): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;
  if (!firebaseAuth.currentUser) return false;
  try {
    const reg = await registerPushServiceWorker();
    if (!reg || !('pushManager' in reg)) return false;
    await navigator.serviceWorker.ready;
    const publicKey = await fetchVapidPublicKey();
    if (!publicKey) return false;
    const sub = await ensureMatchingPushSubscription(reg, publicKey);
    await persistSubscriptionEverywhere(sub, publicKey);
    return true;
  } catch (err) {
    console.warn('Background push sync deferred:', err);
    return false;
  }
}

export async function sendTestPushToSelf(): Promise<{
  ok: boolean;
  delivered: number;
  message: string;
}> {
  try {
    const user = firebaseAuth.currentUser;
    if (!user) {
      return { ok: false, delivered: 0, message: 'Sign in first to test push alerts.' };
    }
    await syncExistingPushSubscription();
    const token = await user.getIdToken();
    const res = await fetch('/api/push/test', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: '{}',
    });
    if (!res.ok) {
      return { ok: false, delivered: 0, message: `Push test failed (HTTP ${res.status}).` };
    }
    const data = (await res.json()) as {
      delivered?: number;
      attempted?: number;
      errors?: string[];
    };
    const delivered = Number(data.delivered || 0);
    if (delivered > 0) {
      return {
        ok: true,
        delivered,
        message: 'Background Web Push verified! A test alert was pushed to your device.',
      };
    }
    const firstErr = data.errors?.[0] || 'No active push subscription found on this device.';
    return { ok: false, delivered: 0, message: `Push delivery check: ${firstErr}` };
  } catch (err) {
    return {
      ok: false,
      delivered: 0,
      message: err instanceof Error ? err.message : 'Push test failed.',
    };
  }
}

export async function enableDevicePushNotifications(): Promise<{
  ok: boolean;
  permission: NotificationPermission | 'unsupported';
  message: string;
}> {
  const inApp = detectInAppBrowser();
  if (inApp) {
    return {
      ok: false,
      permission: typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'unsupported',
      message: `You opened RagVerse-27 inside ${inApp}. Tap menu (⋮) and choose "Open in Chrome / Safari" for phone notification bar alerts.`,
    };
  }

  if (typeof window === 'undefined' || !('Notification' in window)) {
    return {
      ok: false,
      permission: 'unsupported',
      message: 'This browser does not support device notifications. Open in Chrome, Edge, or Safari (Add to Home Screen on iPhone).',
    };
  }

  let perm = Notification.permission;
  if (perm === 'default') {
    try {
      perm = await Notification.requestPermission();
    } catch {
      perm = Notification.permission;
    }
  }

  if (perm !== 'granted') {
    const inFrame = isRunningInIframe();
    return {
      ok: false,
      permission: perm,
      message: inFrame
        ? 'Notifications are blocked inside the preview frame. Open RagVerse-27 directly in your browser (https://ragverse-27.ai.studio) and tap Allow.'
        : 'Notification permission is blocked in browser settings. Enable Notifications for this site in browser Site Settings.',
    };
  }

  try {
    const reg = await registerPushServiceWorker();
    if (!reg || !('pushManager' in reg)) {
      return {
        ok: false,
        permission: perm,
        message: 'Background PushManager is unavailable in this browser. On iPhone/iPad, tap Share -> Add to Home Screen first.',
      };
    }

    await navigator.serviceWorker.ready;
    const publicKey = await fetchVapidPublicKey();
    if (!publicKey) {
      throw new Error('Server push key unavailable.');
    }

    const sub = await ensureMatchingPushSubscription(reg, publicKey);
    await persistSubscriptionEverywhere(sub, publicKey);

    const testResult = await sendTestPushToSelf();
    if (!testResult.ok) {
      await reg.showNotification('RAGVERSE 27 Alerts Active', {
        body: 'Posts, Batch Chats, and DMs will pop up on your device notification bar.',
        icon: '/pwa-192x192.png',
        badge: '/pwa-192x192.png',
        tag: 'ragverse27_active',
        renotify: true,
      } as NotificationOptions);
      return {
        ok: true,
        permission: perm,
        message: `Notifications allowed, but background test returned: ${testResult.message}`,
      };
    }

    return {
      ok: true,
      permission: perm,
      message: 'Background phone & desktop notification bar alerts verified and active!',
    };
  } catch (err) {
    console.warn('Push setup error:', err);
    return {
      ok: false,
      permission: perm,
      message: err instanceof Error ? err.message : 'Could not finish background push registration.',
    };
  }
}

export async function sendRemotePushAlert(payload: {
  kind: 'post' | 'batch' | 'dm' | 'notice';
  recipientUid?: string;
  title: string;
  body: string;
  tag: string;
  tab: string;
  peerId?: string;
}): Promise<void> {
  try {
    const user = firebaseAuth.currentUser;
    if (!user) return;
    const token = await user.getIdToken();
    await fetch('/api/push/notify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
  } catch {
    // non-fatal push dispatch
  }
}
