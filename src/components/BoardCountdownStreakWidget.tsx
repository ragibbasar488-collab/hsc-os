import { Calendar, CheckCircle2, Flame, Medal, Settings2, Trophy } from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { tLabel, type AppLanguage } from '../lib/i18n';
import {
  checkinStudyStreak,
  subscribeToStudyStreaks,
  updateExamTarget,
} from '../lib/store';
import type { StudyStreak, User } from '../types';
import { Avatar } from './Avatar';

interface BoardCountdownStreakWidgetProps {
  currentUser: User;
  appLang: AppLanguage;
  compact?: boolean;
  onOpenHub?: () => void;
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
}: BoardCountdownStreakWidgetProps) {
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);
  const [streaks, setStreaks] = useState<StudyStreak[]>([]);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [checkingIn, setCheckingIn] = useState(false);
  const [editingTarget, setEditingTarget] = useState(false);
  const [targetName, setTargetName] = useState('HSC Board Exam 2027');
  const [targetDate, setTargetDate] = useState('2027-06-30');
  const [savingTarget, setSavingTarget] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const unsub = subscribeToStudyStreaks(setStreaks);
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => {
      unsub();
      window.clearInterval(timer);
    };
  }, []);

  const myStreak = useMemo(
    () => streaks.find((s) => s.uid === currentUser.id) || null,
    [streaks, currentUser.id]
  );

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

  if (compact) {
    return (
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-white dark:bg-zinc-950">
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
            <Flame className="h-4 w-4 text-amber-500" />
            <span className="font-mono font-bold tabular-nums">
              {myStreak?.current_streak || 0}d
            </span>
            <span className="text-zinc-500 text-[11px]">{t('streak', 'স্ট্রিক')}</span>
          </div>
          <button
            type="button"
            disabled={checkingIn || checkedToday}
            onClick={() => void handleCheckin()}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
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
      {/* Board Exam Countdown Card */}
      <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-4">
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
            <span className="inline-flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
              <Flame className="h-4 w-4" />
              {myStreak?.current_streak || 0} {t('day streak', 'দিনের স্ট্রিক')}
            </span>
            <span className="text-zinc-500">
              {t('Best:', 'সর্বোচ্চ:')} {myStreak?.longest_streak || 0}d
            </span>
          </div>
          <button
            type="button"
            disabled={checkingIn || checkedToday}
            onClick={() => void handleCheckin()}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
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
        {feedback && <p className="text-[11px] text-emerald-600 dark:text-emerald-400">{feedback}</p>}
      </div>

      {/* Daily Streak Leaderboard */}
      <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
        <div className="px-4 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h3 className="font-display text-sm font-bold flex items-center gap-2">
            <Trophy className="h-4 w-4 text-amber-500" />
            {t('Daily Study Streak Leaderboard', 'দৈনিক স্টাডি স্ট্রিক লিডারবোর্ড')}
          </h3>
          <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
            {streaks.length} {t('active learners', 'সক্রিয় শিক্ষার্থী')}
          </span>
        </div>

        {streaks.length === 0 ? (
          <p className="p-6 text-center text-xs text-zinc-500">
            {t(
              'Tap Daily Check-In to claim the #1 streak spot for your batch!',
              'ব্যাচের প্রথম স্থান দখল করতে আজই দৈনিক চেক-ইন করুন!'
            )}
          </p>
        ) : (
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {streaks.slice(0, 8).map((row, idx) => (
              <div
                key={row.uid}
                className={`px-4 py-2.5 flex items-center justify-between gap-3 ${
                  row.uid === currentUser.id ? 'bg-violet-50/60 dark:bg-violet-950/20' : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-5 font-mono text-xs font-bold text-zinc-500 tabular-nums">
                    {idx === 0 ? <Medal className="h-4 w-4 text-amber-500" /> : `#${idx + 1}`}
                  </span>
                  <Avatar name={row.user_name} src={row.user_avatar} size="xs" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                      {row.user_name}
                    </p>
                    <p className="text-[10px] text-zinc-500 truncate">{row.user_section}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs tabular-nums shrink-0">
                  <span className="inline-flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                    <Flame className="h-3.5 w-3.5" />
                    {row.current_streak}d
                  </span>
                  <span className="text-zinc-500 text-[11px]">{row.total_points} pts</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
