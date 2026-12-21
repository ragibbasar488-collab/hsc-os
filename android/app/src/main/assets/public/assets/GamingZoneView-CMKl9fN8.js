import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as ArrowDown, C as Timer, Et as Lightbulb, Fn as Brain, Ht as Gamepad2, Jn as Atom, Lt as Grid2x2, Ot as Layers, Pn as Calculator, Pt as Heart, Qn as ArrowLeft, Sn as CircleCheck, U as RotateCcw, Wt as Flame, Y as Play, Yn as ArrowUp, Zn as ArrowRight, b as TriangleAlert, c as VolumeX, en as Eye, k as Sparkles, l as Volume2, rt as Pause, sn as Crown, t as Zap, tr as require_react, un as Compass, y as Trophy, yn as CircleX, zn as BookOpen, zt as GraduationCap } from "./vendor-icons-D8IG7mMx.js";
import { S as formatRelativeTime, submitGameScore, subscribeToGameLeaderboard } from "./store-CslJW0zv.js";
import { n as tLabel, o as translateMcqQuestion, s as translateStreamLabel } from "./i18n-B57dnCNP.js";
import { b as Avatar } from "./AuthenticatedApp-D4Kfhqaw.js";
import { t as require_jsx_runtime } from "./vendor-react-a1lueAoP.js";
import { r as HSC_MCQ_BANK } from "./hscFormulas-D2_T9Edx.js";
// src/lib/gameAudio.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var audioCtx = null;
function getCtx() {
	if (typeof window === "undefined") return null;
	const Ctx = window.AudioContext || window.webkitAudioContext;
	if (!Ctx) return null;
	if (!audioCtx) audioCtx = new Ctx();
	if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
	return audioCtx;
}
function tone(freq, durationMs, type = "sine", volume = .06, delaySec = 0) {
	const ctx = getCtx();
	if (!ctx) return;
	try {
		const start = ctx.currentTime + delaySec;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = type;
		osc.frequency.setValueAtTime(freq, start);
		gain.gain.setValueAtTime(volume, start);
		gain.gain.exponentialRampToValueAtTime(1e-4, start + durationMs / 1e3);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(start);
		osc.stop(start + durationMs / 1e3 + .02);
	} catch {}
}
var gameAudio = {
	pop(muted) {
		if (muted) return;
		tone(580, 75, "triangle", .07);
		tone(760, 85, "sine", .05, .04);
	},
	slide(muted) {
		if (muted) return;
		tone(320, 45, "sine", .04);
	},
	match(muted) {
		if (muted) return;
		tone(523.25, 90, "triangle", .06, 0);
		tone(659.25, 110, "triangle", .06, .06);
	},
	signal(muted) {
		if (muted) return;
		tone(880, 110, "sine", .08);
	},
	win(muted) {
		if (muted) return;
		tone(523.25, 110, "triangle", .07, 0);
		tone(659.25, 110, "triangle", .07, .09);
		tone(783.99, 140, "triangle", .08, .18);
		tone(1046.5, 220, "triangle", .08, .28);
	},
	gameOver(muted) {
		if (muted) return;
		tone(330, 120, "sawtooth", .045, 0);
		tone(220, 220, "sawtooth", .045, .11);
	}
};
// src/components/games/EquationDuelGame.tsx
var import_jsx_runtime = require_jsx_runtime();
function generateEquationPuzzle(level) {
	const mode = Math.floor(Math.random() * 4);
	let prompt = "";
	let tag = "Algebra";
	let correctVal = 0;
	if (mode === 0) {
		tag = "Algebra";
		const a = 2 + Math.floor(Math.random() * (3 + Math.min(4, level)));
		const x = 2 + Math.floor(Math.random() * 14);
		const b = 1 + Math.floor(Math.random() * 20);
		prompt = `${a}x + ${b} = ${a * x + b}   →   x = ?`;
		correctVal = x;
	} else if (mode === 1) {
		tag = "Mental Math";
		const x = 11 + Math.floor(Math.random() * 16);
		const y = 4 + Math.floor(Math.random() * 9);
		const z = 3 + Math.floor(Math.random() * 15);
		prompt = `(${x} × ${y}) − ${z} = ?`;
		correctVal = x * y - z;
	} else if (mode === 2) {
		tag = "ICT Binary";
		const val = 5 + Math.floor(Math.random() * 27);
		prompt = `(${val.toString(2)})₂ = (?)₁₀`;
		correctVal = val;
	} else {
		tag = "Exponent & Log";
		const base = Math.random() < .5 ? 2 : 3;
		const exp = 2 + Math.floor(Math.random() * (base === 2 ? 5 : 3));
		prompt = `log_${base}(${Math.pow(base, exp)}) = ?`;
		correctVal = exp;
	}
	const distractors = /* @__PURE__ */ new Set([correctVal]);
	while (distractors.size < 4) {
		const delta = Math.floor(Math.random() * 7) - 3 || 2;
		const candidate = Math.max(0, correctVal + delta);
		distractors.add(candidate);
	}
	const optionsNum = Array.from(distractors);
	for (let i = optionsNum.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[optionsNum[i], optionsNum[j]] = [optionsNum[j], optionsNum[i]];
	}
	return {
		prompt,
		tag,
		options: optionsNum.map((n) => String(n)),
		answerIndex: optionsNum.indexOf(correctVal)
	};
}
var ROUND_SECONDS$2 = 60;
function EquationDuelGame({ muted, personalBest, lang = "en", onFinishScore }) {
	const isBn = lang === "bn";
	const t = (en, bn) => tLabel(lang, en, bn);
	const [gameState, setGameState] = (0, import_react.useState)("TITLE_MENU");
	const [puzzle, setPuzzle] = (0, import_react.useState)(() => generateEquationPuzzle(1));
	const [timeLeft, setTimeLeft] = (0, import_react.useState)(ROUND_SECONDS$2);
	const [score, setScore] = (0, import_react.useState)(0);
	const [streak, setStreak] = (0, import_react.useState)(0);
	const [solved, setSolved] = (0, import_react.useState)(0);
	const [flash, setFlash] = (0, import_react.useState)(null);
	const mutedRef = (0, import_react.useRef)(muted);
	mutedRef.current = muted;
	const scoreRef = (0, import_react.useRef)(0);
	const solvedRef = (0, import_react.useRef)(0);
	const endRound = (0, import_react.useCallback)(() => {
		setGameState("GAME_OVER");
		const finalScore = scoreRef.current;
		if (finalScore > 0) {
			gameAudio.win(mutedRef.current);
			onFinishScore(finalScore, isBn ? `${finalScore} পয়েন্ট · ${solvedRef.current} সমাধান` : `${finalScore} pts · ${solvedRef.current} solved`);
		} else gameAudio.gameOver(mutedRef.current);
	}, [isBn, onFinishScore]);
	(0, import_react.useEffect)(() => {
		if (gameState !== "PLAYING") return;
		const id = window.setInterval(() => {
			setTimeLeft((prev) => {
				if (prev <= 1) {
					window.clearInterval(id);
					endRound();
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(id);
	}, [gameState, endRound]);
	const startNewGame = () => {
		scoreRef.current = 0;
		solvedRef.current = 0;
		setScore(0);
		setStreak(0);
		setSolved(0);
		setTimeLeft(ROUND_SECONDS$2);
		setFlash(null);
		setPuzzle(generateEquationPuzzle(1));
		setGameState("PLAYING");
		gameAudio.signal(muted);
	};
	const handleAnswer = (0, import_react.useCallback)((idx) => {
		if (gameState !== "PLAYING") return;
		if (idx === puzzle.answerIndex) {
			const nextStreak = streak + 1;
			solvedRef.current += 1;
			const gained = 100 + Math.min(150, nextStreak * 20);
			scoreRef.current += gained;
			setScore(scoreRef.current);
			setStreak(nextStreak);
			setSolved(solvedRef.current);
			setFlash("ok");
			gameAudio.match(mutedRef.current);
		} else {
			setStreak(0);
			setFlash("bad");
			gameAudio.gameOver(mutedRef.current);
		}
		setPuzzle(generateEquationPuzzle(Math.floor(solvedRef.current / 4) + 1));
		window.setTimeout(() => setFlash(null), 180);
	}, [
		gameState,
		puzzle.answerIndex,
		streak
	]);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if (gameState !== "PLAYING") return;
			const num = Number(e.key);
			if (num >= 1 && num <= 4) {
				e.preventDefault();
				handleAnswer(num - 1);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [gameState, handleAnswer]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-4 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-500",
							children: t("Score", "স্কোর")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-base font-bold tabular-nums",
							children: score
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-500",
							children: t("Solved", "সমাধান")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-base font-bold tabular-nums text-emerald-600 dark:text-emerald-400",
							children: solved
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-500",
							children: t("Combo", "কম্বো")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-base font-bold tabular-nums text-amber-500 inline-flex items-center gap-1 ml-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-4 w-4" }),
								streak,
								"x"
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-500",
							children: t("Time", "সময়")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-base font-bold tabular-nums text-violet-600 dark:text-violet-400 inline-flex items-center gap-1 ml-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-4 w-4" }),
								timeLeft,
								"s"
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-500",
							children: t("Best", "সেরা")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-base font-bold tabular-nums",
							children: personalBest
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5",
					children: [
						gameState === "PLAYING" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setGameState("PAUSED"),
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Pause", "বিরতি") })]
						}),
						gameState === "PAUSED" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setGameState("PLAYING"),
							className: "rounded-xl bg-violet-600 text-white px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Resume", "চালু") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: startNewGame,
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Restart", "পুনরায়") })]
						})
					]
				})]
			}),
			gameState === "TITLE_MENU" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-6 text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-display text-base font-bold",
						children: t("Quick Equation Logic (60s)", "দ্রুত সমীকরণ ও লজিক (৬০ সেকেন্ড)")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 mt-1 max-w-md mx-auto leading-relaxed",
						children: t("Solve rapid Algebra, ICT Binary-to-Decimal, Logarithm, and mental arithmetic without a calculator! Great prep for Admission & HSC MCQ.", "ক্যালকুলেটর ছাড়াই দ্রুত বীজগণিত, ICT বাইনারি রূপান্তর, লগারিদম ও মানসাঙ্ক সমাধান করুন!")
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: startNewGame,
						className: "inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Start Calculation Sprint", "সমাধান স্প্রিন্ট শুরু করুন") })]
					})
				]
			}),
			gameState === "PAUSED" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-zinc-100 dark:bg-zinc-900 p-8 text-center space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-base font-bold",
					children: t("Paused", "বিরতিতে আছে")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setGameState("PLAYING"),
					className: "rounded-xl bg-violet-600 px-5 py-2 text-xs font-semibold text-white",
					children: t("Resume", "চালিয়ে যান")
				})]
			}),
			gameState === "PLAYING" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `rounded-2xl border p-5 sm:p-6 space-y-5 transition-colors ${flash === "ok" ? "border-emerald-400 bg-emerald-50/40 dark:bg-emerald-950/20" : flash === "bad" ? "border-rose-400 bg-rose-50/40 dark:bg-rose-950/20" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-block rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest",
						children: puzzle.tag
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-2xl sm:text-3xl font-bold py-3 text-zinc-950 dark:text-zinc-50",
						children: puzzle.prompt
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2.5",
					children: puzzle.options.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleAnswer(idx),
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-500 px-4 py-3 text-base font-mono font-bold transition-colors flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
							className: "rounded bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-500",
							children: idx + 1
						})]
					}, `${opt}-${idx}`))
				})]
			}),
			gameState === "GAME_OVER" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-violet-200 dark:border-violet-900/60 bg-violet-50/60 dark:bg-violet-950/25 p-6 text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-display text-lg font-bold",
						children: t("Time Up!", "সময় শেষ!")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-600 dark:text-zinc-400",
						children: t(`Solved ${solved} equations for ${score} total points.`, `${solved}টি সমীকরণ সমাধান করে ${score} পয়েন্ট অর্জন করেছেন।`)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: startNewGame,
						className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Play Again", "আবার খেলুন") })]
					})
				]
			})
		]
	});
}
// src/components/games/HscFormulaRushGame.tsx
var ROUND_SECONDS$1 = 60;
function shuffleQuestions(list) {
	const copy = [...list];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}
function HscFormulaRushGame({ muted, personalBest, lang = "en", onFinishScore }) {
	const t = (en, bn) => tLabel(lang, en, bn);
	const [gameState, setGameState] = (0, import_react.useState)("TITLE_MENU");
	const [category, setCategory] = (0, import_react.useState)("All");
	const [deck, setDeck] = (0, import_react.useState)(() => shuffleQuestions(HSC_MCQ_BANK));
	const [index, setIndex] = (0, import_react.useState)(0);
	const [timeLeft, setTimeLeft] = (0, import_react.useState)(ROUND_SECONDS$1);
	const [score, setScore] = (0, import_react.useState)(0);
	const [streak, setStreak] = (0, import_react.useState)(0);
	const [maxStreak, setMaxStreak] = (0, import_react.useState)(0);
	const [correctCount, setCorrectCount] = (0, import_react.useState)(0);
	const [answeredCount, setAnsweredCount] = (0, import_react.useState)(0);
	const [pickedOption, setPickedOption] = (0, import_react.useState)(null);
	const mutedRef = (0, import_react.useRef)(muted);
	mutedRef.current = muted;
	const scoreRef = (0, import_react.useRef)(0);
	const correctRef = (0, import_react.useRef)(0);
	const answeredRef = (0, import_react.useRef)(0);
	const maxStreakRef = (0, import_react.useRef)(0);
	const advanceTimerRef = (0, import_react.useRef)(null);
	const pool = (0, import_react.useMemo)(() => {
		if (category === "All") return HSC_MCQ_BANK;
		if (category === "Science") return HSC_MCQ_BANK.filter((q) => q.stream === "Science");
		if (category === "Commerce & Humanities") return HSC_MCQ_BANK.filter((q) => q.stream === "Commerce" || q.stream === "Humanities");
		return HSC_MCQ_BANK.filter((q) => q.stream === "Common (Bangla/Eng/ICT)");
	}, [category]);
	const finishRound = (0, import_react.useCallback)(() => {
		if (advanceTimerRef.current) {
			window.clearTimeout(advanceTimerRef.current);
			advanceTimerRef.current = null;
		}
		gameAudio.gameOver(mutedRef.current);
		setGameState("GAME_OVER");
		onFinishScore(scoreRef.current, `${scoreRef.current} pts (${correctRef.current}/${answeredRef.current}, ${maxStreakRef.current}x streak)`);
	}, [onFinishScore]);
	const startNewGame = (0, import_react.useCallback)(() => {
		if (advanceTimerRef.current) {
			window.clearTimeout(advanceTimerRef.current);
			advanceTimerRef.current = null;
		}
		const nextDeck = shuffleQuestions(pool.length > 0 ? pool : HSC_MCQ_BANK);
		setDeck(nextDeck);
		setIndex(0);
		setTimeLeft(ROUND_SECONDS$1);
		scoreRef.current = 0;
		correctRef.current = 0;
		answeredRef.current = 0;
		maxStreakRef.current = 0;
		setScore(0);
		setStreak(0);
		setMaxStreak(0);
		setCorrectCount(0);
		setAnsweredCount(0);
		setPickedOption(null);
		setGameState("PLAYING");
	}, [pool]);
	(0, import_react.useEffect)(() => {
		if (gameState !== "PLAYING") return;
		const timer = window.setInterval(() => {
			setTimeLeft((prev) => {
				if (prev <= 1) {
					window.clearInterval(timer);
					finishRound();
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [gameState, finishRound]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
		};
	}, []);
	const currentQuestion = deck[index % deck.length] || HSC_MCQ_BANK[0];
	const translatedQuestion = translateMcqQuestion(currentQuestion, lang);
	const translatedStream = translateStreamLabel(currentQuestion.stream, lang);
	const multiplier = Math.min(4, 1 + Math.floor(streak / 3));
	const categoryLabel = (cat) => {
		if (cat === "All") return t("All", "সকল");
		if (cat === "Science") return t("Science", "বিজ্ঞান");
		if (cat === "Commerce & Humanities") return t("Commerce & Humanities", "ব্যবসায় ও মানবিক");
		return t("ICT & English", "ICT ও ইংরেজি");
	};
	const handleAnswer = (optIdx) => {
		if (gameState !== "PLAYING" || pickedOption !== null) return;
		setPickedOption(optIdx);
		const isCorrect = optIdx === currentQuestion.correctIndex;
		answeredRef.current += 1;
		setAnsweredCount(answeredRef.current);
		if (isCorrect) {
			const nextStreak = streak + 1;
			const gained = 100 * Math.min(4, 1 + Math.floor(streak / 3));
			scoreRef.current += gained;
			correctRef.current += 1;
			maxStreakRef.current = Math.max(maxStreakRef.current, nextStreak);
			setScore(scoreRef.current);
			setStreak(nextStreak);
			setMaxStreak(maxStreakRef.current);
			setCorrectCount(correctRef.current);
			gameAudio.pop(mutedRef.current);
		} else setStreak(0);
		advanceTimerRef.current = window.setTimeout(() => {
			setPickedOption(null);
			setIndex((prev) => {
				if (prev + 1 >= deck.length) {
					setDeck(shuffleQuestions(pool.length > 0 ? pool : HSC_MCQ_BANK));
					return 0;
				}
				return prev + 1;
			});
		}, 650);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3.5 py-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-zinc-500 dark:text-zinc-400",
						children: [t("Score", "স্কোর"), " "]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono font-bold tabular-nums",
						children: score
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "text-zinc-300 dark:text-zinc-700",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-3.5 w-3.5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono font-bold tabular-nums text-amber-600 dark:text-amber-400",
							children: [
								streak,
								" (",
								multiplier,
								"x)"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "text-zinc-300 dark:text-zinc-700",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-3.5 w-3.5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `font-mono font-bold tabular-nums ${timeLeft <= 10 && gameState === "PLAYING" ? "text-red-500" : ""}`,
							children: [timeLeft, "s"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "text-zinc-300 dark:text-zinc-700",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-zinc-500 dark:text-zinc-400",
						children: [t("Best", "সেরা"), " "]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono font-bold tabular-nums",
						children: Math.max(personalBest, score)
					})] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5",
				children: [
					gameState === "PLAYING" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setGameState("PAUSED"),
						className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-3.5 w-3.5" }), t("Pause", "বিরতি")]
					}),
					gameState === "PAUSED" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setGameState("PLAYING"),
						className: "inline-flex items-center gap-1 rounded-xl bg-violet-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), t("Resume", "চালু")]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: startNewGame,
						className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), t("Restart", "পুনরায়")]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 min-h-[340px] flex flex-col justify-between",
			children: [gameState === "PLAYING" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							translatedQuestion.subject,
							" · ",
							translatedStream
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-zinc-500",
							children: [
								correctCount,
								"/",
								answeredCount,
								" ",
								t("correct", "সঠিক")
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-display text-base sm:text-lg font-bold leading-snug text-zinc-950 dark:text-zinc-50",
						children: translatedQuestion.question
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
						children: translatedQuestion.options.map((opt, optIdx) => {
							const isPicked = pickedOption === optIdx;
							const isRight = currentQuestion.correctIndex === optIdx;
							let btnStyle = "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 hover:border-violet-500";
							if (pickedOption !== null) {
								if (isRight) btnStyle = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200";
								else if (isPicked) btnStyle = "border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200";
								else btnStyle = "border-zinc-200 dark:border-zinc-800 opacity-50";
							}
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: pickedOption !== null,
								onClick: () => handleAnswer(optIdx),
								className: `rounded-xl border p-3 text-left text-xs font-medium transition-colors flex items-center justify-between gap-2 ${btnStyle}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono font-bold mr-2 opacity-70",
										children: [String.fromCharCode(65 + optIdx), "."]
									}), opt] }),
									pickedOption !== null && isRight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-500 shrink-0" }),
									pickedOption !== null && isPicked && !isRight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4 text-red-500 shrink-0" })
								]
							}, optIdx);
						})
					}),
					pickedOption !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 rounded-xl px-3.5 py-2",
						children: translatedQuestion.explanation
					})
				]
			}), gameState !== "PLAYING" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 flex flex-col items-center justify-center text-center space-y-4 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-11 w-11 rounded-2xl bg-violet-600/15 text-violet-600 dark:text-violet-400 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-5 w-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl font-bold tracking-tight",
							children: gameState === "TITLE_MENU" ? t("HSC Formula Rush", "HSC ফর্মুলা রাশ (র‍্যাপিড ফায়ার)") : gameState === "PAUSED" ? t("Quiz Paused", "কুইজ বিরতিতে আছে") : t("Time Up!", "সময় শেষ!")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 dark:text-zinc-400 max-w-sm leading-relaxed",
							children: gameState === "GAME_OVER" ? t(`Final Score: ${score} pts · ${correctCount}/${answeredCount} accurate · Max Streak ${maxStreak}x`, `চূড়ান্ত স্কোর: ${score} পয়েন্ট · ${correctCount}/${answeredCount} সঠিক · সর্বোচ্চ স্ট্রিক ${maxStreak}x`) : t("Answer as many NCTB HSC formulas and concepts as possible in 60 seconds. Build streaks up to 4x multiplier!", "৬০ সেকেন্ডে যত বেশি সম্ভব NCTB HSC সূত্র ও MCQ প্রশ্নের সঠিক উত্তর দিন। টানা সঠিক উত্তরে ৪x পর্যন্ত স্ট্রিক বোনাস পান!")
						})]
					}),
					gameState === "TITLE_MENU" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap justify-center gap-1.5",
						children: [
							"All",
							"Science",
							"Commerce & Humanities",
							"ICT & English"
						].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setCategory(cat),
							className: `rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${category === cat ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"}`,
							children: categoryLabel(cat)
						}, cat))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: gameState === "PAUSED" ? () => setGameState("PLAYING") : startNewGame,
						className: "inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }), gameState === "PAUSED" ? t("Resume Rush", "আবার শুরু করুন") : gameState === "GAME_OVER" ? t("Play Again", "আবার খেলুন") : t("Start 60s Rush", "৬০ সেকেন্ডের র‍্যাপিড কুইজ শুরু করুন")]
					})
				]
			})]
		})]
	});
}
// src/components/games/MemoryFlipGame.tsx
var PAIR_DEFS = [
	{
		labelEn: "Notes",
		labelBn: "নোটস",
		Icon: BookOpen
	},
	{
		labelEn: "Science",
		labelBn: "বিজ্ঞান",
		Icon: Atom
	},
	{
		labelEn: "Ideas",
		labelBn: "ধারণা",
		Icon: Lightbulb
	},
	{
		labelEn: "Compass",
		labelBn: "দিকনির্দেশ",
		Icon: Compass
	},
	{
		labelEn: "HSC",
		labelBn: "HSC",
		Icon: GraduationCap
	},
	{
		labelEn: "Rank #1",
		labelBn: "প্রথম স্থান",
		Icon: Crown
	},
	{
		labelEn: "Focus",
		labelBn: "মনোযোগ",
		Icon: Sparkles
	},
	{
		labelEn: "Streak",
		labelBn: "ধারাবাহিক",
		Icon: Flame
	}
];
function createDeck() {
	const cards = [];
	PAIR_DEFS.forEach((def, idx) => {
		cards.push({
			uid: idx * 2,
			pairId: idx,
			labelEn: def.labelEn,
			labelBn: def.labelBn,
			flipped: false,
			matched: false
		});
		cards.push({
			uid: idx * 2 + 1,
			pairId: idx,
			labelEn: def.labelEn,
			labelBn: def.labelBn,
			flipped: false,
			matched: false
		});
	});
	for (let i = cards.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[cards[i], cards[j]] = [cards[j], cards[i]];
	}
	return cards;
}
function MemoryFlipGame({ muted, personalBest, lang = "en", onFinishScore }) {
	const t = (en, bn) => tLabel(lang, en, bn);
	const [gameState, setGameState] = (0, import_react.useState)("TITLE_MENU");
	const [cards, setCards] = (0, import_react.useState)(() => createDeck());
	const [selected, setSelected] = (0, import_react.useState)([]);
	const [moves, setMoves] = (0, import_react.useState)(0);
	const [elapsedSec, setElapsedSec] = (0, import_react.useState)(0);
	const [lastPoints, setLastPoints] = (0, import_react.useState)(0);
	const [locked, setLocked] = (0, import_react.useState)(false);
	const startNewGame = (0, import_react.useCallback)(() => {
		setCards(createDeck());
		setSelected([]);
		setMoves(0);
		setElapsedSec(0);
		setLastPoints(0);
		setLocked(false);
		setGameState("PLAYING");
	}, []);
	(0, import_react.useEffect)(() => {
		if (gameState !== "PLAYING") return;
		const timer = window.setInterval(() => {
			setElapsedSec((s) => s + 1);
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [gameState]);
	const handleFlip = (index) => {
		if (gameState !== "PLAYING" || locked) return;
		const target = cards[index];
		if (!target || target.flipped || target.matched) return;
		gameAudio.slide(muted);
		const updated = cards.map((c, idx) => idx === index ? {
			...c,
			flipped: true
		} : c);
		setCards(updated);
		const nextSelected = [...selected, index];
		setSelected(nextSelected);
		if (nextSelected.length === 2) {
			const [i1, i2] = nextSelected;
			const nextMoves = moves + 1;
			setMoves(nextMoves);
			setLocked(true);
			if (updated[i1].pairId === updated[i2].pairId) {
				gameAudio.match(muted);
				window.setTimeout(() => {
					const matchedDeck = updated.map((c, idx) => idx === i1 || idx === i2 ? {
						...c,
						matched: true
					} : c);
					setCards(matchedDeck);
					setSelected([]);
					setLocked(false);
					if (matchedDeck.every((c) => c.matched)) {
						const pts = Math.max(100, 1200 - nextMoves * 25 - elapsedSec * 3);
						setLastPoints(pts);
						setGameState("GAME_OVER");
						gameAudio.win(muted);
						onFinishScore(pts, `${nextMoves} moves · ${elapsedSec}s`);
					}
				}, 220);
			} else window.setTimeout(() => {
				setCards((prev) => prev.map((c, idx) => idx === i1 || idx === i2 ? {
					...c,
					flipped: false
				} : c));
				setSelected([]);
				setLocked(false);
			}, 620);
		}
	};
	const matchedPairs = cards.filter((c) => c.matched).length / 2;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-zinc-500 dark:text-zinc-400",
						children: [t("Pairs", "জোড়া"), " "]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono font-bold tabular-nums text-violet-600 dark:text-violet-400",
						children: [matchedPairs, "/8"]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "text-zinc-300 dark:text-zinc-700",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-zinc-500 dark:text-zinc-400",
						children: [t("Moves", "চাল"), " "]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono font-bold tabular-nums",
						children: moves
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "text-zinc-300 dark:text-zinc-700",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-zinc-500 dark:text-zinc-400",
						children: [t("Time", "সময়"), " "]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono font-bold tabular-nums",
						children: [elapsedSec, "s"]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "text-zinc-300 dark:text-zinc-700",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-zinc-500 dark:text-zinc-400",
						children: [t("Best", "সেরা"), " "]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono font-bold tabular-nums",
						children: Math.max(personalBest, lastPoints)
					})] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: startNewGame,
				className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), t("Shuffle", "নতুন করে")]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto w-full max-w-[400px] aspect-square",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-2.5 h-full",
				children: cards.map((card, idx) => {
					const revealed = card.flipped || card.matched;
					const DefIcon = PAIR_DEFS[card.pairId].Icon;
					const cardLabel = lang === "bn" ? card.labelBn : card.labelEn;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => handleFlip(idx),
						disabled: revealed || locked || gameState !== "PLAYING",
						"aria-label": revealed ? cardLabel : `Memory card ${idx + 1}`,
						className: `rounded-2xl border flex flex-col items-center justify-center gap-1 p-2 transition-transform duration-150 ${card.matched ? "border-violet-500 bg-violet-600 text-white" : revealed ? "border-violet-400 bg-white dark:bg-zinc-900 text-violet-600 dark:text-violet-300" : "border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 hover:border-violet-500 text-zinc-400"}`,
						children: revealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DefIcon, { className: "h-6 w-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-medium truncate max-w-full",
							children: cardLabel
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display font-bold text-xs text-zinc-400 dark:text-zinc-600",
							children: "HSC"
						})
					}, card.uid);
				})
			}), gameState !== "PLAYING" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 rounded-2xl bg-zinc-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center text-white space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl font-bold tracking-tight",
						children: gameState === "TITLE_MENU" ? t("Memory Match", "মেমোরি ম্যাচ") : t("All 8 Pairs Matched", "সব ৮টি জোড়া মিলেছে")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-300 max-w-xs leading-relaxed",
						children: gameState === "GAME_OVER" ? t(`Scored ${lastPoints} pts in ${moves} moves and ${elapsedSec}s.`, `${moves} চালে ও ${elapsedSec} সেকেন্ডে ${lastPoints} পয়েন্ট পেয়েছেন।`) : t("Flip cards two at a time to match all 8 study icons in as few moves and seconds as possible.", "একসাথে দুটি করে কার্ড উল্টে সবচেয়ে কম চালে সব ৮টি স্টাডি আইকন জোড়া মেলান।")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: startNewGame,
						className: "inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }), gameState === "GAME_OVER" ? t("Play Again", "আবার খেলুন") : t("Start Game", "খেলা শুরু করুন")]
					})
				]
			})]
		})]
	});
}
// src/components/games/PatternMatrixGame.tsx
function pickRandomTargets(totalCells, count) {
	const indices = Array.from({ length: totalCells }, (_, i) => i);
	for (let i = indices.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[indices[i], indices[j]] = [indices[j], indices[i]];
	}
	return indices.slice(0, count);
}
function PatternMatrixGame({ muted, personalBest, lang = "en", onFinishScore }) {
	const isBn = lang === "bn";
	const t = (en, bn) => tLabel(lang, en, bn);
	const [phase, setPhase] = (0, import_react.useState)("TITLE");
	const [round, setRound] = (0, import_react.useState)(1);
	const [lives, setLives] = (0, import_react.useState)(3);
	const [score, setScore] = (0, import_react.useState)(0);
	const [targets, setTargets] = (0, import_react.useState)([]);
	const [found, setFound] = (0, import_react.useState)([]);
	const [wrongTile, setWrongTile] = (0, import_react.useState)(null);
	const mutedRef = (0, import_react.useRef)(muted);
	mutedRef.current = muted;
	const memorizeTimerRef = (0, import_react.useRef)(null);
	const nextTimerRef = (0, import_react.useRef)(null);
	const gridSize = round >= 7 ? 5 : round >= 3 ? 4 : 3;
	const totalCells = gridSize * gridSize;
	const targetCount = Math.min(totalCells - 2, 2 + round);
	const clearTimers = () => {
		if (memorizeTimerRef.current) window.clearTimeout(memorizeTimerRef.current);
		if (nextTimerRef.current) window.clearTimeout(nextTimerRef.current);
	};
	(0, import_react.useEffect)(() => () => clearTimers(), []);
	const launchRound = (0, import_react.useCallback)((nextRound) => {
		clearTimers();
		const g = nextRound >= 7 ? 5 : nextRound >= 3 ? 4 : 3;
		const count = Math.min(g * g - 2, 2 + nextRound);
		const chosen = pickRandomTargets(g * g, count);
		setRound(nextRound);
		setTargets(chosen);
		setFound([]);
		setWrongTile(null);
		setPhase("MEMORIZE");
		const previewMs = Math.max(850, 1450 - nextRound * 50);
		memorizeTimerRef.current = window.setTimeout(() => {
			setPhase("RECALL");
			gameAudio.slide(mutedRef.current);
		}, previewMs);
	}, []);
	const startGame = () => {
		setScore(0);
		setLives(3);
		gameAudio.signal(muted);
		launchRound(1);
	};
	const handleCellClick = (index) => {
		if (phase !== "RECALL") return;
		if (found.includes(index)) return;
		if (targets.includes(index)) {
			const nextFound = [...found, index];
			setFound(nextFound);
			gameAudio.pop(mutedRef.current);
			if (nextFound.length === targets.length) {
				const roundBonus = 100 + round * 35 + lives * 20;
				const nextScore = score + roundBonus;
				setScore(nextScore);
				setPhase("WON_ROUND");
				gameAudio.match(mutedRef.current);
				nextTimerRef.current = window.setTimeout(() => {
					launchRound(round + 1);
				}, 700);
			}
		} else {
			const nextLives = lives - 1;
			setLives(nextLives);
			setWrongTile(index);
			gameAudio.gameOver(mutedRef.current);
			window.setTimeout(() => setWrongTile(null), 320);
			if (nextLives <= 0) {
				clearTimers();
				setPhase("GAME_OVER");
				if (score > 0) onFinishScore(score, isBn ? `${score} পয়েন্ট · লেভেল ${round}` : `${score} pts · Level ${round}`);
			}
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-4 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-500",
							children: t("Level", "লেভেল")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-base font-bold tabular-nums text-violet-600 dark:text-violet-400",
							children: round
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-500",
							children: t("Score", "স্কোর")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-base font-bold tabular-nums",
							children: score
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-500",
							children: t("Lives", "লাইফ")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "inline-flex items-center gap-1 ml-1 align-middle",
							children: Array.from({ length: 3 }).map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-4 w-4 ${idx < lives ? "text-rose-500 fill-rose-500" : "text-zinc-300 dark:text-zinc-700"}` }, idx))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-500",
							children: t("Best", "সেরা")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-base font-bold tabular-nums",
							children: personalBest
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: startGame,
					className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("New Matrix", "নতুন গ্রিড") })]
				})]
			}),
			phase === "TITLE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-6 text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-display text-base font-bold",
						children: t("Pattern Matrix Recall", "প্যাটার্ন ম্যাট্রিক্স মেমোরি")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 mt-1 max-w-md mx-auto leading-relaxed",
						children: t("Memorize the glowing tiles within 1.4 seconds, then tap every matching cell from memory! Boosts visual working memory for diagrams and formulas.", "১.৪ সেকেন্ডে জ্বলন্ত ঘরগুলো মনে রাখুন এবং পরবর্তীতে স্মৃতি থেকে ঠিক ঘরগুলোতে ট্যাপ করুন!")
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: startGame,
						className: "inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Start Matrix", "খেলা শুরু করুন") })]
					})
				]
			}),
			(phase === "MEMORIZE" || phase === "RECALL" || phase === "WON_ROUND") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-xs px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-zinc-700 dark:text-zinc-300",
						children: phase === "MEMORIZE" ? t("Memorize glowing squares...", "জ্বলন্ত ঘরগুলো মনে রাখুন...") : phase === "WON_ROUND" ? t("Perfect! Advancing level...", "দারুণ! পরবর্তী লেভেল আসছে...") : t(`Recall ${targets.length - found.length} remaining tiles`, `আরো ${targets.length - found.length}টি ঘর চিহ্নিত করুন`)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-zinc-500 tabular-nums",
						children: [
							gridSize,
							"×",
							gridSize,
							" · ",
							targetCount,
							" ",
							t("targets", "টি")
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-2 mx-auto max-w-xs sm:max-w-sm",
					style: { gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` },
					children: Array.from({ length: totalCells }).map((_, idx) => {
						const isTarget = targets.includes(idx);
						const isFound = found.includes(idx);
						const isWrong = wrongTile === idx;
						const lit = phase === "MEMORIZE" && isTarget || isFound;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: phase !== "RECALL",
							onClick: () => handleCellClick(idx),
							"aria-label": `Cell ${idx + 1}`,
							className: `aspect-square rounded-xl border transition-all duration-150 ${lit ? "border-cyan-400 bg-cyan-500 shadow-sm scale-[0.98]" : isWrong ? "border-rose-500 bg-rose-500/80" : "border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 hover:border-violet-400"}`
						}, idx);
					})
				})]
			}),
			phase === "GAME_OVER" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-violet-200 dark:border-violet-900/60 bg-violet-50/60 dark:bg-violet-950/25 p-6 text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-display text-lg font-bold",
						children: t("Matrix Challenge Over", "ম্যাট্রিক্স চ্যালেঞ্জ সমাপ্ত")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-600 dark:text-zinc-400",
						children: t(`Reached Level ${round} with ${score} total points.`, `লেভেল ${round} পর্যন্ত পৌঁছে মোট ${score} পয়েন্ট অর্জন করেছেন।`)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: startGame,
						className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Try Again", "আবার খেলুন") })]
					})
				]
			})
		]
	});
}
// src/components/games/ReactionDashGame.tsx
var TOTAL_ROUNDS = 5;
function ReactionDashGame({ muted, personalBest, lang = "en", onFinishScore }) {
	const t = (en, bn) => tLabel(lang, en, bn);
	const [phase, setPhase] = (0, import_react.useState)("TITLE_MENU");
	const [times, setTimes] = (0, import_react.useState)([]);
	const [lastMs, setLastMs] = (0, import_react.useState)(null);
	const [finalPoints, setFinalPoints] = (0, import_react.useState)(0);
	const readyAtRef = (0, import_react.useRef)(0);
	const timerRef = (0, import_react.useRef)(null);
	const clearTimer = () => {
		if (timerRef.current !== null) {
			window.clearTimeout(timerRef.current);
			timerRef.current = null;
		}
	};
	(0, import_react.useEffect)(() => () => clearTimer(), []);
	const scheduleNextRound = (0, import_react.useCallback)(() => {
		clearTimer();
		setPhase("WAITING");
		const delayMs = 1100 + Math.floor(Math.random() * 2100);
		timerRef.current = window.setTimeout(() => {
			readyAtRef.current = performance.now();
			setPhase("READY");
			gameAudio.signal(muted);
		}, delayMs);
	}, [muted]);
	const startNewRun = () => {
		setTimes([]);
		setLastMs(null);
		setFinalPoints(0);
		scheduleNextRound();
	};
	const handlePadTap = () => {
		if (phase === "TITLE_MENU" || phase === "GAME_OVER") {
			startNewRun();
			return;
		}
		if (phase === "WAITING") {
			clearTimer();
			gameAudio.gameOver(muted);
			setPhase("TOO_EARLY");
			return;
		}
		if (phase === "TOO_EARLY" || phase === "ROUND_RESULT") {
			scheduleNextRound();
			return;
		}
		if (phase === "READY") {
			const ms = Math.max(80, Math.round(performance.now() - readyAtRef.current));
			gameAudio.pop(muted);
			const nextTimes = [...times, ms];
			setTimes(nextTimes);
			setLastMs(ms);
			if (nextTimes.length >= TOTAL_ROUNDS) {
				const avgMs = Math.round(nextTimes.reduce((a, b) => a + b, 0) / nextTimes.length);
				const pts = Math.max(50, 1e3 - avgMs);
				setFinalPoints(pts);
				setPhase("GAME_OVER");
				gameAudio.win(muted);
				onFinishScore(pts, `${avgMs} ms avg`);
			} else setPhase("ROUND_RESULT");
		}
	};
	const avgMs = times.length > 0 ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-zinc-500 dark:text-zinc-400",
							children: [t("Round", "রাউন্ড"), " "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono font-bold tabular-nums text-violet-600 dark:text-violet-400",
							children: [
								Math.min(TOTAL_ROUNDS, times.length + (phase === "GAME_OVER" ? 0 : 1)),
								"/",
								TOTAL_ROUNDS
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-zinc-300 dark:text-zinc-700",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-zinc-500 dark:text-zinc-400",
							children: [t("Average", "গড়"), " "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono font-bold tabular-nums",
							children: avgMs !== null ? `${avgMs} ms` : "—"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-zinc-300 dark:text-zinc-700",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-zinc-500 dark:text-zinc-400",
							children: [t("Your Best", "আপনার সেরা"), " "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono font-bold tabular-nums",
							children: Math.max(personalBest, finalPoints)
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: startNewRun,
					className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), t("Reset", "রিসেট")]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: handlePadTap,
				className: `w-full min-h-[300px] sm:min-h-[340px] rounded-2xl border p-6 flex flex-col items-center justify-center text-center transition-colors select-none ${phase === "READY" ? "border-violet-400 bg-violet-600 text-white" : phase === "TOO_EARLY" ? "border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 text-zinc-950 dark:text-zinc-50 hover:border-violet-500/60"}`,
				children: [
					phase === "TITLE_MENU" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 max-w-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-9 w-9 text-violet-500 mx-auto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl font-bold tracking-tight",
								children: t("Reflex Dash", "রিফ্লেক্স ড্যাশ")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed",
								children: t("Test your reaction speed across 5 rounds. Wait for the violet signal, then tap immediately.", "৫ রাউন্ডে আপনার রিঅ্যাকশন গতি পরীক্ষা করুন। বেগুনি সংকেত দেখামাত্র দ্রুত ট্যাপ করুন।")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }), t("Start 5-Round Test", "৫ রাউন্ড শুরু করুন")]
							})
						]
					}),
					phase === "WAITING" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl font-bold tracking-tight",
							children: t("Hold Steady...", "অপেক্ষা করুন...")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 dark:text-zinc-400",
							children: t("Tap as soon as the signal turns violet.", "সংকেত বেগুনি হওয়ার সাথে সাথে ট্যাপ করুন।")
						})]
					}),
					phase === "READY" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-10 w-10 mx-auto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl font-extrabold tracking-tight",
							children: t("TAP NOW", "এখনই ট্যাপ করুন")
						})]
					}),
					phase === "TOO_EARLY" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-8 w-8 mx-auto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-xl font-bold",
								children: t("Too Early", "খুব তাড়াতাড়ি!")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs",
								children: t("Tap anywhere here to retry this round.", "আবার চেষ্টা করতে এখানে ট্যাপ করুন।")
							})
						]
					}),
					phase === "ROUND_RESULT" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-3xl font-bold tabular-nums text-violet-600 dark:text-violet-400",
							children: [lastMs, " ms"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 dark:text-zinc-400",
							children: t(`Round ${times.length} of ${TOTAL_ROUNDS} recorded · Tap for next round`, `${TOTAL_ROUNDS} এর মধ্যে ${times.length} রাউন্ড সম্পন্ন · পরের রাউন্ডের জন্য ট্যাপ করুন`)
						})]
					}),
					phase === "GAME_OVER" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 max-w-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-3xl font-bold tabular-nums text-violet-600 dark:text-violet-400",
								children: [avgMs, " ms avg"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-zinc-600 dark:text-zinc-400",
								children: [
									t("Round Score:", "রাউন্ড স্কোর:"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "font-mono tabular-nums",
										children: [finalPoints, " pts"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }), t("Play Again", "আবার খেলুন")]
							})
						]
					})
				]
			}),
			times.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap items-center justify-center gap-3 text-xs text-zinc-500 font-mono tabular-nums",
				children: times.map((tm, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"R",
					idx + 1,
					": ",
					tm,
					"ms"
				] }, idx))
			})
		]
	});
}
// src/components/games/SnakeGame.tsx
var GRID = 18;
var SPLASH_COLORS = [
	"#7c3aed",
	"#f59e0b",
	"#10b981",
	"#06b6d4",
	"#ec4899"
];
function randomFood(occupied) {
	const occupiedSet = new Set(occupied.map((p) => `${p.x},${p.y}`));
	const free = [];
	for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) if (!occupiedSet.has(`${x},${y}`)) free.push({
		x,
		y
	});
	if (free.length === 0) return {
		x: 0,
		y: 0
	};
	return free[Math.floor(Math.random() * free.length)];
}
function SnakeGame({ muted, personalBest, lang = "en", onFinishScore }) {
	const t = (en, bn) => tLabel(lang, en, bn);
	const [gameState, setGameState] = (0, import_react.useState)("TITLE_MENU");
	const [score, setScore] = (0, import_react.useState)(0);
	const [splashesCollected, setSplashesCollected] = (0, import_react.useState)(0);
	const [joyOffset, setJoyOffset] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const canvasRef = (0, import_react.useRef)(null);
	const touchStartRef = (0, import_react.useRef)(null);
	const joyOriginRef = (0, import_react.useRef)(null);
	const snakeRef = (0, import_react.useRef)([
		{
			x: 8,
			y: 9
		},
		{
			x: 7,
			y: 9
		},
		{
			x: 6,
			y: 9
		}
	]);
	const dirRef = (0, import_react.useRef)({
		x: 1,
		y: 0
	});
	const nextDirRef = (0, import_react.useRef)({
		x: 1,
		y: 0
	});
	const foodRef = (0, import_react.useRef)({
		x: 13,
		y: 9
	});
	const foodColorRef = (0, import_react.useRef)(SPLASH_COLORS[0]);
	const scoreRef = (0, import_react.useRef)(0);
	const countRef = (0, import_react.useRef)(0);
	const mutedRef = (0, import_react.useRef)(muted);
	mutedRef.current = muted;
	const drawBoard = (0, import_react.useCallback)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const size = canvas.width;
		const cell = size / GRID;
		ctx.fillStyle = "#09090b";
		ctx.fillRect(0, 0, size, size);
		ctx.strokeStyle = "rgba(255,255,255,0.05)";
		ctx.lineWidth = 1;
		for (let i = 1; i < GRID; i++) {
			const p = i * cell;
			ctx.beginPath();
			ctx.moveTo(p, 0);
			ctx.lineTo(p, size);
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(0, p);
			ctx.lineTo(size, p);
			ctx.stroke();
		}
		const food = foodRef.current;
		const fx = food.x * cell + cell / 2;
		const fy = food.y * cell + cell / 2;
		ctx.fillStyle = foodColorRef.current;
		ctx.beginPath();
		ctx.arc(fx, fy, cell * .36, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#ffffff";
		ctx.beginPath();
		ctx.arc(fx - cell * .1, fy - cell * .1, cell * .1, 0, Math.PI * 2);
		ctx.fill();
		snakeRef.current.forEach((seg, idx) => {
			const pad = idx === 0 ? 1.5 : 2.5;
			const x = seg.x * cell + pad;
			const y = seg.y * cell + pad;
			const w = cell - pad * 2;
			ctx.fillStyle = idx === 0 ? "#a78bfa" : idx % 2 === 0 ? "#7c3aed" : "#6d28d9";
			ctx.beginPath();
			ctx.roundRect(x, y, w, w, 5);
			ctx.fill();
		});
	}, []);
	const startNewGame = (0, import_react.useCallback)(() => {
		const initialSnake = [
			{
				x: 8,
				y: 9
			},
			{
				x: 7,
				y: 9
			},
			{
				x: 6,
				y: 9
			}
		];
		snakeRef.current = initialSnake;
		dirRef.current = {
			x: 1,
			y: 0
		};
		nextDirRef.current = {
			x: 1,
			y: 0
		};
		foodRef.current = randomFood(initialSnake);
		foodColorRef.current = SPLASH_COLORS[Math.floor(Math.random() * SPLASH_COLORS.length)];
		scoreRef.current = 0;
		countRef.current = 0;
		setScore(0);
		setSplashesCollected(0);
		setGameState("PLAYING");
		drawBoard();
	}, [drawBoard]);
	const steer = (0, import_react.useCallback)((dx, dy) => {
		const cur = dirRef.current;
		if (cur.x === -dx && cur.y === -dy) return;
		nextDirRef.current = {
			x: dx,
			y: dy
		};
	}, []);
	(0, import_react.useEffect)(() => {
		drawBoard();
	}, [drawBoard]);
	(0, import_react.useEffect)(() => {
		if (gameState !== "PLAYING") return;
		const handleKey = (e) => {
			if ([
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight"
			].includes(e.key)) e.preventDefault();
			if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") steer(0, -1);
			else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") steer(0, 1);
			else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") steer(-1, 0);
			else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") steer(1, 0);
			else if (e.key === " ") setGameState("PAUSED");
		};
		window.addEventListener("keydown", handleKey);
		const speedMs = Math.max(78, 148 - Math.floor(countRef.current / 3) * 6);
		const timer = window.setInterval(() => {
			const dir = nextDirRef.current;
			dirRef.current = dir;
			const head = snakeRef.current[0];
			const nx = head.x + dir.x;
			const ny = head.y + dir.y;
			if (nx < 0 || nx >= GRID || ny < 0 || ny >= GRID) {
				gameAudio.gameOver(mutedRef.current);
				setGameState("GAME_OVER");
				onFinishScore(scoreRef.current, `${scoreRef.current} pts (${countRef.current} targets)`);
				return;
			}
			const eating = nx === foodRef.current.x && ny === foodRef.current.y;
			if ((eating ? snakeRef.current : snakeRef.current.slice(0, -1)).some((seg) => seg.x === nx && seg.y === ny)) {
				gameAudio.gameOver(mutedRef.current);
				setGameState("GAME_OVER");
				onFinishScore(scoreRef.current, `${scoreRef.current} pts (${countRef.current} targets)`);
				return;
			}
			const nextSnake = [{
				x: nx,
				y: ny
			}, ...snakeRef.current];
			if (!eating) nextSnake.pop();
			snakeRef.current = nextSnake;
			if (eating) {
				scoreRef.current += 10;
				countRef.current += 1;
				setScore(scoreRef.current);
				setSplashesCollected(countRef.current);
				foodRef.current = randomFood(nextSnake);
				foodColorRef.current = SPLASH_COLORS[Math.floor(Math.random() * SPLASH_COLORS.length)];
				gameAudio.pop(mutedRef.current);
			}
			drawBoard();
		}, speedMs);
		return () => {
			window.removeEventListener("keydown", handleKey);
			window.clearInterval(timer);
		};
	}, [
		gameState,
		splashesCollected,
		drawBoard,
		steer,
		onFinishScore
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3.5 py-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-zinc-500 dark:text-zinc-400",
							children: [t("Score", "স্কোর"), " "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono font-bold tabular-nums text-zinc-950 dark:text-zinc-50",
							children: score
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-zinc-300 dark:text-zinc-700",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-zinc-500 dark:text-zinc-400",
							children: [t("Targets", "টার্গেট"), " "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono font-bold tabular-nums text-violet-600 dark:text-violet-400",
							children: splashesCollected
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-zinc-300 dark:text-zinc-700",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-zinc-500 dark:text-zinc-400",
							children: [t("Best", "সেরা"), " "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono font-bold tabular-nums",
							children: Math.max(personalBest, score)
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5",
					children: [
						gameState === "PLAYING" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setGameState("PAUSED"),
							className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-3.5 w-3.5" }), t("Pause", "বিরতি")]
						}),
						gameState === "PAUSED" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setGameState("PLAYING"),
							className: "inline-flex items-center gap-1 rounded-xl bg-violet-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 whitespace-nowrap shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), t("Resume", "চালু")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: startNewGame,
							className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), t("Restart", "পুনরায়")]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onTouchStart: (e) => {
					const touch = e.touches[0];
					touchStartRef.current = {
						x: touch.clientX,
						y: touch.clientY
					};
				},
				onTouchEnd: (e) => {
					if (!touchStartRef.current) return;
					const touch = e.changedTouches[0];
					const dx = touch.clientX - touchStartRef.current.x;
					const dy = touch.clientY - touchStartRef.current.y;
					touchStartRef.current = null;
					if (Math.abs(dx) < 18 && Math.abs(dy) < 18) return;
					if (Math.abs(dx) > Math.abs(dy)) steer(dx > 0 ? 1 : -1, 0);
					else steer(0, dy > 0 ? 1 : -1);
				},
				className: "relative mx-auto w-full max-w-[300px] sm:max-w-[340px] aspect-square rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-950 touch-none select-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
					ref: canvasRef,
					width: 360,
					height: 360,
					className: "w-full h-full block"
				}), gameState !== "PLAYING" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 bg-zinc-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-5 text-center text-white space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl sm:text-2xl font-bold tracking-tight",
							children: gameState === "TITLE_MENU" ? t("Orbit Snake", "অরবিট স্নেক") : gameState === "PAUSED" ? t("Game Paused", "খেলা বিরতিতে") : t("Round Complete", "রাউন্ড শেষ")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-300 max-w-xs leading-relaxed",
							children: gameState === "GAME_OVER" ? t(`Final Score: ${score} points across ${splashesCollected} targets.`, `চূড়ান্ত স্কোর: ${splashesCollected}টি টার্গেটে ${score} পয়েন্ট।`) : t("Use the Arrow Pad, Joystick, Swipes, or Keyboard arrows to collect orbit targets.", "তীর বোতাম, জয়স্টিক বা সোয়াইপ ব্যবহার করে অরবিট টার্গেট সংগ্রহ করুন।")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: gameState === "PAUSED" ? () => setGameState("PLAYING") : startNewGame,
							className: "inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors whitespace-nowrap shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }), gameState === "PAUSED" ? t("Resume Game", "খেলা চালু করুন") : gameState === "GAME_OVER" ? t("Play Again", "আবার খেলুন") : t("Start Game", "খেলা শুরু করুন")]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-center gap-6 pt-1 select-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-1.5 touch-manipulation",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Move Up",
						onPointerDown: (e) => {
							e.preventDefault();
							steer(0, -1);
						},
						className: "h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Move Left",
								onPointerDown: (e) => {
									e.preventDefault();
									steer(-1, 0);
								},
								className: "h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Move Down",
								onPointerDown: (e) => {
									e.preventDefault();
									steer(0, 1);
								},
								className: "h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Move Right",
								onPointerDown: (e) => {
									e.preventDefault();
									steer(1, 0);
								},
								className: "h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-5 w-5" })
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"aria-label": "Virtual steering joystick",
					onPointerDown: (e) => {
						e.preventDefault();
						e.currentTarget.setPointerCapture(e.pointerId);
						const rect = e.currentTarget.getBoundingClientRect();
						joyOriginRef.current = {
							x: rect.left + rect.width / 2,
							y: rect.top + rect.height / 2
						};
					},
					onPointerMove: (e) => {
						if (!joyOriginRef.current) return;
						const dx = e.clientX - joyOriginRef.current.x;
						const dy = e.clientY - joyOriginRef.current.y;
						const dist = Math.hypot(dx, dy);
						const maxR = 26;
						const clampScale = dist > maxR ? maxR / dist : 1;
						setJoyOffset({
							x: dx * clampScale,
							y: dy * clampScale
						});
						if (dist >= 12) {
							if (Math.abs(dx) > Math.abs(dy)) steer(dx > 0 ? 1 : -1, 0);
							else steer(0, dy > 0 ? 1 : -1);
						}
					},
					onPointerUp: () => {
						joyOriginRef.current = null;
						setJoyOffset({
							x: 0,
							y: 0
						});
					},
					onPointerCancel: () => {
						joyOriginRef.current = null;
						setJoyOffset({
							x: 0,
							y: 0
						});
					},
					className: "relative h-24 w-24 rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900/90 flex items-center justify-center touch-none cursor-grab active:cursor-grabbing",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[9px] font-mono uppercase tracking-wider text-zinc-400 pointer-events-none absolute bottom-1.5",
						children: "Stick"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: { transform: `translate(${joyOffset.x}px, ${joyOffset.y}px)` },
						className: "h-10 w-10 rounded-full bg-violet-600 shadow-md border-2 border-white/80 pointer-events-none transition-transform duration-75"
					})]
				})]
			})
		]
	});
}
// src/components/games/StroopFocusGame.tsx
var COLORS = [
	{
		id: "red",
		labelEn: "RED",
		labelBn: "লাল",
		textClass: "text-rose-500",
		btnClass: "border-rose-500/40 bg-rose-500/15 text-rose-600 dark:text-rose-300 hover:bg-rose-500/25"
	},
	{
		id: "blue",
		labelEn: "BLUE",
		labelBn: "নীল",
		textClass: "text-sky-500",
		btnClass: "border-sky-500/40 bg-sky-500/15 text-sky-600 dark:text-sky-300 hover:bg-sky-500/25"
	},
	{
		id: "emerald",
		labelEn: "GREEN",
		labelBn: "সবুজ",
		textClass: "text-emerald-500",
		btnClass: "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25"
	},
	{
		id: "amber",
		labelEn: "GOLD",
		labelBn: "সোনালি",
		textClass: "text-amber-500",
		btnClass: "border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:bg-amber-500/25"
	}
];
function makeChallenge() {
	const word = COLORS[Math.floor(Math.random() * COLORS.length)];
	const others = COLORS.filter((c) => c.id !== word.id);
	return {
		word,
		ink: Math.random() < .78 ? others[Math.floor(Math.random() * others.length)] : word,
		mode: Math.random() < .65 ? "INK" : "WORD"
	};
}
var ROUND_SECONDS = 45;
function StroopFocusGame({ muted, personalBest, lang = "en", onFinishScore }) {
	const isBn = lang === "bn";
	const t = (en, bn) => tLabel(lang, en, bn);
	const [gameState, setGameState] = (0, import_react.useState)("TITLE_MENU");
	const [challenge, setChallenge] = (0, import_react.useState)(() => makeChallenge());
	const [timeLeft, setTimeLeft] = (0, import_react.useState)(ROUND_SECONDS);
	const [score, setScore] = (0, import_react.useState)(0);
	const [streak, setStreak] = (0, import_react.useState)(0);
	const [maxStreak, setMaxStreak] = (0, import_react.useState)(0);
	const [correct, setCorrect] = (0, import_react.useState)(0);
	const [total, setTotal] = (0, import_react.useState)(0);
	const [feedback, setFeedback] = (0, import_react.useState)(null);
	const mutedRef = (0, import_react.useRef)(muted);
	mutedRef.current = muted;
	const scoreRef = (0, import_react.useRef)(0);
	const correctRef = (0, import_react.useRef)(0);
	const totalRef = (0, import_react.useRef)(0);
	const maxStreakRef = (0, import_react.useRef)(0);
	const finishRound = (0, import_react.useCallback)(() => {
		setGameState("GAME_OVER");
		const finalScore = scoreRef.current;
		const c = correctRef.current;
		const tot = totalRef.current;
		const acc = tot > 0 ? Math.round(c / tot * 100) : 0;
		if (finalScore > 0) {
			gameAudio.win(mutedRef.current);
			onFinishScore(finalScore, isBn ? `${finalScore} পয়েন্ট · ${acc}% (${maxStreakRef.current} স্ট্রিক)` : `${finalScore} pts · ${acc}% (${maxStreakRef.current}x streak)`);
		} else gameAudio.gameOver(mutedRef.current);
	}, [isBn, onFinishScore]);
	(0, import_react.useEffect)(() => {
		if (gameState !== "PLAYING") return;
		const id = window.setInterval(() => {
			setTimeLeft((prev) => {
				if (prev <= 1) {
					window.clearInterval(id);
					finishRound();
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(id);
	}, [gameState, finishRound]);
	const startNewGame = () => {
		scoreRef.current = 0;
		correctRef.current = 0;
		totalRef.current = 0;
		maxStreakRef.current = 0;
		setScore(0);
		setStreak(0);
		setMaxStreak(0);
		setCorrect(0);
		setTotal(0);
		setTimeLeft(ROUND_SECONDS);
		setFeedback(null);
		setChallenge(makeChallenge());
		setGameState("PLAYING");
		gameAudio.signal(muted);
	};
	const handlePick = (0, import_react.useCallback)((pickedId) => {
		if (gameState !== "PLAYING") return;
		const isRight = pickedId === (challenge.mode === "INK" ? challenge.ink.id : challenge.word.id);
		totalRef.current += 1;
		setTotal(totalRef.current);
		if (isRight) {
			const nextStreak = streak + 1;
			const nextMax = Math.max(maxStreakRef.current, nextStreak);
			maxStreakRef.current = nextMax;
			correctRef.current += 1;
			const pts = 80 + Math.min(120, nextStreak * 15);
			scoreRef.current += pts;
			setScore(scoreRef.current);
			setStreak(nextStreak);
			setMaxStreak(nextMax);
			setCorrect(correctRef.current);
			setFeedback("ok");
			gameAudio.match(mutedRef.current);
		} else {
			scoreRef.current = Math.max(0, scoreRef.current - 30);
			setScore(scoreRef.current);
			setStreak(0);
			setFeedback("bad");
			gameAudio.gameOver(mutedRef.current);
		}
		setChallenge(makeChallenge());
		window.setTimeout(() => setFeedback(null), 180);
	}, [
		challenge,
		gameState,
		streak
	]);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if (gameState !== "PLAYING") return;
			const num = Number(e.key);
			if (num >= 1 && num <= 4) {
				e.preventDefault();
				handlePick(COLORS[num - 1].id);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [gameState, handlePick]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-4 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-500",
							children: t("Score", "স্কোর")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-base font-bold tabular-nums",
							children: score
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-500",
							children: t("Streak", "স্ট্রিক")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-base font-bold tabular-nums text-amber-500 inline-flex items-center gap-1 ml-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-4 w-4" }),
								streak,
								"x"
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-500",
							children: t("Time", "সময়")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: `font-mono text-base font-bold tabular-nums inline-flex items-center gap-1 ml-1 ${timeLeft <= 10 ? "text-rose-500" : "text-violet-600 dark:text-violet-400"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-4 w-4" }),
								timeLeft,
								"s"
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-zinc-500",
							children: t("Best", "সেরা")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-base font-bold tabular-nums",
							children: personalBest
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5",
					children: [
						gameState === "PLAYING" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setGameState("PAUSED"),
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Pause", "বিরতি") })]
						}),
						gameState === "PAUSED" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setGameState("PLAYING"),
							className: "rounded-xl bg-violet-600 text-white px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Resume", "চালু") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: startNewGame,
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Restart", "পুনরায়") })]
						})
					]
				})]
			}),
			gameState === "TITLE_MENU" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-6 text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600/15 text-violet-600 dark:text-violet-400",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-display text-base font-bold",
						children: t("Stroop Neural Focus (45s)", "স্ট্রুপ নিউরাল ফোকাস (৪৫ সেকেন্ড)")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 mt-1 max-w-md mx-auto leading-relaxed",
						children: t("Train executive brain focus before exams! Sometimes tap the INK COLOR, sometimes tap the WORD MEANING. Ignore the conflicting color trap.", "পরীক্ষার আগে মস্তিষ্কের মনোযোগ বাড়ান! নির্দেশ অনুযায়ী কখনো লেখার রঙ (INK COLOR) আবার কখনো শব্দের অর্থ (WORD MEANING) বেছে নিন।")
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: startNewGame,
						className: "inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Start Mind Drill", "ফোকাস খেলা শুরু করুন") })]
					})
				]
			}),
			gameState === "PAUSED" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-zinc-100 dark:bg-zinc-900 p-8 text-center space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-base font-bold",
					children: t("Paused", "গেম বিরতিতে আছে")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setGameState("PLAYING"),
					className: "rounded-xl bg-violet-600 px-5 py-2 text-xs font-semibold text-white",
					children: t("Resume Game", "খেলা চালিয়ে যান")
				})]
			}),
			gameState === "PLAYING" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `rounded-2xl border p-5 sm:p-6 space-y-5 transition-colors ${feedback === "ok" ? "border-emerald-400 bg-emerald-50/40 dark:bg-emerald-950/20" : feedback === "bad" ? "border-rose-400 bg-rose-50/40 dark:bg-rose-950/20" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `inline-block rounded-lg px-3 py-1 text-[11px] font-bold uppercase tracking-widest ${challenge.mode === "INK" ? "bg-violet-600 text-white" : "bg-sky-600 text-white"}`,
						children: challenge.mode === "INK" ? t("Tap the INK COLOR", "লেখার রঙ (INK COLOR) বাছুন") : t("Tap the WORD MEANING", "শব্দের অর্থ (WORD MEANING) বাছুন")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `font-display text-4xl sm:text-5xl font-extrabold tracking-tight py-3 ${challenge.ink.textClass}`,
						children: isBn ? challenge.word.labelBn : challenge.word.labelEn
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2.5",
					children: COLORS.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handlePick(c.id),
						className: `rounded-xl border px-4 py-3 text-sm font-bold transition-transform active:scale-[0.98] flex items-center justify-between ${c.btnClass}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? c.labelBn : c.labelEn }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
							className: "rounded bg-black/10 dark:bg-white/10 px-1.5 py-0.5 font-mono text-[10px]",
							children: idx + 1
						})]
					}, c.id))
				})]
			}),
			gameState === "GAME_OVER" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-violet-200 dark:border-violet-900/60 bg-violet-50/60 dark:bg-violet-950/25 p-6 text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-display text-lg font-bold",
						children: t("Focus Sprint Complete!", "ফোকাস স্প্রিন্ট সম্পন্ন!")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2 max-w-sm mx-auto text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-white dark:bg-zinc-900 p-2.5 border border-zinc-200 dark:border-zinc-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-zinc-500",
									children: t("Score", "স্কোর")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-base font-bold text-violet-600 dark:text-violet-400 tabular-nums",
									children: score
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-white dark:bg-zinc-900 p-2.5 border border-zinc-200 dark:border-zinc-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-zinc-500",
									children: t("Accuracy", "সঠিকতা")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-base font-bold tabular-nums",
									children: [total > 0 ? Math.round(correct / total * 100) : 0, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-white dark:bg-zinc-900 p-2.5 border border-zinc-200 dark:border-zinc-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-zinc-500",
									children: t("Max Streak", "সর্বোচ্চ স্ট্রিক")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-base font-bold text-amber-500 tabular-nums",
									children: [maxStreak, "x"]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: startNewGame,
						className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Play Again", "আবার খেলুন") })]
					})
				]
			})
		]
	});
}
// src/components/games/Tile2048Game.tsx
function emptyBoard() {
	return Array.from({ length: 4 }, () => [
		0,
		0,
		0,
		0
	]);
}
function spawnTile(board) {
	const next = board.map((r) => [...r]);
	const empty = [];
	for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (next[r][c] === 0) empty.push([r, c]);
	if (empty.length === 0) return next;
	const [rr, cc] = empty[Math.floor(Math.random() * empty.length)];
	next[rr][cc] = Math.random() < .9 ? 2 : 4;
	return next;
}
function slideLine(line) {
	const nonZero = line.filter((v) => v !== 0);
	const merged = [];
	let gained = 0;
	for (let i = 0; i < nonZero.length; i++) if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
		const val = nonZero[i] * 2;
		merged.push(val);
		gained += val;
		i++;
	} else merged.push(nonZero[i]);
	while (merged.length < 4) merged.push(0);
	const moved = merged.some((v, idx) => v !== line[idx]);
	return {
		result: merged,
		gained,
		moved
	};
}
function canMove(board) {
	for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
		if (board[r][c] === 0) return true;
		if (r + 1 < 4 && board[r][c] === board[r + 1][c]) return true;
		if (c + 1 < 4 && board[r][c] === board[r][c + 1]) return true;
	}
	return false;
}
function highestTile(board) {
	let max = 0;
	for (const row of board) for (const v of row) if (v > max) max = v;
	return max;
}
function tileStyle(val) {
	switch (val) {
		case 0: return "bg-zinc-200/70 dark:bg-zinc-900 text-transparent";
		case 2: return "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700";
		case 4: return "bg-zinc-100 dark:bg-zinc-700 text-zinc-950 dark:text-zinc-50";
		case 8: return "bg-violet-200 dark:bg-violet-950 text-violet-950 dark:text-violet-200";
		case 16: return "bg-violet-400 text-white";
		case 32: return "bg-violet-500 text-white";
		case 64: return "bg-violet-600 text-white";
		case 128: return "bg-violet-700 text-white";
		case 256: return "bg-indigo-600 text-white";
		case 512: return "bg-emerald-600 text-white";
		case 1024: return "bg-amber-500 text-zinc-950";
		default: return "bg-amber-400 text-zinc-950";
	}
}
function Tile2048Game({ muted, personalBest, lang = "en", onFinishScore }) {
	const t = (en, bn) => tLabel(lang, en, bn);
	const [gameState, setGameState] = (0, import_react.useState)("TITLE_MENU");
	const [board, setBoard] = (0, import_react.useState)(() => spawnTile(spawnTile(emptyBoard())));
	const [score, setScore] = (0, import_react.useState)(0);
	const [joyOffset, setJoyOffset] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const touchStartRef = (0, import_react.useRef)(null);
	const joyOriginRef = (0, import_react.useRef)(null);
	const joyTriggeredRef = (0, import_react.useRef)(false);
	const scoreRef = (0, import_react.useRef)(0);
	const boardRef = (0, import_react.useRef)(board);
	boardRef.current = board;
	const startNewGame = (0, import_react.useCallback)(() => {
		const fresh = spawnTile(spawnTile(emptyBoard()));
		boardRef.current = fresh;
		scoreRef.current = 0;
		setBoard(fresh);
		setScore(0);
		setGameState("PLAYING");
	}, []);
	const move = (0, import_react.useCallback)((dir) => {
		if (gameState !== "PLAYING") return;
		const cur = boardRef.current;
		const next = emptyBoard();
		let anyMoved = false;
		let totalGained = 0;
		for (let i = 0; i < 4; i++) {
			let line = [];
			if (dir === "LEFT") line = [
				cur[i][0],
				cur[i][1],
				cur[i][2],
				cur[i][3]
			];
			else if (dir === "RIGHT") line = [
				cur[i][3],
				cur[i][2],
				cur[i][1],
				cur[i][0]
			];
			else if (dir === "UP") line = [
				cur[0][i],
				cur[1][i],
				cur[2][i],
				cur[3][i]
			];
			else line = [
				cur[3][i],
				cur[2][i],
				cur[1][i],
				cur[0][i]
			];
			const { result, gained, moved } = slideLine(line);
			if (moved) anyMoved = true;
			totalGained += gained;
			for (let k = 0; k < 4; k++) if (dir === "LEFT") next[i][k] = result[k];
			else if (dir === "RIGHT") next[i][3 - k] = result[k];
			else if (dir === "UP") next[k][i] = result[k];
			else next[3 - k][i] = result[k];
		}
		if (!anyMoved) return;
		const withNew = spawnTile(next);
		const nextScore = scoreRef.current + totalGained;
		scoreRef.current = nextScore;
		boardRef.current = withNew;
		setBoard(withNew);
		setScore(nextScore);
		if (totalGained > 0) gameAudio.pop(muted);
		else gameAudio.slide(muted);
		if (!canMove(withNew)) {
			gameAudio.gameOver(muted);
			setGameState("GAME_OVER");
			onFinishScore(nextScore, `${nextScore} pts (${highestTile(withNew)} tile)`);
		}
	}, [
		gameState,
		muted,
		onFinishScore
	]);
	(0, import_react.useEffect)(() => {
		if (gameState !== "PLAYING") return;
		const handleKey = (e) => {
			if ([
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight"
			].includes(e.key)) e.preventDefault();
			if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") move("UP");
			else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") move("DOWN");
			else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") move("LEFT");
			else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") move("RIGHT");
		};
		window.addEventListener("keydown", handleKey);
		return () => window.removeEventListener("keydown", handleKey);
	}, [gameState, move]);
	const maxTile = highestTile(board);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3.5 py-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-zinc-500 dark:text-zinc-400",
							children: [t("Score", "স্কোর"), " "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono font-bold tabular-nums",
							children: score
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-zinc-300 dark:text-zinc-700",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-zinc-500 dark:text-zinc-400",
							children: [t("Max Tile", "সর্বোচ্চ টাইল"), " "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono font-bold tabular-nums text-violet-600 dark:text-violet-400",
							children: maxTile
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-zinc-300 dark:text-zinc-700",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-zinc-500 dark:text-zinc-400",
							children: [t("Best", "সেরা"), " "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono font-bold tabular-nums",
							children: Math.max(personalBest, score)
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						if (score > 0 && gameState === "PLAYING") onFinishScore(score, `${score} pts (${maxTile} tile)`);
						startNewGame();
					},
					className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), t("New Board", "নতুন বোর্ড")]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onTouchStart: (e) => {
					const touch = e.touches[0];
					touchStartRef.current = {
						x: touch.clientX,
						y: touch.clientY
					};
				},
				onTouchEnd: (e) => {
					if (!touchStartRef.current) return;
					const touch = e.changedTouches[0];
					const dx = touch.clientX - touchStartRef.current.x;
					const dy = touch.clientY - touchStartRef.current.y;
					touchStartRef.current = null;
					if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return;
					if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? "RIGHT" : "LEFT");
					else move(dy > 0 ? "DOWN" : "UP");
				},
				className: "relative mx-auto w-full max-w-[300px] sm:max-w-[340px] aspect-square rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 p-2.5 sm:p-3 grid grid-cols-4 gap-2 touch-none select-none",
				children: [board.flat().map((val, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `rounded-xl flex items-center justify-center font-mono font-bold tabular-nums text-base sm:text-lg transition-transform duration-150 ${tileStyle(val)}`,
					children: val > 0 ? val : ""
				}, idx)), gameState !== "PLAYING" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 rounded-2xl bg-zinc-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-5 text-center text-white space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl sm:text-2xl font-bold tracking-tight",
							children: gameState === "TITLE_MENU" ? t("2048 Study Edition", "২০৪৮ স্টাডি এডিশন") : t("No Moves Remaining", "আর কোনো চাল বাকি নেই")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-300 max-w-xs leading-relaxed",
							children: gameState === "GAME_OVER" ? t(`Final Score: ${score} points · Highest Tile: ${maxTile}`, `চূড়ান্ত স্কোর: ${score} পয়েন্ট · সর্বোচ্চ টাইল: ${maxTile}`) : t("Slide and merge matching tiles using the Arrow Pad, Joystick, Swipes, or Keyboard arrows.", "একই সংখ্যার টাইল স্লাইড করে মিলিয়ে ২০৪৮ তৈরি করুন।")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: startNewGame,
							className: "inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors whitespace-nowrap shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }), gameState === "GAME_OVER" ? t("Play Again", "আবার খেলুন") : t("Start Game", "খেলা শুরু করুন")]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-center gap-6 pt-1 select-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-1.5 touch-manipulation",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Slide Up",
						onPointerDown: (e) => {
							e.preventDefault();
							move("UP");
						},
						className: "h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Slide Left",
								onPointerDown: (e) => {
									e.preventDefault();
									move("LEFT");
								},
								className: "h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Slide Down",
								onPointerDown: (e) => {
									e.preventDefault();
									move("DOWN");
								},
								className: "h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Slide Right",
								onPointerDown: (e) => {
									e.preventDefault();
									move("RIGHT");
								},
								className: "h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-5 w-5" })
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"aria-label": "Virtual slide joystick",
					onPointerDown: (e) => {
						e.preventDefault();
						e.currentTarget.setPointerCapture(e.pointerId);
						const rect = e.currentTarget.getBoundingClientRect();
						joyOriginRef.current = {
							x: rect.left + rect.width / 2,
							y: rect.top + rect.height / 2
						};
						joyTriggeredRef.current = false;
					},
					onPointerMove: (e) => {
						if (!joyOriginRef.current) return;
						const dx = e.clientX - joyOriginRef.current.x;
						const dy = e.clientY - joyOriginRef.current.y;
						const dist = Math.hypot(dx, dy);
						const maxR = 26;
						const clampScale = dist > maxR ? maxR / dist : 1;
						setJoyOffset({
							x: dx * clampScale,
							y: dy * clampScale
						});
						if (!joyTriggeredRef.current && dist >= 16) {
							joyTriggeredRef.current = true;
							if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? "RIGHT" : "LEFT");
							else move(dy > 0 ? "DOWN" : "UP");
						}
					},
					onPointerUp: () => {
						joyOriginRef.current = null;
						joyTriggeredRef.current = false;
						setJoyOffset({
							x: 0,
							y: 0
						});
					},
					onPointerCancel: () => {
						joyOriginRef.current = null;
						joyTriggeredRef.current = false;
						setJoyOffset({
							x: 0,
							y: 0
						});
					},
					className: "relative h-24 w-24 rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900/90 flex items-center justify-center touch-none cursor-grab active:cursor-grabbing",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[9px] font-mono uppercase tracking-wider text-zinc-400 pointer-events-none absolute bottom-1.5",
						children: "Stick"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: { transform: `translate(${joyOffset.x}px, ${joyOffset.y}px)` },
						className: "h-10 w-10 rounded-full bg-violet-600 shadow-md border-2 border-white/80 pointer-events-none transition-transform duration-75"
					})]
				})]
			})
		]
	});
}
// src/components/GamingZoneView.tsx
var GAMES = [
	{
		id: "snake",
		titleEn: "Orbit Snake",
		titleBn: "অরবিট স্নেক",
		subtitleEn: "Arcade · Collect energy targets & grow your streak",
		subtitleBn: "আর্কেড · এনার্জি টার্গেট সংগ্রহ করে স্কোর বাড়ান",
		icon: Gamepad2
	},
	{
		id: "2048",
		titleEn: "2048 Study Edition",
		titleBn: "২০৪৮ স্টাডি এডিশন",
		subtitleEn: "Puzzle · Merge matching tiles up to 2048",
		subtitleBn: "পাজল · একই সংখ্যা মিলিয়ে ২০৪৮ তৈরি করুন",
		icon: Grid2x2
	},
	{
		id: "memory",
		titleEn: "Memory Match",
		titleBn: "মেমোরি ম্যাচ",
		subtitleEn: "Memory · Match all 8 study pairs fast",
		subtitleBn: "মেমোরি · দ্রুত ৮ জোড়া স্টাডি কার্ড মেলান",
		icon: Layers
	},
	{
		id: "reaction",
		titleEn: "Reflex Dash",
		titleBn: "রিফ্লেক্স ড্যাশ",
		subtitleEn: "Speed · 5-round millisecond reaction challenge",
		subtitleBn: "গতি · ৫ রাউন্ডের মিলিসেকেন্ড রিঅ্যাকশন চ্যালেঞ্জ",
		icon: Zap
	},
	{
		id: "formula_rush",
		titleEn: "HSC Formula Rush",
		titleBn: "HSC ফর্মুলা রাশ",
		subtitleEn: "Academic · 60s rapid-fire NCTB formula & MCQ challenge",
		subtitleBn: "একাডেমিক · ৬০ সেকেন্ডের র‍্যাপিড-ফায়ার NCTB সূত্র ও MCQ চ্যালেঞ্জ",
		icon: Sparkles
	},
	{
		id: "stroop",
		titleEn: "Stroop Focus",
		titleBn: "স্ট্রুপ ফোকাস",
		subtitleEn: "Mind · 45s cognitive color-word interference trainer",
		subtitleBn: "মাইন্ড · ৪৫ সেকেন্ডের মনোযোগ ও রঙ-শব্দ ফোকাস চ্যালেঞ্জ",
		icon: Brain
	},
	{
		id: "matrix",
		titleEn: "Pattern Matrix",
		titleBn: "প্যাটার্ন ম্যাট্রিক্স",
		subtitleEn: "Mind · Visual spatial working memory recall grid",
		subtitleBn: "মাইন্ড · ভিজ্যুয়াল মেমোরি ও প্যাটার্ন রিকল গেম",
		icon: Eye
	},
	{
		id: "equation_duel",
		titleEn: "Equation Logic",
		titleBn: "সমীকরণ লজিক",
		subtitleEn: "Mind · 60s rapid Algebra, Binary & Log mental sprint",
		subtitleBn: "মাইন্ড · ৬০ সেকেন্ডের দ্রুত বীজগণিত, বাইনারি ও লগারিদম স্প্রিন্ট",
		icon: Calculator
	}
];
function GamingZoneView({ currentUser, appLang, onViewProfile }) {
	const lang = appLang ?? (typeof window !== "undefined" && window.localStorage.getItem("hsc_os_lang") === "bn" ? "bn" : "en");
	const t = (en, bn) => tLabel(lang, en, bn);
	const [activeGame, setActiveGame] = (0, import_react.useState)("snake");
	const [muted, setMuted] = (0, import_react.useState)(false);
	const [leaderboard, setLeaderboard] = (0, import_react.useState)([]);
	const [loadingBoard, setLoadingBoard] = (0, import_react.useState)(true);
	const [boardError, setBoardError] = (0, import_react.useState)("");
	const [recordBanner, setRecordBanner] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setLoadingBoard(true);
		setBoardError("");
		setRecordBanner("");
		const unsub = subscribeToGameLeaderboard(activeGame, (scores) => {
			setLeaderboard(scores);
			setLoadingBoard(false);
		}, (err) => {
			setBoardError(err.message || "Could not load leaderboard.");
			setLoadingBoard(false);
		});
		return () => unsub();
	}, [activeGame]);
	const personalBest = leaderboard.find((s) => s.user_id === currentUser.id)?.score ?? 0;
	const handleFinishScore = (0, import_react.useCallback)(async (score, metricLabel) => {
		if (score <= 0) return;
		try {
			const res = await submitGameScore(currentUser, activeGame, score, metricLabel);
			if (res.isNewBest) setRecordBanner(lang === "bn" ? `নতুন ব্যক্তিগত সেরা স্কোর সংরক্ষিত: ${metricLabel}` : `New personal best saved: ${metricLabel}`);
			else setRecordBanner(lang === "bn" ? `রাউন্ড স্কোর: ${metricLabel} · আপনার সেরা স্কোর ${res.bestScore} পয়েন্ট` : `Round score: ${metricLabel} · Your best stays ${res.bestScore} pts`);
		} catch (err) {
			setBoardError(err instanceof Error ? err.message : "Failed to save score.");
		}
	}, [
		currentUser,
		activeGame,
		lang
	]);
	const activeMeta = GAMES.find((g) => g.id === activeGame) || GAMES[0];
	const activeTitle = lang === "bn" ? activeMeta.titleBn : activeMeta.titleEn;
	const activeSubtitle = lang === "bn" ? activeMeta.subtitleBn : activeMeta.subtitleEn;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 sm:p-6 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-bold tracking-tight",
					children: t("Study Break Games", "স্টাডি ব্রেক গেমস")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
					children: t("Recharge between HSC study blocks and compete on live student leaderboards.", "HSC পড়াশোনার বিরতিতে রিচার্জ করুন এবং লাইভ লিডারবোর্ডে প্রতিযোগিতা করুন।")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setMuted((m) => !m),
					className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap shrink-0",
					children: [muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: muted ? t("Sound Off", "সাউন্ড বন্ধ") : t("Sound On", "সাউন্ড চালু") })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
				children: GAMES.map((g) => {
					const Icon = g.icon;
					const isSelected = g.id === activeGame;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActiveGame(g.id),
						className: `flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-left transition-colors ${isSelected ? "border-violet-600 bg-violet-600 text-white" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 text-zinc-800 dark:text-zinc-200 hover:border-violet-500/60"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-semibold truncate",
							children: lang === "bn" ? g.titleBn : g.titleEn
						})]
					}, g.id);
				})
			}),
			recordBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800/60 rounded-xl px-4 py-2.5",
				children: recordBanner
			}),
			boardError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-xl px-4 py-2.5",
				children: boardError
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lg:col-span-7 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-bold",
								children: activeTitle
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-500 dark:text-zinc-400",
								children: activeSubtitle
							})] })
						}),
						activeGame === "snake" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SnakeGame, {
							muted,
							personalBest,
							lang,
							onFinishScore: handleFinishScore
						}),
						activeGame === "2048" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile2048Game, {
							muted,
							personalBest,
							lang,
							onFinishScore: handleFinishScore
						}),
						activeGame === "memory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemoryFlipGame, {
							muted,
							personalBest,
							lang,
							onFinishScore: handleFinishScore
						}),
						activeGame === "reaction" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReactionDashGame, {
							muted,
							personalBest,
							lang,
							onFinishScore: handleFinishScore
						}),
						activeGame === "formula_rush" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HscFormulaRushGame, {
							muted,
							personalBest,
							lang,
							onFinishScore: handleFinishScore
						}),
						activeGame === "stroop" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StroopFocusGame, {
							muted,
							personalBest,
							lang,
							onFinishScore: handleFinishScore
						}),
						activeGame === "matrix" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PatternMatrixGame, {
							muted,
							personalBest,
							lang,
							onFinishScore: handleFinishScore
						}),
						activeGame === "equation_duel" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquationDuelGame, {
							muted,
							personalBest,
							lang,
							onFinishScore: handleFinishScore
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2 bg-zinc-50 dark:bg-zinc-900/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-bold",
								children: t("Student Leaderboard", "শিক্ষার্থী লিডারবোর্ড")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] text-zinc-500 font-mono tabular-nums",
							children: [
								leaderboard.length,
								" ",
								lang === "bn" ? "জন খেলোয়াড়" : leaderboard.length === 1 ? "player" : "players"
							]
						})]
					}), loadingBoard ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "p-6 text-center text-xs text-zinc-500",
						children: t("Loading rankings...", "র‍্যাংকিং লোড হচ্ছে...")
					}) : leaderboard.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "p-6 text-center text-xs text-zinc-500",
						children: t(`No scores recorded yet for ${activeTitle}. Finish a round to claim Rank #1!`, `${activeTitle}-এ এখনো কোনো স্কোর নেই। প্রথম রাউন্ড খেলে #১ স্থান দখল করুন!`)
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-zinc-100 dark:divide-zinc-900 max-h-[28rem] overflow-y-auto",
						children: leaderboard.map((entry, idx) => {
							const isMe = entry.user_id === currentUser.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `px-4 py-3 flex items-center justify-between gap-3 ${isMe ? "bg-violet-50/50 dark:bg-violet-950/20" : ""}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `w-6 text-xs font-mono font-bold tabular-nums shrink-0 ${idx === 0 ? "text-amber-500" : idx === 1 ? "text-zinc-400" : idx === 2 ? "text-amber-700 dark:text-amber-500" : "text-zinc-500"}`,
											children: ["#", idx + 1]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
											name: entry.player_name,
											src: entry.player_avatar,
											size: "xs"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => onViewProfile(entry.user_id),
												className: "text-xs font-semibold hover:underline truncate block max-w-[150px] text-left",
												children: [entry.player_name, isMe ? t(" (You)", " (আপনি)") : ""]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-zinc-500 truncate",
												children: [
													entry.player_section || "HSC Student",
													" · ",
													formatRelativeTime(entry.updated_at)
												]
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-xs font-bold tabular-nums text-violet-600 dark:text-violet-400",
										children: [entry.score, " pts"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] font-mono tabular-nums text-zinc-500",
										children: entry.metric_label
									})]
								})]
							}, entry.id);
						})
					})]
				})]
			})
		]
	});
}
export { GamingZoneView };
