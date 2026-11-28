import type { FlashcardDeck, FlashcardItem, FlashcardRating } from '../types';

export const FLASHCARD_SUBJECT_PRESETS = [
  'Physics',
  'Chemistry',
  'Higher Math',
  'Biology',
  'ICT',
  'Bangla',
  'English',
  'Accounting',
  'Finance & Banking',
  'Business Management',
  'Economics',
  'Civics & History',
  'General',
] as const;

export const MAX_CARDS_PER_DECK = 150;

const DAY_MS = 24 * 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;

export function makeFlashcardId(): string {
  return `fc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function createFlashcardItem(input: {
  front: string;
  back: string;
  hint?: string;
}): FlashcardItem {
  const now = new Date().toISOString();
  return {
    id: makeFlashcardId(),
    front: input.front.trim().slice(0, 600),
    back: input.back.trim().slice(0, 1200),
    hint: (input.hint || '').trim().slice(0, 240),
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    lapses: 0,
    dueAt: now,
    lastReviewedAt: '',
    createdAt: now,
  };
}

export function isCardDue(card: FlashcardItem, nowMs = Date.now()): boolean {
  if (!card.dueAt) return true;
  const dueMs = Date.parse(card.dueAt);
  if (Number.isNaN(dueMs)) return true;
  return dueMs <= nowMs;
}

export function isCardMastered(card: FlashcardItem): boolean {
  return card.repetitions >= 3 && card.intervalDays >= 6;
}

export function getCardStatusLabel(card: FlashcardItem, nowMs = Date.now()): {
  label: string;
  tone: 'new' | 'due' | 'mastered' | 'scheduled';
} {
  if (!card.lastReviewedAt && card.repetitions === 0) {
    return { label: 'New', tone: 'new' };
  }
  if (isCardDue(card, nowMs)) {
    return { label: 'Due now', tone: 'due' };
  }
  if (isCardMastered(card)) {
    return { label: `Mastered · ${card.intervalDays}d`, tone: 'mastered' };
  }
  return {
    label: card.intervalDays > 0 ? `In ${card.intervalDays}d` : 'Learning',
    tone: 'scheduled',
  };
}

/**
 * SM-2 Spaced-Repetition update for a single card review.
 * - again: resets streak, increments lapses, schedules 1 minute later (for same-session re-queue)
 * - hard: conservative step, lowers ease factor slightly
 * - good: standard SM-2 progression (1d -> 6d -> interval * easeFactor)
 * - easy: accelerated progression + ease boost
 */
export function applySm2Review(
  card: FlashcardItem,
  rating: FlashcardRating,
  nowMs = Date.now()
): FlashcardItem {
  const prevReps = Math.max(0, Math.round(card.repetitions || 0));
  const prevInterval = Math.max(0, Math.round(card.intervalDays || 0));
  const prevEase = Number.isFinite(card.easeFactor) ? Math.max(1.3, card.easeFactor) : 2.5;
  const prevLapses = Math.max(0, Math.round(card.lapses || 0));
  const nowIso = new Date(nowMs).toISOString();

  let nextReps = prevReps;
  let nextInterval = prevInterval;
  let nextEase = prevEase;
  let nextLapses = prevLapses;
  let nextDueMs = nowMs;

  if (rating === 'again') {
    nextReps = 0;
    nextInterval = 0;
    nextEase = Math.max(1.3, Number((prevEase - 0.2).toFixed(2)));
    nextLapses = prevLapses + 1;
    nextDueMs = nowMs + MINUTE_MS;
  } else if (rating === 'hard') {
    if (prevReps === 0) {
      nextInterval = 1;
      nextReps = 1;
    } else if (prevReps === 1) {
      nextInterval = 3;
      nextReps = 2;
    } else {
      nextInterval = Math.max(1, Math.round(prevInterval * 1.2));
      nextReps = prevReps + 1;
    }
    nextEase = Math.max(1.3, Number((prevEase - 0.15).toFixed(2)));
    nextDueMs = nowMs + nextInterval * DAY_MS;
  } else if (rating === 'good') {
    if (prevReps === 0) {
      nextInterval = 1;
      nextReps = 1;
    } else if (prevReps === 1) {
      nextInterval = 6;
      nextReps = 2;
    } else {
      nextInterval = Math.max(2, Math.round(prevInterval * prevEase));
      nextReps = prevReps + 1;
    }
    nextDueMs = nowMs + nextInterval * DAY_MS;
  } else {
    // easy
    if (prevReps === 0) {
      nextInterval = 4;
      nextReps = 1;
    } else if (prevReps === 1) {
      nextInterval = 10;
      nextReps = 2;
    } else {
      nextInterval = Math.max(3, Math.round(prevInterval * prevEase * 1.3));
      nextReps = prevReps + 1;
    }
    nextEase = Math.min(3.2, Number((prevEase + 0.15).toFixed(2)));
    nextDueMs = nowMs + nextInterval * DAY_MS;
  }

  return {
    ...card,
    repetitions: nextReps,
    intervalDays: nextInterval,
    easeFactor: nextEase,
    lapses: nextLapses,
    dueAt: new Date(nextDueMs).toISOString(),
    lastReviewedAt: nowIso,
  };
}

export function previewNextIntervalLabel(card: FlashcardItem, rating: FlashcardRating): string {
  if (rating === 'again') return '1m';
  const next = applySm2Review(card, rating);
  if (next.intervalDays <= 0) return '1m';
  if (next.intervalDays === 1) return '1d';
  if (next.intervalDays >= 30) {
    const months = Math.round(next.intervalDays / 30);
    return `${months}mo`;
  }
  return `${next.intervalDays}d`;
}

export function resetCardProgress(card: FlashcardItem): FlashcardItem {
  return {
    ...card,
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    lapses: 0,
    dueAt: new Date().toISOString(),
    lastReviewedAt: '',
  };
}

export function getDeckStats(deck: FlashcardDeck, nowMs = Date.now()): {
  total: number;
  due: number;
  mastered: number;
  newCount: number;
  masteryPercent: number;
} {
  const total = deck.cards.length;
  let due = 0;
  let mastered = 0;
  let newCount = 0;

  for (const card of deck.cards) {
    if (isCardDue(card, nowMs)) due += 1;
    if (isCardMastered(card)) mastered += 1;
    if (!card.lastReviewedAt && card.repetitions === 0) newCount += 1;
  }

  const masteryPercent = total > 0 ? Math.round((mastered / total) * 100) : 0;
  return { total, due, mastered, newCount, masteryPercent };
}

export function formatNextDueCountdown(deck: FlashcardDeck, nowMs = Date.now()): string {
  let earliest = Number.POSITIVE_INFINITY;
  for (const card of deck.cards) {
    const t = Date.parse(card.dueAt);
    if (!Number.isNaN(t) && t < earliest) {
      earliest = t;
    }
  }
  if (!Number.isFinite(earliest)) return 'All caught up';
  const diffMs = earliest - nowMs;
  if (diffMs <= 0) return 'Due now';
  const mins = Math.round(diffMs / MINUTE_MS);
  if (mins < 60) return `Next due in ${Math.max(1, mins)}m`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `Next due in ${hrs}h`;
  const days = Math.round(hrs / 24);
  return `Next due in ${days}d`;
}

export function parseBulkFlashcards(raw: string): Array<{ front: string; back: string; hint: string }> {
  const lines = raw.split(/\r?\n/);
  const parsed: Array<{ front: string; back: string; hint: string }> = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    let parts: string[] = [];
    if (trimmed.includes('::')) {
      parts = trimmed.split('::');
    } else if (trimmed.includes('|')) {
      parts = trimmed.split('|');
    } else if (trimmed.includes('\t')) {
      parts = trimmed.split('\t');
    } else {
      continue;
    }
    const front = (parts[0] || '').trim().slice(0, 600);
    const back = (parts[1] || '').trim().slice(0, 1200);
    const hint = (parts[2] || '').trim().slice(0, 240);
    if (front && back) {
      parsed.push({ front, back, hint });
    }
  }
  return parsed;
}
