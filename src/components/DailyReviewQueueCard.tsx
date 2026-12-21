import {
  ArrowRight,
  Atom,
  BookOpen,
  CheckCircle2,
  Circle,
  RefreshCw,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  buildDailyReviewQueue,
  CHAPTER_PRACTICE_UPDATED_EVENT,
  toggleDailyQueueItemDone,
} from '../lib/chapterPracticeStore';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { navigateToFormula } from '../lib/mistakeLinks';
import type { User } from '../types';

export function DailyReviewQueueCard({
  currentUser,
  appLang = 'en',
  onStartMistakeReview,
  onOpenChapterPractice,
  onOpenFormulas,
}: {
  currentUser: User;
  appLang?: AppLanguage;
  onStartMistakeReview: (questionIds: string[]) => void;
  onOpenChapterPractice: () => void;
  onOpenFormulas?: () => void;
}) {
  const bn = appLang === 'bn';
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const onUpdated = () => setVersion((v) => v + 1);
    const onStorage = (e: StorageEvent) => {
      if (
        !e.key ||
        e.key.includes('hsc_os_chapter_practice_v1') ||
        e.key.includes('hsc_os_formula_vault_summary')
      ) {
        setVersion((v) => v + 1);
      }
    };
    window.addEventListener(CHAPTER_PRACTICE_UPDATED_EVENT, onUpdated);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(CHAPTER_PRACTICE_UPDATED_EVENT, onUpdated);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const queue = useMemo(() => {
    void version;
    return buildDailyReviewQueue({ userId: currentUser.id, limit: 6 });
  }, [currentUser.id, version]);

  const progressPct =
    queue.items.length > 0
      ? Math.round((queue.completedTodayCount / queue.items.length) * 100)
      : 0;

  return (
    <section className="print:hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
            {tLabel(
              appLang,
              `Daily Review Queue · ${queue.overdueMistakeIds.length} mistake(s) due · ${queue.savedFormulaCount} saved formula(s)`,
              `দৈনিক রিভিশন তালিকা · ${queue.overdueMistakeIds.length}টি ভুল প্রশ্ন · ${queue.savedFormulaCount}টি সংরক্ষিত সূত্র`
            )}
          </p>
          <h2 className="font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {tLabel(appLang, "Today's Smart Revision Mix", 'আজকের স্মার্ট রিভিশন পরিকল্পনা')}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {queue.items.length > 0 && (
            <span className="text-xs font-mono font-semibold tabular-nums text-zinc-700 dark:text-zinc-300">
              {queue.completedTodayCount}/{queue.items.length} ({progressPct}%)
            </span>
          )}
          <button
            type="button"
            onClick={() => setVersion((v) => v + 1)}
            aria-label={tLabel(appLang, 'Refresh daily queue', 'তালিকা রিফ্রেশ করুন')}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
          {queue.overdueMistakeIds.length > 0 && (
            <button
              type="button"
              onClick={() => onStartMistakeReview(queue.overdueMistakeIds.slice(0, 8))}
              className="btn-press inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-3.5 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              <span>{tLabel(appLang, 'Review Mistakes', 'ভুল রিভিশন')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {queue.items.length === 0 ? (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-4">
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
            {tLabel(
              appLang,
              'Your daily queue builds itself automatically. Complete a chapter quiz or bookmark formulas in the Formula Vault, and we will surface your toughest items here every day.',
              'আপনার দৈনিক রিভিশন তালিকা স্বয়ংক্রিয়ভাবে তৈরি হবে। একটি অধ্যায়ভিত্তিক কুইজ দিন অথবা সূত্র ভাণ্ডারে সূত্র বুকমার্ক করুন—কঠিন প্রশ্ন ও সূত্র প্রতিদিন এখানে চলে আসবে।'
            )}
          </p>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenChapterPractice}
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3.5 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{tLabel(appLang, 'Start Chapter Quiz', 'অধ্যায় কুইজ শুরু')}</span>
            </button>
            {onOpenFormulas && (
              <button
                type="button"
                onClick={onOpenFormulas}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-400 whitespace-nowrap cursor-pointer"
              >
                <Atom className="h-3.5 w-3.5 text-violet-500" />
                <span>{tLabel(appLang, 'Open Formula Vault', 'সূত্র ভাণ্ডার')}</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                progressPct === 100 ? 'bg-emerald-500' : 'bg-violet-600'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="grid gap-2 md:grid-cols-2">
            {queue.items.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-3"
              >
                <button
                  type="button"
                  onClick={() => toggleDailyQueueItemDone(currentUser.id, item.id)}
                  aria-label={
                    item.completedToday
                      ? tLabel(appLang, 'Mark pending', 'অসম্পূর্ণ করুন')
                      : tLabel(appLang, 'Mark reviewed', 'সম্পন্ন করুন')
                  }
                  className="mt-0.5 text-violet-600 dark:text-violet-400 shrink-0 cursor-pointer"
                >
                  {item.completedToday ? (
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Circle className="h-4.5 w-4.5" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 truncate">
                    {item.kind === 'mistake_mcq'
                      ? tLabel(appLang, `Mistake MCQ · ${item.subjectLabel}`, `ভুল MCQ · ${item.subjectLabel}`)
                      : tLabel(appLang, `Saved Formula · ${item.subjectLabel}`, `সংরক্ষিত সূত্র · ${item.subjectLabel}`)}
                    {item.wrongCount && item.wrongCount > 1
                      ? ` · ${item.wrongCount}x`
                      : ''}
                  </p>
                  <p
                    className={`text-xs font-semibold truncate ${
                      item.completedToday
                        ? 'line-through text-zinc-400'
                        : 'text-zinc-950 dark:text-zinc-50'
                    }`}
                  >
                    {tLabel(appLang, item.title, item.titleBn)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                    {tLabel(appLang, item.subtitle, item.subtitleBn)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (item.kind === 'saved_formula' && item.formulaQuery) {
                      navigateToFormula(item.formulaQuery);
                    } else if (item.questionId) {
                      onStartMistakeReview([item.questionId]);
                    }
                  }}
                  className="self-center rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 hover:border-violet-400 px-2.5 py-1 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {item.kind === 'saved_formula'
                    ? tLabel(appLang, 'Open', 'খুলুন')
                    : tLabel(appLang, 'Retry', 'আবার')}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
