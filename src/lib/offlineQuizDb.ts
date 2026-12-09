import type { MockTestQuestion } from '../data/hscMockTestBank';

const DB_NAME = 'hsc_ultimate_os_offline_db';
const DB_VERSION = 1;
const PACK_STORE = 'quiz_packs';
const ATTEMPT_STORE = 'quiz_attempts';
const DEFAULT_PACK_ID = 'default_hsc_pack_v1';

const LEGACY_PACK_KEY = 'hsc_os_offline_quiz_pack_v1';
const FALLBACK_ATTEMPTS_PREFIX = 'hsc_os_offline_quiz_history_v1_';

export interface OfflinePackStore {
  id: string;
  version: number;
  cachedAt: string;
  questions: MockTestQuestion[];
}

export interface OfflineQuizAttempt {
  id: string;
  userId: string;
  subjectId: string;
  subjectName: string;
  mode: 'practice' | 'exam';
  score: number;
  totalQuestions: number;
  accuracyPct: number;
  timeTakenSec: number;
  completedAt: string;
  wasOffline: boolean;
  syncStatus: 'local_only' | 'pending_sync' | 'synced';
}

export interface OfflineQuizStats {
  totalAttempts: number;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  averageAccuracyPct: number;
  bestAccuracyPct: number;
  bestBySubject: Record<string, { score: number; totalQuestions: number; accuracyPct: number }>;
}

let dbPromise: Promise<IDBDatabase | null> | null = null;

function isIndexedDbSupported(): boolean {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

export function getOfflineDbEngineLabel(): 'IndexedDB' | 'LocalStorage' {
  return isIndexedDbSupported() ? 'IndexedDB' : 'LocalStorage';
}

function openOfflineQuizDb(): Promise<IDBDatabase | null> {
  if (!isIndexedDbSupported()) {
    return Promise.resolve(null);
  }
  if (dbPromise) {
    return dbPromise;
  }

  dbPromise = new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(PACK_STORE)) {
          db.createObjectStore(PACK_STORE, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(ATTEMPT_STORE)) {
          const store = db.createObjectStore(ATTEMPT_STORE, { keyPath: 'id' });
          store.createIndex('by_userId', 'userId', { unique: false });
          store.createIndex('by_completedAt', 'completedAt', { unique: false });
        }
      };

      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => {
          db.close();
          dbPromise = null;
        };
        resolve(db);
      };

      request.onerror = () => {
        dbPromise = null;
        resolve(null);
      };

      request.onblocked = () => {
        resolve(null);
      };
    } catch {
      dbPromise = null;
      resolve(null);
    }
  });

  return dbPromise;
}

function txRequestToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function readLegacyAttemptsFromLocalStorage(userId: string): OfflineQuizAttempt[] {
  try {
    const raw = window.localStorage.getItem(`${FALLBACK_ATTEMPTS_PREFIX}${userId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<Partial<OfflineQuizAttempt>>;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item.id === 'string' && typeof item.subjectName === 'string')
      .map((item) => ({
        id: item.id!,
        userId: item.userId || userId,
        subjectId: String(item.subjectId || 'all_subjects'),
        subjectName: item.subjectName!,
        mode: item.mode === 'exam' ? 'exam' : 'practice',
        score: Number(item.score || 0),
        totalQuestions: Math.max(1, Number(item.totalQuestions || 1)),
        accuracyPct: Number(item.accuracyPct || 0),
        timeTakenSec: Number(item.timeTakenSec || 0),
        completedAt: item.completedAt || new Date().toISOString(),
        wasOffline: Boolean(item.wasOffline),
        syncStatus:
          item.syncStatus === 'synced' || item.syncStatus === 'pending_sync'
            ? item.syncStatus
            : 'local_only',
      }));
  } catch {
    return [];
  }
}

function writeFallbackAttemptsToLocalStorage(userId: string, attempts: OfflineQuizAttempt[]): void {
  try {
    const pruned = attempts.slice(0, 40);
    window.localStorage.setItem(`${FALLBACK_ATTEMPTS_PREFIX}${userId}`, JSON.stringify(pruned));
  } catch {
    // Ignore quota errors cleanly
  }
}

export async function loadOrSeedOfflinePack(
  seedQuestions: MockTestQuestion[]
): Promise<{ pack: OfflinePackStore; engine: 'IndexedDB' | 'LocalStorage' }> {
  const db = await openOfflineQuizDb();
  if (db) {
    try {
      const tx = db.transaction(PACK_STORE, 'readonly');
      const store = tx.objectStore(PACK_STORE);
      const existing = (await txRequestToPromise(store.get(DEFAULT_PACK_ID))) as
        | OfflinePackStore
        | undefined;
      if (existing && Array.isArray(existing.questions) && existing.questions.length >= seedQuestions.length) {
        return { pack: existing, engine: 'IndexedDB' };
      }

      // Check legacy localStorage pack if present and larger/valid
      let chosenQuestions = seedQuestions;
      let cachedAt = new Date().toISOString();
      try {
        const legacyRaw = window.localStorage.getItem(LEGACY_PACK_KEY);
        if (legacyRaw) {
          const legacyParsed = JSON.parse(legacyRaw) as Partial<OfflinePackStore>;
          if (
            Array.isArray(legacyParsed.questions) &&
            legacyParsed.questions.length >= seedQuestions.length
          ) {
            chosenQuestions = legacyParsed.questions;
            cachedAt = legacyParsed.cachedAt || cachedAt;
          }
        }
      } catch {
        // Ignore legacy parse error
      }

      const freshPack: OfflinePackStore = {
        id: DEFAULT_PACK_ID,
        version: 1,
        cachedAt,
        questions: chosenQuestions,
      };
      const writeTx = db.transaction(PACK_STORE, 'readwrite');
      await txRequestToPromise(writeTx.objectStore(PACK_STORE).put(freshPack));
      return { pack: freshPack, engine: 'IndexedDB' };
    } catch {
      // Fall through to localStorage fallback
    }
  }

  // Fallback path when IndexedDB is unavailable
  try {
    const raw = window.localStorage.getItem(LEGACY_PACK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<OfflinePackStore>;
      if (Array.isArray(parsed.questions) && parsed.questions.length >= seedQuestions.length) {
        return {
          pack: {
            id: DEFAULT_PACK_ID,
            version: parsed.version || 1,
            cachedAt: parsed.cachedAt || new Date().toISOString(),
            questions: parsed.questions,
          },
          engine: 'LocalStorage',
        };
      }
    }
  } catch {
    // Ignore storage error
  }

  const seeded: OfflinePackStore = {
    id: DEFAULT_PACK_ID,
    version: 1,
    cachedAt: new Date().toISOString(),
    questions: seedQuestions,
  };
  try {
    window.localStorage.setItem(LEGACY_PACK_KEY, JSON.stringify(seeded));
  } catch {
    // Ignore quota errors
  }
  return { pack: seeded, engine: 'LocalStorage' };
}

export async function saveOfflinePackToIndexedDb(
  questions: MockTestQuestion[]
): Promise<{ pack: OfflinePackStore; engine: 'IndexedDB' | 'LocalStorage' }> {
  const updated: OfflinePackStore = {
    id: DEFAULT_PACK_ID,
    version: 1,
    cachedAt: new Date().toISOString(),
    questions,
  };

  const db = await openOfflineQuizDb();
  if (db) {
    try {
      const tx = db.transaction(PACK_STORE, 'readwrite');
      await txRequestToPromise(tx.objectStore(PACK_STORE).put(updated));
      return { pack: updated, engine: 'IndexedDB' };
    } catch {
      // Fallback below
    }
  }

  try {
    window.localStorage.setItem(LEGACY_PACK_KEY, JSON.stringify(updated));
  } catch {
    // Ignore quota error
  }
  return { pack: updated, engine: 'LocalStorage' };
}

export async function loadOfflineAttemptsForUser(userId: string): Promise<OfflineQuizAttempt[]> {
  const legacy = readLegacyAttemptsFromLocalStorage(userId);
  const db = await openOfflineQuizDb();
  if (!db) {
    return legacy.sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
  }

  try {
    const tx = db.transaction(ATTEMPT_STORE, 'readonly');
    const index = tx.objectStore(ATTEMPT_STORE).index('by_userId');
    const idbItems = (await txRequestToPromise(index.getAll(userId))) as OfflineQuizAttempt[];

    // Migrate any missing legacy localStorage records into IndexedDB
    if (legacy.length > 0) {
      const existingIds = new Set(idbItems.map((i) => i.id));
      const toMigrate = legacy.filter((item) => !existingIds.has(item.id));
      if (toMigrate.length > 0) {
        const writeTx = db.transaction(ATTEMPT_STORE, 'readwrite');
        const writeStore = writeTx.objectStore(ATTEMPT_STORE);
        for (const item of toMigrate) {
          writeStore.put(item);
        }
        idbItems.push(...toMigrate);
      }
    }

    return idbItems.sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
  } catch {
    return legacy.sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
  }
}

export async function saveOfflineAttempt(attempt: OfflineQuizAttempt): Promise<void> {
  const db = await openOfflineQuizDb();
  if (db) {
    try {
      const tx = db.transaction(ATTEMPT_STORE, 'readwrite');
      await txRequestToPromise(tx.objectStore(ATTEMPT_STORE).put(attempt));
      return;
    } catch {
      // Fallback below
    }
  }

  const current = readLegacyAttemptsFromLocalStorage(attempt.userId);
  const next = [attempt, ...current.filter((a) => a.id !== attempt.id)].slice(0, 40);
  writeFallbackAttemptsToLocalStorage(attempt.userId, next);
}

export async function updateOfflineAttemptSyncStatus(
  userId: string,
  attemptIds: string[],
  syncStatus: OfflineQuizAttempt['syncStatus']
): Promise<void> {
  if (attemptIds.length === 0) return;
  const idSet = new Set(attemptIds);

  const db = await openOfflineQuizDb();
  if (db) {
    try {
      const tx = db.transaction(ATTEMPT_STORE, 'readwrite');
      const store = tx.objectStore(ATTEMPT_STORE);
      for (const id of attemptIds) {
        const record = (await txRequestToPromise(store.get(id))) as OfflineQuizAttempt | undefined;
        if (record) {
          store.put({ ...record, syncStatus });
        }
      }
      return;
    } catch {
      // Fallback below
    }
  }

  const current = readLegacyAttemptsFromLocalStorage(userId);
  const updated = current.map((a) => (idSet.has(a.id) ? { ...a, syncStatus } : a));
  writeFallbackAttemptsToLocalStorage(userId, updated);
}

export function summarizeOfflineQuizStats(attempts: OfflineQuizAttempt[]): OfflineQuizStats {
  if (attempts.length === 0) {
    return {
      totalAttempts: 0,
      totalQuestionsAnswered: 0,
      totalCorrectAnswers: 0,
      averageAccuracyPct: 0,
      bestAccuracyPct: 0,
      bestBySubject: {},
    };
  }

  let totalQuestionsAnswered = 0;
  let totalCorrectAnswers = 0;
  let bestAccuracyPct = 0;
  let accuracySum = 0;
  const bestBySubject: OfflineQuizStats['bestBySubject'] = {};

  for (const a of attempts) {
    totalQuestionsAnswered += a.totalQuestions;
    totalCorrectAnswers += a.score;
    accuracySum += a.accuracyPct;
    if (a.accuracyPct > bestAccuracyPct) {
      bestAccuracyPct = a.accuracyPct;
    }
    const prev = bestBySubject[a.subjectId];
    if (
      !prev ||
      a.accuracyPct > prev.accuracyPct ||
      (a.accuracyPct === prev.accuracyPct && a.score > prev.score)
    ) {
      bestBySubject[a.subjectId] = {
        score: a.score,
        totalQuestions: a.totalQuestions,
        accuracyPct: a.accuracyPct,
      };
    }
  }

  return {
    totalAttempts: attempts.length,
    totalQuestionsAnswered,
    totalCorrectAnswers,
    averageAccuracyPct: Math.round(accuracySum / attempts.length),
    bestAccuracyPct,
    bestBySubject,
  };
}
