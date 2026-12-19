import { n as __exportAll } from "./rolldown-runtime-SbdDWaPq.js";
// src/lib/offlineQuizDb.ts
var offlineQuizDb_exports = /* @__PURE__ */ __exportAll({
	loadOfflineAttemptsForUser: () => loadOfflineAttemptsForUser,
	saveOfflineAttempt: () => saveOfflineAttempt,
	summarizeOfflineQuizStats: () => summarizeOfflineQuizStats
});
var DB_NAME = "hsc_ultimate_os_offline_db";
var DB_VERSION = 1;
var PACK_STORE = "quiz_packs";
var ATTEMPT_STORE = "quiz_attempts";
var DEFAULT_PACK_ID = "default_hsc_pack_v1";
var LEGACY_PACK_KEY = "hsc_os_offline_quiz_pack_v1";
var FALLBACK_ATTEMPTS_PREFIX = "hsc_os_offline_quiz_history_v1_";
var dbPromise = null;
function isIndexedDbSupported() {
	return typeof window !== "undefined" && typeof window.indexedDB !== "undefined";
}
function getOfflineDbEngineLabel() {
	return isIndexedDbSupported() ? "IndexedDB" : "LocalStorage";
}
function openOfflineQuizDb() {
	if (!isIndexedDbSupported()) return Promise.resolve(null);
	if (dbPromise) return dbPromise;
	dbPromise = new Promise((resolve) => {
		try {
			const request = window.indexedDB.open(DB_NAME, DB_VERSION);
			request.onupgradeneeded = () => {
				const db = request.result;
				if (!db.objectStoreNames.contains(PACK_STORE)) db.createObjectStore(PACK_STORE, { keyPath: "id" });
				if (!db.objectStoreNames.contains(ATTEMPT_STORE)) {
					const store = db.createObjectStore(ATTEMPT_STORE, { keyPath: "id" });
					store.createIndex("by_userId", "userId", { unique: false });
					store.createIndex("by_completedAt", "completedAt", { unique: false });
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
function txRequestToPromise(request) {
	return new Promise((resolve, reject) => {
		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error);
	});
}
function readLegacyAttemptsFromLocalStorage(userId) {
	try {
		const raw = window.localStorage.getItem(`${FALLBACK_ATTEMPTS_PREFIX}${userId}`);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((item) => item && typeof item.id === "string" && typeof item.subjectName === "string").map((item) => ({
			id: item.id,
			userId: item.userId || userId,
			subjectId: String(item.subjectId || "all_subjects"),
			subjectName: item.subjectName,
			mode: item.mode === "exam" ? "exam" : "practice",
			score: Number(item.score || 0),
			totalQuestions: Math.max(1, Number(item.totalQuestions || 1)),
			accuracyPct: Number(item.accuracyPct || 0),
			timeTakenSec: Number(item.timeTakenSec || 0),
			completedAt: item.completedAt || (/* @__PURE__ */ new Date()).toISOString(),
			wasOffline: Boolean(item.wasOffline),
			syncStatus: item.syncStatus === "synced" || item.syncStatus === "pending_sync" ? item.syncStatus : "local_only"
		}));
	} catch {
		return [];
	}
}
function writeFallbackAttemptsToLocalStorage(userId, attempts) {
	try {
		const pruned = attempts.slice(0, 40);
		window.localStorage.setItem(`${FALLBACK_ATTEMPTS_PREFIX}${userId}`, JSON.stringify(pruned));
	} catch {}
}
async function loadOrSeedOfflinePack(seedQuestions) {
	const db = await openOfflineQuizDb();
	if (db) try {
		const existing = await txRequestToPromise(db.transaction(PACK_STORE, "readonly").objectStore(PACK_STORE).get(DEFAULT_PACK_ID));
		if (existing && Array.isArray(existing.questions) && existing.questions.length >= seedQuestions.length) return {
			pack: existing,
			engine: "IndexedDB"
		};
		let chosenQuestions = seedQuestions;
		let cachedAt = (/* @__PURE__ */ new Date()).toISOString();
		try {
			const legacyRaw = window.localStorage.getItem(LEGACY_PACK_KEY);
			if (legacyRaw) {
				const legacyParsed = JSON.parse(legacyRaw);
				if (Array.isArray(legacyParsed.questions) && legacyParsed.questions.length >= seedQuestions.length) {
					chosenQuestions = legacyParsed.questions;
					cachedAt = legacyParsed.cachedAt || cachedAt;
				}
			}
		} catch {}
		const freshPack = {
			id: DEFAULT_PACK_ID,
			version: 1,
			cachedAt,
			questions: chosenQuestions
		};
		await txRequestToPromise(db.transaction(PACK_STORE, "readwrite").objectStore(PACK_STORE).put(freshPack));
		return {
			pack: freshPack,
			engine: "IndexedDB"
		};
	} catch {}
	try {
		const raw = window.localStorage.getItem(LEGACY_PACK_KEY);
		if (raw) {
			const parsed = JSON.parse(raw);
			if (Array.isArray(parsed.questions) && parsed.questions.length >= seedQuestions.length) return {
				pack: {
					id: DEFAULT_PACK_ID,
					version: parsed.version || 1,
					cachedAt: parsed.cachedAt || (/* @__PURE__ */ new Date()).toISOString(),
					questions: parsed.questions
				},
				engine: "LocalStorage"
			};
		}
	} catch {}
	const seeded = {
		id: DEFAULT_PACK_ID,
		version: 1,
		cachedAt: (/* @__PURE__ */ new Date()).toISOString(),
		questions: seedQuestions
	};
	try {
		window.localStorage.setItem(LEGACY_PACK_KEY, JSON.stringify(seeded));
	} catch {}
	return {
		pack: seeded,
		engine: "LocalStorage"
	};
}
async function saveOfflinePackToIndexedDb(questions) {
	const updated = {
		id: DEFAULT_PACK_ID,
		version: 1,
		cachedAt: (/* @__PURE__ */ new Date()).toISOString(),
		questions
	};
	const db = await openOfflineQuizDb();
	if (db) try {
		await txRequestToPromise(db.transaction(PACK_STORE, "readwrite").objectStore(PACK_STORE).put(updated));
		return {
			pack: updated,
			engine: "IndexedDB"
		};
	} catch {}
	try {
		window.localStorage.setItem(LEGACY_PACK_KEY, JSON.stringify(updated));
	} catch {}
	return {
		pack: updated,
		engine: "LocalStorage"
	};
}
async function loadOfflineAttemptsForUser(userId) {
	const legacy = readLegacyAttemptsFromLocalStorage(userId);
	const db = await openOfflineQuizDb();
	if (!db) return legacy.sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
	try {
		const idbItems = await txRequestToPromise(db.transaction(ATTEMPT_STORE, "readonly").objectStore(ATTEMPT_STORE).index("by_userId").getAll(userId));
		if (legacy.length > 0) {
			const existingIds = new Set(idbItems.map((i) => i.id));
			const toMigrate = legacy.filter((item) => !existingIds.has(item.id));
			if (toMigrate.length > 0) {
				const writeStore = db.transaction(ATTEMPT_STORE, "readwrite").objectStore(ATTEMPT_STORE);
				for (const item of toMigrate) writeStore.put(item);
				idbItems.push(...toMigrate);
			}
		}
		return idbItems.sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
	} catch {
		return legacy.sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
	}
}
async function saveOfflineAttempt(attempt) {
	const db = await openOfflineQuizDb();
	if (db) try {
		await txRequestToPromise(db.transaction(ATTEMPT_STORE, "readwrite").objectStore(ATTEMPT_STORE).put(attempt));
		return;
	} catch {}
	const next = [attempt, ...readLegacyAttemptsFromLocalStorage(attempt.userId).filter((a) => a.id !== attempt.id)].slice(0, 40);
	writeFallbackAttemptsToLocalStorage(attempt.userId, next);
}
async function updateOfflineAttemptSyncStatus(userId, attemptIds, syncStatus) {
	if (attemptIds.length === 0) return;
	const idSet = new Set(attemptIds);
	const db = await openOfflineQuizDb();
	if (db) try {
		const store = db.transaction(ATTEMPT_STORE, "readwrite").objectStore(ATTEMPT_STORE);
		for (const id of attemptIds) {
			const record = await txRequestToPromise(store.get(id));
			if (record) store.put({
				...record,
				syncStatus
			});
		}
		return;
	} catch {}
	writeFallbackAttemptsToLocalStorage(userId, readLegacyAttemptsFromLocalStorage(userId).map((a) => idSet.has(a.id) ? {
		...a,
		syncStatus
	} : a));
}
function summarizeOfflineQuizStats(attempts) {
	if (attempts.length === 0) return {
		totalAttempts: 0,
		totalQuestionsAnswered: 0,
		totalCorrectAnswers: 0,
		averageAccuracyPct: 0,
		bestAccuracyPct: 0,
		bestBySubject: {}
	};
	let totalQuestionsAnswered = 0;
	let totalCorrectAnswers = 0;
	let bestAccuracyPct = 0;
	let accuracySum = 0;
	const bestBySubject = {};
	for (const a of attempts) {
		totalQuestionsAnswered += a.totalQuestions;
		totalCorrectAnswers += a.score;
		accuracySum += a.accuracyPct;
		if (a.accuracyPct > bestAccuracyPct) bestAccuracyPct = a.accuracyPct;
		const prev = bestBySubject[a.subjectId];
		if (!prev || a.accuracyPct > prev.accuracyPct || a.accuracyPct === prev.accuracyPct && a.score > prev.score) bestBySubject[a.subjectId] = {
			score: a.score,
			totalQuestions: a.totalQuestions,
			accuracyPct: a.accuracyPct
		};
	}
	return {
		totalAttempts: attempts.length,
		totalQuestionsAnswered,
		totalCorrectAnswers,
		averageAccuracyPct: Math.round(accuracySum / attempts.length),
		bestAccuracyPct,
		bestBySubject
	};
}
export { saveOfflineAttempt as a, updateOfflineAttemptSyncStatus as c, offlineQuizDb_exports as i, loadOfflineAttemptsForUser as n, saveOfflinePackToIndexedDb as o, loadOrSeedOfflinePack as r, summarizeOfflineQuizStats as s, getOfflineDbEngineLabel as t };
