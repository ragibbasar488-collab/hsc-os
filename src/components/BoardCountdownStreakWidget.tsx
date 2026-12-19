import { Calendar, CheckCircle2, Flame, Settings2 } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { tLabel, type AppLanguage } from '../lib/i18n';
import {
  checkinStudyStreak,
  subscribeToStudyStreaks,
  updateExamTarget,
} from '../lib/store';
import type { MockTestScore, StudyStreak, User } from '../types';
import { StreakLeaderboard } from './StreakLeaderboard';

interface BoardCountdownStreakWidgetProps {
  currentUser: User;
  appLang: AppLanguage;
  compact?: boolean;
  onOpenHub?: () => void;
  externalStreaks?: StudyStreak[];
  mockScores?: MockTestScore[];
  taskStats?: { done: number; total: number };
}

interface ConfettiSpec {
  x: number;
  y: number;
  rot: number;
  delay: number;
  colorClass: string;
  shapeClass: string;
}

const STREAK_CONFETTI_PARTICLES: ConfettiSpec[] = [
  { x: -54, y: -44, rot: 210, delay: 0, colorClass: 'bg-amber-400', shapeClass: 'h-1.5 w-2 rounded-[1px]' },
  { x: -34, y: -62, rot: -165, delay: 30, colorClass: 'bg-violet-500', shapeClass: 'h-1.5 w-1.5 rounded-full' },
  { x: -8, y: -68, rot: 140, delay: 15, colorClass: 'bg-emerald-400', shapeClass: 'h-2 w-1 rounded-[1px]' },
  { x: 24, y: -64, rot: 250, delay: 45, colorClass: 'bg-rose-400', shapeClass: 'h-1.5 w-2 rounded-[1px]' },
  { x: 52, y: -48, rot: -220, delay: 20, colorClass: 'bg-sky-400', shapeClass: 'h-1.5 w-1.5 rounded-full' },
  { x: 66, y: -18, rot: 175, delay: 60, colorClass: 'bg-amber-300', shapeClass: 'h-2 w-1.5 rounded-[1px]' },
  { x: 58, y: 18, rot: -140, delay: 75, colorClass: 'bg-emerald-500', shapeClass: 'h-1.5 w-2 rounded-[1px]' },
  { x: 32, y: 36, rot: 195, delay: 40, colorClass: 'bg-violet-400', shapeClass: 'h-1.5 w-1.5 rounded-full' },
  { x: -24, y: 34, rot: -185, delay: 55, colorClass: 'bg-rose-500', shapeClass: 'h-2 w-1 rounded-[1px]' },
  { x: -58, y: 12, rot: 130, delay: 80, colorClass: 'bg-sky-500', shapeClass: 'h-1.5 w-2 rounded-[1px]' },
  { x: -64, y: -18, rot: -240, delay: 25, colorClass: 'bg-emerald-300', shapeClass: 'h-1.5 w-1.5 rounded-full' },
  { x: 10, y: -46, rot: 310, delay: 95, colorClass: 'bg-amber-500', shapeClass: 'h-2 w-1.5 rounded-[1px]' },
  { x: -18, y: -42, rot: -280, delay: 105, colorClass: 'bg-fuchsia-400', shapeClass: 'h-1.5 w-1.5 rounded-[1px]' },
  { x: 42, y: -28, rot: 155, delay: 90, colorClass: 'bg-teal-400', shapeClass: 'h-1.5 w-2 rounded-[1px]' },
];

const EXAM_PRESETS = [
  { name: 'HSC Board Exam 2026', date: '2026-06-26' },
  { name: 'HSC Board Exam 2027', date: '2027-06-30' },
  { name: 'BUET / DU Admission Test', date: '2027-11-15' },
];

function getTodayDhakaKey(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Dhaka',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function BoardCountdownStreakWidget({
  currentUser,
  appLang,
  compact = false,
  onOpenHub,
  externalStreaks,
  mockScores,
  taskStats,
}: BoardCountdownStreakWidgetProps) {
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);
  const [internalStreaks, setInternalStreaks] = useState<StudyStreak[]>([]);
  const streaks = externalStreaks ?? internalStreaks;
  const [hasLoadedStreaks, setHasLoadedStreaks] = useState(
    () => externalStreaks !== undefined && externalStreaks.length > 0
  );
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [checkingIn, setCheckingIn] = useState(false);
  const [editingTarget, setEditingTarget] = useState(false);
  const [targetName, setTargetName] = useState('HSC Board Exam 2027');
  const [targetDate, setTargetDate] = useState('2027-06-30');
  const [savingTarget, setSavingTarget] = useState(false);
  const [feedback, setFeedback] = useState('');

  const [syncedTaskStats, setSyncedTaskStats] = useState<{ done: number; total: number }>(() => {
    if (typeof window === 'undefined') return { done: 0, total: 0 };
    try {
      const raw = window.localStorage.getItem(`hsc-ultimate-academic-${currentUser.id}`);
      if (!raw) return { done: 0, total: 0 };
      const parsed = JSON.parse(raw) as { tasks?: Array<{ done?: boolean }> };
      const list = Array.isArray(parsed.tasks) ? parsed.tasks : [];
      return {
        done: list.filter((item) => Boolean(item?.done)).length,
        total: list.length,
      };
    } catch {
      return { done: 0, total: 0 };
    }
  });

  const [streakBurstKey, setStreakBurstKey] = useState(0);
  const [streakDelta, setStreakDelta] = useState(0);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [ringCompletedGlow, setRingCompletedGlow] = useState(false);
  const prevStreakRef = useRef<number | null>(null);
  const prevTaskRatioRef = useRef<number | null>(null);
  const celebrateTimerRef = useRef<number | null>(null);
  const ringGlowTimerRef = useRef<number | null>(null);

  const triggerStreakCelebration = useCallback((delta: number) => {
    setStreakDelta(Math.max(1, delta));
    setStreakBurstKey((k) => k + 1);
    setIsCelebrating(true);
    if (celebrateTimerRef.current !== null) {
      window.clearTimeout(celebrateTimerRef.current);
    }
    celebrateTimerRef.current = window.setTimeout(() => {
      setIsCelebrating(false);
      celebrateTimerRef.current = null;
    }, 1750);
  }, []);

  useEffect(() => {
    const unsub =
      externalStreaks === undefined
        ? subscribeToStudyStreaks((list) => {
            setInternalStreaks(list);
            setHasLoadedStreaks(true);
          })
        : () => {};
    const onTaskEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ userId?: string; done?: number; total?: number }>;
      if (custom.detail?.userId && custom.detail.userId !== currentUser.id) return;
      if (typeof custom.detail?.done === 'number' && typeof custom.detail?.total === 'number') {
        setSyncedTaskStats({ done: custom.detail.done, total: custom.detail.total });
      }
    };
    window.addEventListener('hsc-study-tasks-updated', onTaskEvent);

    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => {
      unsub();
      window.removeEventListener('hsc-study-tasks-updated', onTaskEvent);
      window.clearInterval(timer);
      if (celebrateTimerRef.current !== null) {
        window.clearTimeout(celebrateTimerRef.current);
      }
      if (ringGlowTimerRef.current !== null) {
        window.clearTimeout(ringGlowTimerRef.current);
      }
    };
  }, [externalStreaks, currentUser.id]);

  useEffect(() => {
    if (externalStreaks !== undefined && externalStreaks.length > 0) {
      setHasLoadedStreaks(true);
    }
  }, [externalStreaks]);

  const myStreak = useMemo(
    () => streaks.find((s) => s.uid === currentUser.id) || null,
    [streaks, currentUser.id]
  );

  const currentStreakCount = myStreak?.current_streak ?? 0;

  useEffect(() => {
    if (prevStreakRef.current === null) {
      if (myStreak || hasLoadedStreaks) {
        prevStreakRef.current = currentStreakCount;
      }
      return;
    }
    if (currentStreakCount > prevStreakRef.current) {
      const delta = currentStreakCount - prevStreakRef.current;
      prevStreakRef.current = currentStreakCount;
      triggerStreakCelebration(delta);
    } else if (currentStreakCount !== prevStreakRef.current) {
      prevStreakRef.current = currentStreakCount;
    }
  }, [currentStreakCount, hasLoadedStreaks, myStreak, triggerStreakCelebration]);

  useEffect(() => {
    if (myStreak) {
      setTargetName(myStreak.target_exam_name || 'HSC Board Exam 2027');
      setTargetDate(myStreak.target_exam_date || '2027-06-30');
    }
  }, [myStreak?.target_exam_name, myStreak?.target_exam_date]);

  const activeExamDate = myStreak?.target_exam_date || targetDate || '2027-06-30';
  const activeExamName = myStreak?.target_exam_name || targetName || 'HSC Board Exam 2027';

  const countdown = useMemo(() => {
    const parsed = Date.parse(`${activeExamDate}T09:00:00+06:00`);
    const targetMs = Number.isFinite(parsed) ? parsed : Date.parse('2027-06-30T09:00:00+06:00');
    const diff = Math.max(0, targetMs - nowMs);
    const days = Math.floor(diff / 86_400_000);
    const hours = Math.floor((diff % 86_400_000) / 3_600_000);
    const minutes = Math.floor((diff % 3_600_000) / 60_000);
    const seconds = Math.floor((diff % 60_000) / 1000);
    return {
      days: String(days),
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    };
  }, [activeExamDate, nowMs]);

  const todayKey = getTodayDhakaKey();
  const checkedToday = myStreak?.last_checkin_date === todayKey;

  const effectiveTasks = taskStats ?? syncedTaskStats;
  const hasTasks = effectiveTasks.total > 0;
  const ringProgress = hasTasks
    ? Math.max(0, Math.min(1, effectiveTasks.done / effectiveTasks.total))
    : checkedToday
      ? 1
      : 0.14;
  const ringPercent = Math.round(ringProgress * 100);
  const allTasksComplete = hasTasks && effectiveTasks.done >= effectiveTasks.total;

  useEffect(() => {
    if (prevTaskRatioRef.current === null) {
      prevTaskRatioRef.current = ringProgress;
      return;
    }
    if (ringProgress > prevTaskRatioRef.current && allTasksComplete) {
      setRingCompletedGlow(true);
      if (ringGlowTimerRef.current !== null) {
        window.clearTimeout(ringGlowTimerRef.current);
      }
      ringGlowTimerRef.current = window.setTimeout(() => {
        setRingCompletedGlow(false);
        ringGlowTimerRef.current = null;
      }, 1300);
    }
    prevTaskRatioRef.current = ringProgress;
  }, [ringProgress, allTasksComplete]);

  const handleCheckin = async () => {
    setCheckingIn(true);
    setFeedback('');
    try {
      const res = await checkinStudyStreak(currentUser, {
        targetExamName: activeExamName,
        targetExamDate: activeExamDate,
      });
      if (!res.alreadyCheckedToday && prevStreakRef.current !== res.streak.current_streak) {
        const delta = Math.max(1, res.streak.current_streak - (prevStreakRef.current ?? 0));
        prevStreakRef.current = res.streak.current_streak;
        triggerStreakCelebration(delta);
      }
      setFeedback(
        res.alreadyCheckedToday
          ? t('Today’s check-in already logged!', 'আজকের চেক-ইন আগেই সম্পন্ন হয়েছে!')
          : t(
              `Streak extended to ${res.streak.current_streak} days! (+25 pts)`,
              `আপনার স্ট্রিক ${res.streak.current_streak} দিনে উন্নীত হয়েছে! (+২৫ পয়েন্ট)`
            )
      );
    } finally {
      setCheckingIn(false);
    }
  };

  const handleSaveTarget = async (e: FormEvent) => {
    e.preventDefault();
    setSavingTarget(true);
    try {
      await updateExamTarget(currentUser, targetName, targetDate);
      setEditingTarget(false);
    } finally {
      setSavingTarget(false);
    }
  };

  const spreadScale = compact ? 0.78 : 1;
  const ringSize = compact ? 36 : 46;
  const strokeWidth = compact ? 3.5 : 4;
  const ringRadius = (ringSize - strokeWidth) / 2;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCircumference * (1 - ringProgress);
  const ringStrokeColor =
    allTasksComplete || checkedToday ? '#10b981' : '#f59e0b';

  const streakCounterNode = (
    <span className="relative inline-flex items-center gap-2 font-mono font-bold tabular-nums text-amber-600 dark:text-amber-400">
      <span
        className={`relative inline-flex items-center justify-center shrink-0 ${
          ringCompletedGlow ? 'streak-ring-complete-glow' : ''
        }`}
        style={{ width: ringSize, height: ringSize }}
        title={
          hasTasks
            ? t(
                `Daily task goal: ${effectiveTasks.done}/${effectiveTasks.total} (${ringPercent}%)`,
                `দৈনিক টাস্ক অগ্রগতি: ${effectiveTasks.done}/${effectiveTasks.total} (${ringPercent}%)`
              )
            : checkedToday
              ? t('Today’s streak goal complete', 'আজকের স্ট্রিক লক্ষ্য সম্পন্ন')
              : t('Complete tasks or check in today', 'আজকের টাস্ক বা চেক-ইন সম্পন্ন করুন')
        }
      >
        <svg
          width={ringSize}
          height={ringSize}
          viewBox={`0 0 ${ringSize} ${ringSize}`}
          className="-rotate-90 pointer-events-none"
          aria-hidden="true"
        >
          <circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={ringRadius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-zinc-200 dark:text-zinc-800"
          />
          <circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={ringRadius}
            fill="none"
            stroke={ringStrokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringDashOffset}
            className="streak-progress-ring"
          />
        </svg>

        {isCelebrating && (
          <>
            <span
              key={`ring-outer-${streakBurstKey}`}
              aria-hidden="true"
              className="streak-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-amber-400/80 bg-amber-400/35 dark:border-amber-400/70 dark:bg-amber-500/30"
            />
            <span
              key={`ring-inner-${streakBurstKey}`}
              aria-hidden="true"
              className="streak-pulse-ring-delayed pointer-events-none absolute inset-0 rounded-full bg-emerald-400/35 dark:bg-emerald-400/25"
            />
            <span
              key={`confetti-${streakBurstKey}`}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-20"
            >
              {STREAK_CONFETTI_PARTICLES.map((particle, idx) => (
                <span
                  key={idx}
                  style={
                    {
                      '--cx': `${Math.round(particle.x * spreadScale)}px`,
                      '--cy': `${Math.round(particle.y * spreadScale)}px`,
                      '--cr': `${particle.rot}deg`,
                      '--cd': `${particle.delay}ms`,
                    } as CSSProperties
                  }
                  className={`streak-confetti-piece absolute -left-1 -top-1 block ${particle.shapeClass} ${particle.colorClass}`}
                />
              ))}
            </span>
          </>
        )}

        <span
          key={`flame-${streakBurstKey}`}
          className={`absolute inset-0 z-10 inline-flex items-center justify-center ${
            isCelebrating ? 'streak-flame-pop' : ''
          }`}
        >
          <Flame className={compact ? 'h-3.5 w-3.5 text-amber-500' : 'h-4 w-4 text-amber-500'} />
        </span>
      </span>

      <span className="flex flex-col leading-tight">
        <span className="relative inline-flex items-center overflow-hidden">
          <span key={currentStreakCount} className="tab-reveal inline-block tabular-nums">
            {compact ? `${currentStreakCount}d` : currentStreakCount}
          </span>
        </span>
        {hasTasks && !compact && (
          <span className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
            {effectiveTasks.done}/{effectiveTasks.total} · {ringPercent}%
          </span>
        )}
      </span>

      {isCelebrating && streakDelta > 0 && (
        <span
          key={`delta-${streakBurstKey}`}
          aria-live="polite"
          className="tab-reveal pointer-events-none absolute -top-5 left-5 z-20 whitespace-nowrap font-mono text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400"
        >
          +{streakDelta}d
        </span>
      )}
    </span>
  );

  if (compact) {
    return (
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-white dark:bg-zinc-950">
        {isCelebrating && (
          <div
            key={`compact-glow-${streakBurstKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-inset ring-amber-400/75 dark:ring-amber-500/65 transition-opacity duration-500"
          />
        )}

        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1.5 truncate">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            {activeExamName}
          </span>
          {onOpenHub && (
            <button
              type="button"
              onClick={onOpenHub}
              className="text-[11px] font-medium text-violet-600 dark:text-violet-400 hover:underline shrink-0"
            >
              {t('Details', 'বিস্তারিত')}
            </button>
          )}
        </div>

        <div className="grid grid-cols-4 gap-1.5 text-center">
          {[
            { v: countdown.days, l: t('Days', 'দিন') },
            { v: countdown.hours, l: t('Hrs', 'ঘণ্টা') },
            { v: countdown.minutes, l: t('Min', 'মিঃ') },
            { v: countdown.seconds, l: t('Sec', 'সেঃ') },
          ].map((box, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 py-1.5"
            >
              <p className="font-mono text-sm font-bold tabular-nums text-zinc-950 dark:text-zinc-50">
                {box.v}
              </p>
              <p className="text-[10px] text-zinc-500">{box.l}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1.5 text-xs">
            {streakCounterNode}
            <span className="text-zinc-500 text-[11px]">{t('streak', 'স্ট্রিক')}</span>
          </div>
          <button
            type="button"
            disabled={checkingIn || checkedToday}
            onClick={() => void handleCheckin()}
            className={`btn-press rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
              checkedToday
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                : 'bg-violet-600 hover:bg-violet-700 text-white'
            }`}
          >
            {checkedToday ? t('Checked In', 'চেক-ইন সম্পন্ন') : t('Check In +25', 'চেক-ইন +২৫')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <div className="relative lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-4">
        {isCelebrating && (
          <div
            key={`card-glow-${streakBurstKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-inset ring-amber-400/75 dark:ring-amber-500/60 transition-opacity duration-500"
          />
        )}

        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {t('Board Exam Countdown', 'বোর্ড পরীক্ষার কাউন্টডাউন')}
            </p>
            <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50 mt-0.5">
              {activeExamName}
            </h3>
            <p className="font-mono text-[11px] text-zinc-500">{activeExamDate}</p>
          </div>
          <button
            type="button"
            onClick={() => setEditingTarget((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900"
          >
            <Settings2 className="h-3 w-3" />
            {editingTarget ? t('Cancel', 'বাতিল') : t('Target', 'তারিখ বদলান')}
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { v: countdown.days, l: t('Days', 'দিন') },
            { v: countdown.hours, l: t('Hours', 'ঘণ্টা') },
            { v: countdown.minutes, l: t('Minutes', 'মিনিট') },
            { v: countdown.seconds, l: t('Seconds', 'সেকেন্ড') },
          ].map((box, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 py-3"
            >
              <p className="font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50">
                {box.v}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-zinc-500 mt-0.5">{box.l}</p>
            </div>
          ))}
        </div>

        {editingTarget && (
          <form onSubmit={handleSaveTarget} className="space-y-2.5 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex flex-wrap gap-1.5">
              {EXAM_PRESETS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => {
                    setTargetName(p.name);
                    setTargetDate(p.date);
                  }}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium hover:border-violet-500"
                >
                  {p.name}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                maxLength={80}
                required
                value={targetName}
                onChange={(e) => setTargetName(e.target.value)}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs"
              />
              <input
                type="date"
                required
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-mono"
              />
            </div>
            <button
              type="submit"
              disabled={savingTarget}
              className="rounded-xl bg-violet-600 hover:bg-violet-700 px-4 py-1.5 text-xs font-bold text-white"
            >
              {savingTarget ? '...' : t('Save Exam Date', 'পরীক্ষার তারিখ সেভ করুন')}
            </button>
          </form>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-bold text-amber-600 dark:text-amber-400">
              {streakCounterNode}
              <span>{t('day streak', 'দিনের স্ট্রিক')}</span>
            </span>
            <span className="text-zinc-500">
              {t('Best:', 'সর্বোচ্চ:')}{' '}
              <span key={myStreak?.longest_streak || 0} className="inline-block tabular-nums">
                {myStreak?.longest_streak || 0}d
              </span>
            </span>
          </div>
          <button
            type="button"
            disabled={checkingIn || checkedToday}
            onClick={() => void handleCheckin()}
            className={`btn-press inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
              checkedToday
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                : 'bg-violet-600 hover:bg-violet-700 text-white'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {checkedToday
              ? t('Checked In Today', 'আজকের চেক-ইন সম্পন্ন')
              : t('Daily Check-In (+25 pts)', 'দৈনিক চেক-ইন (+২৫ পয়েন্ট)')}
          </button>
        </div>

        {feedback && (
          <p key={feedback} className="tab-reveal text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            {feedback}
          </p>
        )}
      </div>

      <div className="lg:col-span-7">
        <StreakLeaderboard
          currentUser={currentUser}
          appLang={appLang}
          streaks={streaks}
          mockScores={mockScores}
        />
      </div>
    </section>
  );
}
