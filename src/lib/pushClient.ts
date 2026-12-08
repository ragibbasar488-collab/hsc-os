import { doc, setDoc } from 'firebase/firestore';
import { firebaseAuth, firestoreDb } from './firebase';
import { isNativeCapacitor, resolveApiUrl } from './runtimeOrigin';

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const buffer = new ArrayBuffer(rawData.length);
  const outputArray = new Uint8Array(buffer);
  for (let i = 0; i < rawData.length; i++) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

async function endpointDeviceId(endpoint: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(endpoint));
    return Array.from(new Uint8Array(buf))
      .slice(0, 16)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  let hash = 0;
  for (let i = 0; i < endpoint.length; i++) {
    hash = ((hash << 5) - hash + endpoint.charCodeAt(i)) | 0;
  }
  return `dev_${Math.abs(hash).toString(36)}`;
}

async function getIdTokenOrNull(): Promise<string | null> {
  const user = firebaseAuth.currentUser;
  if (!user) return null;
  try {
    return await user.getIdToken();
  } catch {
    return null;
  }
}

export function isPushSupportedInBrowser(): boolean {
  if (isNativeCapacitor()) return false;
  return (
    typeof window !== 'undefined' &&
    'Notification' in window &&
    'serviceWorker' in navigator &&
    'PushManager' in window
  );
}

export function detectInAppBrowser(): string | null {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent || '';
  if (/FBAN|FBAV/i.test(ua)) return 'Facebook';
  if (/Instagram/i.test(ua)) return 'Instagram';
  if (/Messenger/i.test(ua)) return 'Messenger';
  if (/WhatsApp/i.test(ua)) return 'WhatsApp';
  if (/wv\b/i.test(ua)) return 'In-App WebView';
  return null;
}

export function isRunningInIframe(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export async function registerPushServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (isNativeCapacitor()) return null;
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' });
    await navigator.serviceWorker.ready;
    return reg;
  } catch {
    return null;
  }
}

export const ensureServiceWorkerRegistration = registerPushServiceWorker;

/**
 * Instructs the active Service Worker to cache loaded Formula Vault chunks, data modules,
 * stylesheets, and fonts so students can open Formula Vault even when offline.
 */
export async function cacheFormulaVaultOffline(): Promise<boolean> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return false;
  try {
    const reg = await registerPushServiceWorker();
    const target = navigator.serviceWorker.controller || reg?.active;
    if (!target) return false;

    const urls = new Set<string>(['/', '/manifest.webmanifest', '/hsc-logo.svg']);
    document
      .querySelectorAll('link[rel="stylesheet"], link[rel="modulepreload"], script[src]')
      .forEach((el) => {
        const raw = el.getAttribute('href') || el.getAttribute('src');
        if (!raw) return;
        try {
          const parsed = new URL(raw, window.location.origin);
          if (
            parsed.origin === window.location.origin ||
            parsed.hostname === 'fonts.googleapis.com' ||
            parsed.hostname === 'fonts.gstatic.com'
          ) {
            urls.add(parsed.href);
          }
        } catch {
          // ignore invalid URL
        }
      });

    if (typeof performance !== 'undefined' && typeof performance.getEntriesByType === 'function') {
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      for (const entry of resources) {
        try {
          const parsed = new URL(entry.name);
          if (
            (parsed.origin === window.location.origin &&
              (parsed.pathname.startsWith('/assets/') ||
                parsed.pathname.includes('FormulaVault') ||
                parsed.pathname.includes('hscFormulas') ||
                parsed.pathname.includes('hscBanglaTranslations') ||
                parsed.pathname.includes('i18n'))) ||
            parsed.hostname === 'fonts.gstatic.com'
          ) {
            urls.add(parsed.href);
          }
        } catch {
          // ignore malformed resource entries
        }
      }
    }

    target.postMessage({
      type: 'CACHE_FORMULA_VAULT',
      urls: Array.from(urls),
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * Instructs the active Service Worker to cache Academic Hub & Offline Quiz chunks,
 * MCQ question banks, stylesheets, and fonts so offline quizzes load cleanly offline.
 */
export async function cacheAcademicHubOffline(): Promise<boolean> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return false;
  try {
    const reg = await registerPushServiceWorker();
    const target = navigator.serviceWorker.controller || reg?.active;
    if (!target) return false;

    const urls = new Set<string>(['/', '/manifest.webmanifest', '/hsc-logo.svg']);
    document
      .querySelectorAll('link[rel="stylesheet"], link[rel="modulepreload"], script[src]')
      .forEach((el) => {
        const raw = el.getAttribute('href') || el.getAttribute('src');
        if (!raw) return;
        try {
          const parsed = new URL(raw, window.location.origin);
          if (
            parsed.origin === window.location.origin ||
            parsed.hostname === 'fonts.googleapis.com' ||
            parsed.hostname === 'fonts.gstatic.com'
          ) {
            urls.add(parsed.href);
          }
        } catch {
          // ignore invalid URL
        }
      });

    if (typeof performance !== 'undefined' && typeof performance.getEntriesByType === 'function') {
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      for (const entry of resources) {
        try {
          const parsed = new URL(entry.name);
          if (
            (parsed.origin === window.location.origin &&
              (parsed.pathname.startsWith('/assets/') ||
                parsed.pathname.includes('AcademicHub') ||
                parsed.pathname.includes('OfflineQuiz') ||
                parsed.pathname.includes('HscProMockTest') ||
                parsed.pathname.includes('hscMockTestBank') ||
                parsed.pathname.includes('publicSeoCatalog') ||
                parsed.pathname.includes('i18n'))) ||
            parsed.hostname === 'fonts.gstatic.com'
          ) {
            urls.add(parsed.href);
          }
        } catch {
          // ignore malformed resource entries
        }
      }
    }

    target.postMessage({
      type: 'CACHE_ACADEMIC_HUB',
      urls: Array.from(urls),
    });
    return true;
  } catch {
    return false;
  }
}

export async function clearFormulaVaultApiCache(): Promise<void> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  try {
    const reg = await navigator.serviceWorker.getRegistration('/');
    const target = navigator.serviceWorker.controller || reg?.active;
    target?.postMessage({ type: 'CLEAR_FORMULA_API_CACHE' });
  } catch {
    // ignore SW cleanup errors
  }
}

/**
 * Registers browser with backend Web Push (VAPID) AND persists subscription
 * in Firestore (`push_devices`) so notifications work across restarts.
 */
export async function syncExistingPushSubscription(uidOverride?: string): Promise<boolean> {
  const uid = uidOverride || firebaseAuth.currentUser?.uid;
  if (!uid || !isPushSupportedInBrowser() || Notification.permission !== 'granted') {
    return false;
  }

  try {
    const reg = await registerPushServiceWorker();
    if (!reg) return false;

    const keyRes = await fetch(resolveApiUrl('/api/push/vapid-key'));
    if (!keyRes.ok) return false;
    const keyData = (await keyRes.json()) as { publicKey?: string };
    const publicKey = keyData.publicKey;
    if (!publicKey) return false;

    const expectedKeyBytes = urlBase64ToUint8Array(publicKey);
    let subscription = await reg.pushManager.getSubscription();
    if (subscription) {
      const existingAppKey = subscription.options?.applicationServerKey;
      let keyMatches = false;
      if (existingAppKey) {
        const existingBytes = new Uint8Array(existingAppKey);
        if (existingBytes.length === expectedKeyBytes.length) {
          keyMatches = existingBytes.every((b, i) => b === expectedKeyBytes[i]);
        }
      }
      if (!keyMatches) {
        await subscription.unsubscribe().catch(() => {});
        subscription = null;
      }
    }

    if (!subscription) {
      subscription = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: expectedKeyBytes,
      });
    }

    const token = await getIdTokenOrNull();
    if (!token) return false;

    const jsonSub = subscription.toJSON();
    const p256dh = jsonSub.keys?.p256dh || '';
    const auth = jsonSub.keys?.auth || '';
    if (jsonSub.endpoint && p256dh && auth) {
      const devId = await endpointDeviceId(jsonSub.endpoint);
      await setDoc(doc(firestoreDb, 'push_devices', devId), {
        uid,
        endpoint: jsonSub.endpoint,
        p256dh,
        auth,
        vapid_key: publicKey,
        user_agent: navigator.userAgent.slice(0, 120),
        updated_at: new Date().toISOString(),
      }).catch(() => {});
    }

    const subRes = await fetch(resolveApiUrl('/api/push/subscribe'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ subscription }),
    });
    return subRes.ok;
  } catch {
    return false;
  }
}

export async function enableDevicePushNotifications(): Promise<{
  ok: boolean;
  permission: NotificationPermission | 'unsupported';
  message: string;
}> {
  if (!isPushSupportedInBrowser()) {
    return {
      ok: false,
      permission: 'unsupported',
      message: 'This browser or WebView does not support background Web Push notifications.',
    };
  }

  try {
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      const synced = await syncExistingPushSubscription();
      return {
        ok: synced,
        permission: perm,
        message: synced
          ? 'Device alerts enabled! You will receive notifications even when the tab is closed.'
          : 'Permission granted, but push subscription sync failed. Check your connection and retry.',
      };
    }
    if (perm === 'denied') {
      return {
        ok: false,
        permission: perm,
        message: 'Notifications are blocked in browser site settings. Allow notifications for this site to enable alerts.',
      };
    }
    return {
      ok: false,
      permission: perm,
      message: 'Notification prompt dismissed. Tap again whenever you want to allow alerts.',
    };
  } catch {
    return {
      ok: false,
      permission: typeof Notification !== 'undefined' ? Notification.permission : 'default',
      message: 'Unable to request notification permission in this context. Try opening directly in Chrome or Safari.',
    };
  }
}

export async function sendTestPushToSelf(): Promise<{ ok: boolean; message: string }> {
  const token = await getIdTokenOrNull();
  if (!token) {
    return { ok: false, message: 'Sign in required before testing device alerts.' };
  }
  try {
    const res = await fetch(resolveApiUrl('/api/push/test'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    const data = (await res.json().catch(() => ({}))) as {
      delivered?: number;
      attempted?: number;
      error?: string;
    };
    if (!res.ok) {
      return {
        ok: false,
        message: data.error || 'Could not trigger test notification.',
      };
    }
    const delivered = data.delivered ?? 0;
    const attempted = data.attempted ?? 0;
    if (delivered > 0) {
      return {
        ok: true,
        message: `Test push sent to ${delivered} registered device${delivered === 1 ? '' : 's'}.`,
      };
    }
    return {
      ok: false,
      message:
        attempted > 0
          ? 'Push endpoint rejected the test alert. Re-enable alerts on this device to refresh registration.'
          : 'No registered push device found for your account yet. Allow notifications first.',
    };
  } catch {
    return { ok: false, message: 'Push server could not be reached right now.' };
  }
}

export async function sendRemotePushAlert(payload: {
  kind: 'post' | 'batch' | 'dm' | 'notice';
  title: string;
  body: string;
  tab: string;
  tag?: string;
  peerId?: string;
  recipientUid?: string;
}): Promise<void> {
  const token = await getIdTokenOrNull();
  if (!token) return;
  try {
    await fetch(resolveApiUrl('/api/push/notify'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
  } catch {
    // Non-fatal if push relay is unavailable
  }
}
