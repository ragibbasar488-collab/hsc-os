import { Flame, Medal, Trophy } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { buildMilestoneMap } from '../lib/milestoneBadges';
import { subscribeToMockTestScores, subscribeToStudyStreaks } from '../lib/store';
import type { MockTestScore, StudyStreak, User } from '../types';
import { Avatar } from './Avatar';
import { MilestoneBadgePills } from './MilestoneBadgePills';

interface StreakLeaderboardProps {
  currentUser: User;
  appLang?: AppLanguage;
  /** Optional externally managed streak list to avoid duplicate Firestore listeners */
  streaks?: StudyStreak[];
  /** Optional externally managed mock scores list for milestone badges */
  mockScores?: MockTestScore[];
  loading?: boolean;
}

export function StreakLeaderboard({
  currentUser,
  appLang = 'en',
  streaks: externalStreaks,
  mockScores: externalMockScores,
  loading: externalLoading,
}: StreakLeaderboardProps) {
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);
  const shouldReduceMotion = useReducedMotion();
  const [internalStreaks, setInternalStreaks] = useState<StudyStreak[]>([]);
  const [internalMockScores, setInternalMockScores] = useState<MockTestScore[]>([]);
  const [internalLoading, setInternalLoading] = useState(externalStreaks === undefined);

  useEffect(() => {
    if (externalStreaks !== undefined) {
      setInternalLoading(false);
      return;
    }
    setInternalLoading(true);
    const unsub = subscribeToStudyStreaks(
      (list) => {
        setInternalStreaks(list);
        setInternalLoading(false);
      },
      () => {
        setInternalLoading(false);
      }
    );
    return () => unsub();
  }, [externalStreaks]);

  useEffect(() => {
    if (externalMockScores !== undefined) return;
    const unsub = subscribeToMockTestScores(
      (list) => setInternalMockScores(list),
      () => {}
    );
    return () => unsub();
  }, [externalMockScores]);

  const allStreaks = externalStreaks ?? internalStreaks;
  const allMockScores = externalMockScores ?? internalMockScores;
  const isLoading = externalLoading ?? internalLoading;

  const milestoneMap = useMemo(
    () => buildMilestoneMap(allStreaks, allMockScores),
    [allStreaks, allMockScores]
  );

  const rankedStreaks = useMemo(() => {
    return [...allStreaks].sort(
      (a, b) =>
        b.current_streak - a.current_streak ||
        b.longest_streak - a.longest_streak ||
        b.total_points - a.total_points
    );
  }, [allStreaks]);

  const topTen = useMemo(() => rankedStreaks.slice(0, 10), [rankedStreaks]);

  const myRankIndex = useMemo(
    () => rankedStreaks.findIndex((row) => row.uid === currentUser.id),
    [rankedStreaks, currentUser.id]
  );
  const myOutsideTopTen = myRankIndex >= 10 ? rankedStreaks[myRankIndex] : null;

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
      <div className="px-4 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Trophy className="h-4 w-4 text-amber-500 shrink-0" />
          <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
            {t('Streak Leaderboard — Top 10', 'স্ট্রিক লিডারবোর্ড — সেরা ১০')}
          </h3>
        </div>
        <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
          {t(
            `Showing top ${Math.min(10, topTen.length)} of ${rankedStreaks.length} learners`,
            `${rankedStreaks.length} শিক্ষার্থীর মধ্যে সেরা ${Math.min(10, topTen.length)} জন`
          )}
        </span>
      </div>

      {isLoading ? (
        <p className="p-6 text-center text-xs text-zinc-500">
          {t('Loading streak leaderboard...', 'স্ট্রিক লিডারবোর্ড লোড হচ্ছে...')}
        </p>
      ) : topTen.length === 0 ? (
        <p className="p-6 text-center text-xs text-zinc-500">
          {t(
            'Tap Daily Check-In to claim the #1 streak spot for your batch!',
            'ব্যাচের প্রথম স্থান দখল করতে আজই দৈনিক চেক-ইন করুন!'
          )}
        </p>
      ) : (
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {topTen.map((row, idx) => {
            const isMe = row.uid === currentUser.id;
            const badges = milestoneMap.get(row.uid) || [];
            const rankBadgeColor =
              idx === 0
                ? 'text-amber-500'
                : idx === 1
                  ? 'text-slate-400'
                  : idx === 2
                    ? 'text-amber-700 dark:text-amber-600'
                    : 'text-zinc-500';

            return (
              <motion.div
                key={row.uid}
                layout={!shouldReduceMotion}
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className={`px-4 py-2.5 flex items-center justify-between gap-3 ${
                  isMe ? 'bg-violet-50/70 dark:bg-violet-950/25' : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-6 flex items-center justify-center font-mono text-xs font-bold tabular-nums shrink-0 ${rankBadgeColor}`}
                    aria-label={`Rank ${idx + 1}`}
                  >
                    {idx < 3 ? <Medal className="h-4 w-4" /> : `#${idx + 1}`}
                  </span>
                  <Avatar name={row.user_name} src={row.user_avatar} size="xs" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                        {row.user_name}
                        {isMe && (
                          <span className="ml-1.5 text-[10px] font-bold text-violet-600 dark:text-violet-400">
                            {t('(You)', '(আপনি)')}
                          </span>
                        )}
                      </p>
                      <MilestoneBadgePills badges={badges} appLang={appLang} maxVisible={2} />
                    </div>
                    <p className="text-[10px] text-zinc-500 truncate mt-0.5">
                      {row.user_section || 'HSC Student'} · {t('Best', 'সর্বোচ্চ')} {row.longest_streak}d
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs tabular-nums shrink-0">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/10 px-2 py-1 font-bold text-amber-600 dark:text-amber-400">
                    <Flame className="h-3.5 w-3.5" />
                    <span className="inline-flex items-center gap-1 overflow-hidden">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={row.current_streak}
                          initial={
                            shouldReduceMotion ? { opacity: 0 } : { y: 8, opacity: 0, scale: 0.88 }
                          }
                          animate={{ y: 0, opacity: 1, scale: 1 }}
                          exit={
                            shouldReduceMotion ? { opacity: 0 } : { y: -8, opacity: 0, scale: 0.88 }
                          }
                          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                          className="inline-block tabular-nums"
                        >
                          {row.current_streak}
                        </motion.span>
                      </AnimatePresence>
                      <span>{row.current_streak === 1 ? t('day', 'দিন') : t('days', 'দিন')}</span>
                    </span>
                  </span>
                  <span className="hidden sm:inline text-zinc-500 text-[11px]">
                    {row.total_points} pts
                  </span>
                </div>
              </motion.div>
            );
          })}

          {myOutsideTopTen && (
            <div className="px-4 py-2.5 bg-violet-50/80 dark:bg-violet-950/30 flex items-center justify-between gap-3 border-t-2 border-violet-200 dark:border-violet-800">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-6 text-center font-mono text-xs font-bold text-violet-600 dark:text-violet-400 tabular-nums shrink-0">
                  #{myRankIndex + 1}
                </span>
                <Avatar name={myOutsideTopTen.user_name} src={myOutsideTopTen.user_avatar} size="xs" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                      {myOutsideTopTen.user_name}{' '}
                      <span className="text-[10px] font-bold text-violet-600 dark:text-violet-400">
                        {t('(Your Rank)', '(আপনার অবস্থান)')}
                      </span>
                    </p>
                    <MilestoneBadgePills
                      badges={milestoneMap.get(myOutsideTopTen.uid) || []}
                      appLang={appLang}
                      maxVisible={2}
                    />
                  </div>
                  <p className="text-[10px] text-zinc-500 truncate mt-0.5">
                    {myOutsideTopTen.user_section || 'HSC Student'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs tabular-nums shrink-0">
                <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/10 px-2 py-1 font-bold text-amber-600 dark:text-amber-400">
                  <Flame className="h-3.5 w-3.5" />
                  <span>
                    {myOutsideTopTen.current_streak}{' '}
                    {myOutsideTopTen.current_streak === 1 ? t('day', 'দিন') : t('days', 'দিন')}
                  </span>
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
