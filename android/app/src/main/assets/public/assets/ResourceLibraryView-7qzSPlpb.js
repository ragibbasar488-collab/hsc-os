const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/jspdf.es.min-ux_yNMw-.js","assets/rolldown-runtime-SbdDWaPq.js","assets/vendor-firebase-CjferwRg.js","assets/preload-helper-BhofnfyO.js"])))=>i.map(i=>d[i]);
import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { B as Search, C as Timer, Ct as LoaderCircle, Et as Lightbulb, Ht as Gamepad2, In as Bookmark, J as Plus, Jt as FileText, Kn as Award, M as Shuffle, On as Check, Ot as Layers, Pt as Heart, Rn as BookOpen, Rt as Globe, S as Trash2, Sn as CircleCheck, U as RotateCcw, Ut as FlaskConical, Wt as Flame, Xn as ArrowRight, Zn as ArrowLeft, bn as CircleQuestionMark, bt as Lock, c as VolumeX, cn as Cpu, en as Eye, er as require_react, in as Download, it as Paperclip, j as Sigma, k as Sparkles, l as Volume2, lt as Microscope, n as Youtube, nn as ExternalLink, nt as PenLine, qn as Atom, qt as FileUp, r as X, sn as Crown, t as Zap, wt as ListPlus, y as Trophy, yn as CircleX, zn as BookOpenCheck } from "./vendor-icons-C6qVTjxy.js";
import { l as FOCUS_RESOURCE_KIND_KEY, v as HSC_PRACTICAL_PDFS, y as HSC_CURATED_PDF_PACKS } from "./AuthenticatedApp-Di2xbwlM.js";
import { A as validateSafeExternalUrl, S as formatRelativeTime, checkinStudyStreak, createFlashcardDeck, deleteFlashcardDeck, subscribeToSharedResourceDocuments, subscribeToUserFlashcardDecks, toggleResourceBookmark, updateFlashcardDeck, x as formatFileSize } from "./store-Bcuag_c5.js";
import { n as tLabel, y as generateFlashcardsFromPdf } from "./i18n-c7EZ4Py2.js";
import { a as isInlinePreviewableFile, i as getFileTypeBadge, n as downloadCloudMedia } from "./media-CcNjVRcq.js";
import { t as FilePreviewModal } from "./FilePreviewModal-P0q9D4z-.js";
import { t as require_jsx_runtime } from "./vendor-react-Z2ZykQbU.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
import { t as VoiceSearchButton } from "./VoiceSearchButton-D6EFozv9.js";
// src/lib/flashcards.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var FLASHCARD_SUBJECT_PRESETS = [
	"Physics",
	"Chemistry",
	"Higher Math",
	"Biology",
	"ICT",
	"Bangla",
	"English",
	"Accounting",
	"Finance & Banking",
	"Business Management",
	"Economics",
	"Civics & History",
	"General"
];
var DAY_MS = 864e5;
var MINUTE_MS = 6e4;
function makeFlashcardId() {
	return `fc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
function createFlashcardItem(input) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	return {
		id: makeFlashcardId(),
		front: input.front.trim().slice(0, 600),
		back: input.back.trim().slice(0, 1200),
		hint: (input.hint || "").trim().slice(0, 240),
		repetitions: 0,
		intervalDays: 0,
		easeFactor: 2.5,
		lapses: 0,
		dueAt: now,
		lastReviewedAt: "",
		createdAt: now
	};
}
function isCardDue(card, nowMs = Date.now()) {
	if (!card.dueAt) return true;
	const dueMs = Date.parse(card.dueAt);
	if (Number.isNaN(dueMs)) return true;
	return dueMs <= nowMs;
}
function isCardMastered(card) {
	return card.repetitions >= 3 && card.intervalDays >= 6;
}
function getCardStatusLabel(card, nowMs = Date.now()) {
	if (!card.lastReviewedAt && card.repetitions === 0) return {
		label: "New",
		tone: "new"
	};
	if (isCardDue(card, nowMs)) return {
		label: "Due now",
		tone: "due"
	};
	if (isCardMastered(card)) return {
		label: `Mastered · ${card.intervalDays}d`,
		tone: "mastered"
	};
	return {
		label: card.intervalDays > 0 ? `In ${card.intervalDays}d` : "Learning",
		tone: "scheduled"
	};
}
/**
* SM-2 Spaced-Repetition update for a single card review.
* - again: resets streak, increments lapses, schedules 1 minute later (for same-session re-queue)
* - hard: conservative step, lowers ease factor slightly
* - good: standard SM-2 progression (1d -> 6d -> interval * easeFactor)
* - easy: accelerated progression + ease boost
*/
function applySm2Review(card, rating, nowMs = Date.now()) {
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
	if (rating === "again") {
		nextReps = 0;
		nextInterval = 0;
		nextEase = Math.max(1.3, Number((prevEase - .2).toFixed(2)));
		nextLapses = prevLapses + 1;
		nextDueMs = nowMs + MINUTE_MS;
	} else if (rating === "hard") {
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
		nextEase = Math.max(1.3, Number((prevEase - .15).toFixed(2)));
		nextDueMs = nowMs + nextInterval * DAY_MS;
	} else if (rating === "good") {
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
		nextEase = Math.min(3.2, Number((prevEase + .15).toFixed(2)));
		nextDueMs = nowMs + nextInterval * DAY_MS;
	}
	return {
		...card,
		repetitions: nextReps,
		intervalDays: nextInterval,
		easeFactor: nextEase,
		lapses: nextLapses,
		dueAt: new Date(nextDueMs).toISOString(),
		lastReviewedAt: nowIso
	};
}
function previewNextIntervalLabel(card, rating) {
	if (rating === "again") return "1m";
	const next = applySm2Review(card, rating);
	if (next.intervalDays <= 0) return "1m";
	if (next.intervalDays === 1) return "1d";
	if (next.intervalDays >= 30) return `${Math.round(next.intervalDays / 30)}mo`;
	return `${next.intervalDays}d`;
}
function resetCardProgress(card) {
	return {
		...card,
		repetitions: 0,
		intervalDays: 0,
		easeFactor: 2.5,
		lapses: 0,
		dueAt: (/* @__PURE__ */ new Date()).toISOString(),
		lastReviewedAt: ""
	};
}
function getDeckStats(deck, nowMs = Date.now()) {
	const total = deck.cards.length;
	let due = 0;
	let mastered = 0;
	let newCount = 0;
	for (const card of deck.cards) {
		if (isCardDue(card, nowMs)) due += 1;
		if (isCardMastered(card)) mastered += 1;
		if (!card.lastReviewedAt && card.repetitions === 0) newCount += 1;
	}
	const masteryPercent = total > 0 ? Math.round(mastered / total * 100) : 0;
	return {
		total,
		due,
		mastered,
		newCount,
		masteryPercent
	};
}
function formatNextDueCountdown(deck, nowMs = Date.now()) {
	let earliest = Number.POSITIVE_INFINITY;
	for (const card of deck.cards) {
		const t = Date.parse(card.dueAt);
		if (!Number.isNaN(t) && t < earliest) earliest = t;
	}
	if (!Number.isFinite(earliest)) return "All caught up";
	const diffMs = earliest - nowMs;
	if (diffMs <= 0) return "Due now";
	const mins = Math.round(diffMs / MINUTE_MS);
	if (mins < 60) return `Next due in ${Math.max(1, mins)}m`;
	const hrs = Math.round(mins / 60);
	if (hrs < 24) return `Next due in ${hrs}h`;
	return `Next due in ${Math.round(hrs / 24)}d`;
}
function parseBulkFlashcards(raw) {
	const lines = raw.split(/\r?\n/);
	const parsed = [];
	for (const line of lines) {
		const trimmed = line.trim();
		if (!trimmed) continue;
		let parts = [];
		if (trimmed.includes("::")) parts = trimmed.split("::");
		else if (trimmed.includes("|")) parts = trimmed.split("|");
		else if (trimmed.includes("	")) parts = trimmed.split("	");
		else continue;
		const front = (parts[0] || "").trim().slice(0, 600);
		const back = (parts[1] || "").trim().slice(0, 1200);
		const hint = (parts[2] || "").trim().slice(0, 240);
		if (front && back) parsed.push({
			front,
			back,
			hint
		});
	}
	return parsed;
}
// src/components/InteractiveFlashcardArena.tsx
var import_jsx_runtime = require_jsx_runtime();
var QUESTION_DURATION_MS = 2e4;
var MAX_HEARTS = 3;
function shuffleArray(items) {
	const copy = [...items];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}
function getMultiplier(streak) {
	if (streak >= 7) return 4;
	if (streak >= 4) return 3;
	if (streak >= 2) return 2;
	return 1;
}
function playTone(type, muted) {
	if (muted || typeof window === "undefined") return;
	try {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return;
		const ctx = new AudioCtx();
		const now = ctx.currentTime;
		const playNote = (freq, start, duration, oscType, gainVal) => {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = oscType;
			osc.frequency.setValueAtTime(freq, start);
			gain.gain.setValueAtTime(.001, start);
			gain.gain.exponentialRampToValueAtTime(gainVal, start + .02);
			gain.gain.exponentialRampToValueAtTime(.001, start + duration);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(start);
			osc.stop(start + duration + .02);
		};
		if (type === "correct") {
			playNote(587.33, now, .12, "triangle", .14);
			playNote(880, now + .09, .18, "triangle", .16);
		} else if (type === "wrong") {
			playNote(220, now, .16, "sawtooth", .08);
			playNote(174.61, now + .12, .2, "sawtooth", .07);
		} else if (type === "flip") playNote(440, now, .07, "sine", .06);
		else {
			playNote(523.25, now, .12, "triangle", .14);
			playNote(659.25, now + .1, .12, "triangle", .14);
			playNote(783.99, now + .2, .14, "triangle", .15);
			playNote(1046.5, now + .32, .28, "triangle", .16);
		}
		window.setTimeout(() => {
			ctx.close().catch(() => {});
		}, 900);
	} catch {}
}
function buildQuizOptions(card, allCards) {
	const correct = card.back.trim();
	const distractors = [];
	const seen = /* @__PURE__ */ new Set([correct.toLowerCase()]);
	const shuffledPool = shuffleArray(allCards);
	for (const candidate of shuffledPool) {
		if (candidate.id === card.id) continue;
		const text = candidate.back.trim();
		if (!text) continue;
		const key = text.toLowerCase();
		if (seen.has(key)) continue;
		seen.add(key);
		distractors.push(text);
		if (distractors.length >= 3) break;
	}
	return shuffleArray([correct, ...distractors]);
}
function InteractiveFlashcardArena({ currentUser, deck, appLang = "en", onBack, onOpenSm2Study }) {
	const uniqueBackCount = (0, import_react.useMemo)(() => {
		return new Set(deck.cards.map((c) => c.back.trim().toLowerCase()).filter(Boolean)).size;
	}, [deck.cards]);
	const canQuiz = deck.cards.length >= 2 && uniqueBackCount >= 2;
	const [arenaMode, setArenaMode] = (0, import_react.useState)(() => canQuiz ? "quiz" : "recall");
	const [roundCards, setRoundCards] = (0, import_react.useState)(() => shuffleArray(deck.cards));
	const [currentIndex, setCurrentIndex] = (0, import_react.useState)(0);
	const [hearts, setHearts] = (0, import_react.useState)(MAX_HEARTS);
	const [combo, setCombo] = (0, import_react.useState)(0);
	const [maxCombo, setMaxCombo] = (0, import_react.useState)(0);
	const [arenaXp, setArenaXp] = (0, import_react.useState)(0);
	const [correctCount, setCorrectCount] = (0, import_react.useState)(0);
	const [answeredCount, setAnsweredCount] = (0, import_react.useState)(0);
	const [missedCards, setMissedCards] = (0, import_react.useState)([]);
	const [soundMuted, setSoundMuted] = (0, import_react.useState)(false);
	const [timeLeftMs, setTimeLeftMs] = (0, import_react.useState)(QUESTION_DURATION_MS);
	const [selectedOption, setSelectedOption] = (0, import_react.useState)(null);
	const [timedOut, setTimedOut] = (0, import_react.useState)(false);
	const [recallFlipped, setRecallFlipped] = (0, import_react.useState)(false);
	const [recallResolved, setRecallResolved] = (0, import_react.useState)(null);
	const [hintVisible, setHintVisible] = (0, import_react.useState)(false);
	const [lastGainXp, setLastGainXp] = (0, import_react.useState)(null);
	const [finished, setFinished] = (0, import_react.useState)(false);
	const [syncingProgress, setSyncingProgress] = (0, import_react.useState)(false);
	const [streakBonusSynced, setStreakBonusSynced] = (0, import_react.useState)(null);
	const [syncError, setSyncError] = (0, import_react.useState)("");
	const cardUpdatesRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const roundStartRef = (0, import_react.useRef)(Date.now());
	const hasPersistedRoundRef = (0, import_react.useRef)(false);
	const currentCard = roundCards[currentIndex] || null;
	const quizQuestion = (0, import_react.useMemo)(() => {
		if (!currentCard || arenaMode !== "quiz") return null;
		return {
			card: currentCard,
			options: buildQuizOptions(currentCard, deck.cards),
			correctAnswer: currentCard.back.trim()
		};
	}, [
		currentCard,
		arenaMode,
		deck.cards
	]);
	const isQuestionResolved = finished || !currentCard || (arenaMode === "quiz" ? selectedOption !== null || timedOut : recallResolved !== null || timedOut);
	const persistDeckUpdates = (0, import_react.useCallback)(async () => {
		if (cardUpdatesRef.current.size === 0) return;
		const mergedCards = deck.cards.map((c) => cardUpdatesRef.current.get(c.id) || c);
		await updateFlashcardDeck(currentUser.id, deck.id, {
			title: deck.title,
			subject: deck.subject,
			description: deck.description,
			cards: mergedCards
		});
		cardUpdatesRef.current.clear();
	}, [
		currentUser.id,
		deck.id,
		deck.title,
		deck.subject,
		deck.description,
		deck.cards
	]);
	const finalizeRound = (0, import_react.useCallback)(async (finalCorrectCount) => {
		if (hasPersistedRoundRef.current) return;
		hasPersistedRoundRef.current = true;
		setFinished(true);
		setSyncingProgress(true);
		setSyncError("");
		try {
			await persistDeckUpdates();
			if (finalCorrectCount > 0) {
				const bonus = Math.min(50, Math.max(5, finalCorrectCount * 5));
				try {
					await checkinStudyStreak(currentUser, { pointsBonus: bonus });
					setStreakBonusSynced(bonus);
				} catch {}
			}
			playTone("victory", soundMuted);
		} catch (err) {
			setSyncError(err instanceof Error ? err.message : "Failed to save flashcard progress.");
		} finally {
			setSyncingProgress(false);
		}
	}, [
		persistDeckUpdates,
		currentUser,
		soundMuted
	]);
	const recordOutcome = (0, import_react.useCallback)((card, isCorrect, elapsedMs) => {
		const rating = !isCorrect ? "again" : elapsedMs <= 7e3 ? "easy" : "good";
		cardUpdatesRef.current.set(card.id, applySm2Review(card, rating));
		setAnsweredCount((n) => n + 1);
		if (isCorrect) {
			const nextCombo = combo + 1;
			const mult = getMultiplier(nextCombo);
			const speedBonus = elapsedMs <= 7e3 ? 10 : elapsedMs <= 12e3 ? 5 : 0;
			const gained = 15 * mult + speedBonus;
			setCombo(nextCombo);
			setMaxCombo((m) => Math.max(m, nextCombo));
			setArenaXp((xp) => xp + gained);
			setCorrectCount((n) => n + 1);
			setLastGainXp(gained);
			playTone("correct", soundMuted);
		} else {
			setCombo(0);
			setLastGainXp(0);
			setMissedCards((prev) => prev.some((c) => c.id === card.id) ? prev : [...prev, card]);
			setHearts((h) => Math.max(0, h - 1));
			playTone("wrong", soundMuted);
		}
	}, [combo, soundMuted]);
	const handleSelectQuizOption = (0, import_react.useCallback)((option) => {
		if (!quizQuestion || isQuestionResolved) return;
		const elapsed = Date.now() - roundStartRef.current;
		const isCorrect = option === quizQuestion.correctAnswer;
		setSelectedOption(option);
		recordOutcome(quizQuestion.card, isCorrect, elapsed);
	}, [
		quizQuestion,
		isQuestionResolved,
		recordOutcome
	]);
	const handleRecallJudge = (0, import_react.useCallback)((isCorrect) => {
		if (!currentCard || isQuestionResolved) return;
		const elapsed = Date.now() - roundStartRef.current;
		setRecallResolved(isCorrect ? "correct" : "wrong");
		recordOutcome(currentCard, isCorrect, elapsed);
	}, [
		currentCard,
		isQuestionResolved,
		recordOutcome
	]);
	const handleNextQuestion = (0, import_react.useCallback)(() => {
		if (!currentCard) return;
		const outOfHearts = hearts <= 0;
		const isLastCard = currentIndex + 1 >= roundCards.length;
		if (outOfHearts || isLastCard) {
			finalizeRound(correctCount);
			return;
		}
		setCurrentIndex((i) => i + 1);
		setSelectedOption(null);
		setTimedOut(false);
		setRecallFlipped(false);
		setRecallResolved(null);
		setHintVisible(false);
		setLastGainXp(null);
		setTimeLeftMs(QUESTION_DURATION_MS);
		roundStartRef.current = Date.now();
	}, [
		currentCard,
		hearts,
		currentIndex,
		roundCards.length,
		finalizeRound,
		correctCount
	]);
	(0, import_react.useEffect)(() => {
		if (isQuestionResolved || !currentCard) return;
		roundStartRef.current = Date.now();
		setTimeLeftMs(QUESTION_DURATION_MS);
		const interval = window.setInterval(() => {
			const elapsed = Date.now() - roundStartRef.current;
			const remaining = Math.max(0, QUESTION_DURATION_MS - elapsed);
			setTimeLeftMs(remaining);
			if (remaining <= 0) {
				window.clearInterval(interval);
				setTimedOut(true);
				recordOutcome(currentCard, false, QUESTION_DURATION_MS);
			}
		}, 100);
		return () => window.clearInterval(interval);
	}, [
		currentIndex,
		arenaMode,
		roundCards,
		isQuestionResolved,
		currentCard,
		recordOutcome
	]);
	(0, import_react.useEffect)(() => {
		const onKeyDown = (e) => {
			const target = e.target;
			if (target && [
				"INPUT",
				"TEXTAREA",
				"SELECT"
			].includes(target.tagName)) return;
			if ((e.key === "h" || e.key === "H") && currentCard?.hint && !isQuestionResolved) {
				e.preventDefault();
				setHintVisible((v) => !v);
				return;
			}
			if (isQuestionResolved && !finished && e.key === "Enter") {
				e.preventDefault();
				handleNextQuestion();
				return;
			}
			if (arenaMode === "quiz" && quizQuestion && !isQuestionResolved) {
				const idx = Number(e.key) - 1;
				if (idx >= 0 && idx < quizQuestion.options.length) {
					e.preventDefault();
					handleSelectQuizOption(quizQuestion.options[idx]);
				}
			} else if (arenaMode === "recall" && !isQuestionResolved) {
				if (e.key === " " || e.code === "Space") {
					e.preventDefault();
					playTone("flip", soundMuted);
					setRecallFlipped((v) => !v);
				} else if (recallFlipped && e.key === "1") {
					e.preventDefault();
					handleRecallJudge(false);
				} else if (recallFlipped && e.key === "2") {
					e.preventDefault();
					handleRecallJudge(true);
				}
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		arenaMode,
		quizQuestion,
		isQuestionResolved,
		finished,
		recallFlipped,
		currentCard?.hint,
		soundMuted,
		handleNextQuestion,
		handleSelectQuizOption,
		handleRecallJudge
	]);
	const startNewRound = (cardsToPlay, nextMode = arenaMode) => {
		hasPersistedRoundRef.current = false;
		setArenaMode(nextMode);
		setRoundCards(shuffleArray(cardsToPlay));
		setCurrentIndex(0);
		setHearts(MAX_HEARTS);
		setCombo(0);
		setMaxCombo(0);
		setArenaXp(0);
		setCorrectCount(0);
		setAnsweredCount(0);
		setMissedCards([]);
		setSelectedOption(null);
		setTimedOut(false);
		setRecallFlipped(false);
		setRecallResolved(null);
		setHintVisible(false);
		setLastGainXp(null);
		setTimeLeftMs(QUESTION_DURATION_MS);
		setFinished(false);
		setStreakBonusSynced(null);
		setSyncError("");
		roundStartRef.current = Date.now();
	};
	const handleExit = async () => {
		if (!hasPersistedRoundRef.current && cardUpdatesRef.current.size > 0) {
			setSyncingProgress(true);
			try {
				await persistDeckUpdates();
			} catch {} finally {
				setSyncingProgress(false);
			}
		}
		onBack();
	};
	const multiplier = getMultiplier(combo);
	const timerPercent = Math.max(0, Math.min(100, Math.round(timeLeftMs / QUESTION_DURATION_MS * 100)));
	const timerSec = Math.ceil(timeLeftMs / 1e3);
	const accuracy = answeredCount > 0 ? Math.round(correctCount / answeredCount * 100) : 0;
	const rankGrade = accuracy >= 90 ? "S" : accuracy >= 75 ? "A" : accuracy >= 55 ? "B" : "C";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-200 dark:border-violet-800/70 bg-gradient-to-r from-violet-50/80 via-white to-sky-50/60 dark:from-violet-950/30 dark:via-zinc-950 dark:to-slate-950 p-3.5 sm:p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5 min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: syncingProgress,
					onClick: () => void handleExit(),
					className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs font-medium hover:border-violet-400 disabled:opacity-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Decks", "ডেক") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { className: "h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-sm sm:text-base font-bold truncate text-zinc-950 dark:text-zinc-50",
							children: deck.title
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-zinc-500 truncate",
						children: [
							tLabel(appLang, "Interactive Challenge Arena", "ইন্টারেক্টিভ চ্যালেঞ্জ অ্যারেনা"),
							" · ",
							deck.subject
						]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex items-center gap-1 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/70 dark:bg-rose-950/30 px-2.5 py-1.5",
						"aria-label": `${hearts} of ${MAX_HEARTS} hearts remaining`,
						children: Array.from({ length: MAX_HEARTS }).map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-3.5 w-3.5 transition-transform ${idx < hearts ? "fill-rose-500 text-rose-500 scale-100" : "text-zinc-300 dark:text-zinc-700 scale-90"}` }, idx))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/80 dark:bg-amber-950/30 px-2.5 py-1.5 font-mono text-xs font-bold text-amber-700 dark:text-amber-300 tabular-nums",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-3.5 w-3.5 text-amber-500" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: combo }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] opacity-80",
								children: [
									"(",
									multiplier,
									"x)"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1 rounded-xl border border-violet-200 dark:border-violet-800 bg-violet-500/10 px-2.5 py-1.5 font-mono text-xs font-bold text-violet-700 dark:text-violet-300 tabular-nums",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-3.5 w-3.5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [arenaXp, " XP"] })]
					}),
					canQuiz && !finished && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-0.5 text-[11px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => startNewRound(deck.cards, "quiz"),
							className: `rounded-lg px-2.5 py-1 font-semibold transition-colors ${arenaMode === "quiz" ? "bg-violet-600 text-white" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
							children: tLabel(appLang, "Quiz", "কুইজ")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => startNewRound(deck.cards, "recall"),
							className: `rounded-lg px-2.5 py-1 font-semibold transition-colors ${arenaMode === "recall" ? "bg-violet-600 text-white" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
							children: tLabel(appLang, "Recall", "রিকল")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSoundMuted((m) => !m),
						"aria-label": soundMuted ? "Unmute sound effects" : "Mute sound effects",
						title: soundMuted ? "Unmute sounds" : "Mute sounds",
						className: "flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-500 hover:text-violet-600",
						children: soundMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" })
					})
				]
			})]
		}), finished || !currentCard ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20",
							children: hearts === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-8 w-8" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-8 w-8" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400",
							children: hearts === 0 ? tLabel(appLang, "Out of Hearts — Round Ended", "হার্ট শেষ — রাউন্ড সমাপ্ত") : tLabel(appLang, "Challenge Complete!", "চ্যালেঞ্জ সম্পন্ন!")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50",
							children: tLabel(appLang, `Rank ${rankGrade} Performance`, `র‍্যাঙ্ক ${rankGrade} পারফরম্যান্স`)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500",
							children: tLabel(appLang, `Answered ${correctCount} of ${answeredCount} cards correctly and synced SM-2 memory intervals.`, `${answeredCount}টি কার্ডের মধ্যে ${correctCount}টি সঠিক হয়েছে এবং SM-2 স্মৃতি সিডিউল আপডেট হয়েছে।`)
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500",
								children: tLabel(appLang, "Accuracy", "সঠিকতা")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 font-mono text-xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400",
								children: [accuracy, "%"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500",
								children: tLabel(appLang, "Max Combo", "সর্বোচ্চ কম্বো")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 font-mono text-xl font-bold tabular-nums text-amber-600 dark:text-amber-400",
								children: [maxCombo, "x"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500",
								children: tLabel(appLang, "Arena XP", "অ্যারেনা XP")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 font-mono text-xl font-bold tabular-nums text-violet-600 dark:text-violet-400",
								children: ["+", arenaXp]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500",
								children: tLabel(appLang, "Grade", "গ্রেড")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-display text-xl font-bold text-sky-600 dark:text-sky-400",
								children: rankGrade
							})]
						})
					]
				}),
				streakBonusSynced !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-md rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-500/10 px-4 py-2.5 text-center text-xs font-semibold text-emerald-700 dark:text-emerald-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "inline h-3.5 w-3.5 mr-1.5 -mt-0.5" }), tLabel(appLang, `+${streakBonusSynced} Leaderboard XP added to your HSC Study Streak!`, `আপনার HSC স্টাডি স্ট্রিকে +${streakBonusSynced} লিডারবোর্ড XP যুক্ত হয়েছে!`)]
				}),
				syncError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-md rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2 text-xs text-red-700 dark:text-red-300 text-center",
					children: syncError
				}),
				missedCards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-2xl mx-auto space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400",
						children: tLabel(appLang, `Cards to Review (${missedCards.length})`, `পুনরায় অনুশীলনের কার্ড (${missedCards.length})`)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2 max-h-60 overflow-y-auto pr-1",
						children: missedCards.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-rose-200/80 dark:border-rose-900/40 bg-rose-50/40 dark:bg-rose-950/20 p-3 text-xs space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-zinc-900 dark:text-zinc-100",
								children: c.front
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-emerald-700 dark:text-emerald-300 font-medium",
								children: c.back
							})]
						}, c.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-center gap-2.5 pt-2",
					children: [
						missedCards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: syncingProgress,
							onClick: () => startNewRound(missedCards, missedCards.length >= 2 && canQuiz ? arenaMode : "recall"),
							className: "inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, `Retry Missed (${missedCards.length})`, `ভুল কার্ড অনুশীলন (${missedCards.length})`) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: syncingProgress,
							onClick: () => startNewRound(deck.cards),
							className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Play Full Deck Again", "সম্পূর্ণ ডেক আবার খেলুন") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onOpenSm2Study,
							className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 text-xs font-semibold hover:border-violet-400",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Classic 3D Flip Study", "ক্লাসিক 3D ফ্লিপ স্টাডি") })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void handleExit(),
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900",
							children: tLabel(appLang, "Back to Decks", "ডেক তালিকায় ফিরুন")
						})
					]
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono font-semibold text-zinc-600 dark:text-zinc-300 tabular-nums",
						children: [
							tLabel(appLang, "Card", "কার্ড"),
							" ",
							currentIndex + 1,
							" / ",
							roundCards.length
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: `inline-flex items-center gap-1 font-mono font-bold tabular-nums ${timerSec <= 5 ? "text-rose-600 dark:text-rose-400" : timerSec <= 10 ? "text-amber-600 dark:text-amber-400" : "text-zinc-500 dark:text-zinc-400"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [timerSec, "s"] })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `h-full rounded-full transition-all duration-100 ${timerSec <= 5 ? "bg-rose-500" : timerSec <= 10 ? "bg-amber-500" : "bg-violet-500"}`,
						style: { width: `${timerPercent}%` }
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 shadow-sm space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-lg bg-violet-500/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
							children: arenaMode === "quiz" ? tLabel(appLang, "Quiz Challenge", "কুইজ চ্যালেঞ্জ") : tLabel(appLang, "Speed Recall", "স্পিড রিকল")
						}), currentCard.hint && !isQuestionResolved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setHintVisible((v) => !v),
							className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-[11px] font-medium text-zinc-500 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hintVisible ? tLabel(appLang, "Hide Hint", "হিন্ট লুকান") : tLabel(appLang, "Hint (H)", "হিন্ট (H)") })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-3 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-lg sm:text-2xl font-bold leading-relaxed text-zinc-950 dark:text-zinc-50 whitespace-pre-wrap break-words",
							children: currentCard.front
						}), hintVisible && currentCard.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 inline-flex items-center gap-1.5 rounded-xl bg-amber-500/10 px-3 py-1.5 text-xs text-amber-700 dark:text-amber-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentCard.hint })]
						})]
					}),
					arenaMode === "quiz" && quizQuestion ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-2.5 sm:grid-cols-2 pt-2",
						children: quizQuestion.options.map((option, idx) => {
							const isCorrectOpt = option === quizQuestion.correctAnswer;
							const isSelected = selectedOption === option;
							let btnCls = "border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/60 hover:border-violet-400 text-zinc-900 dark:text-zinc-100";
							if (isQuestionResolved) {
								if (isCorrectOpt) btnCls = "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 font-semibold";
								else if (isSelected && !isCorrectOpt) btnCls = "border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200";
								else btnCls = "border-zinc-200 dark:border-zinc-800 opacity-55 text-zinc-500";
							}
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isQuestionResolved,
								onClick: () => handleSelectQuizOption(option),
								className: `flex items-start gap-2.5 rounded-2xl border p-3.5 text-left text-xs sm:text-sm transition-all ${btnCls}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-current/20 font-mono text-[11px] font-bold",
										children: idx + 1
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex-1 leading-snug whitespace-pre-wrap break-words",
										children: option
									}),
									isQuestionResolved && isCorrectOpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 shrink-0 text-emerald-500 mt-0.5" }),
									isQuestionResolved && isSelected && !isCorrectOpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4 shrink-0 text-rose-500 mt-0.5" })
								]
							}, `${currentCard.id}_opt_${idx}`);
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-4 pt-2",
						children: !recallFlipped && !timedOut ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									playTone("flip", soundMuted);
									setRecallFlipped(true);
								},
								className: "inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-500",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Reveal Answer (Space)", "উত্তর দেখুন (Space)") })
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/60 dark:bg-emerald-950/20 p-4 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1",
									children: tLabel(appLang, "Answer", "উত্তর")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm sm:text-base font-semibold text-zinc-950 dark:text-zinc-50 whitespace-pre-wrap break-words",
									children: currentCard.back
								})]
							}), !isQuestionResolved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3 max-w-md mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleRecallJudge(false),
									className: "rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-500/10 px-4 py-3 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20",
									children: ["1 · ", tLabel(appLang, "Missed It (-1 Heart)", "পারিনি (-১ হার্ট)")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleRecallJudge(true),
									className: "rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-500/10 px-4 py-3 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20",
									children: ["2 · ", tLabel(appLang, "Got It! (+XP)", "পেরেছি! (+XP)")]
								})]
							})]
						})
					}),
					isQuestionResolved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-900",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-semibold",
							children: timedOut ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-rose-600 dark:text-rose-400",
								children: tLabel(appLang, "Time is up! -1 Heart · Combo reset", "সময় শেষ! -১ হার্ট · কম্বো রিসেট")
							}) : lastGainXp && lastGainXp > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-emerald-600 dark:text-emerald-400",
								children: [tLabel(appLang, `Correct! +${lastGainXp} XP`, `সঠিক! +${lastGainXp} XP`), combo >= 2 ? ` · ${combo} ${tLabel(appLang, "streak!", "স্ট্রিক!")}` : ""]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-rose-600 dark:text-rose-400",
								children: tLabel(appLang, "Missed! -1 Heart · Review the highlighted answer", "ভুল হয়েছে! -১ হার্ট · সঠিক উত্তর দেখে নিন")
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleNextQuestion,
							className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hearts <= 0 || currentIndex + 1 >= roundCards.length ? tLabel(appLang, "Finish & See Score", "ফলাফল দেখুন") : tLabel(appLang, "Next Card (Enter)", "পরবর্তী কার্ড (Enter)") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
						})]
					})
				]
			})]
		})]
	});
}
// src/components/FlashcardsTool.tsx
function FlashcardsTool({ currentUser, decks, loading, appLang = "en", openPdfGeneratorNonce = 0 }) {
	const [mode, setMode] = (0, import_react.useState)({ kind: "library" });
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [subjectFilter, setSubjectFilter] = (0, import_react.useState)("All");
	const [error, setError] = (0, import_react.useState)("");
	const [createOpen, setCreateOpen] = (0, import_react.useState)(false);
	const [newDeckTitle, setNewDeckTitle] = (0, import_react.useState)("");
	const [newDeckSubject, setNewDeckSubject] = (0, import_react.useState)(FLASHCARD_SUBJECT_PRESETS[0]);
	const [newDeckDescription, setNewDeckDescription] = (0, import_react.useState)("");
	const [newDeckBulk, setNewDeckBulk] = (0, import_react.useState)("");
	const [creatingDeck, setCreatingDeck] = (0, import_react.useState)(false);
	const [pdfCreateOpen, setPdfCreateOpen] = (0, import_react.useState)(false);
	const [pdfFile, setPdfFile] = (0, import_react.useState)(null);
	const [pdfCardCount, setPdfCardCount] = (0, import_react.useState)(12);
	const [pdfSubject, setPdfSubject] = (0, import_react.useState)(FLASHCARD_SUBJECT_PRESETS[0]);
	const [pdfLang, setPdfLang] = (0, import_react.useState)(appLang);
	const [pdfFocusTopic, setPdfFocusTopic] = (0, import_react.useState)("");
	const [generatingFromPdf, setGeneratingFromPdf] = (0, import_react.useState)(false);
	const [savingGeneratedDeck, setSavingGeneratedDeck] = (0, import_react.useState)(false);
	const [generatedTitle, setGeneratedTitle] = (0, import_react.useState)("");
	const [generatedSubject, setGeneratedSubject] = (0, import_react.useState)(FLASHCARD_SUBJECT_PRESETS[0]);
	const [generatedDescription, setGeneratedDescription] = (0, import_react.useState)("");
	const [generatedCards, setGeneratedCards] = (0, import_react.useState)([]);
	const pdfInputRef = (0, import_react.useRef)(null);
	const [confirmDeleteDeckId, setConfirmDeleteDeckId] = (0, import_react.useState)(null);
	const [deletingDeckId, setDeletingDeckId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (openPdfGeneratorNonce > 0) {
			setMode({ kind: "library" });
			setCreateOpen(false);
			setPdfCreateOpen(true);
			setError("");
		}
	}, [openPdfGeneratorNonce]);
	(0, import_react.useEffect)(() => {
		setPdfLang(appLang);
	}, [appLang]);
	const activeDeck = (0, import_react.useMemo)(() => {
		if (mode.kind === "library") return null;
		return decks.find((d) => d.id === mode.deckId) || null;
	}, [decks, mode]);
	(0, import_react.useEffect)(() => {
		if (mode.kind !== "library" && !loading && !activeDeck) setMode({ kind: "library" });
	}, [
		mode.kind,
		loading,
		activeDeck
	]);
	const aggregateStats = (0, import_react.useMemo)(() => {
		const nowMs = Date.now();
		let totalCards = 0;
		let totalDue = 0;
		let totalMastered = 0;
		for (const d of decks) {
			const s = getDeckStats(d, nowMs);
			totalCards += s.total;
			totalDue += s.due;
			totalMastered += s.mastered;
		}
		return {
			totalDecks: decks.length,
			totalCards,
			totalDue,
			totalMastered
		};
	}, [decks]);
	const availableSubjects = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set(["All"]);
		for (const d of decks) if (d.subject) set.add(d.subject);
		return Array.from(set);
	}, [decks]);
	const filteredDecks = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return decks.filter((d) => {
			if (subjectFilter !== "All" && d.subject !== subjectFilter) return false;
			if (!q) return true;
			return d.title.toLowerCase().includes(q) || d.subject.toLowerCase().includes(q) || d.description.toLowerCase().includes(q);
		});
	}, [
		decks,
		searchQuery,
		subjectFilter
	]);
	const handleCreateDeck = async (e) => {
		e.preventDefault();
		const cleanTitle = newDeckTitle.trim();
		if (!cleanTitle) {
			setError("Please enter a deck title.");
			return;
		}
		setCreatingDeck(true);
		setError("");
		try {
			const starterCards = newDeckBulk.trim() ? parseBulkFlashcards(newDeckBulk).slice(0, 150).map((item) => createFlashcardItem(item)) : [];
			const created = await createFlashcardDeck(currentUser.id, {
				title: cleanTitle,
				subject: newDeckSubject,
				description: newDeckDescription.trim(),
				cards: starterCards
			});
			setNewDeckTitle("");
			setNewDeckDescription("");
			setNewDeckBulk("");
			setCreateOpen(false);
			setMode({
				kind: "edit",
				deckId: created.id
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to create flashcard deck.");
		} finally {
			setCreatingDeck(false);
		}
	};
	const handleDeleteDeck = async (deckId) => {
		if (deletingDeckId === deckId) return;
		setDeletingDeckId(deckId);
		setError("");
		try {
			await deleteFlashcardDeck(currentUser.id, deckId);
			setConfirmDeleteDeckId(null);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to delete flashcard deck.");
		} finally {
			setDeletingDeckId(null);
		}
	};
	const handlePdfFileSelect = (file) => {
		if (!file) return;
		if (!(file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"))) {
			setError("Only PDF (.pdf) files are supported for flashcard generation.");
			return;
		}
		if (file.size > 20971520) {
			setError("PDF exceeds the 20 MB limit. Please select a smaller PDF file.");
			return;
		}
		setError("");
		setPdfFile(file);
	};
	const handleGenerateFromPdf = async (e) => {
		e.preventDefault();
		if (!pdfFile) {
			setError("Please upload a PDF file first.");
			return;
		}
		setGeneratingFromPdf(true);
		setError("");
		try {
			const result = await generateFlashcardsFromPdf({
				file: pdfFile,
				cardCount: pdfCardCount,
				subject: pdfSubject,
				language: pdfLang,
				focusTopic: pdfFocusTopic
			});
			if (!result.cards || result.cards.length === 0) throw new Error("Could not extract study concepts from this PDF. Try another file or focus topic.");
			setGeneratedTitle(result.title || pdfFile.name.replace(/\.pdf$/i, ""));
			setGeneratedSubject(result.subject || pdfSubject);
			setGeneratedDescription(result.description || `Generated from ${pdfFile.name}`);
			setGeneratedCards(result.cards.map((c, idx) => ({
				tempId: `pdf_${Date.now()}_${idx}`,
				front: c.front,
				back: c.back,
				hint: c.hint || ""
			})));
		} catch (err) {
			setError(err instanceof Error ? err.message : "PDF flashcard generation failed.");
		} finally {
			setGeneratingFromPdf(false);
		}
	};
	const handleSaveGeneratedDeck = async (startArenaImmediately) => {
		const cleanTitle = generatedTitle.trim();
		const validCards = generatedCards.filter((c) => c.front.trim() && c.back.trim());
		if (!cleanTitle) {
			setError("Please provide a deck title before saving.");
			return;
		}
		if (validCards.length === 0) {
			setError("Keep at least one valid flashcard before saving.");
			return;
		}
		setSavingGeneratedDeck(true);
		setError("");
		try {
			const items = validCards.slice(0, 150).map((c) => createFlashcardItem({
				front: c.front,
				back: c.back,
				hint: c.hint
			}));
			const created = await createFlashcardDeck(currentUser.id, {
				title: cleanTitle,
				subject: generatedSubject || pdfSubject,
				description: generatedDescription.trim(),
				cards: items
			});
			setPdfFile(null);
			setPdfFocusTopic("");
			setGeneratedCards([]);
			setGeneratedTitle("");
			setGeneratedDescription("");
			setPdfCreateOpen(false);
			setMode(startArenaImmediately ? {
				kind: "arena",
				deckId: created.id
			} : {
				kind: "edit",
				deckId: created.id
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to save generated flashcard deck.");
		} finally {
			setSavingGeneratedDeck(false);
		}
	};
	if (mode.kind === "arena" && activeDeck) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InteractiveFlashcardArena, {
		currentUser,
		deck: activeDeck,
		appLang,
		onBack: () => setMode({ kind: "library" }),
		onOpenSm2Study: () => setMode({
			kind: "study",
			deckId: activeDeck.id,
			studyType: "all"
		})
	});
	if (mode.kind === "study" && activeDeck) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlashcardStudySession, {
		currentUser,
		deck: activeDeck,
		studyType: mode.studyType,
		onBack: () => setMode({ kind: "library" }),
		onOpenEditor: () => setMode({
			kind: "edit",
			deckId: activeDeck.id
		}),
		onSwitchToAll: () => setMode({
			kind: "study",
			deckId: activeDeck.id,
			studyType: "all"
		}),
		onStartArena: () => setMode({
			kind: "arena",
			deckId: activeDeck.id
		})
	});
	if (mode.kind === "edit" && activeDeck) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlashcardDeckEditor, {
		currentUser,
		deck: activeDeck,
		onBack: () => setMode({ kind: "library" }),
		onStartStudy: (studyType) => setMode({
			kind: "study",
			deckId: activeDeck.id,
			studyType
		}),
		onStartArena: () => setMode({
			kind: "arena",
			deckId: activeDeck.id
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500",
							children: "Custom Decks"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-mono text-2xl font-bold tabular-nums",
							children: aggregateStats.totalDecks
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500",
							children: "Total Cards"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-mono text-2xl font-bold tabular-nums",
							children: aggregateStats.totalCards
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500",
							children: "Due for Review"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-mono text-2xl font-bold tabular-nums text-violet-600 dark:text-violet-400",
							children: aggregateStats.totalDue
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500",
							children: "Mastered (6d+)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400",
							children: aggregateStats.totalMastered
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 flex-1 min-w-[220px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 max-w-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3.5 w-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							placeholder: "Search your flashcard decks...",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: subjectFilter,
						onChange: (e) => setSubjectFilter(e.target.value),
						"aria-label": "Filter decks by subject",
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
						children: availableSubjects.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: sub,
							children: sub === "All" ? "All Subjects" : sub
						}, sub))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setError("");
							setCreateOpen(false);
							setPdfCreateOpen((v) => !v);
						},
						className: "inline-flex items-center gap-1.5 rounded-xl border border-violet-300 dark:border-violet-700 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-500/20 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pdfCreateOpen ? tLabel(appLang, "Close PDF Generator", "PDF জেনারেটর বন্ধ করুন") : tLabel(appLang, "Generate from PDF", "PDF থেকে ফ্ল্যাশকার্ড") })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setError("");
							setPdfCreateOpen(false);
							setCreateOpen((v) => !v);
						},
						className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: createOpen ? tLabel(appLang, "Close Creator", "ক্রিয়েটর বন্ধ করুন") : tLabel(appLang, "New Flashcard Deck", "নতুন ফ্ল্যাশকার্ড ডেক") })]
					})]
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300",
				children: error
			}),
			pdfCreateOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-violet-300 dark:border-violet-800/70 bg-gradient-to-br from-violet-50/60 via-white to-sky-50/40 dark:from-violet-950/25 dark:via-zinc-950 dark:to-slate-950 p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
							children: tLabel(appLang, "PDF to Interactive Flashcards", "PDF থেকে ইন্টারেক্টিভ ফ্ল্যাশকার্ড তৈরি করুন")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 dark:text-zinc-400",
							children: tLabel(appLang, "Upload lecture notes, board chapters, or PDF handouts (max 20 MB) to auto-build study cards & launch the Quiz Challenge.", "লেকচার নোট বা অধ্যায়ের PDF আপলোড করুন (সর্বোচ্চ ২০ MB) — স্বয়ংক্রিয়ভাবে ফ্ল্যাশকার্ড তৈরি হয়ে কুইজ চ্যালেঞ্জে খেলা যাবে।")
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPdfCreateOpen(false),
						"aria-label": "Close PDF generator",
						className: "rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}), generatedCards.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleGenerateFromPdf,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onDragOver: (e) => {
								e.preventDefault();
							},
							onDrop: (e) => {
								e.preventDefault();
								handlePdfFileSelect(e.dataTransfer.files?.[0]);
							},
							onClick: () => pdfInputRef.current?.click(),
							role: "button",
							tabIndex: 0,
							onKeyDown: (e) => {
								if (e.key === "Enter" || e.key === " ") {
									e.preventDefault();
									pdfInputRef.current?.click();
								}
							},
							className: "cursor-pointer rounded-2xl border-2 border-dashed border-violet-300 dark:border-violet-800 bg-white/70 dark:bg-zinc-900/50 p-5 text-center hover:border-violet-500 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: pdfInputRef,
								type: "file",
								accept: ".pdf,application/pdf",
								className: "hidden",
								onChange: (e) => handlePdfFileSelect(e.target.files?.[0])
							}), pdfFile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-400",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-zinc-900 dark:text-zinc-100",
										children: pdfFile.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-[11px] text-zinc-500 tabular-nums",
										children: [formatFileSize(pdfFile.size), " · Click to swap PDF"]
									})]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, { className: "h-6 w-6 text-violet-500 mx-auto" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-zinc-800 dark:text-zinc-200",
										children: tLabel(appLang, "Click or drop an HSC PDF file here (up to 20 MB)", "এখানে PDF ফাইল সিলেক্ট বা ড্রপ করুন (সর্বোচ্চ ২০ MB)")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-400",
										children: "Formulas, definitions, biology diagrams text, board notes, or chapter sheets"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
									children: tLabel(appLang, "Subject", "বিষয়")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: pdfSubject,
									onChange: (e) => setPdfSubject(e.target.value),
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
									children: FLASHCARD_SUBJECT_PRESETS.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: sub,
										children: sub
									}, sub))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
									children: tLabel(appLang, "Card Count", "কার্ড সংখ্যা")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: pdfCardCount,
									onChange: (e) => setPdfCardCount(Number(e.target.value)),
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
									children: [
										6,
										10,
										12,
										16,
										20
									].map((count) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: count,
										children: [count, " Flashcards"]
									}, count))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
									children: tLabel(appLang, "Card Language", "কার্ডের ভাষা")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: pdfLang,
									onChange: (e) => setPdfLang(e.target.value === "bn" ? "bn" : "en"),
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "en",
										children: "English"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "bn",
										children: "বাংলা (Bangla)"
									})]
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
							children: tLabel(appLang, "Topic Focus (optional)", "নির্দিষ্ট টপিক ফোকাস (ঐচ্ছিক)")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							maxLength: 160,
							value: pdfFocusTopic,
							onChange: (e) => setPdfFocusTopic(e.target.value),
							placeholder: "e.g. Organic reaction mechanisms, or only formulas & SI units",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setPdfCreateOpen(false);
									setPdfFile(null);
								},
								className: "rounded-xl px-3.5 py-2 text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900",
								children: tLabel(appLang, "Cancel", "বাতিল")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: !pdfFile || generatingFromPdf,
								className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
								children: generatingFromPdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Extracting Flashcards...", "ফ্ল্যাশকার্ড তৈরি হচ্ছে...") })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Generate Flashcards", "ফ্ল্যাশকার্ড তৈরি করুন") })] })
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-medium text-zinc-500 mb-1",
								children: "Deck Title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 120,
								value: generatedTitle,
								onChange: (e) => setGeneratedTitle(e.target.value),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-semibold focus:border-violet-500 focus:outline-none"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-medium text-zinc-500 mb-1",
								children: "Subject"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: generatedSubject,
								onChange: (e) => setGeneratedSubject(e.target.value),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
								children: FLASHCARD_SUBJECT_PRESETS.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: sub,
									children: sub
								}, sub))
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-emerald-700 dark:text-emerald-300",
								children: [
									generatedCards.length,
									" cards extracted from ",
									pdfFile?.name || "PDF",
									" — review or edit below:"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setGeneratedCards([]),
								className: "text-xs font-medium text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200",
								children: "Choose Different PDF"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2 max-h-80 overflow-y-auto pr-1",
							children: generatedCards.map((card, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-[10px] font-bold text-violet-600 dark:text-violet-400",
											children: ["CARD #", idx + 1]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setGeneratedCards((prev) => prev.filter((c) => c.tempId !== card.tempId)),
											"aria-label": "Remove generated card",
											className: "text-zinc-400 hover:text-red-500",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-2 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											maxLength: 600,
											value: card.front,
											onChange: (e) => setGeneratedCards((prev) => prev.map((c) => c.tempId === card.tempId ? {
												...c,
												front: e.target.value
											} : c)),
											placeholder: "Front prompt",
											className: "rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs focus:border-violet-500 focus:outline-none"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											maxLength: 1200,
											value: card.back,
											onChange: (e) => setGeneratedCards((prev) => prev.map((c) => c.tempId === card.tempId ? {
												...c,
												back: e.target.value
											} : c)),
											placeholder: "Back answer",
											className: "rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs focus:border-violet-500 focus:outline-none"
										})]
									}),
									card.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-zinc-400",
										children: ["Hint: ", card.hint]
									})
								]
							}, card.tempId))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-end gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: savingGeneratedDeck || generatedCards.length === 0,
								onClick: () => void handleSaveGeneratedDeck(false),
								className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-semibold hover:border-violet-400 disabled:opacity-50",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savingGeneratedDeck ? "Saving..." : "Save to Library" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: savingGeneratedDeck || generatedCards.length === 0,
								onClick: () => void handleSaveGeneratedDeck(true),
								className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savingGeneratedDeck ? "Saving..." : tLabel(appLang, "Save & Play Quiz Challenge", "সেভ করে কুইজ খেলুন") })]
							})]
						})
					]
				})]
			}),
			createOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleCreateDeck,
				className: "rounded-2xl border border-violet-300 dark:border-violet-800/70 bg-violet-50/40 dark:bg-violet-950/20 p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
							children: "Create Custom Flashcard Deck"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 dark:text-zinc-400",
							children: "Synced to your HSC account with SM-2 spaced repetition intervals."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-4 w-4 text-violet-500 shrink-0" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
							children: ["Deck Title ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-red-500",
								children: "*"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							maxLength: 120,
							value: newDeckTitle,
							onChange: (e) => setNewDeckTitle(e.target.value),
							placeholder: "e.g. Organic Chemistry Reactions / English Vocab",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
							children: "Subject"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: newDeckSubject,
							onChange: (e) => setNewDeckSubject(e.target.value),
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
							children: FLASHCARD_SUBJECT_PRESETS.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: sub,
								children: sub
							}, sub))
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
						children: "Short Description (optional)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						maxLength: 300,
						value: newDeckDescription,
						onChange: (e) => setNewDeckDescription(e.target.value),
						placeholder: "e.g. Key formulas and definitions for Chapter 3 revision",
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
						children: [
							"Quick Starter Cards (optional — one per line as ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "font-mono",
								children: "Front :: Back"
							}),
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 3,
						value: newDeckBulk,
						onChange: (e) => setNewDeckBulk(e.target.value),
						placeholder: "Ohm’s Law :: V = I × R\nSnell’s Law :: n₁ sin θ₁ = n₂ sin θ₂",
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none font-mono"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setCreateOpen(false),
							className: "rounded-xl px-3.5 py-2 text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: creatingDeck,
							className: "rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
							children: creatingDeck ? "Creating..." : "Create Deck"
						})]
					})
				]
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-10 text-center text-xs text-zinc-500",
				children: "Loading your flashcard decks..."
			}) : filteredDecks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-10 text-center space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-7 w-7 text-violet-500 mx-auto" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-zinc-900 dark:text-zinc-100",
						children: decks.length === 0 ? "No custom flashcard decks yet" : "No flashcard decks match your filter"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 mt-1 max-w-md mx-auto",
						children: decks.length === 0 ? "Build custom decks for formulas, Bangla/English vocabulary, definitions, and equations. Spaced repetition schedules each card right before you forget it." : "Try clearing your search query or selecting All Subjects."
					})] }),
					decks.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setPdfCreateOpen(true),
							className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Generate from PDF", "PDF থেকে ফ্ল্যাশকার্ড") })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCreateOpen(true),
							className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-semibold hover:border-violet-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Create Manually", "নিজে ডেক বানান") })]
						})]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: filteredDecks.map((deck) => {
					const stats = getDeckStats(deck);
					const isDeleting = confirmDeleteDeckId === deck.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 flex flex-col justify-between gap-4 hover:border-violet-400 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-block rounded-lg bg-violet-500/10 px-2 py-0.5 text-[11px] font-semibold text-violet-600 dark:text-violet-400",
											children: deck.subject || "General"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-2 font-display text-base font-bold text-zinc-950 dark:text-zinc-50 truncate",
											children: deck.title
										}),
										deck.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2",
											children: deck.description
										})
									]
								}), stats.due > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "shrink-0 rounded-lg bg-amber-500/15 px-2 py-1 font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300 tabular-nums",
									children: [stats.due, " due"]
								}) : stats.total > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "shrink-0 rounded-lg bg-emerald-500/15 px-2 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300",
									children: "Caught up"
								}) : null]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 mb-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono tabular-nums",
										children: [
											stats.total,
											" ",
											stats.total === 1 ? "card" : "cards",
											" · ",
											stats.mastered,
											" mastered"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono tabular-nums",
										children: [stats.masteryPercent, "%"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full bg-violet-500 transition-all duration-300",
										style: { width: `${stats.masteryPercent}%` }
									})
								}),
								stats.total > 0 && stats.due === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-[11px] text-zinc-400",
									children: formatNextDueCountdown(deck)
								})
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									stats.total === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setMode({
											kind: "edit",
											deckId: deck.id
										}),
										className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Cards" })]
									}) : stats.due > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setMode({
											kind: "study",
											deckId: deck.id,
											studyType: "due"
										}),
										className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Study Due (",
											stats.due,
											")"
										] })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setMode({
											kind: "study",
											deckId: deck.id,
											studyType: "all"
										}),
										className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Practice All" })]
									}),
									stats.total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setMode({
											kind: "arena",
											deckId: deck.id
										}),
										className: "inline-flex items-center gap-1.5 rounded-xl border border-amber-300 dark:border-amber-800/70 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/20",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Quiz Challenge", "কুইজ চ্যালেঞ্জ") })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setMode({
											kind: "edit",
											deckId: deck.id
										}),
										className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Cards" })]
									})
								]
							}), isDeleting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: deletingDeckId === deck.id,
									onClick: () => void handleDeleteDeck(deck.id),
									className: "rounded-xl bg-red-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-red-500 disabled:opacity-50",
									children: deletingDeckId === deck.id ? "Deleting..." : "Confirm"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setConfirmDeleteDeckId(null),
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-[11px] font-medium text-zinc-500",
									children: "Cancel"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setConfirmDeleteDeckId(deck.id),
								"aria-label": `Delete deck ${deck.title}`,
								title: "Delete deck",
								className: "flex h-8 w-8 items-center justify-center rounded-xl text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-red-500 transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
							})]
						})]
					}, deck.id);
				})
			})
		]
	});
}
function FlashcardDeckEditor({ currentUser, deck, onBack, onStartStudy, onStartArena }) {
	const [title, setTitle] = (0, import_react.useState)(deck.title);
	const [subject, setSubject] = (0, import_react.useState)(deck.subject || "General");
	const [description, setDescription] = (0, import_react.useState)(deck.description || "");
	const [savingMeta, setSavingMeta] = (0, import_react.useState)(false);
	const [savedMetaTick, setSavedMetaTick] = (0, import_react.useState)(false);
	const [front, setFront] = (0, import_react.useState)("");
	const [back, setBack] = (0, import_react.useState)("");
	const [hint, setHint] = (0, import_react.useState)("");
	const [bulkOpen, setBulkOpen] = (0, import_react.useState)(false);
	const [bulkText, setBulkText] = (0, import_react.useState)("");
	const [savingCards, setSavingCards] = (0, import_react.useState)(false);
	const [editingCardId, setEditingCardId] = (0, import_react.useState)(null);
	const [editFront, setEditFront] = (0, import_react.useState)("");
	const [editBack, setEditBack] = (0, import_react.useState)("");
	const [editHint, setEditHint] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setTitle(deck.title);
		setSubject(deck.subject || "General");
		setDescription(deck.description || "");
	}, [
		deck.id,
		deck.title,
		deck.subject,
		deck.description
	]);
	const stats = (0, import_react.useMemo)(() => getDeckStats(deck), [deck]);
	const persistDeck = async (nextTitle, nextSubject, nextDesc, nextCards) => {
		await updateFlashcardDeck(currentUser.id, deck.id, {
			title: nextTitle,
			subject: nextSubject,
			description: nextDesc,
			cards: nextCards
		});
	};
	const handleSaveMeta = async (e) => {
		e.preventDefault();
		if (!title.trim()) {
			setError("Deck title cannot be empty.");
			return;
		}
		setSavingMeta(true);
		setError("");
		try {
			await persistDeck(title.trim(), subject, description.trim(), deck.cards);
			setSavedMetaTick(true);
			window.setTimeout(() => setSavedMetaTick(false), 1800);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to update deck info.");
		} finally {
			setSavingMeta(false);
		}
	};
	const handleAddCard = async (e) => {
		e.preventDefault();
		if (!front.trim() || !back.trim()) {
			setError("Both front prompt and back answer are required.");
			return;
		}
		if (deck.cards.length >= 150) {
			setError(`Maximum 150 cards per deck reached.`);
			return;
		}
		setSavingCards(true);
		setError("");
		try {
			const nextCard = createFlashcardItem({
				front,
				back,
				hint
			});
			await persistDeck(deck.title, deck.subject, deck.description, [nextCard, ...deck.cards]);
			setFront("");
			setBack("");
			setHint("");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not add card.");
		} finally {
			setSavingCards(false);
		}
	};
	const handleBulkImport = async () => {
		const parsed = parseBulkFlashcards(bulkText);
		if (parsed.length === 0) {
			setError("No valid lines found. Use \"Front :: Back\" or \"Front | Back\" on each line.");
			return;
		}
		const remainingSlots = 150 - deck.cards.length;
		if (remainingSlots <= 0) {
			setError(`Maximum 150 cards per deck reached.`);
			return;
		}
		setSavingCards(true);
		setError("");
		try {
			const newItems = parsed.slice(0, remainingSlots).map((p) => createFlashcardItem(p));
			await persistDeck(deck.title, deck.subject, deck.description, [...newItems, ...deck.cards]);
			setBulkText("");
			setBulkOpen(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not import cards.");
		} finally {
			setSavingCards(false);
		}
	};
	const startEditCard = (card) => {
		setEditingCardId(card.id);
		setEditFront(card.front);
		setEditBack(card.back);
		setEditHint(card.hint);
		setError("");
	};
	const handleSaveCardEdit = async (cardId) => {
		if (!editFront.trim() || !editBack.trim()) {
			setError("Front and back cannot be empty.");
			return;
		}
		setSavingCards(true);
		setError("");
		try {
			const nextCards = deck.cards.map((c) => c.id === cardId ? {
				...c,
				front: editFront.trim().slice(0, 600),
				back: editBack.trim().slice(0, 1200),
				hint: editHint.trim().slice(0, 240)
			} : c);
			await persistDeck(deck.title, deck.subject, deck.description, nextCards);
			setEditingCardId(null);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not save card changes.");
		} finally {
			setSavingCards(false);
		}
	};
	const handleResetCard = async (cardId) => {
		setSavingCards(true);
		setError("");
		try {
			const nextCards = deck.cards.map((c) => c.id === cardId ? resetCardProgress(c) : c);
			await persistDeck(deck.title, deck.subject, deck.description, nextCards);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not reset card progress.");
		} finally {
			setSavingCards(false);
		}
	};
	const handleDeleteCard = async (cardId) => {
		setSavingCards(true);
		setError("");
		try {
			const nextCards = deck.cards.filter((c) => c.id !== cardId);
			await persistDeck(deck.title, deck.subject, deck.description, nextCards);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not delete card.");
		} finally {
			setSavingCards(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onBack,
					className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All Decks" })]
				}), deck.cards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onStartArena,
							className: "inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Quiz Challenge" })]
						}),
						stats.due > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onStartStudy("due"),
							className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Study Due (",
								stats.due,
								")"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onStartStudy("all"),
							className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-semibold hover:border-violet-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Practice All (",
								deck.cards.length,
								")"
							] })]
						})
					]
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSaveMeta,
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-sm font-bold",
							children: "Deck Settings"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-[11px] text-zinc-500 tabular-nums",
							children: [
								deck.cards.length,
								"/",
								150,
								" cards"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							maxLength: 120,
							value: title,
							onChange: (e) => setTitle(e.target.value),
							placeholder: "Deck title",
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: subject,
							onChange: (e) => setSubject(e.target.value),
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
							children: FLASHCARD_SUBJECT_PRESETS.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: sub,
								children: sub
							}, sub))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							maxLength: 300,
							value: description,
							onChange: (e) => setDescription(e.target.value),
							placeholder: "Description (optional)",
							className: "flex-1 min-w-[200px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: savingMeta,
							className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-semibold hover:border-violet-400 disabled:opacity-50",
							children: savedMetaTick ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saved" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savingMeta ? "Saving..." : "Save Info" })
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-bold",
						children: "Add Flashcards"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setBulkOpen((v) => !v),
						className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListPlus, { className: "h-3.5 w-3.5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bulkOpen ? "Single Card Form" : "Bulk Paste Cards" })]
					})]
				}), bulkOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-zinc-500",
							children: [
								"Paste one card per line separated by ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "::"
								}),
								" or",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "font-mono",
									children: "|"
								}),
								" (optional 3rd segment for hint):"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 5,
							value: bulkText,
							onChange: (e) => setBulkText(e.target.value),
							placeholder: "Work-Energy Theorem :: W = ΔK = ½mv² − ½mu² :: Mechanics\nAvogadro Constant :: 6.022 × 10²³ mol⁻¹",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-mono focus:border-violet-500 focus:outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: savingCards || !bulkText.trim(),
								onClick: () => void handleBulkImport(),
								className: "rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
								children: savingCards ? "Importing..." : "Import Lines"
							})
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleAddCard,
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-medium text-zinc-500 mb-1",
							children: "Front (Question / Term / Formula)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							required: true,
							maxLength: 600,
							value: front,
							onChange: (e) => setFront(e.target.value),
							placeholder: "e.g. State Kirchhoff’s Voltage Law (KVL)",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-medium text-zinc-500 mb-1",
							children: "Back (Answer / Derivation / Explanation)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							required: true,
							maxLength: 1200,
							value: back,
							onChange: (e) => setBack(e.target.value),
							placeholder: "e.g. The algebraic sum of all potential differences around any closed loop equals zero (ΣV = 0).",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							maxLength: 240,
							value: hint,
							onChange: (e) => setHint(e.target.value),
							placeholder: "Optional hint (e.g. Closed circuit loop)",
							className: "flex-1 min-w-[200px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: savingCards,
							className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savingCards ? "Adding..." : "Add Card" })]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "font-display text-sm font-bold",
						children: [
							"Cards in Deck (",
							deck.cards.length,
							")"
						]
					}), deck.updated_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] text-zinc-400",
						children: ["Updated ", formatRelativeTime(deck.updated_at)]
					})]
				}), deck.cards.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500",
					children: "No cards in this deck yet. Add your first card above to start spaced repetition."
				}) : deck.cards.map((card) => {
					const status = getCardStatusLabel(card);
					const isEditing = editingCardId === card.id;
					const toneClasses = status.tone === "mastered" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : status.tone === "due" ? "bg-amber-500/15 text-amber-700 dark:text-amber-300" : status.tone === "new" ? "bg-violet-500/15 text-violet-700 dark:text-violet-300" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3",
						children: isEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2.5 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 2,
										maxLength: 600,
										value: editFront,
										onChange: (e) => setEditFront(e.target.value),
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 2,
										maxLength: 1200,
										value: editBack,
										onChange: (e) => setEditBack(e.target.value),
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									maxLength: 240,
									value: editHint,
									onChange: (e) => setEditHint(e.target.value),
									placeholder: "Optional hint",
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-end gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setEditingCardId(null),
										className: "rounded-xl px-3 py-1.5 text-xs text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: savingCards,
										onClick: () => void handleSaveCardEdit(card.id),
										className: "rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
										children: "Save Card"
									})]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2 flex-1 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
											children: "Front"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs font-medium text-zinc-900 dark:text-zinc-100 whitespace-pre-wrap break-words",
											children: card.front
										}),
										card.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-[11px] text-zinc-400",
											children: ["Hint: ", card.hint]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
										children: "Back"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap break-words",
										children: card.back
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `rounded-lg px-2 py-0.5 font-mono text-[10px] font-semibold ${toneClasses}`,
										children: status.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => startEditCard(card),
										"aria-label": "Edit card",
										title: "Edit card",
										className: "flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-700 dark:hover:text-zinc-200",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "h-3.5 w-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: savingCards,
										onClick: () => void handleResetCard(card.id),
										"aria-label": "Reset spaced-repetition progress",
										title: "Reset card progress",
										className: "flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-amber-500",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: savingCards,
										onClick: () => void handleDeleteCard(card.id),
										"aria-label": "Delete card",
										title: "Delete card",
										className: "flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-red-500",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
									})
								]
							})]
						})
					}, card.id);
				})]
			})
		]
	});
}
function FlashcardStudySession({ currentUser, deck, studyType, onBack, onOpenEditor, onSwitchToAll, onStartArena }) {
	const [queue, setQueue] = (0, import_react.useState)(() => {
		const nowMs = Date.now();
		return (studyType === "due" ? deck.cards.filter((c) => isCardDue(c, nowMs)) : [...deck.cards]).sort((a, b) => Date.parse(a.dueAt || "") - Date.parse(b.dueAt || "")).map((c) => c.id);
	});
	const [flipped, setFlipped] = (0, import_react.useState)(false);
	const [hintShown, setHintShown] = (0, import_react.useState)(false);
	const [reviewedCount, setReviewedCount] = (0, import_react.useState)(0);
	const [ratingCounts, setRatingCounts] = (0, import_react.useState)({
		again: 0,
		hard: 0,
		good: 0,
		easy: 0
	});
	const [savingReview, setSavingReview] = (0, import_react.useState)(false);
	const [saveError, setSaveError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const nowMs = Date.now();
		const candidates = studyType === "due" ? deck.cards.filter((c) => isCardDue(c, nowMs)) : [...deck.cards];
		setQueue(candidates.sort((a, b) => Date.parse(a.dueAt || "") - Date.parse(b.dueAt || "")).map((c) => c.id));
		setFlipped(false);
		setHintShown(false);
		setReviewedCount(0);
		setRatingCounts({
			again: 0,
			hard: 0,
			good: 0,
			easy: 0
		});
	}, [deck.id, studyType]);
	const currentCardId = queue[0] || null;
	const currentCard = (0, import_react.useMemo)(() => currentCardId ? deck.cards.find((c) => c.id === currentCardId) || null : null, [deck.cards, currentCardId]);
	const handleFlip = (0, import_react.useCallback)(() => {
		if (!currentCard) return;
		setFlipped((f) => !f);
	}, [currentCard]);
	const handleRate = (0, import_react.useCallback)(async (rating) => {
		if (!currentCard || savingReview) return;
		const updatedCard = applySm2Review(currentCard, rating);
		const nextCards = deck.cards.map((c) => c.id === currentCard.id ? updatedCard : c);
		setFlipped(false);
		setHintShown(false);
		setReviewedCount((n) => n + 1);
		setRatingCounts((prev) => ({
			...prev,
			[rating]: prev[rating] + 1
		}));
		setQueue((prev) => {
			const rest = prev.slice(1);
			if (rating === "again") {
				const insertAt = Math.min(rest.length, 3);
				const nextQueue = [...rest];
				nextQueue.splice(insertAt, 0, currentCard.id);
				return nextQueue;
			}
			return rest;
		});
		setSavingReview(true);
		setSaveError("");
		try {
			await updateFlashcardDeck(currentUser.id, deck.id, {
				title: deck.title,
				subject: deck.subject,
				description: deck.description,
				cards: nextCards
			});
		} catch (err) {
			setSaveError(err instanceof Error ? err.message : "Failed to sync review progress.");
		} finally {
			setSavingReview(false);
		}
	}, [
		currentCard,
		savingReview,
		deck,
		currentUser.id
	]);
	const handleShuffleQueue = () => {
		setFlipped(false);
		setHintShown(false);
		setQueue((prev) => {
			const copy = [...prev];
			for (let i = copy.length - 1; i > 0; i--) {
				const j = Math.floor(Math.random() * (i + 1));
				[copy[i], copy[j]] = [copy[j], copy[i]];
			}
			return copy;
		});
	};
	(0, import_react.useEffect)(() => {
		const onKeyDown = (e) => {
			const target = e.target;
			if (target && [
				"INPUT",
				"TEXTAREA",
				"SELECT"
			].includes(target.tagName)) return;
			if (e.key === " " || e.code === "Space") {
				if (target?.tagName !== "BUTTON") {
					e.preventDefault();
					handleFlip();
				}
				return;
			}
			if ((e.key === "h" || e.key === "H") && currentCard?.hint) {
				e.preventDefault();
				setHintShown((v) => !v);
				return;
			}
			if (!flipped) return;
			if (e.key === "1") handleRate("again");
			else if (e.key === "2") handleRate("hard");
			else if (e.key === "3") handleRate("good");
			else if (e.key === "4") handleRate("easy");
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		flipped,
		handleFlip,
		handleRate,
		currentCard?.hint
	]);
	const remaining = queue.length;
	const totalSessionSteps = reviewedCount + remaining;
	const sessionPercent = totalSessionSteps > 0 ? Math.round(reviewedCount / totalSessionSteps * 100) : 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onBack,
						className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Decks" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-base font-bold truncate",
								children: deck.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-lg bg-violet-500/10 px-2 py-0.5 text-[10px] font-semibold text-violet-600 dark:text-violet-400",
								children: studyType === "due" ? "Spaced Repetition" : "Practice All"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-zinc-500",
							children: [
								deck.subject,
								" · ",
								remaining,
								" remaining in queue"
							]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						deck.cards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onStartArena,
							className: "inline-flex items-center gap-1 rounded-xl border border-amber-300 dark:border-amber-800/70 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/20",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Quiz Challenge" })]
						}),
						remaining > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleShuffleQueue,
							className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium hover:border-violet-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Shuffle" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenEditor,
							className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium hover:border-violet-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit" })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-[11px] text-zinc-500",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono tabular-nums",
						children: [
							"Reviewed ",
							reviewedCount,
							" · Remaining ",
							remaining
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono tabular-nums",
						children: [sessionPercent, "%"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full rounded-full bg-violet-500 transition-all duration-300",
						style: { width: `${sessionPercent}%` }
					})
				})]
			}),
			saveError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300",
				children: saveError
			}),
			!currentCard ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl border border-zinc-200 dark:border-zinc-800 p-8 sm:p-10 text-center space-y-5 bg-zinc-50/60 dark:bg-zinc-900/30",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-8 w-8 text-violet-500 mx-auto" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xl font-bold text-zinc-950 dark:text-zinc-50",
						children: reviewedCount > 0 ? "Session Complete!" : "All Cards Caught Up"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto",
						children: reviewedCount > 0 ? `You completed ${reviewedCount} review${reviewedCount === 1 ? "" : "s"}. ${formatNextDueCountdown(deck)}.` : `No cards are due right now. ${formatNextDueCountdown(deck)}.`
					})] }),
					reviewedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-4 gap-2 max-w-md mx-auto text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-red-200 dark:border-red-900/40 bg-red-500/10 p-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-base font-bold text-red-600 dark:text-red-400 tabular-nums",
									children: ratingCounts.again
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500",
									children: "Again"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-amber-200 dark:border-amber-900/40 bg-amber-500/10 p-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-base font-bold text-amber-600 dark:text-amber-400 tabular-nums",
									children: ratingCounts.hard
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500",
									children: "Hard"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-emerald-200 dark:border-emerald-900/40 bg-emerald-500/10 p-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-base font-bold text-emerald-600 dark:text-emerald-400 tabular-nums",
									children: ratingCounts.good
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500",
									children: "Good"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-sky-200 dark:border-sky-900/40 bg-sky-500/10 p-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-base font-bold text-sky-600 dark:text-sky-400 tabular-nums",
									children: ratingCounts.easy
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500",
									children: "Easy"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-2.5",
						children: [deck.cards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onStartArena,
							className: "inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Play Quiz Challenge" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onSwitchToAll,
							className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Practice All Cards" })]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onBack,
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900",
							children: "Back to Decks"
						})]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "perspective-[1200px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "button",
						tabIndex: 0,
						"aria-pressed": flipped,
						"aria-label": flipped ? "Flashcard answer shown. Press to flip back to prompt." : "Flashcard prompt shown. Press to reveal answer.",
						onClick: handleFlip,
						onKeyDown: (e) => {
							if (e.key === "Enter" || e.key === " ") {
								e.preventDefault();
								handleFlip();
							}
						},
						className: `relative w-full min-h-[290px] sm:min-h-[340px] cursor-pointer select-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] transform-3d focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-3xl ${flipped ? "rotate-y-180" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"aria-hidden": flipped,
							className: "absolute inset-0 backface-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 flex flex-col justify-between shadow-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-lg bg-violet-500/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
										children: "Prompt"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[11px] text-zinc-400 tabular-nums",
										children: currentCard.repetitions > 0 ? `Streak ${currentCard.repetitions} · Interval ${currentCard.intervalDays}d` : "New Card"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "my-auto py-4 overflow-y-auto max-h-[190px] text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-lg sm:text-2xl font-bold leading-relaxed text-zinc-950 dark:text-zinc-50 whitespace-pre-wrap break-words",
										children: currentCard.front
									}), currentCard.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-4",
										children: hintShown ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "inline-flex items-center gap-1.5 rounded-xl bg-amber-500/10 px-3 py-1.5 text-xs text-amber-700 dark:text-amber-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentCard.hint })]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: (e) => {
												e.stopPropagation();
												setHintShown(true);
											},
											className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-[11px] font-medium text-zinc-500 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Show Hint (H)" })]
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-center text-xs text-zinc-400",
									children: [
										"Click card or press ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
											className: "font-mono rounded border border-zinc-300 dark:border-zinc-700 px-1.5 py-0.5 text-[10px]",
											children: "Space"
										}),
										" to flip"
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"aria-hidden": !flipped,
							className: "absolute inset-0 backface-hidden rotate-y-180 rounded-3xl border border-violet-300 dark:border-violet-800/80 bg-gradient-to-br from-violet-50/70 via-white to-sky-50/50 dark:from-violet-950/35 dark:via-zinc-950 dark:to-slate-950 p-6 sm:p-8 flex flex-col justify-between shadow-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-lg bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300",
										children: "Answer"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-zinc-400 truncate max-w-[60%]",
										children: currentCard.front
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "my-auto py-4 overflow-y-auto max-h-[200px] text-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base sm:text-xl font-semibold leading-relaxed text-zinc-950 dark:text-zinc-50 whitespace-pre-wrap break-words",
										children: currentCard.back
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-center text-xs text-zinc-400",
									children: "Rate how well you remembered to schedule your next review"
								})
							]
						})]
					})
				}), !flipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleFlip,
						className: "inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-500 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Show Answer (Space)" })]
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
						children: [
							{
								rating: "again",
								keyNum: "1",
								label: "Again",
								sub: previewNextIntervalLabel(currentCard, "again"),
								cls: "border-red-200 dark:border-red-900/60 bg-red-500/10 text-red-700 dark:text-red-300 hover:bg-red-500/20"
							},
							{
								rating: "hard",
								keyNum: "2",
								label: "Hard",
								sub: previewNextIntervalLabel(currentCard, "hard"),
								cls: "border-amber-200 dark:border-amber-900/60 bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20"
							},
							{
								rating: "good",
								keyNum: "3",
								label: "Good",
								sub: previewNextIntervalLabel(currentCard, "good"),
								cls: "border-emerald-200 dark:border-emerald-900/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
							},
							{
								rating: "easy",
								keyNum: "4",
								label: "Easy",
								sub: previewNextIntervalLabel(currentCard, "easy"),
								cls: "border-sky-200 dark:border-sky-900/60 bg-sky-500/10 text-sky-700 dark:text-sky-300 hover:bg-sky-500/20"
							}
						].map((btn) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: savingReview,
							onClick: () => void handleRate(btn.rating),
							className: `rounded-2xl border px-3 py-3 text-center transition-colors disabled:opacity-50 ${btn.cls}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block text-xs font-bold",
								children: [
									btn.keyNum,
									" · ",
									btn.label
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 block font-mono text-[11px] opacity-80 tabular-nums",
								children: btn.sub
							})]
						}, btn.rating))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-[11px] text-zinc-400",
						children: "Keyboard: Space to flip · 1–4 to rate recall"
					})]
				})]
			})
		]
	});
}
// src/components/PdfPackDownloader.tsx
async function generateAndDownloadPdfPack(pack, studentName) {
	const { jsPDF } = await __vitePreload(async () => {
		const { jsPDF } = await import("./jspdf.es.min-ux_yNMw-.js").then((n) => n.n);
		return { jsPDF };
	}, __vite__mapDeps([0,1,2,3]));
	const doc = new jsPDF({
		unit: "pt",
		format: "a4"
	});
	const pageWidth = doc.internal.pageSize.getWidth();
	const pageHeight = doc.internal.pageSize.getHeight();
	const margin = 44;
	const maxWidth = pageWidth - 88;
	let y = 52;
	const ensureSpace = (needed) => {
		if (y + needed > pageHeight - 54) {
			doc.addPage();
			y = 52;
		}
	};
	doc.setFillColor(30, 27, 75);
	doc.roundedRect(margin, 32, maxWidth, 76, 8, 8, "F");
	doc.setTextColor(167, 139, 250);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(9);
	doc.text(`HSC ULTIMATE OS · PRO STUDY PACK · ${pack.subject.toUpperCase()}`, 60, 52);
	doc.setTextColor(255, 255, 255);
	doc.setFontSize(14);
	const titleLines = doc.splitTextToSize(pack.title, maxWidth - 32);
	doc.text(titleLines.slice(0, 2), 60, 72);
	doc.setTextColor(203, 213, 225);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9);
	doc.text(`${pack.paper}  |  ${pack.edition}  |  Prepared for ${studentName}`, 60, 98);
	y = 128;
	doc.setFillColor(245, 243, 255);
	const hlHeight = 26 + pack.highlights.length * 14;
	doc.roundedRect(margin, y, maxWidth, hlHeight, 6, 6, "F");
	doc.setTextColor(76, 29, 149);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(10);
	doc.text("High-Yield Exam Highlights", 56, y + 18);
	doc.setFont("helvetica", "normal");
	doc.setTextColor(51, 65, 85);
	doc.setFontSize(9.5);
	pack.highlights.forEach((hl, idx) => {
		doc.text(`• ${hl}`, 58, y + 34 + idx * 14);
	});
	y += hlHeight + 18;
	for (const section of pack.sections) {
		ensureSpace(64);
		doc.setFont("helvetica", "bold");
		doc.setFontSize(12);
		doc.setTextColor(15, 23, 42);
		doc.text(section.heading, margin, y);
		y += 6;
		doc.setDrawColor(196, 181, 253);
		doc.setLineWidth(1);
		doc.line(margin, y, margin + maxWidth, y);
		y += 14;
		doc.setFont("helvetica", "normal");
		doc.setFontSize(10);
		doc.setTextColor(30, 41, 59);
		for (const point of section.keyPoints) {
			const wrapped = doc.splitTextToSize(`• ${point}`, maxWidth - 8);
			ensureSpace(wrapped.length * 14 + 6);
			doc.text(wrapped, 48, y);
			y += wrapped.length * 14 + 4;
		}
		if (section.formulas && section.formulas.length > 0) {
			const boxHeight = 18 + section.formulas.length * 15;
			ensureSpace(boxHeight + 12);
			doc.setFillColor(241, 245, 249);
			doc.roundedRect(margin, y, maxWidth, boxHeight, 5, 5, "F");
			doc.setFont("courier", "bold");
			doc.setFontSize(9.5);
			doc.setTextColor(15, 23, 42);
			section.formulas.forEach((f, idx) => {
				const cleanFormula = doc.splitTextToSize(f, maxWidth - 20);
				doc.text(cleanFormula[0] || f, 54, y + 17 + idx * 15);
			});
			y += boxHeight + 10;
		}
		if (section.examTip) {
			const tipLines = doc.splitTextToSize(`Exam Tip: ${section.examTip}`, maxWidth - 20);
			const tipHeight = 14 + tipLines.length * 13;
			ensureSpace(tipHeight + 10);
			doc.setFillColor(254, 243, 199);
			doc.roundedRect(margin, y, maxWidth, tipHeight, 5, 5, "F");
			doc.setFont("helvetica", "bold");
			doc.setFontSize(9.5);
			doc.setTextColor(146, 64, 14);
			doc.text(tipLines, 54, y + 16);
			y += tipHeight + 14;
		} else y += 8;
	}
	const totalPages = doc.getNumberOfPages();
	for (let p = 1; p <= totalPages; p += 1) {
		doc.setPage(p);
		doc.setFont("helvetica", "normal");
		doc.setFontSize(8.5);
		doc.setTextColor(148, 163, 184);
		doc.text(`HSC ULTIMATE OS · Pro Pass Edition · Page ${p} of ${totalPages}`, pageWidth / 2, pageHeight - 24, { align: "center" });
	}
	const slug = pack.subject.toLowerCase().replace(/[^a-z0-9]+/g, "-");
	doc.save(`hsc-pro-${slug}-${pack.id.replace("pack_", "")}.pdf`);
}
function PdfPackDownloader({ currentUser, isPro, appLang = "en", onOpenMonetize }) {
	const [streamFilter, setStreamFilter] = (0, import_react.useState)("All");
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [previewPack, setPreviewPack] = (0, import_react.useState)(null);
	const [downloadedId, setDownloadedId] = (0, import_react.useState)(null);
	const [lockPromptPack, setLockPromptPack] = (0, import_react.useState)(null);
	const isBn = appLang === "bn";
	const filteredPacks = (0, import_react.useMemo)(() => {
		const q = searchTerm.trim().toLowerCase();
		return HSC_CURATED_PDF_PACKS.filter((pack) => {
			if (streamFilter !== "All" && pack.stream !== streamFilter) return false;
			if (!q) return true;
			return pack.title.toLowerCase().includes(q) || pack.titleBn.toLowerCase().includes(q) || pack.subject.toLowerCase().includes(q) || (pack.subjectBn || "").toLowerCase().includes(q) || pack.paper.toLowerCase().includes(q) || pack.highlights.some((h) => h.toLowerCase().includes(q)) || (pack.highlightsBn || []).some((h) => h.toLowerCase().includes(q));
		});
	}, [streamFilter, searchTerm]);
	const handleDownloadClick = (pack) => {
		if (!isPro) {
			setLockPromptPack(pack);
			return;
		}
		generateAndDownloadPdfPack(pack, currentUser.full_name || "HSC Student");
		setDownloadedId(pack.id);
		window.setTimeout(() => {
			setDownloadedId((curr) => curr === pack.id ? null : curr);
		}, 3e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-gradient-to-br from-amber-50 via-white to-violet-50 dark:from-amber-950/25 dark:via-zinc-950 dark:to-violet-950/20 p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1 max-w-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "এইচএসসি প্রো পিডিএফ প্যাক ভল্ট" : "HSC Pro PDF Study Packs" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50",
								children: isBn ? "অধ্যায়ভিত্তিক সাজেশন, সূত্র ও বোর্ড পরীক্ষার মাস্টার পিডিএফ" : "Curated High-Yield Exam Notes & Formula PDF Packs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs leading-5 text-zinc-600 dark:text-zinc-400",
								children: isPro ? isBn ? "আপনার প্রো পাস সক্রিয় আছে — যেকোনো বিষয়ের সম্পূর্ণ নোট প্রিভিউ ও সরাসরি .pdf ডাউনলোড করুন।" : "Your HSC Pro Pass is active — read full structured exam notes and download formatted .pdf sheets anytime." : isBn ? "প্রো পাস হোল্ডাররা সব বিষয়ের কিউরেটেড পিডিএফ নোট ডাউনলোড করতে পারবেন। আপনি রিওয়ার্ডেড পাসের মাধ্যমে বা বিকাশ/নগদে প্রো আনলক করতে পারেন।" : "Pro pass holders unlock instant .pdf downloads for all curated board exam study packs. Unlock with bKash/Nagad or a free rewarded pass."
							})
						]
					}), isPro ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "প্রো ডাউনলোড আনলকড" : "Pro Downloads Unlocked" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onOpenMonetize,
						className: "inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-95 transition-opacity shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "প্রো পাস নিন" : "Unlock Pro PDF Packs" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex flex-wrap rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1 text-xs",
						children: [
							"All",
							"Science",
							"Commerce",
							"Common"
						].map((stream) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStreamFilter(stream),
							className: `rounded-lg px-3 py-1.5 font-medium transition-colors ${streamFilter === stream ? "bg-violet-600 text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"}`,
							children: stream
						}, stream))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 min-w-[200px] max-w-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							value: searchTerm,
							onChange: (e) => setSearchTerm(e.target.value),
							placeholder: isBn ? "বিষয় বা অধ্যায় খুঁজুন..." : "Search subject, topic, or chapter...",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-2 pl-8 pr-3 text-xs text-zinc-900 dark:text-zinc-100 focus:border-violet-500 focus:outline-none"
						})]
					})]
				})]
			}),
			lockPromptPack && !isPro && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-4 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-amber-950 dark:text-amber-100",
							children: [
								"“",
								lockPromptPack.title,
								"” requires an active HSC Pro Pass"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-amber-800 dark:text-amber-300 mt-0.5",
							children: "Watch a quick sponsor spotlight break for a free pass or activate Monthly/Season Pro via bKash/Nagad."
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onOpenMonetize,
						className: "rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-500",
						children: "Go to Pro & Rewards"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setLockPromptPack(null),
						"aria-label": "Dismiss Pro prompt",
						className: "rounded-lg p-1.5 text-amber-700 dark:text-amber-300 hover:bg-amber-200/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				})]
			}),
			filteredPacks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500",
				children: "No curated PDF packs match your current filter."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: filteredPacks.map((pack) => {
					const justDownloaded = downloadedId === pack.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 flex flex-col justify-between gap-4 hover:border-violet-400 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
												children: [
													isBn ? pack.subjectBn || pack.subject : pack.subject,
													" ·",
													" ",
													isBn ? pack.paperBn || pack.paper : pack.paper
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-mono text-zinc-400",
												children: [
													pack.pagesCount,
													" ",
													isBn ? "পৃষ্ঠা" : "pages",
													" · ",
													pack.stream
												]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold shrink-0 ${isPro ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/15 text-amber-700 dark:text-amber-300"}`,
										children: [isPro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isPro ? isBn ? "প্রো প্রস্তুত" : "PRO READY" : isBn ? "প্রো প্যাক" : "PRO PACK" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 leading-snug",
									children: isBn ? pack.titleBn : pack.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500 mt-0.5",
									children: isBn ? pack.title : pack.titleBn
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300",
									children: (isBn && pack.highlightsBn ? pack.highlightsBn : pack.highlights).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpenCheck, { className: "h-3.5 w-3.5 text-violet-500 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "leading-4",
											children: item
										})]
									}, item))
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800/80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setPreviewPack(pack),
								className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isPro ? isBn ? "নোট পড়ুন" : "Read Notes" : isBn ? "আউটলাইন দেখুন" : "Preview Outline" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleDownloadClick(pack),
								className: `inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${isPro ? justDownloaded ? "bg-emerald-600 text-white" : "bg-violet-600 text-white hover:bg-violet-500" : "bg-amber-500/15 text-amber-800 dark:text-amber-200 hover:bg-amber-500/25"}`,
								children: [isPro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isPro ? justDownloaded ? isBn ? "PDF সংরক্ষিত!" : "PDF Saved!" : isBn ? "PDF ডাউনলোড" : "Download PDF" : isBn ? "ডাউনলোড করতে প্রো নিন" : "Unlock Pro to Download" })]
							})]
						})]
					}, pack.id);
				})
			}),
			previewPack && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": isBn ? previewPack.titleBn : previewPack.title,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
									children: [
										isBn ? previewPack.subjectBn || previewPack.subject : previewPack.subject,
										" ·",
										" ",
										isBn ? previewPack.paperBn || previewPack.paper : previewPack.paper
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-1 font-display text-lg font-bold text-zinc-950 dark:text-zinc-50",
									children: isBn ? previewPack.titleBn : previewPack.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500 mt-0.5",
									children: isBn ? previewPack.title : previewPack.titleBn
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPreviewPack(null),
								"aria-label": "Close preview",
								className: "flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-4",
							children: (isBn && previewPack.sectionsBn ? previewPack.sectionsBn : previewPack.sections).map((section, idx) => {
								const lockedSection = !isPro && idx > 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
										children: section.heading
									}), lockedSection ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl bg-amber-50 dark:bg-amber-950/30 p-3 text-xs text-amber-800 dark:text-amber-200 flex items-center justify-between gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "ফ্রি টায়ারে এই অংশটি লক করা আছে। সম্পূর্ণ নোট ও পিডিএফ পেতে HSC প্রো আনলক করুন।" : "Section locked on Free tier. Unlock HSC Pro to read & download full PDF." })]
										})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-1.5 text-xs leading-5 text-zinc-700 dark:text-zinc-300",
											children: section.keyPoints.map((pt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-violet-500 font-bold",
													children: "•"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pt })]
											}, pt))
										}),
										section.formulas && section.formulas.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "rounded-xl bg-zinc-100 dark:bg-zinc-900 p-3 font-mono text-[11px] space-y-1 text-zinc-800 dark:text-zinc-200",
											children: section.formulas.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: f }, f))
										}),
										section.examTip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "rounded-xl bg-amber-500/10 px-3 py-2 text-[11px] font-medium text-amber-800 dark:text-amber-200",
											children: [
												isBn ? "পরীক্ষার টিপস:" : "Tip:",
												" ",
												section.examTip
											]
										})
									] })]
								}, section.heading);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPreviewPack(null),
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300",
								children: "Close"
							}), isPro ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleDownloadClick(previewPack),
								className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Download Full .PDF" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setPreviewPack(null);
									onOpenMonetize();
								},
								className: "inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Unlock HSC Pro Pass" })]
							})]
						})
					]
				})
			})
		]
	});
}
// src/components/PracticalPdfLibrary.tsx
var SUBJECT_FILTERS = [
	{
		id: "All",
		labelEn: "All Subjects",
		labelBn: "সকল বিষয়",
		icon: BookOpen
	},
	{
		id: "Physics",
		labelEn: "Physics",
		labelBn: "পদার্থবিজ্ঞান",
		icon: Atom
	},
	{
		id: "Chemistry",
		labelEn: "Chemistry",
		labelBn: "রসায়ন",
		icon: FlaskConical
	},
	{
		id: "Biology",
		labelEn: "Biology",
		labelBn: "জীববিজ্ঞান",
		icon: Microscope
	},
	{
		id: "ICT",
		labelEn: "ICT",
		labelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		icon: Cpu
	},
	{
		id: "Higher Math",
		labelEn: "Higher Math",
		labelBn: "উচ্চতর গণিত",
		icon: Sigma
	}
];
async function generatePracticalPdf(exp, studentName) {
	const { jsPDF } = await __vitePreload(async () => {
		const { jsPDF } = await import("./jspdf.es.min-ux_yNMw-.js").then((n) => n.n);
		return { jsPDF };
	}, __vite__mapDeps([0,1,2,3]));
	const doc = new jsPDF({
		unit: "pt",
		format: "a4"
	});
	const pageWidth = doc.internal.pageSize.getWidth();
	const pageHeight = doc.internal.pageSize.getHeight();
	const margin = 44;
	const maxWidth = pageWidth - 88;
	let y = 48;
	const ensureSpace = (needed) => {
		if (y + needed > pageHeight - 52) {
			doc.addPage();
			y = 48;
		}
	};
	doc.setFillColor(15, 23, 42);
	doc.roundedRect(margin, 30, maxWidth, 78, 8, 8, "F");
	doc.setTextColor(52, 211, 153);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(9);
	doc.text(`HSC PRACTICAL LAB MANUAL · ${exp.subject.toUpperCase()} · ${exp.code}`, 60, 48);
	doc.setTextColor(255, 255, 255);
	doc.setFontSize(13.5);
	const titleLines = doc.splitTextToSize(exp.title, maxWidth - 32);
	doc.text(titleLines.slice(0, 2), 60, 67);
	doc.setTextColor(203, 213, 225);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(8.5);
	doc.text(`${exp.paper}  |  HSC Candidate: ${studentName}  |  NCTB Practical Sheet`, 60, 97);
	y = 126;
	doc.setFont("helvetica", "bold");
	doc.setFontSize(11);
	doc.setTextColor(15, 23, 42);
	doc.text("1. Apparatus Required", margin, y);
	y += 14;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9.5);
	doc.setTextColor(51, 65, 85);
	const appLines = doc.splitTextToSize(exp.apparatus.join("  •  "), maxWidth);
	doc.text(appLines, margin, y);
	y += appLines.length * 13 + 12;
	ensureSpace(90);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(11);
	doc.setTextColor(15, 23, 42);
	doc.text("2. Principle & Working Formula", margin, y);
	y += 14;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9.5);
	doc.setTextColor(51, 65, 85);
	const theoryLines = doc.splitTextToSize(exp.theory, maxWidth);
	doc.text(theoryLines, margin, y);
	y += theoryLines.length * 13 + 8;
	doc.setFillColor(236, 253, 245);
	doc.roundedRect(margin, y, maxWidth, 28, 5, 5, "F");
	doc.setFont("courier", "bold");
	doc.setFontSize(9.5);
	doc.setTextColor(6, 95, 70);
	doc.text(exp.formula, 54, y + 17);
	y += 42;
	ensureSpace(70);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(11);
	doc.setTextColor(15, 23, 42);
	doc.text("3. Step-by-Step Procedure", margin, y);
	y += 14;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9.5);
	doc.setTextColor(30, 41, 59);
	exp.procedureSteps.forEach((step, idx) => {
		const wrapped = doc.splitTextToSize(`${idx + 1}. ${step}`, maxWidth - 8);
		ensureSpace(wrapped.length * 13 + 6);
		doc.text(wrapped, 48, y);
		y += wrapped.length * 13 + 5;
	});
	y += 8;
	ensureSpace(64);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(11);
	doc.setTextColor(15, 23, 42);
	doc.text("4. Sample Observation & Result", margin, y);
	y += 14;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9.5);
	doc.setTextColor(30, 41, 59);
	const obsLines = doc.splitTextToSize(exp.observationSummary, maxWidth);
	doc.text(obsLines, margin, y);
	y += obsLines.length * 13 + 12;
	ensureSpace(64);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(11);
	doc.setTextColor(15, 23, 42);
	doc.text("5. Precautions", margin, y);
	y += 14;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9.5);
	doc.setTextColor(51, 65, 85);
	exp.precautions.forEach((prec) => {
		const wrapped = doc.splitTextToSize(`• ${prec}`, maxWidth - 8);
		ensureSpace(wrapped.length * 13 + 4);
		doc.text(wrapped, 48, y);
		y += wrapped.length * 13 + 4;
	});
	y += 10;
	ensureSpace(70);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(11);
	doc.setTextColor(15, 23, 42);
	doc.text("6. Board Exam Viva Voce Q&A", margin, y);
	y += 14;
	exp.vivaQuestions.forEach((vq, idx) => {
		const qLines = doc.splitTextToSize(`Q${idx + 1}: ${vq.q}`, maxWidth - 8);
		const aLines = doc.splitTextToSize(`Ans: ${vq.a}`, maxWidth - 12);
		ensureSpace((qLines.length + aLines.length) * 13 + 10);
		doc.setFont("helvetica", "bold");
		doc.setFontSize(9.5);
		doc.setTextColor(30, 41, 59);
		doc.text(qLines, 48, y);
		y += qLines.length * 13 + 2;
		doc.setFont("helvetica", "normal");
		doc.setTextColor(71, 85, 105);
		doc.text(aLines, 54, y);
		y += aLines.length * 13 + 8;
	});
	const totalPages = doc.getNumberOfPages();
	for (let p = 1; p <= totalPages; p++) {
		doc.setPage(p);
		doc.setFont("helvetica", "normal");
		doc.setFontSize(8);
		doc.setTextColor(148, 163, 184);
		doc.text(`HSC ULTIMATE OS Practical PDF · ${exp.code} · Page ${p} of ${totalPages}`, margin, pageHeight - 24);
	}
	doc.save(`${exp.code.toLowerCase()}-${exp.subject.toLowerCase().replace(/\s+/g, "-")}-practical.pdf`);
}
function PracticalPdfLibrary({ studentName, sharedDocs, appLang = "en" }) {
	const isBn = appLang === "bn";
	const t = (en, bn) => tLabel(appLang, en, bn);
	const [subject, setSubject] = (0, import_react.useState)("All");
	const [search, setSearch] = (0, import_react.useState)("");
	const [previewExp, setPreviewExp] = (0, import_react.useState)(null);
	const [downloadedIds, setDownloadedIds] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	const [savingSharedId, setSavingSharedId] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const filteredExperiments = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		return HSC_PRACTICAL_PDFS.filter((exp) => {
			if (subject !== "All" && exp.subject !== subject) return false;
			if (!q) return true;
			return exp.title.toLowerCase().includes(q) || exp.titleBn.toLowerCase().includes(q) || exp.code.toLowerCase().includes(q) || exp.subject.toLowerCase().includes(q) || exp.subjectBn.toLowerCase().includes(q) || exp.theory.toLowerCase().includes(q) || exp.theoryBn.toLowerCase().includes(q);
		});
	}, [subject, search]);
	const classmatePdfs = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		return sharedDocs.filter((d) => {
			if (!(d.mimeType.toLowerCase().includes("pdf") || d.name.toLowerCase().endsWith(".pdf"))) return false;
			if (!q) return true;
			return d.name.toLowerCase().includes(q) || d.sender_name.toLowerCase().includes(q) || d.sender_section.toLowerCase().includes(q);
		});
	}, [sharedDocs, search]);
	const handleDownloadPractical = (exp) => {
		generatePracticalPdf(exp, studentName || "HSC Candidate");
		setDownloadedIds((prev) => new Set(prev).add(exp.id));
	};
	const handleDownloadSharedPdf = async (docItem) => {
		if (savingSharedId === docItem.id) return;
		setSavingSharedId(docItem.id);
		setError("");
		try {
			await downloadCloudMedia(docItem.url, docItem.name, docItem.name);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to download shared PDF.");
		} finally {
			setSavingSharedId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-emerald-950/35 dark:via-zinc-950 dark:to-teal-950/25 p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400",
								children: t("Free for All HSC Students · NCTB Lab Format", "সকল HSC শিক্ষার্থীর জন্য ফ্রি · NCTB ল্যাব ফরম্যাট")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold text-zinc-950 dark:text-zinc-50 mt-0.5",
								children: t("HSC Practical PDF Sheets & Viva Guide", "HSC ব্যবহারিক (Practical) PDF ও ভাইভা গাইড")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-600 dark:text-zinc-400 mt-1 max-w-2xl",
								children: t("Ready-to-print Physics, Chemistry, Biology, ICT, and Higher Math practical manuals with apparatus lists, formulas, step-by-step procedures, precautions, and board Viva Q&A.", "পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান, ICT ও উচ্চতর গণিতের যন্ত্রপাতি, মূলতত্ত্ব, কার্যপ্রণালি, সতর্কতা এবং বোর্ড পরীক্ষার ভাইভা প্রশ্নোত্তরসহ সম্পূর্ণ ব্যবহারিক PDF।")
							})
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "rounded-xl bg-emerald-600/15 px-3 py-1.5 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300 tabular-nums shrink-0",
						children: [
							HSC_PRACTICAL_PDFS.length,
							" ",
							t("Practicals", "টি পরীক্ষণ")
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: SUBJECT_FILTERS.map((f) => {
							const Icon = f.icon;
							const active = subject === f.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setSubject(f.id),
								className: `inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${active ? "bg-emerald-600 text-white" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-emerald-400"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? f.labelBn : f.labelEn })]
							}, f.id);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "relative w-full sm:w-64",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3.5 w-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: search,
							onChange: (e) => setSearch(e.target.value),
							placeholder: t("Search practical or viva...", "পরীক্ষণ বা ভাইভা খুঁজুন..."),
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 pl-8 pr-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
						})]
					})]
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-bold text-zinc-900 dark:text-zinc-100",
						children: t("NCTB HSC Practical Sheets (Downloadable PDF)", "NCTB HSC ব্যবহারিক শিট (ডাউনলোডযোগ্য PDF)")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-xs text-zinc-500 tabular-nums",
						children: [
							filteredExperiments.length,
							" ",
							t("results", "টি পাওয়া গেছে")
						]
					})]
				}), filteredExperiments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500",
					children: t("No practical sheets match your search.", "আপনার খোঁজা তথ্য অনুযায়ী কোনো ব্যবহারিক শিট পাওয়া যায়নি।")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: filteredExperiments.map((exp) => {
						const saved = downloadedIds.has(exp.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-between gap-3.5 hover:border-emerald-500/60 transition-colors bg-white dark:bg-zinc-950",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300",
											children: isBn ? exp.subjectBn : exp.subject
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-[11px] font-semibold text-zinc-400",
											children: exp.code
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 leading-snug",
										children: isBn ? exp.titleBn : exp.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] font-medium text-zinc-500 dark:text-zinc-400",
										children: [
											isBn ? exp.paperBn : exp.paper,
											" · ",
											exp.vivaQuestions.length,
											" ",
											t("Viva Q&A", "টি ভাইভা প্রশ্ন")
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl bg-zinc-50 dark:bg-zinc-900/70 px-3 py-2 text-[11px] font-mono text-emerald-700 dark:text-emerald-300 truncate",
										children: exp.formula
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed",
										children: isBn ? exp.theoryBn : exp.theory
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPreviewExp(exp),
									className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-emerald-500/50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Read & Viva", "পড়ুন ও ভাইভা") })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleDownloadPractical(exp),
									className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors",
									children: [saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saved ? t("Downloaded .pdf", "ডাউনলোড সম্পন্ন") : t("Download .pdf", "PDF ডাউনলোড") })]
								})]
							})]
						}, exp.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3 pt-2 border-t border-zinc-200 dark:border-zinc-800",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-bold text-zinc-900 dark:text-zinc-100",
						children: t("Classmate Shared PDFs (From Group Chat)", "সহপাঠীদের শেয়ার করা PDF (গ্রুপ চ্যাট থেকে)")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 dark:text-zinc-400",
						children: t("Any practical notebook, lab sheet, or PDF (up to 15 MB) sent in Group Chat automatically appears here.", "গ্রুপ চ্যাটে শেয়ার করা ১৫ MB পর্যন্ত যেকোনো ব্যবহারিক নোট বা PDF এখানে সরাসরি পাওয়া যাবে।")
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-xs text-zinc-500 tabular-nums",
						children: [classmatePdfs.length, " PDF"]
					})]
				}), classmatePdfs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-6 text-center text-xs text-zinc-500",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5 mx-auto mb-2 text-zinc-400" }), t("No PDFs uploaded in Group Chat yet. Send a PDF (max 15 MB) in Group Chat to share it here!", "গ্রুপ চ্যাটে এখনো কোনো PDF পাঠানো হয়নি। গ্রুপ চ্যাটে সর্বোচ্চ ১৫ MB-এর মধ্যে PDF শেয়ার করলে এখানে দেখা যাবে।")]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: classmatePdfs.map((docItem) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 font-mono text-[10px] font-bold text-rose-600 dark:text-rose-400",
								children: "PDF"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold truncate text-zinc-950 dark:text-zinc-50",
									children: docItem.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-500 truncate",
									children: [
										docItem.sender_name,
										" · ",
										formatFileSize(docItem.size),
										docItem.created_at ? ` · ${formatRelativeTime(docItem.created_at)}` : ""
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: docItem.url,
								target: "_blank",
								rel: "noopener noreferrer",
								"aria-label": t("Open PDF", "PDF খুলুন"),
								className: "flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-emerald-500",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: savingSharedId === docItem.id,
								onClick: () => void handleDownloadSharedPdf(docItem),
								"aria-label": t("Download PDF", "PDF ডাউনলোড"),
								className: "flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-50",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" })
							})]
						})]
					}, docItem.id))
				})]
			}),
			previewExp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm",
				role: "dialog",
				"aria-modal": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md px-5 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400",
									children: [
										isBn ? previewExp.subjectBn : previewExp.subject,
										" · ",
										previewExp.code
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50 mt-0.5",
									children: isBn ? previewExp.titleBn : previewExp.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500 mt-0.5",
									children: isBn ? previewExp.paperBn : previewExp.paper
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPreviewExp(null),
								"aria-label": t("Close preview", "প্রিভিউ বন্ধ করুন"),
								className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5 space-y-5 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-xs font-bold uppercase tracking-wide text-zinc-500 mb-2",
									children: t("Apparatus Required", "প্রয়োজনীয় যন্ত্রপাতি ও উপকরণ")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: (isBn ? previewExp.apparatusBn : previewExp.apparatus).map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-zinc-800 dark:text-zinc-200",
										children: item
									}, i))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/25 p-4 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-display text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300",
											children: t("Theory & Working Formula", "মূলতত্ত্ব ও ব্যবহৃত সূত্র")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-zinc-800 dark:text-zinc-200 leading-relaxed",
											children: isBn ? previewExp.theoryBn : previewExp.theory
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "rounded-xl bg-white dark:bg-zinc-950 border border-emerald-200 dark:border-emerald-900/60 px-3 py-2 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 overflow-x-auto",
											children: previewExp.formula
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-xs font-bold uppercase tracking-wide text-zinc-500 mb-2",
									children: t("Step-by-Step Procedure", "কার্যপ্রণালি")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "space-y-2 list-decimal pl-4 text-zinc-700 dark:text-zinc-300 leading-relaxed",
									children: (isBn ? previewExp.procedureStepsBn : previewExp.procedureSteps).map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: step }, i))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-zinc-900 dark:text-zinc-100 mb-1",
										children: t("Sample Observation & Calculation", "নমুনা পর্যবেক্ষণ ও হিসাব")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed",
										children: isBn ? previewExp.observationSummaryBn : previewExp.observationSummary
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-xs font-bold uppercase tracking-wide text-zinc-500 mb-1.5",
									children: t("Precautions", "সতর্কতা")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-1 list-disc pl-4 text-zinc-600 dark:text-zinc-400",
									children: (isBn ? previewExp.precautionsBn : previewExp.precautions).map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: p }, i))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-violet-200 dark:border-violet-900/50 bg-violet-50/60 dark:bg-violet-950/20 p-4 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 text-violet-700 dark:text-violet-300 font-display text-xs font-bold uppercase tracking-wide",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Board Practical Viva Voce Q&A", "বোর্ড ব্যবহারিক ভাইভা প্রশ্ন ও উত্তর") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2.5",
										children: previewExp.vivaQuestions.map((vq, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-white dark:bg-zinc-950 border border-violet-100 dark:border-violet-900/40 p-3 space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-semibold text-zinc-950 dark:text-zinc-50",
												children: [
													idx + 1,
													". ",
													isBn ? vq.qBn : vq.q
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-zinc-600 dark:text-zinc-400 leading-relaxed",
												children: [
													t("Ans:", "উত্তর:"),
													" ",
													isBn ? vq.aBn : vq.a
												]
											})]
										}, idx))
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sticky bottom-0 flex items-center justify-end gap-2 border-t border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 px-5 py-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPreviewExp(null),
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300",
								children: t("Close", "বন্ধ করুন")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleDownloadPractical(previewExp),
								className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Download Practical .pdf", "ব্যবহারিক .pdf ডাউনলোড") })]
							})]
						})
					]
				})
			})
		]
	});
}
// src/components/ResourceLibraryView.tsx
var RAW_RESOURCES = [
	{
		id: "res_nctb",
		title: "National Curriculum & Textbook Board (NCTB)",
		detail: "Official national curriculum, HSC textbooks, and curriculum circulars.",
		url: "https://nctb.gov.bd/",
		category: "Official Bangladesh",
		icon: BookOpen
	},
	{
		id: "res_educationboard",
		title: "Education Board Bangladesh",
		detail: "Board exam results, official notices, and central board portal.",
		url: "https://educationboard.gov.bd/",
		category: "Official Bangladesh",
		icon: Globe
	},
	{
		id: "res_moedu",
		title: "Ministry of Education (SHED)",
		detail: "Secondary & Higher Education Division circulars and academic calendar updates.",
		url: "https://moedu.gov.bd/",
		category: "Official Bangladesh",
		icon: FileText
	},
	{
		id: "res_khan_academy",
		title: "Khan Academy",
		detail: "Free interactive practice and concept videos across Physics, Chemistry, Math, Biology, and Economics.",
		url: "https://www.khanacademy.org/",
		category: "Learning",
		icon: Youtube
	}
];
function ResourceLibraryView({ currentUser, bookmarkedResourceIds, isPro = false, appLang = "en", onOpenMonetize = () => {} }) {
	const [filter, setFilter] = (0, import_react.useState)("All");
	const [resourceQuery, setResourceQuery] = (0, import_react.useState)("");
	const [sharedDocs, setSharedDocs] = (0, import_react.useState)([]);
	const [loadingDocs, setLoadingDocs] = (0, import_react.useState)(true);
	const [decks, setDecks] = (0, import_react.useState)([]);
	const [loadingDecks, setLoadingDecks] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [togglingId, setTogglingId] = (0, import_react.useState)(null);
	const [downloadingId, setDownloadingId] = (0, import_react.useState)(null);
	const [pdfGeneratorTrigger, setPdfGeneratorTrigger] = (0, import_react.useState)(0);
	const [previewDoc, setPreviewDoc] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const applyKind = (kind) => {
			if (kind === "pdf_pack") setFilter("PDF Packs");
			else if (kind === "practical") setFilter("Practical");
			else if (kind === "notes") setFilter("All");
			try {
				window.sessionStorage.removeItem(FOCUS_RESOURCE_KIND_KEY);
			} catch {}
		};
		try {
			const pending = window.sessionStorage.getItem(FOCUS_RESOURCE_KIND_KEY);
			if (pending) applyKind(pending);
		} catch {}
		const onOpen = (e) => {
			const detail = e.detail;
			applyKind(detail?.kind);
		};
		window.addEventListener("hsc-os-open-resources", onOpen);
		return () => {
			window.removeEventListener("hsc-os-open-resources", onOpen);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		setLoadingDocs(true);
		const unsub = subscribeToSharedResourceDocuments((docs) => {
			setSharedDocs(docs);
			setLoadingDocs(false);
		}, (err) => {
			setError(err.message || "Could not load shared study documents.");
			setLoadingDocs(false);
		});
		return () => unsub();
	}, []);
	(0, import_react.useEffect)(() => {
		setLoadingDecks(true);
		const unsub = subscribeToUserFlashcardDecks(currentUser.id, (list) => {
			setDecks(list);
			setLoadingDecks(false);
		}, (err) => {
			setError(err.message || "Could not load flashcard decks.");
			setLoadingDecks(false);
		});
		return () => unsub();
	}, [currentUser.id]);
	const totalDueFlashcards = (0, import_react.useMemo)(() => decks.reduce((sum, deck) => sum + getDeckStats(deck).due, 0), [decks]);
	const normalizedQuery = resourceQuery.trim().toLowerCase();
	const safeResources = RAW_RESOURCES.map((item) => ({
		...item,
		safeUrl: validateSafeExternalUrl(item.url)
	})).filter((item) => {
		if (!item.safeUrl) return false;
		if (filter !== "All" && item.category !== filter) return false;
		if (!normalizedQuery) return true;
		return `${item.title} ${item.detail} ${item.category} ${item.url}`.toLowerCase().includes(normalizedQuery);
	});
	const filteredSharedDocs = (0, import_react.useMemo)(() => {
		if (!normalizedQuery) return sharedDocs;
		return sharedDocs.filter((docItem) => `${docItem.name} ${docItem.sender_name} ${docItem.sender_section || ""} ${docItem.mimeType}`.toLowerCase().includes(normalizedQuery));
	}, [sharedDocs, normalizedQuery]);
	const showPractical = filter === "Practical";
	const showPdfPacks = filter === "PDF Packs";
	const showFlashcards = filter === "Flashcards";
	const showCurated = filter !== "Practical" && filter !== "Shared Documents" && filter !== "Flashcards" && filter !== "PDF Packs";
	const showSharedDocs = filter === "All" || filter === "Shared Documents";
	const handleBookmarkResource = async (res) => {
		if (togglingId === res.id) return;
		setTogglingId(res.id);
		setError("");
		try {
			await toggleResourceBookmark(currentUser.id, res);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to update bookmark.");
		} finally {
			setTogglingId(null);
		}
	};
	const handleDownloadDocument = async (docItem) => {
		if (downloadingId === docItem.id) return;
		setDownloadingId(docItem.id);
		setError("");
		try {
			await downloadCloudMedia(docItem.url, docItem.name, docItem.name);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to download document.");
		} finally {
			setDownloadingId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 sm:p-6 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold uppercase tracking-widest text-violet-500",
						children: "Learn and explore"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-1 font-display text-2xl font-bold",
						children: "Resource Library"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-sm text-zinc-500 max-w-2xl",
						children: "Verified starting links to official Bangladesh education portals, open study platforms, and PDF/DOCX/PPTX documents shared by classmates. Save favorites to your Profile bookmarks."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "inline-flex flex-wrap rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-1 text-xs",
					children: [
						"All",
						"Practical",
						"PDF Packs",
						"Official Bangladesh",
						"Learning",
						"Shared Documents",
						"Flashcards"
					].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setFilter(tab),
						className: `inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors whitespace-nowrap ${filter === tab ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm" : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"}`,
						children: [
							tab === "Practical" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "h-3.5 w-3.5 text-emerald-500" }),
							tab === "PDF Packs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-3.5 w-3.5 text-amber-500" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab === "All" ? tLabel(appLang, "All", "সকল") : tab === "Practical" ? tLabel(appLang, "Practical PDF", "ব্যবহারিক PDF") : tab === "PDF Packs" ? tLabel(appLang, "PDF Packs", "PDF প্যাক") : tab === "Flashcards" ? tLabel(appLang, "Interactive Flashcards", "ইন্টারেক্টিভ ফ্ল্যাশকার্ড") : tab }),
							tab === "Practical" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums",
								children: HSC_PRACTICAL_PDFS.length
							}),
							tab === "PDF Packs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-700 dark:text-amber-300 tabular-nums",
								children: HSC_CURATED_PDF_PACKS.length
							}),
							tab === "Flashcards" && totalDueFlashcards > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md bg-violet-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white tabular-nums",
								children: totalDueFlashcards
							})
						]
					}, tab))
				})]
			}),
			(showCurated || showSharedDocs) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative max-w-lg",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: resourceQuery,
						onChange: (e) => setResourceQuery(e.target.value),
						placeholder: tLabel(appLang, "Search study notes, shared PDFs, or portals (voice supported)...", "স্টাডি নোটস, শেয়ারকৃত PDF বা পোর্টাল খুঁজুন (মাইকে বলুন বা লিখুন)..."),
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 pl-9 pr-24 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1",
						children: [resourceQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setResourceQuery(""),
							"aria-label": tLabel(appLang, "Clear search", "সার্চ মুছুন"),
							className: "flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceSearchButton, {
							appLang,
							showLangChip: true,
							onTranscript: (txt) => setResourceQuery(txt)
						})]
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300",
				children: error
			}),
			filter === "All" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 lg:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/20 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
									children: tLabel(appLang, "HSC Practical PDFs", "HSC ব্যবহারিক (Practical) PDF")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-600 dark:text-zinc-400 mt-0.5",
									children: tLabel(appLang, `${HSC_PRACTICAL_PDFS.length} NCTB lab sheets + Viva Q&A & classmate PDFs.`, `${HSC_PRACTICAL_PDFS.length}টি NCTB ল্যাব শিট, ভাইভা ও সহপাঠীদের শেয়ারকৃত PDF।`)
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setFilter("Practical"),
							className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Open Practicals", "ব্যবহারিক খুলুন") })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/20 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
									children: tLabel(appLang, "HSC Pro PDF Study Packs", "HSC প্রো PDF স্টাডি প্যাক")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-zinc-600 dark:text-zinc-400 mt-0.5",
									children: [
										HSC_CURATED_PDF_PACKS.length,
										" curated exam notes & formula sheets ready for",
										" ",
										isPro ? "instant .pdf download." : "Pro pass holders."
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setFilter("PDF Packs"),
							className: "inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-500 transition-colors shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Browse PDF Packs", "PDF প্যাক দেখুন") })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border border-violet-200 dark:border-violet-800/60 bg-violet-50/60 dark:bg-violet-950/20 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
									children: tLabel(appLang, "Interactive Flashcards", "ইন্টারেক্টিভ ফ্ল্যাশকার্ড")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-600 dark:text-zinc-400 mt-0.5",
									children: decks.length === 0 ? tLabel(appLang, "Upload any study PDF to auto-generate custom flashcards & test your knowledge in Quiz Arena.", "যেকোনো স্টাডি PDF আপলোড করে ফ্ল্যাশকার্ড তৈরি করুন এবং কুইজ অ্যারেনায় নিজেকে যাচাই করুন।") : `${decks.length} custom ${decks.length === 1 ? "deck" : "decks"} · ${totalDueFlashcards} card${totalDueFlashcards === 1 ? "" : "s"} due · PDF generator & Quiz Arena.`
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setPdfGeneratorTrigger((n) => n + 1);
									setFilter("Flashcards");
								},
								className: "inline-flex items-center gap-1.5 rounded-xl border border-violet-300 dark:border-violet-700 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-500/10 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "PDF → Cards", "PDF → কার্ড") })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setFilter("Flashcards"),
								className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Open Flashcards", "ফ্ল্যাশকার্ড খুলুন") })]
							})]
						})]
					})
				]
			}),
			showPractical && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PracticalPdfLibrary, {
				studentName: currentUser.full_name,
				sharedDocs,
				appLang
			}),
			showPdfPacks && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PdfPackDownloader, {
				currentUser,
				isPro,
				appLang,
				onOpenMonetize
			}),
			showFlashcards && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlashcardsTool, {
				currentUser,
				decks,
				loading: loadingDecks,
				appLang,
				openPdfGeneratorNonce: pdfGeneratorTrigger
			}),
			showCurated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "space-y-3",
				children: safeResources.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500",
					children: "No verified resources match this filter."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: safeResources.map(({ id, title, detail, safeUrl, category, icon: Icon }) => {
						const isSaved = bookmarkedResourceIds.has(id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "group rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 hover:border-violet-400 transition-colors flex flex-col justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-medium text-zinc-400",
											children: category
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: togglingId === id,
											onClick: () => void handleBookmarkResource({
												id,
												title,
												subtitle: category,
												snippet: detail,
												url: safeUrl
											}),
											"aria-label": isSaved ? `Remove ${title} bookmark` : `Bookmark ${title}`,
											"aria-pressed": isSaved,
											title: isSaved ? "Saved in Profile Bookmarks" : "Save to Profile Bookmarks",
											className: `flex h-9 w-9 items-center justify-center rounded-xl border transition-colors disabled:opacity-50 ${isSaved ? "border-violet-500/40 bg-violet-500/10 text-violet-600 dark:text-violet-400" : "border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-400"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `h-4 w-4 ${isSaved ? "fill-current" : ""}` })
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-4 font-display font-bold text-zinc-950 dark:text-zinc-50",
									children: title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400",
									children: detail
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: safeUrl,
								target: "_blank",
								rel: "noopener noreferrer nofollow",
								className: "inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline break-all",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: safeUrl }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5 shrink-0" })]
							})]
						}, id);
					})
				})
			}),
			showSharedDocs && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50",
						children: "Shared Study Documents"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 dark:text-zinc-400",
						children: "PDFs, slides, spreadsheets, and notes uploaded by approved students in Study Group Chat."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-xs text-zinc-500 tabular-nums",
						children: [
							filteredSharedDocs.length,
							" ",
							filteredSharedDocs.length === 1 ? "file" : "files"
						]
					})]
				}), loadingDocs ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 py-6 text-center",
					children: "Loading shared documents..."
				}) : filteredSharedDocs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "h-5 w-5 text-zinc-400 mx-auto mb-2" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-zinc-900 dark:text-zinc-100",
							children: normalizedQuery ? tLabel(appLang, "No matching documents", "কোনো মিল পাওয়া যায়নি") : tLabel(appLang, "No shared documents yet", "এখনো কোনো শেয়ারকৃত ডকুমেন্ট নেই")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 mt-1",
							children: normalizedQuery ? tLabel(appLang, `No shared notes matched "${resourceQuery.trim()}". Try clearing the search.`, `"${resourceQuery.trim()}" দিয়ে কোনো নোট পাওয়া যায়নি।`) : "Upload PDF, DOCX, PPTX, XLSX, or TXT files in Group Chat to appear here for bookmarking."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: filteredSharedDocs.map((docItem) => {
						const isSaved = bookmarkedResourceIds.has(docItem.id);
						const badge = getFileTypeBadge(docItem.mimeType, docItem.name);
						const canPreview = isInlinePreviewableFile(docItem.mimeType, docItem.name);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-between gap-3 hover:border-violet-400 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 font-mono text-[10px] font-bold text-violet-600 dark:text-violet-400",
										children: badge
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate",
												children: docItem.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate",
												children: [
													"Shared by ",
													docItem.sender_name,
													docItem.sender_section ? ` · ${docItem.sender_section}` : ""
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-mono text-zinc-400 tabular-nums mt-0.5",
												children: [formatFileSize(docItem.size), docItem.created_at ? ` · ${formatRelativeTime(docItem.created_at)}` : ""]
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: togglingId === docItem.id,
									onClick: () => void handleBookmarkResource({
										id: docItem.id,
										title: docItem.name,
										subtitle: `${badge} Document · ${docItem.sender_name}`,
										snippet: docItem.sender_section ? `Shared in ${docItem.sender_section} study chat` : "Shared study document",
										url: docItem.url,
										attachmentName: docItem.name,
										attachmentType: docItem.mimeType,
										attachmentSize: docItem.size
									}),
									"aria-label": isSaved ? `Remove ${docItem.name} bookmark` : `Bookmark ${docItem.name}`,
									"aria-pressed": isSaved,
									title: isSaved ? "Saved in Profile Bookmarks" : "Save to Profile Bookmarks",
									className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors disabled:opacity-50 ${isSaved ? "border-violet-500/40 bg-violet-500/10 text-violet-600 dark:text-violet-400" : "border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-400"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `h-4 w-4 ${isSaved ? "fill-current" : ""}` })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pt-1",
								children: [canPreview && (docItem.url.startsWith("/api/files/") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPreviewDoc(docItem),
									className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open" })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: docItem.url,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open" })]
								})), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: downloadingId === docItem.id,
									onClick: () => void handleDownloadDocument(docItem),
									className: "inline-flex items-center gap-1 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: downloadingId === docItem.id ? "Saving..." : "Download" })]
								})]
							})]
						}, docItem.id);
					})
				})]
			}),
			previewDoc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePreviewModal, {
				url: previewDoc.url,
				name: previewDoc.name,
				mimeType: previewDoc.mimeType,
				size: previewDoc.size,
				onClose: () => setPreviewDoc(null)
			})
		]
	});
}
export { ResourceLibraryView };
