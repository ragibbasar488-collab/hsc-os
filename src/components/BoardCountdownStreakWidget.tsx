import { Calendar, CheckCircle2, Flame, Settings2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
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
}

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
}: BoardCountdownStreakWidgetProps) {
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);
  const shouldReduceMotion = useReducedMotion();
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

  const [streakBurstKey, setStreakBurstKey] = useState(0);
  const [streakDelta, setStreakDelta] = useState(0);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const prevStreakRef = useRef<number | null>(null);
  const celebrateTimerRef = useRef<number | null>(null);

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
    }, 1700);
  }, []);

  useEffect(() => {
    const unsub =
      externalStreaks === undefined
        ? subscribeToStudyStreaks((list) => {
            setInternalStreaks(list);
            setHasLoadedStreaks(true);
          })
        : () => {};
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => {
      unsub();
      window.clearInterval(timer);
      if (celebrateTimerRef.current !== null) {
        window.clearTimeout(celebrateTimerRef.current);
      }
    };
  }, [externalStreaks]);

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

  const streakCounterNode = (
    <span className="relative inline-flex items-center gap-1.5 font-mono font-bold tabular-nums text-amber-600 dark:text-amber-400">
      <span className="relative inline-flex items-center justify-center">
        <AnimatePresence>
          {isCelebrating && !shouldReduceMotion && (
            <motion.span
              key={`ring-${streakBurstKey}`}
              initial={{ scale: 0.65, opacity: 0.8 }}
              animate={{ scale: 2.05, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-amber-400/45 dark:bg-amber-500/40"
            />
          )}
        </AnimatePresence>
        <motion.span
          key={`flame-${streakBurstKey}`}
          initial={false}
          animate={
            streakBurstKey > 0 && !shouldReduceMotion
              ? {
                  scale: [1, 1.38, 0.92, 1.12, 1],
                  rotate: [0, -12, 10, -4, 0],
                }
              : { scale: 1, rotate: 0 }
          }
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative inline-flex"
        >
          <Flame className="h-4 w-4 text-amber-500" />
        </motion.span>
      </span>

      <span className="relative inline-flex items-center overflow-hidden leading-none">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={currentStreakCount}
            initial={
              shouldReduceMotion ? { opacity: 0 } : { y: 10, opacity: 0, scale: 0.86 }
            }
            animate={
              shouldReduceMotion ? { opacity: 1 } : { y: 0, opacity: 1, scale: 1 }
            }
            exit={
              shouldReduceMotion ? { opacity: 0 } : { y: -10, opacity: 0, scale: 0.86 }
            }
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="inline-block tabular-nums"
          >
            {compact ? `${currentStreakCount}d` : currentStreakCount}
          </motion.span>
        </AnimatePresence>
      </span>

      <AnimatePresence>
        {isCelebrating && streakDelta > 0 && (
          <motion.span
            key={`delta-${streakBurstKey}`}
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.85 }
            }
            animate={
              shouldReduceMotion ? { opacity: 1 } : { opacity: [0, 1, 1, 0], y: -16, scale: 1 }
            }
            exit={{ opacity: 0 }}
            transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
            aria-live="polite"
            className="pointer-events-none absolute -top-4 left-3 whitespace-nowrap font-mono text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400"
          >
            +{streakDelta}d
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );

  if (compact) {
    return (
      <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-white dark:bg-zinc-950 overflow-hidden">
        <AnimatePresence>
          {isCelebrating && !shouldReduceMotion && (
            <motion.div
              key={`compact-glow-${streakBurstKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-inset ring-amber-400/70 dark:ring-amber-500/60"
            />
          )}
        </AnimatePresence>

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
          <motion.button
            type="button"
            disabled={checkingIn || checkedToday}
            onClick={() => void handleCheckin()}
            whileTap={checkingIn || checkedToday || shouldReduceMotion ? undefined : { scale: 0.95 }}
            whileHover={checkingIn || checkedToday || shouldReduceMotion ? undefined : { scale: 1.02 }}
            transition={{ duration: 0.14 }}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
              checkedToday
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                : 'bg-violet-600 hover:bg-violet-700 text-white'
            }`}
          >
            {checkedToday ? t('Checked In', 'চেক-ইন সম্পন্ন') : t('Check In +25', 'চেক-ইন +২৫')}
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      {/* Board Exam Countdown Card */}
      <div className="relative lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-4">
        <AnimatePresence>
          {isCelebrating && !shouldReduceMotion && (
            <motion.div
              key={`card-glow-${streakBurstKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-inset ring-amber-400/75 dark:ring-amber-500/60"
            />
          )}
        </AnimatePresence>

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
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={myStreak?.longest_streak || 0}
                  initial={shouldReduceMotion ? { opacity: 0 } : { y: 6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { y: -6, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="inline-block tabular-nums"
                >
                  {myStreak?.longest_streak || 0}d
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
          <motion.button
            type="button"
            disabled={checkingIn || checkedToday}
            onClick={() => void handleCheckin()}
            whileTap={checkingIn || checkedToday || shouldReduceMotion ? undefined : { scale: 0.96 }}
            whileHover={checkingIn || checkedToday || shouldReduceMotion ? undefined : { scale: 1.02 }}
            transition={{ duration: 0.14 }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
              checkedToday
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                : 'bg-violet-600 hover:bg-violet-700 text-white'
            }`}
          >
            <motion.span
              key={checkedToday ? 'checked' : 'ready'}
              initial={shouldReduceMotion ? false : { scale: 0.75, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 22 }}
              className="inline-flex"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
            </motion.span>
            {checkedToday
              ? t('Checked In Today', 'আজকের চেক-ইন সম্পন্ন')
              : t('Daily Check-In (+25 pts)', 'দৈনিক চেক-ইন (+২৫ পয়েন্ট)')}
          </motion.button>
        </div>

        <AnimatePresence>
          {feedback && (
            <motion.p
              key={feedback}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400"
            >
              {feedback}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Top 10 Daily Streak Leaderboard */}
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
