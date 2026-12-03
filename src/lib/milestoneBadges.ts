import type { MockTestScore, StudyStreak } from '../types';

export type MilestoneCategory = 'mock' | 'streak';
export type MilestoneIconKey = 'shield' | 'zap' | 'trophy' | 'target' | 'flame' | 'star' | 'crown' | 'award';

export interface MilestoneBadge {
  id: string;
  category: MilestoneCategory;
  name: string;
  nameBn: string;
  shortLabel: string;
  shortLabelBn: string;
  description: string;
  descriptionBn: string;
  threshold: number;
  unitLabel: string;
  unitLabelBn: string;
  priority: number;
  icon: MilestoneIconKey;
  pillClass: string;
  cardClass: string;
}

export interface StudentMilestoneProgress {
  badge: MilestoneBadge;
  unlocked: boolean;
  current: number;
  target: number;
  pct: number;
}

export interface StudentMilestoneSummary {
  uid: string;
  currentStreak: number;
  longestStreak: number;
  effectiveStreak: number;
  totalMockTests: number;
  subjectsCompleted: number;
  bestAccuracy: number;
  earned: MilestoneBadge[];
  progress: StudentMilestoneProgress[];
}

export const ACADEMIC_MILESTONE_BADGES: MilestoneBadge[] = [
  {
    id: 'streak_30',
    category: 'streak',
    name: '30-Day Titan',
    nameBn: '৩০-দিন টাইটান',
    shortLabel: '30d Titan',
    shortLabelBn: '৩০দিন',
    description: 'Maintain a 30-day daily study streak.',
    descriptionBn: 'টানা ৩০ দিন দৈনিক স্টাডি স্ট্রিক বজায় রাখুন।',
    threshold: 30,
    unitLabel: 'days',
    unitLabelBn: 'দিন',
    priority: 100,
    icon: 'crown',
    pillClass: 'bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/30',
    cardClass: 'border-fuchsia-500/40 bg-fuchsia-500/10',
  },
  {
    id: 'streak_14',
    category: 'streak',
    name: '14-Day Legend',
    nameBn: '১৪-দিন লিজেন্ড',
    shortLabel: '14d Legend',
    shortLabelBn: '১৪দিন',
    description: 'Maintain a 14-day daily study streak.',
    descriptionBn: 'টানা ১৪ দিন দৈনিক স্টাডি স্ট্রিক বজায় রাখুন।',
    threshold: 14,
    unitLabel: 'days',
    unitLabelBn: 'দিন',
    priority: 85,
    icon: 'star',
    pillClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
    cardClass: 'border-rose-500/40 bg-rose-500/10',
  },
  {
    id: 'streak_7',
    category: 'streak',
    name: '7-Day Warrior',
    nameBn: '৭-দিন ওয়ারিয়র',
    shortLabel: '7d Warrior',
    shortLabelBn: '৭দিন',
    description: 'Maintain a full 7-day study streak.',
    descriptionBn: 'সপ্তাহজুড়ে ৭ দিন দৈনিক স্টাডি স্ট্রিক ধরে রাখুন।',
    threshold: 7,
    unitLabel: 'days',
    unitLabelBn: 'দিন',
    priority: 70,
    icon: 'flame',
    pillClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    cardClass: 'border-amber-500/40 bg-amber-500/10',
  },
  {
    id: 'streak_3',
    category: 'streak',
    name: '3-Day Spark',
    nameBn: '৩-দিন স্পার্ক',
    shortLabel: '3d Spark',
    shortLabelBn: '৩দিন',
    description: 'Reach a 3-day consecutive study streak.',
    descriptionBn: 'টানা ৩ দিন দৈনিক স্টাডি চেক-ইন সম্পন্ন করুন।',
    threshold: 3,
    unitLabel: 'days',
    unitLabelBn: 'দিন',
    priority: 50,
    icon: 'flame',
    pillClass: 'bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30',
    cardClass: 'border-orange-500/40 bg-orange-500/10',
  },
  {
    id: 'mock_15',
    category: 'mock',
    name: 'Mock Master',
    nameBn: 'মক মাস্টার',
    shortLabel: '15+ Mocks',
    shortLabelBn: '১৫+ মক',
    description: 'Complete 15 timed HSC Pro mock tests.',
    descriptionBn: 'মোট ১৫টি টাইমড HSC প্রো মক টেস্ট সম্পন্ন করুন।',
    threshold: 15,
    unitLabel: 'tests',
    unitLabelBn: 'টেস্ট',
    priority: 95,
    icon: 'trophy',
    pillClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    cardClass: 'border-amber-500/40 bg-amber-500/10',
  },
  {
    id: 'mock_90',
    category: 'mock',
    name: '90% Sharpshooter',
    nameBn: '৯০% শার্পশুটার',
    shortLabel: '90%+ Ace',
    shortLabelBn: '৯০%+ স্কোর',
    description: 'Score 90% or higher accuracy in any mock test.',
    descriptionBn: 'যেকোনো মক টেস্টে ৯০% বা তার বেশি সঠিকতা অর্জন করুন।',
    threshold: 90,
    unitLabel: '% acc',
    unitLabelBn: '% সঠিক',
    priority: 90,
    icon: 'target',
    pillClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    cardClass: 'border-emerald-500/40 bg-emerald-500/10',
  },
  {
    id: 'mock_5',
    category: 'mock',
    name: 'Quiz Challenger',
    nameBn: 'কুইজ চ্যালেঞ্জার',
    shortLabel: '5+ Mocks',
    shortLabelBn: '৫+ মক',
    description: 'Complete 5 timed HSC Pro mock tests.',
    descriptionBn: 'মোট ৫টি টাইমড HSC প্রো মক টেস্ট সম্পন্ন করুন।',
    threshold: 5,
    unitLabel: 'tests',
    unitLabelBn: 'টেস্ট',
    priority: 65,
    icon: 'zap',
    pillClass: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
    cardClass: 'border-violet-500/40 bg-violet-500/10',
  },
  {
    id: 'mock_1',
    category: 'mock',
    name: 'First Mock',
    nameBn: 'প্রথম মক',
    shortLabel: '1st Mock',
    shortLabelBn: '১ম মক',
    description: 'Complete your first timed HSC mock test.',
    descriptionBn: 'আপনার প্রথম টাইমড HSC মক টেস্ট সম্পন্ন করুন।',
    threshold: 1,
    unitLabel: 'test',
    unitLabelBn: 'টেস্ট',
    priority: 40,
    icon: 'shield',
    pillClass: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
    cardClass: 'border-sky-500/40 bg-sky-500/10',
  },
];

export function computeStudentMilestones(
  uid: string,
  streaks: StudyStreak[],
  mockScores: MockTestScore[]
): StudentMilestoneSummary {
  const streakRow = streaks.find((s) => s.uid === uid);
  const userMocks = mockScores.filter((m) => m.user_id === uid);

  const currentStreak = streakRow?.current_streak || 0;
  const longestStreak = streakRow?.longest_streak || 0;
  const effectiveStreak = Math.max(currentStreak, longestStreak);

  const totalMockTests = userMocks.reduce((sum, item) => sum + (item.attempts || 0), 0);
  const subjectsCompleted = userMocks.length;
  const bestAccuracy = userMocks.reduce(
    (best, item) => Math.max(best, item.accuracy_pct || 0),
    0
  );

  const progress: StudentMilestoneProgress[] = ACADEMIC_MILESTONE_BADGES.map((badge) => {
    let current = 0;
    if (badge.category === 'streak') {
      current = effectiveStreak;
    } else if (badge.id === 'mock_90') {
      current = bestAccuracy;
    } else {
      current = totalMockTests;
    }
    const unlocked = current >= badge.threshold;
    const pct = Math.min(100, Math.round((current / badge.threshold) * 100));
    return {
      badge,
      unlocked,
      current,
      target: badge.threshold,
      pct,
    };
  });

  const earned = progress
    .filter((item) => item.unlocked)
    .map((item) => item.badge)
    .sort((a, b) => b.priority - a.priority);

  return {
    uid,
    currentStreak,
    longestStreak,
    effectiveStreak,
    totalMockTests,
    subjectsCompleted,
    bestAccuracy,
    earned,
    progress,
  };
}

export function buildMilestoneMap(
  streaks: StudyStreak[],
  mockScores: MockTestScore[]
): Map<string, MilestoneBadge[]> {
  const uids = new Set<string>();
  for (const s of streaks) uids.add(s.uid);
  for (const m of mockScores) uids.add(m.user_id);

  const map = new Map<string, MilestoneBadge[]>();
  for (const uid of uids) {
    map.set(uid, computeStudentMilestones(uid, streaks, mockScores).earned);
  }
  return map;
}
