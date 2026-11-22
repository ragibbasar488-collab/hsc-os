import { Calendar, Check, Pencil, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { updateEventConfig } from '../lib/store';
import type { RagDayEventConfig, User } from '../types';

interface RagDayCountdownProps {
  eventConfig: RagDayEventConfig;
  currentUser: User;
  compact?: boolean;
  onUpdated: (next: RagDayEventConfig) => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  isPast: boolean;
}

function computeRemaining(targetIso: string): TimeRemaining {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, isPast: false };
  }
  const diffMs = targetMs - Date.now();
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, isPast: true };
  }
  const totalMinutes = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  return { days, hours, minutes, isPast: false };
}

function toLocalInputValue(iso: string): string {
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return '';
  const d = new Date(ts);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

export function RagDayCountdown({
  eventConfig,
  currentUser,
  compact = false,
  onUpdated,
}: RagDayCountdownProps) {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    computeRemaining(eventConfig.eventDate)
  );
  const [editing, setEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(eventConfig.title);
  const [draftDate, setDraftDate] = useState(() => toLocalInputValue(eventConfig.eventDate));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setRemaining(computeRemaining(eventConfig.eventDate));
    const timer = setInterval(() => {
      setRemaining(computeRemaining(eventConfig.eventDate));
    }, 15000);
    return () => clearInterval(timer);
  }, [eventConfig.eventDate]);

  const openEditor = () => {
    setDraftTitle(eventConfig.title);
    setDraftDate(toLocalInputValue(eventConfig.eventDate));
    setError('');
    setEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftDate) return;
    setSaving(true);
    setError('');
    try {
      const updated = await updateEventConfig(currentUser, {
        title: draftTitle.trim() || 'HSC Batch 27 Rag Day',
        eventDate: new Date(draftDate).toISOString(),
      });
      onUpdated(updated);
      setEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update event date.');
    } finally {
      setSaving(false);
    }
  };

  const formattedDate = (() => {
    const ts = Date.parse(eventConfig.eventDate);
    if (Number.isNaN(ts)) return '';
    return new Date(ts).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  })();

  if (compact) {
    return (
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-[11px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400 truncate">
            Rag Day Countdown
          </span>
          {currentUser.role === 'admin' && !editing && (
            <button
              type="button"
              onClick={openEditor}
              aria-label="Edit Rag Day event date"
              className="text-[11px] text-zinc-500 hover:text-violet-600 dark:hover:text-violet-400"
            >
              Edit
            </button>
          )}
        </div>

        {editing ? (
          <form onSubmit={handleSave} className="space-y-2">
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs focus:border-violet-500 focus:outline-none"
            />
            <input
              type="datetime-local"
              required
              value={draftDate}
              onChange={(e) => setDraftDate(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs focus:border-violet-500 focus:outline-none"
            />
            {error && <p className="text-[11px] text-red-500">{error}</p>}
            <div className="flex justify-end gap-1.5">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="px-2 py-1 text-[11px] text-zinc-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-violet-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-violet-500"
              >
                {saving ? 'Saving' : 'Save'}
              </button>
            </div>
          </form>
        ) : remaining.isPast ? (
          <p className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
            Rag Day is Here
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-1.5 text-center">
            {[
              { value: remaining.days, label: 'Days' },
              { value: remaining.hours, label: 'Hrs' },
              { value: remaining.minutes, label: 'Min' },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 py-1.5"
              >
                <span className="font-mono text-base font-bold tabular-nums text-zinc-950 dark:text-zinc-50 block leading-tight">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="text-[10px] text-zinc-500">{unit.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <Calendar className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400 shrink-0" />
          <h2 className="font-display text-xs font-bold uppercase tracking-wide text-zinc-600 dark:text-zinc-400 truncate">
            Rag Day Countdown
          </h2>
        </div>

        {currentUser.role === 'admin' && !editing && (
          <button
            type="button"
            onClick={openEditor}
            title="Set official Rag Day date"
            className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline shrink-0"
          >
            <Pencil className="h-3 w-3" />
            <span>Edit</span>
          </button>
        )}
      </div>

      {editing ? (
        <form onSubmit={handleSave} className="space-y-2.5">
          <div>
            <label className="block text-[11px] font-medium text-zinc-500 mb-1">Event Title</label>
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder="HSC Batch 27 Rag Day"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-zinc-500 mb-1">Official Date &amp; Time</label>
            <input
              type="datetime-local"
              required
              value={draftDate}
              onChange={(e) => setDraftDate(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
            />
          </div>
          {error && <p className="text-xs text-red-500">{error}</p>}
          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs text-zinc-500 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
            >
              <X className="h-3.5 w-3.5" />
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
            >
              <Check className="h-3.5 w-3.5" />
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      ) : (
        <>
          {remaining.isPast ? (
            <div className="rounded-xl bg-violet-600/10 border border-violet-500/30 p-3 text-center">
              <p className="font-display text-sm font-bold text-violet-700 dark:text-violet-300">
                {eventConfig.title} Has Arrived
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { value: remaining.days, label: 'Days' },
                { value: remaining.hours, label: 'Hours' },
                { value: remaining.minutes, label: 'Minutes' },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-2.5 px-1"
                >
                  <div className="font-mono text-xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50 leading-none">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">{unit.label}</div>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">{eventConfig.title}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formattedDate}</span>
          </div>
        </>
      )}
    </div>
  );
}
