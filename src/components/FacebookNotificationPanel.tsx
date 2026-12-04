import {
  Bell,
  BellOff,
  BellRing,
  CheckCheck,
  Megaphone,
  MessageCircle,
  PhoneIncoming,
  Sparkles,
  UserPlus,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { formatRelativeTime } from '../lib/api';

export type FacebookNotificationCategory =
  | 'notice'
  | 'post'
  | 'batch'
  | 'dm'
  | 'friend_request'
  | 'call';

export interface FacebookNotificationEntry {
  id: string;
  category: FacebookNotificationCategory;
  title: string;
  body: string;
  createdAt: string;
  actorName?: string;
  peerId?: string;
  targetTab: 'notices' | 'feed' | 'messages' | 'profile';
  isRead: boolean;
}

interface FacebookNotificationPanelProps {
  items: FacebookNotificationEntry[];
  bn: boolean;
  focusMode: boolean;
  alertsSound: boolean;
  notifPermission: NotificationPermission | 'unsupported';
  onToggleSound: () => void;
  onEnablePush: () => void;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onSelectNotification: (item: FacebookNotificationEntry) => void;
}

function NotificationCategoryIcon({ category }: { category: FacebookNotificationCategory }) {
  switch (category) {
    case 'notice':
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
          <Megaphone className="h-4 w-4" />
        </span>
      );
    case 'post':
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-400">
          <Sparkles className="h-4 w-4" />
        </span>
      );
    case 'friend_request':
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
          <UserPlus className="h-4 w-4" />
        </span>
      );
    case 'call':
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <PhoneIncoming className="h-4 w-4" />
        </span>
      );
    case 'batch':
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
          <Users className="h-4 w-4" />
        </span>
      );
    default:
      return (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400">
          <MessageCircle className="h-4 w-4" />
        </span>
      );
  }
}

export function FacebookNotificationPanel({
  items,
  bn,
  focusMode,
  alertsSound,
  notifPermission,
  onToggleSound,
  onEnablePush,
  onMarkRead,
  onMarkAllRead,
  onSelectNotification,
}: FacebookNotificationPanelProps) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const rootRef = useRef<HTMLDivElement | null>(null);

  const unreadCount = useMemo(
    () => items.reduce((acc, item) => (item.isRead ? acc : acc + 1), 0),
    [items]
  );

  const visibleItems = useMemo(
    () => (filter === 'unread' ? items.filter((i) => !i.isRead) : items),
    [items, filter]
  );

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={bn ? 'নোটিফিকেশন প্যানেল' : 'Notifications panel'}
        title={bn ? 'সব নোটিফিকেশন দেখুন' : 'View Notifications'}
        className={`btn-press relative flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
          open
            ? 'border-violet-500 bg-violet-600 text-white'
            : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-violet-400'
        }`}
      >
        {focusMode ? (
          <BellOff className="h-4 w-4 text-emerald-500" />
        ) : unreadCount > 0 ? (
          <BellRing className="h-4 w-4" />
        ) : (
          <Bell className="h-4 w-4" />
        )}
        {unreadCount > 0 && !focusMode && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white font-mono text-[10px] font-bold tabular-nums flex items-center justify-center shadow-sm">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={bn ? 'নোটিফিকেশন তালিকা' : 'Notifications'}
          className="panel-enter fixed md:absolute right-3 left-3 md:left-auto md:right-0 top-14 md:top-11 md:w-96 z-50 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                {bn ? 'নোটিফিকেশন' : 'Notifications'}
              </h2>
              {unreadCount > 0 && (
                <span className="font-mono text-[11px] font-bold text-violet-600 dark:text-violet-400 tabular-nums">
                  ({unreadCount})
                </span>
              )}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onToggleSound}
                title={alertsSound ? 'Mute alert chime' : 'Enable alert chime'}
                className="h-8 w-8 flex items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                {alertsSound ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              </button>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-violet-600 dark:text-violet-400 hover:bg-violet-500/10"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  <span>{bn ? 'সব পঠিত' : 'Mark all read'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close notifications"
                className="h-8 w-8 flex items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* All / Unread filter + optional push prompt */}
          <div className="px-4 py-2 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2 bg-zinc-50/70 dark:bg-zinc-900/40">
            <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`rounded-lg px-3 py-1 font-semibold transition-colors ${
                  filter === 'all'
                    ? 'bg-violet-600 text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {bn ? 'সবগুলো' : 'All'}
              </button>
              <button
                type="button"
                onClick={() => setFilter('unread')}
                className={`rounded-lg px-3 py-1 font-semibold transition-colors ${
                  filter === 'unread'
                    ? 'bg-violet-600 text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {bn ? `অপঠিত (${unreadCount})` : `Unread (${unreadCount})`}
              </button>
            </div>

            {notifPermission === 'default' && (
              <button
                type="button"
                onClick={onEnablePush}
                className="text-[11px] font-semibold text-violet-600 dark:text-violet-400 hover:underline"
              >
                {bn ? 'ডিভাইস অ্যালার্ট চালু' : 'Enable Push'}
              </button>
            )}
          </div>

          {/* Notification feed */}
          <div className="max-h-[24rem] overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-900">
            {focusMode && (
              <div className="px-4 py-2.5 bg-emerald-50/70 dark:bg-emerald-950/30 text-[11px] text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                <BellOff className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {bn
                    ? 'ফোকাস মোড চালু থাকায় লাইভ পপআপ মিউট করা হয়েছে।'
                    : 'Focus Mode is ON — popup chimes & banners are muted.'}
                </span>
              </div>
            )}

            {visibleItems.length === 0 ? (
              <div className="p-8 text-center space-y-1.5">
                <Bell className="h-6 w-6 text-zinc-400 mx-auto" />
                <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-200">
                  {filter === 'unread'
                    ? bn
                      ? 'কোনো অপঠিত নোটিফিকেশন নেই'
                      : 'You are all caught up'
                    : bn
                      ? 'এখনো কোনো নোটিফিকেশন আসেনি'
                      : 'No notifications yet'}
                </p>
                <p className="text-[11px] text-zinc-500">
                  {bn
                    ? 'নতুন নোটিশ, ফিড পোস্ট, মেসেজ, ফ্রেন্ড রিকোয়েস্ট ও কল এখানে দেখা যাবে।'
                    : 'Notices, feed activity, messages, friend requests, and calls appear here.'}
                </p>
              </div>
            ) : (
              visibleItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onMarkRead(item.id);
                    setOpen(false);
                    onSelectNotification(item);
                  }}
                  className={`w-full px-4 py-3 flex items-start gap-3 text-left transition-colors hover:bg-zinc-100/80 dark:hover:bg-zinc-900/70 ${
                    !item.isRead ? 'bg-violet-500/8 dark:bg-violet-500/10' : ''
                  }`}
                >
                  <NotificationCategoryIcon category={item.category} />
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-xs leading-snug ${
                        !item.isRead
                          ? 'font-bold text-zinc-950 dark:text-zinc-50'
                          : 'font-medium text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      {item.title}
                    </p>
                    {item.body && (
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 line-clamp-2 mt-0.5">
                        {item.body}
                      </p>
                    )}
                    <p className="text-[10px] text-zinc-400 mt-1 font-mono tabular-nums">
                      {item.createdAt ? formatRelativeTime(item.createdAt) : 'Just now'}
                    </p>
                  </div>
                  {!item.isRead && (
                    <span
                      aria-label="Unread"
                      className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-violet-600"
                    />
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
