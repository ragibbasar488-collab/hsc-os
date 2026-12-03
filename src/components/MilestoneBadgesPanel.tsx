import { Award, CheckCircle2, Lock } from 'lucide-react';
import { useMemo } from 'react';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { computeStudentMilestones } from '../lib/milestoneBadges';
import type { MockTestScore, StudyStreak, User } from '../types';
import { MilestoneBadgePills, renderMilestoneIcon } from './MilestoneBadgePills';

interface MilestoneBadgesPanelProps {
  currentUser: User;
  streaks: StudyStreak[];
  mockScores: MockTestScore[];
  appLang?: AppLanguage;
}

export function MilestoneBadgesPanel({
  currentUser,
  streaks,
  mockScores,
  appLang = 'en',
}: MilestoneBadgesPanelProps) {
  const isBn = appLang === 'bn';
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);

  const summary = useMemo(
    () => computeStudentMilestones(currentUser.id, streaks, mockScores),
    [currentUser.id, streaks, mockScores]
  );

  const streakBadges = summary.progress.filter((p) => p.badge.category === 'streak');
  const mockBadges = summary.progress.filter((p) => p.badge.category === 'mock');

  return (
    <section className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            <Award className="h-3.5 w-3.5" />
            <span>{t('Academic Milestone Badges', 'একাডেমিক মাইলস্টোন ব্যাজ')}</span>
          </div>
          <h2 className="mt-2 font-display text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50">
            {t(
              'Earn Badges for Study Streaks & Mock Tests',
              'স্টাডি স্ট্রিক ও মক টেস্ট সম্পন্ন করে ব্যাজ অর্জন করুন'
            )}
          </h2>
          <p className="mt-1 text-xs text-zinc-500 max-w-2xl">
            {t(
              'Unlocked milestone badges automatically appear next to your name across the Streak Leaderboard and Mock Test Rankings.',
              'অর্জিত মাইলস্টোন ব্যাজগুলো স্বয়ংক্রিয়ভাবে স্ট্রিক লিডারবোর্ড ও মক টেস্ট র‍্যাংকিংয়ে আপনার নামের পাশে প্রদর্শিত হবে।'
            )}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-4 py-2.5 space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
            {t('Your Leaderboard Preview', 'লিডারবোর্ডে আপনার নাম')}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-zinc-950 dark:text-zinc-50">
              {currentUser.full_name}
            </span>
            {summary.earned.length > 0 ? (
              <MilestoneBadgePills badges={summary.earned} appLang={appLang} maxVisible={3} />
            ) : (
              <span className="text-[11px] text-zinc-400">
                {t('No badges yet — start a streak or mock test!', 'এখনো ব্যাজ নেই — চেক-ইন বা মক টেস্ট দিন!')}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5">
          <p className="text-[11px] text-zinc-500">{t('Badges Unlocked', 'অর্জিত ব্যাজ')}</p>
          <p className="mt-1 font-mono text-xl font-bold text-violet-600 dark:text-violet-400 tabular-nums">
            {summary.earned.length} / {summary.progress.length}
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5">
          <p className="text-[11px] text-zinc-500">{t('Peak Study Streak', 'সর্বোচ্চ স্ট্রিক')}</p>
          <p className="mt-1 font-mono text-xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
            {summary.effectiveStreak} {t('days', 'দিন')}
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5">
          <p className="text-[11px] text-zinc-500">{t('Mock Tests Done', 'সম্পন্ন মক টেস্ট')}</p>
          <p className="mt-1 font-mono text-xl font-bold text-sky-600 dark:text-sky-400 tabular-nums">
            {summary.totalMockTests}
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5">
          <p className="text-[11px] text-zinc-500">{t('Best Mock Accuracy', 'সেরা সঠিকতা')}</p>
          <p className="mt-1 font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
            {summary.bestAccuracy}%
          </p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {[
          {
            title: t('Study Streak Milestones', 'স্টাডি স্ট্রিক মাইলস্টোন'),
            items: streakBadges,
          },
          {
            title: t('Mock Test Milestones', 'মক টেস্ট মাইলস্টোন'),
            items: mockBadges,
          },
        ].map((group) => (
          <div key={group.title} className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              {group.title}
            </h3>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {group.items.map(({ badge, unlocked, current, target, pct }) => (
                <article
                  key={badge.id}
                  className={`rounded-2xl border p-3.5 space-y-2.5 transition-colors ${
                    unlocked
                      ? badge.cardClass
                      : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                          unlocked
                            ? badge.pillClass
                            : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-400'
                        }`}
                      >
                        {renderMilestoneIcon(badge.icon, 'h-4 w-4')}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate">
                          {isBn ? badge.nameBn : badge.name}
                        </p>
                        <p className="text-[10px] text-zinc-500 truncate">
                          {isBn ? badge.descriptionBn : badge.description}
                        </p>
                      </div>
                    </div>

                    {unlocked ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    ) : (
                      <Lock className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between font-mono text-[10px] tabular-nums text-zinc-500">
                      <span>{unlocked ? t('Unlocked', 'অর্জিত') : t('Progress', 'অগ্রগতি')}</span>
                      <span>
                        {Math.min(current, target)}/{target} {isBn ? badge.unitLabelBn : badge.unitLabel}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                      <div
                        className={`h-full transition-all ${
                          unlocked ? 'bg-emerald-500' : 'bg-violet-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
