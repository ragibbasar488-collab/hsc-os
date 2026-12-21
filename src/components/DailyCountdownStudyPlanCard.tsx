import { ArrowRight, CalendarDays, CheckCircle2, Circle, Flame } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { buildChapterDiagnosticsReport } from '../lib/chapterPracticeStore';
import { tLabel, type AppLanguage } from '../lib/i18n';
import type { StudyStreak, User } from '../types';

interface PlanMission {
  id: string;
  titleEn: string;
  titleBn: string;
  metaEn: string;
  metaBn: string;
  minutes: number;
  action: 'mcq' | 'cq' | 'writing' | 'formulas';
}

interface DailyCountdownStudyPlanCardProps {
  currentUser: User;
  appLang: AppLanguage;
  streaks: StudyStreak[];
  onLaunchAction: (action: PlanMission['action']) => void;
}

function getTodayKey(): string {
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

export function DailyCountdownStudyPlanCard({
  currentUser,
  appLang,
  streaks,
  onLaunchAction,
}: DailyCountdownStudyPlanCardProps) {
  const bn = appLang === 'bn';
  const todayKey = getTodayKey();
  const storageKey = `hsc_os_daily_plan_done_${currentUser.id}_${todayKey}`;

  const [doneIds, setDoneIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const arr = JSON.parse(raw) as string[];
        if (Array.isArray(arr)) return new Set(arr);
      }
    } catch {
      // ignore storage errors
    }
    return new Set();
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(Array.from(doneIds)));
    } catch {
      // ignore quota errors
    }
  }, [doneIds, storageKey]);

  const myStreak = useMemo(
    () => streaks.find((s) => s.uid === currentUser.id) || null,
    [streaks, currentUser.id]
  );

  const examName = myStreak?.target_exam_name || 'HSC Board Exam 2027';
  const examDate = myStreak?.target_exam_date || '2027-06-30';

  const daysLeft = useMemo(() => {
    const targetMs = Date.parse(`${examDate}T09:00:00+06:00`);
    const safeMs = Number.isFinite(targetMs) ? targetMs : Date.parse('2027-06-30T09:00:00+06:00');
    return Math.max(0, Math.ceil((safeMs - Date.now()) / 86_400_000));
  }, [examDate]);

  const phase = useMemo(() => {
    if (daysLeft <= 45) {
      return {
        labelEn: 'Final Sprint Mode',
        labelBn: 'চূড়ান্ত প্রস্তুতি পর্ব',
        focusEn: 'Timed model tests & weak-chapter repair',
        focusBn: 'টাইমড মডেল টেস্ট ও দুর্বল অধ্যায় পুনরালোচনা',
        badgeClass: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30',
      };
    }
    if (daysLeft <= 120) {
      return {
        labelEn: 'Board Mastery Phase',
        labelBn: 'বোর্ড মাস্টারি পর্ব',
        focusEn: 'Daily CQ writing + timed chapter MCQs',
        focusBn: 'প্রতিদিন CQ অনুশীলন ও টাইমড অধ্যায় MCQ',
        badgeClass: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30',
      };
    }
    return {
      labelEn: 'Core Concept Build',
      labelBn: 'মৌলিক ধারণা গঠন পর্ব',
      focusEn: 'Steady chapter completion + formula fluency',
      focusBn: 'নিয়মিত অধ্যায় শেষ করা ও সূত্র আয়ত্ত করা',
      badgeClass: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    };
  }, [daysLeft]);

  const weakestChapter = useMemo(() => {
    try {
      const report = buildChapterDiagnosticsReport(currentUser.id);
      return report.priorityWeakChapters[0] || null;
    } catch {
      return null;
    }
  }, [currentUser.id]);

  const missions: PlanMission[] = useMemo(
    () => [
      {
        id: 'm-mcq',
        titleEn: weakestChapter
          ? `10Q AI MCQ: ${weakestChapter.meta.chapterName}`
          : '10Q Custom Chapter AI MCQ Test',
        titleBn: weakestChapter
          ? `১০ প্রশ্নের AI MCQ: ${weakestChapter.meta.chapterNameBn}`
          : '১০ প্রশ্নের অধ্যায়ভিত্তিক AI MCQ টেস্ট',
        metaEn: weakestChapter ? `${weakestChapter.meta.subjectLabel} · Priority weak topic` : 'Timed 10 min · Instant scoring',
        metaBn: weakestChapter ? `${weakestChapter.meta.subjectLabelBn} · দুর্বল অধ্যায় অগ্রাধিকার` : '১০ মিনিট টাইমড · তাৎক্ষণিক স্কোর',
        minutes: 10,
        action: 'mcq',
      },
      {
        id: 'm-cq',
        titleEn: '1 Creative CQ (ক–ঘ) with AI Marking',
        titleBn: '১টি সৃজনশীল CQ (ক–ঘ) ও AI মার্কিং',
        metaEn: 'Practice board stem & check /10 rubric',
        metaBn: 'উদ্দীপক সমাধান করে ১০ নম্বরের মূল্যায়ন নিন',
        minutes: 20,
        action: 'cq',
      },
      {
        id: 'm-writing',
        titleEn: 'Bangla / English Writing Check',
        titleBn: 'বাংলা বা ইংরেজি রাইটিং চেক',
        metaEn: 'Draft 1 paragraph & review live fixes',
        metaBn: '১টি অনুচ্ছেদ/রচনা লিখে লাইভ সংশোধন দেখুন',
        minutes: 15,
        action: 'writing',
      },
      {
        id: 'm-formulas',
        titleEn: 'Quick Formula Vault Revision',
        titleBn: 'দ্রুত সূত্র ভল্ট রিভিশন',
        metaEn: 'Review 3 derivations or voice-generate 1',
        metaBn: '৩টি সূত্রের প্রমাণ দেখুন বা ভয়েসে ১টি তৈরি করুন',
        minutes: 10,
        action: 'formulas',
      },
    ],
    [weakestChapter]
  );

  const completedCount = missions.filter((m) => doneIds.has(m.id)).length;
  const pct = Math.round((completedCount / missions.length) * 100);
  const totalMin = missions.reduce((sum, m) => sum + m.minutes, 0);

  const toggleDone = (id: string) => {
    setDoneIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-3.5">
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              <span>
                {tLabel(
                  appLang,
                  'Auto Daily Study Plan (Synced to Exam Countdown)',
                  'অটো দৈনিক পড়াশোনার রুটিন (পরীক্ষার কাউন্টডাউনের সাথে সিঙ্কড)'
                )}
              </span>
            </h2>
            <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${phase.badgeClass}`}>
              {bn ? phase.labelBn : phase.labelEn}
            </span>
          </div>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            {bn
              ? `${examName}-এর বাকি ${daysLeft} দিন • আজকের লক্ষ্য: ${totalMin} মিনিট • ${phase.focusBn}`
              : `${daysLeft} days left until ${examName} • Today's target: ${totalMin} min • ${phase.focusEn}`}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-900 dark:text-zinc-100">
          <Flame className="h-3.5 w-3.5 text-amber-500" />
          <span>{completedCount}/{missions.length}</span>
          <span className="text-[10px] font-medium text-zinc-500">({pct}%)</span>
        </div>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-emerald-500 transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {missions.map((m) => {
          const done = doneIds.has(m.id);
          return (
            <div
              key={m.id}
              className={`flex flex-col justify-between gap-2.5 rounded-xl border p-3 transition-colors ${
                done
                  ? 'border-emerald-500/40 bg-emerald-50/40 dark:bg-emerald-950/15'
                  : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleDone(m.id)}
                className="flex items-start gap-2 text-left cursor-pointer"
              >
                {done ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="h-4 w-4 text-zinc-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-0.5">
                  <p
                    className={`text-xs font-semibold leading-snug ${
                      done
                        ? 'line-through text-zinc-500 dark:text-zinc-400'
                        : 'text-zinc-900 dark:text-zinc-100'
                    }`}
                  >
                    {bn ? m.titleBn : m.titleEn}
                  </p>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                    {bn ? m.metaBn : m.metaEn} · {m.minutes} {bn ? 'মিনিট' : 'min'}
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => onLaunchAction(m.action)}
                className="self-end inline-flex items-center gap-1 text-[11px] font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
              >
                <span>{bn ? 'শুরু করুন' : 'Open'}</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
