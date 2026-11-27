import { Bell, MessageCircle, Sparkles, X } from 'lucide-react';
import { createPortal } from 'react-dom';

export interface AppPopupNotification {
  id: string;
  kind: 'post' | 'batch' | 'dm' | 'notice';
  title: string;
  body: string;
  peerId?: string;
}

interface NotificationToastsProps {
  items: AppPopupNotification[];
  onDismiss: (id: string) => void;
  onSelect: (item: AppPopupNotification) => void;
}

export function NotificationToasts({ items, onDismiss, onSelect }: NotificationToastsProps) {
  if (items.length === 0) return null;

  return createPortal(
    <div
      aria-live="polite"
      className="fixed top-14 md:top-4 left-3 right-3 md:left-auto md:right-4 md:w-88 z-50 flex flex-col gap-2 pointer-events-none"
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="pointer-events-auto rounded-2xl border border-violet-500/40 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md shadow-xl p-3.5 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="flex flex-1 items-start gap-2.5 text-left min-w-0"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white mt-0.5">
              {item.kind === 'post' ? (
                <Sparkles className="h-4 w-4" />
              ) : item.kind === 'dm' ? (
                <MessageCircle className="h-4 w-4" />
              ) : (
                <Bell className="h-4 w-4" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate">
                {item.title}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2 mt-0.5">
                {item.body}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onDismiss(item.id)}
            aria-label="Dismiss notification"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-700 dark:hover:text-zinc-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>,
    document.body
  );
}

export function playNotificationChime() {
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.setValueAtTime(880, now + 0.08);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 350);
  } catch {
    // non-fatal if audio context blocked
  }
}

export function showDeviceNotification(
  title: string,
  body: string,
  tag: string,
  onClick?: () => void,
  routeData?: { tab?: string; peerId?: string }
) {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  const options = {
    body,
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    tag,
    renotify: true,
    vibrate: [160, 80, 160],
    data: {
      url: '/',
      tab: routeData?.tab || 'feed',
      peerId: routeData?.peerId || '',
    },
  } as NotificationOptions;

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .getRegistration()
      .then((reg) => reg || navigator.serviceWorker.ready)
      .then((reg) => {
        if (reg && typeof reg.showNotification === 'function') {
          return reg.showNotification(title, options);
        }
        throw new Error('No active service worker registration');
      })
      .catch(() => {
        try {
          const notif = new Notification(title, options);
          notif.onclick = () => {
            window.focus();
            onClick?.();
            notif.close();
          };
        } catch {
          // ignored if blocked by browser frame policy
        }
      });
    return;
  }

  try {
    const notif = new Notification(title, options);
    notif.onclick = () => {
      window.focus();
      onClick?.();
      notif.close();
    };
  } catch {
    // non-fatal
  }
}
