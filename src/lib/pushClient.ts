import { firebaseAuth } from './firebase';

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

export function isRunningInIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export async function registerPushServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' });
    return reg;
  } catch (err) {
    console.warn('Service worker registration skipped:', err);
    return null;
  }
}

async function fetchVapidPublicKey(): Promise<string> {
  const res = await fetch('/api/push/vapid-key');
  if (!res.ok) throw new Error('Could not fetch push key');
  const data = (await res.json()) as { publicKey?: string };
  return data.publicKey || '';
}

async function uploadSubscriptionToServer(subscription: PushSubscription): Promise<void> {
  const user = firebaseAuth.currentUser;
  if (!user) return;
  const token = await user.getIdToken();
  await fetch('/api/push/subscribe', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ subscription: subscription.toJSON() }),
  });
}

export async function syncExistingPushSubscription(): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;
  try {
    const reg = await registerPushServiceWorker();
    if (!reg || !('pushManager' in reg)) return false;
    await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      const publicKey = await fetchVapidPublicKey();
      if (!publicKey) return false;
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey),
      });
    }
    await uploadSubscriptionToServer(sub);
    return true;
  } catch (err) {
    console.warn('Background push sync deferred:', err);
    return false;
  }
}

export async function enableDevicePushNotifications(): Promise<{
  ok: boolean;
  permission: NotificationPermission | 'unsupported';
  message: string;
}> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return {
      ok: false,
      permission: 'unsupported',
      message: 'This browser does not support device notifications.',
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
        : 'Notification permission is blocked in browser settings. Enable Notifications for RagVerse-27 in site settings.',
    };
  }

  try {
    const reg = await registerPushServiceWorker();
    if (reg && 'pushManager' in reg) {
      await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub) {
        const publicKey = await fetchVapidPublicKey();
        if (publicKey) {
          sub = await reg.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(publicKey),
          });
        }
      }
      if (sub) {
        await uploadSubscriptionToServer(sub);
      }
      await reg.showNotification('RAGVERSE 27 Alerts Active', {
        body: 'Posts, Batch Chats, and DMs will now pop up on your device notification bar.',
        icon: '/pwa-192x192.png',
        badge: '/pwa-192x192.png',
        tag: 'ragverse27_active',
        renotify: true,
      } as NotificationOptions);
    } else {
      new Notification('RAGVERSE 27 Alerts Active', {
        body: 'Posts, Batch Chats, and DMs will now pop up on your device notification bar.',
        icon: '/pwa-192x192.png',
        tag: 'ragverse27_active',
      });
    }
    return {
      ok: true,
      permission: perm,
      message: 'Device notification bar alerts enabled!',
    };
  } catch (err) {
    console.warn('Push setup notice:', err);
    return {
      ok: true,
      permission: perm,
      message: 'Notification permission granted.',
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
