import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as ArrowLeft, $t as FileChartColumn, B as Search, Bn as BookOpen, C as Timer, Cn as CircleCheck, Ct as LoaderCircle, En as ChevronRight, F as ShieldCheck, G as RefreshCw, Gt as Flame, It as Headphones, J as Plus, Jn as Award, L as Share2, Lt as Grid2x2, M as Shuffle, Nt as History, O as Square, On as ChevronDown, Pn as CalendarDays, Qn as ArrowRight, Qt as FileCheck2, S as Trash2, Tn as ChevronUp, U as RotateCcw, Vn as BookOpenCheck, Y as Play, Yn as Atom, Yt as FileText, _n as Clock3, a as WifiOff, an as Download, b as TriangleAlert, bn as CircleX, bt as Lock, c as VolumeX, cn as Crown, gn as Clock, hn as CloudOff, ht as Medal, i as Wifi, k as Sparkles, kn as Check, l as Volume2, mn as CloudUpload, nr as require_react, q as Printer, r as X, sn as Database, t as Zap, tt as PenTool, v as Upload, w as Target, y as Trophy, yn as Circle, zt as GraduationCap } from "./vendor-icons-CWXogtao.js";
import { D as normalizeAcademicGroup, c as cacheAcademicHubOffline, submitMockTestScore, subscribeToCurriculumModules, subscribeToMockTestScores, subscribeToStudyStreaks } from "./store-BKbQSNTh.js";
import { D as streamWritingCheck, _ as generateCreativeCq, g as generateChapterAiMcqs, n as tLabel, x as gradeCreativeCq } from "./i18n-DEWcNuYc.js";
import { t as require_jsx_runtime } from "./vendor-react-z6YE1BKX.js";
import { BoardCountdownStreakWidget, i as computeStudentMilestones, n as renderMilestoneIcon, r as buildMilestoneMap, t as MilestoneBadgePills } from "./BoardCountdownStreakWidget-DT0oPTWq.js";
import { n as HSC_FORMULAS } from "./hscFormulas-D2_T9Edx.js";
import { t as printStudySheet } from "./printSheet-BU3u6MCo.js";
import { r as getPublicOrigin } from "./runtimeOrigin-CH949Rt2.js";
import { t as E } from "./jspdf.es.min-ux_yNMw-.js";
import { _ as triggerAcademicBackupDownload, d as findRelatedResources, g as readLastStudyActivity, h as parseAcademicBackupJson, m as navigateToResourceSection, p as navigateToFormula, u as findRelatedFormulas } from "./AuthenticatedApp-G8CYgsgp.js";
import { t as RichMathText } from "./RichMathText-BKatLBFZ.js";
import { t as VoiceSearchButton } from "./VoiceSearchButton-dvohhKQV.js";
import { x as PUBLIC_MCQ_SETS } from "./index-C354wRhh.js";
import { a as saveOfflineAttempt, c as updateOfflineAttemptSyncStatus, n as loadOfflineAttemptsForUser, o as saveOfflinePackToIndexedDb, r as loadOrSeedOfflinePack, s as summarizeOfflineQuizStats, t as getOfflineDbEngineLabel } from "./offlineQuizDb-BucXdL1t.js";
// src/components/AdmissionMockLab.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TRACK_META = {
	BUET: {
		labelEn: "BUET Engineering",
		labelBn: "বুয়েট ইঞ্জিনিয়ারিং",
		negativePenalty: .25,
		durationSec: 420,
		aiSubject: "Physics & Higher Math",
		aiChapter: "Mechanics, Calculus & Electrostatics (BUET Admission)",
		color: "violet"
	},
	MEDICAL: {
		labelEn: "Medical (MBBS)",
		labelBn: "মেডিকেল (MBBS)",
		negativePenalty: .25,
		durationSec: 360,
		aiSubject: "Biology & Chemistry",
		aiChapter: "Human Physiology, Cell Division & Organic Chemistry (MBBS Admission)",
		color: "emerald"
	},
	DU_KA: {
		labelEn: "DU Ka Unit",
		labelBn: "ঢাবি ক ইউনিট",
		negativePenalty: .25,
		durationSec: 360,
		aiSubject: "Physics, Chemistry & Math",
		aiChapter: "Vector, Thermodynamics, Buffer pH & Differentiation (DU Ka Unit)",
		color: "amber"
	}
};
var BUILT_IN_ADMISSION_BANK = {
	BUET: [
		{
			id: "buet-1",
			subject: "Physics",
			question: "A projectile achieves maximum range R when launched at angle 45°. What is the ratio of R to maximum height H?",
			options: [
				"2 : 1",
				"4 : 1",
				"1 : 2",
				"4 : √2"
			],
			correctIndex: 1,
			explanation: "At θ = 45°, R = u²/g and H = u²/(4g), so R / H = 4 : 1."
		},
		{
			id: "buet-2",
			subject: "Higher Math",
			question: "What is the value of lim(x→0) [ (sin 5x) / (3x) ]?",
			options: [
				"3/5",
				"5/3",
				"1",
				"0"
			],
			correctIndex: 1,
			explanation: "Using lim(u→0) sin(u)/u = 1, rewrite as (5/3) · lim(sin 5x / 5x) = 5/3."
		},
		{
			id: "buet-3",
			subject: "Chemistry",
			question: "For a first-order reaction, how does half-life (t₁/₂) depend on initial reactant concentration [A]₀?",
			options: [
				"Proportional to [A]₀",
				"Inversely proportional to [A]₀",
				"Independent of [A]₀",
				"Proportional to [A]₀²"
			],
			correctIndex: 2,
			explanation: "For first-order kinetics, t₁/₂ = ln(2) / k — completely independent of [A]₀."
		},
		{
			id: "buet-4",
			subject: "Physics",
			question: "Two equal resistors R are connected in parallel, and this pair is in series with another resistor R. Equivalent resistance is:",
			options: [
				"1.5 R",
				"2 R",
				"3 R",
				"0.5 R"
			],
			correctIndex: 0,
			explanation: "R || R = 0.5 R; adding R in series gives 0.5 R + R = 1.5 R."
		},
		{
			id: "buet-5",
			subject: "Higher Math",
			question: "If i = √(−1), what is the value of i^(2026)?",
			options: [
				"1",
				"−1",
				"i",
				"−i"
			],
			correctIndex: 1,
			explanation: "2026 mod 4 = 2, and i² = −1."
		},
		{
			id: "buet-6",
			subject: "Physics",
			question: "In an adiabatic process for an ideal gas, which quantity remains strictly constant?",
			options: [
				"Temperature T",
				"Pressure P",
				"Internal Energy U",
				"PV^γ"
			],
			correctIndex: 3,
			explanation: "During a reversible adiabatic process (δQ = 0), PV^γ = constant."
		}
	],
	MEDICAL: [
		{
			id: "med-1",
			subject: "Biology",
			question: "Which organelle is responsible for packaging proteins and forming lysosomes inside eukaryotic cells?",
			options: [
				"Ribosome",
				"Golgi apparatus",
				"Smooth ER",
				"Peroxisome"
			],
			correctIndex: 1,
			explanation: "The Golgi apparatus modifies, sorts, and packages proteins into vesicles and lysosomes."
		},
		{
			id: "med-2",
			subject: "Biology",
			question: "Crossing over between non-sister chromatids occurs during which sub-stage of Meiosis-I?",
			options: [
				"Leptotene",
				"Zygotene",
				"Pachytene",
				"Diakinesis"
			],
			correctIndex: 2,
			explanation: "Recombination / crossing over takes place during Pachytene of Prophase-I."
		},
		{
			id: "med-3",
			subject: "Chemistry",
			question: "Which reagent distinguishes an aldehyde from a ketone by forming a silver mirror?",
			options: [
				"Lucas reagent",
				"Tollens reagent",
				"Grignard reagent",
				"Baeyer reagent"
			],
			correctIndex: 1,
			explanation: "Tollens reagent (ammoniacal AgNO₃) is reduced by aldehydes to metallic silver."
		},
		{
			id: "med-4",
			subject: "Biology",
			question: "Which blood group is known as the universal red blood cell donor?",
			options: [
				"AB+",
				"AB−",
				"O+",
				"O−"
			],
			correctIndex: 3,
			explanation: "O− RBCs carry no A, B, or Rh(D) antigens on their surface."
		},
		{
			id: "med-5",
			subject: "Physics",
			question: "What is the SI unit of magnetic flux?",
			options: [
				"Tesla",
				"Weber",
				"Henry",
				"Gauss"
			],
			correctIndex: 1,
			explanation: "Magnetic flux Φ is measured in Weber (Wb); flux density B is measured in Tesla (T)."
		},
		{
			id: "med-6",
			subject: "Chemistry",
			question: "Normal human blood pH is tightly maintained near:",
			options: [
				"6.8",
				"7.0",
				"7.4",
				"8.2"
			],
			correctIndex: 2,
			explanation: "Arterial human blood pH is normally between 7.35 and 7.45 (center ≈ 7.4)."
		}
	],
	DU_KA: [
		{
			id: "du-1",
			subject: "Higher Math",
			question: "What is the derivative of ln(sin x) with respect to x?",
			options: [
				"tan x",
				"cot x",
				"sec x",
				"cos x"
			],
			correctIndex: 1,
			explanation: "d/dx [ln(sin x)] = (1 / sin x) · cos x = cot x."
		},
		{
			id: "du-2",
			subject: "Physics",
			question: "If vector A · B = 0 and both vectors are non-zero, the angle between them is:",
			options: [
				"0°",
				"45°",
				"90°",
				"180°"
			],
			correctIndex: 2,
			explanation: "A · B = |A||B| cos θ = 0 implies cos θ = 0, so θ = 90° (perpendicular)."
		},
		{
			id: "du-3",
			subject: "Chemistry",
			question: "Which orbital has the highest energy according to the Aufbau (n + l) rule?",
			options: [
				"3d",
				"4s",
				"4p",
				"3p"
			],
			correctIndex: 2,
			explanation: "n + l values: 3p=4, 4s=4, 3d=5, 4p=5 (higher n wins → 4p is highest)."
		},
		{
			id: "du-4",
			subject: "Physics",
			question: "The escape velocity from Earth’s surface is approximately:",
			options: [
				"7.9 km/s",
				"9.8 km/s",
				"11.2 km/s",
				"14.5 km/s"
			],
			correctIndex: 2,
			explanation: "v_e = √(2gR) ≈ 11.2 km/s for Earth."
		},
		{
			id: "du-5",
			subject: "Chemistry",
			question: "What is the pH of a 0.01 M aqueous HCl solution at 25°C?",
			options: [
				"1",
				"2",
				"3",
				"12"
			],
			correctIndex: 1,
			explanation: "HCl is a strong acid: [H⁺] = 10⁻² M, so pH = −log₁₀(10⁻²) = 2."
		},
		{
			id: "du-6",
			subject: "Higher Math",
			question: "The distance between parallel lines 3x + 4y = 5 and 3x + 4y = 20 is:",
			options: [
				"3 units",
				"5 units",
				"15 units",
				"4 units"
			],
			correctIndex: 0,
			explanation: "d = |c₁ − c₂| / √(a² + b²) = |20 − 5| / √(9 + 16) = 15 / 5 = 3 units."
		}
	]
};
function historyKeyForUser(userId) {
	return `hsc_os_admission_history_v1_${userId}`;
}
function loadHistory(userId) {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(historyKeyForUser(userId));
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.slice(0, 12) : [];
	} catch {
		return [];
	}
}
function AdmissionMockLab({ currentUser, appLang }) {
	const t = (en, bn) => tLabel(appLang, en, bn);
	const [track, setTrack] = (0, import_react.useState)("BUET");
	const [questions, setQuestions] = (0, import_react.useState)([]);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [activeIdx, setActiveIdx] = (0, import_react.useState)(0);
	const [mode, setMode] = (0, import_react.useState)("lobby");
	const [secondsLeft, setSecondsLeft] = (0, import_react.useState)(0);
	const [generatingAi, setGeneratingAi] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)("");
	const [history, setHistory] = (0, import_react.useState)(() => loadHistory(currentUser.id));
	(0, import_react.useEffect)(() => {
		setHistory(loadHistory(currentUser.id));
	}, [currentUser.id]);
	const finishExam = (currentAnswers, qs) => {
		const penalty = TRACK_META[track].negativePenalty;
		let correct = 0;
		let wrong = 0;
		let skipped = 0;
		qs.forEach((q, idx) => {
			const picked = currentAnswers[idx];
			if (picked === void 0) skipped += 1;
			else if (picked === q.correctIndex) correct += 1;
			else wrong += 1;
		});
		const rawScore = Number((correct * 1 - wrong * penalty).toFixed(2));
		const nextHistory = [{
			id: `adm_${Date.now()}`,
			track,
			score: rawScore,
			maxScore: qs.length,
			correct,
			wrong,
			skipped,
			completedAt: (/* @__PURE__ */ new Date()).toISOString()
		}, ...history].slice(0, 12);
		setHistory(nextHistory);
		try {
			window.localStorage.setItem(historyKeyForUser(currentUser.id), JSON.stringify(nextHistory));
		} catch {}
		setMode("result");
	};
	(0, import_react.useEffect)(() => {
		if (mode !== "exam") return;
		if (secondsLeft <= 0) {
			finishExam(answers, questions);
			return;
		}
		const id = window.setInterval(() => {
			setSecondsLeft((prev) => prev - 1);
		}, 1e3);
		return () => window.clearInterval(id);
	}, [mode, secondsLeft]);
	const startOfflineMock = (selectedTrack) => {
		setTrack(selectedTrack);
		setQuestions(BUILT_IN_ADMISSION_BANK[selectedTrack]);
		setAnswers({});
		setActiveIdx(0);
		setSecondsLeft(TRACK_META[selectedTrack].durationSec);
		setErrorMsg("");
		setMode("exam");
	};
	const startFreshAiMock = async () => {
		setGeneratingAi(true);
		setErrorMsg("");
		const meta = TRACK_META[track];
		try {
			const res = await generateChapterAiMcqs({
				subject: meta.aiSubject,
				paper: "Admission Prep",
				chapterName: meta.aiChapter,
				count: 6,
				difficulty: "admission",
				language: appLang === "bn" ? "bn" : "en"
			});
			if (!res.questions || res.questions.length === 0) throw new Error("No questions returned.");
			const mapped = res.questions.map((q, idx) => ({
				id: `ai_${Date.now()}_${idx}`,
				subject: meta.labelEn,
				question: q.question,
				options: q.options,
				correctIndex: q.correctIndex,
				explanation: q.explanation
			}));
			setQuestions(mapped);
			setAnswers({});
			setActiveIdx(0);
			setSecondsLeft(meta.durationSec);
			setMode("exam");
		} catch (err) {
			setErrorMsg(err instanceof Error ? err.message : t("Could not generate AI mock right now. Try offline mock!", "এখন AI মক তৈরি করা যায়নি। অফলাইন মক দিন!"));
		} finally {
			setGeneratingAi(false);
		}
	};
	const scoreSummary = (0, import_react.useMemo)(() => {
		const penalty = TRACK_META[track].negativePenalty;
		let correct = 0;
		let wrong = 0;
		let skipped = 0;
		questions.forEach((q, idx) => {
			const picked = answers[idx];
			if (picked === void 0) skipped += 1;
			else if (picked === q.correctIndex) correct += 1;
			else wrong += 1;
		});
		return {
			correct,
			wrong,
			skipped,
			net: Number((correct - wrong * penalty).toFixed(2))
		};
	}, [
		questions,
		answers,
		track
	]);
	const formatTimer = (sec) => {
		const safe = Math.max(0, sec);
		const m = Math.floor(safe / 60);
		const s = safe % 60;
		return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
	};
	const currentQ = questions[activeIdx];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60 p-4 sm:p-5 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600/12 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-300",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4.5 w-4.5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold text-zinc-900 dark:text-zinc-100",
						children: t("Admission Prep Mocks (Negative Marking)", "ভর্তি পরীক্ষা মক টেস্ট (নেগেটিভ মার্কিংসহ)")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 dark:text-zinc-400",
						children: t("Practice BUET, Medical (MBBS), and DU Ka Unit with real +1.0 / −0.25 scoring — works offline or with fresh AI questions.", "বুয়েট, মেডিকেল (MBBS) ও ঢাবি ক ইউনিটের জন্য আসল +১.০ / −০.২৫ মার্কিংয়ে অনুশীলন করুন—অফলাইনে বা নতুন AI প্রশ্নে।")
					})] })]
				}), mode === "exam" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-1.5 rounded-xl border border-amber-400/60 bg-amber-50 dark:bg-amber-950/40 px-3 py-1.5 text-xs font-mono font-bold text-amber-700 dark:text-amber-300 tabular-nums",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }), formatTimer(secondsLeft)]
				})]
			}),
			errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-rose-300/70 dark:border-rose-800/70 bg-rose-50/90 dark:bg-rose-950/50 px-3.5 py-2 text-xs text-rose-700 dark:text-rose-200",
				children: errorMsg
			}),
			mode === "lobby" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-3 gap-3",
					children: [
						"BUET",
						"MEDICAL",
						"DU_KA"
					].map((tr) => {
						const meta = TRACK_META[tr];
						const selected = track === tr;
						const best = history.filter((h) => h.track === tr).sort((a, b) => b.score - a.score)[0];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => setTrack(tr),
							className: `rounded-2xl border p-4 space-y-2.5 cursor-pointer transition-colors ${selected ? "border-violet-500 bg-violet-50/50 dark:bg-violet-950/30" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 hover:border-zinc-300 dark:hover:border-zinc-700"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-sm font-bold text-zinc-900 dark:text-zinc-100",
										children: t(meta.labelEn, meta.labelBn)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-mono font-semibold text-rose-600 dark:text-rose-400",
										children: ["−", meta.negativePenalty]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-500 dark:text-zinc-400",
									children: [
										BUILT_IN_ADMISSION_BANK[tr].length,
										" ",
										t("offline Qs", "টি অফলাইন প্রশ্ন"),
										" ·",
										" ",
										Math.round(meta.durationSec / 60),
										" ",
										t("min", "মিনিট")
									]
								}),
								best && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-3 w-3" }), t(`Best: ${best.score}/${best.maxScore}`, `সেরা: ${best.score}/${best.maxScore}`)]
								})
							]
						}, tr);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => startOfflineMock(track),
						className: "inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4" }), t(`Start ${TRACK_META[track].labelEn} Mock (Offline)`, `${TRACK_META[track].labelBn} মক শুরু করুন (অফলাইন)`)]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: generatingAi,
						onClick: () => void startFreshAiMock(),
						className: "inline-flex items-center gap-2 rounded-xl border border-violet-300 dark:border-violet-700 bg-violet-50/70 dark:bg-violet-950/40 px-4 py-2.5 text-xs font-semibold text-violet-700 dark:text-violet-200 hover:bg-violet-100 dark:hover:bg-violet-900/60 disabled:opacity-50 transition-colors cursor-pointer",
						children: [generatingAi ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), generatingAi ? t("Generating Fresh AI Set…", "নতুন AI প্রশ্ন তৈরি হচ্ছে…") : t("Generate Fresh AI Mock", "নতুন AI মক তৈরি করুন")]
					})]
				})]
			}),
			mode === "exam" && currentQ && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							t(TRACK_META[track].labelEn, TRACK_META[track].labelBn),
							" · ",
							currentQ.subject
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono font-semibold tabular-nums",
							children: [
								activeIdx + 1,
								" / ",
								questions.length
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-4 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-relaxed",
							children: currentQ.question
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
							children: currentQ.options.map((opt, optIdx) => {
								const picked = answers[activeIdx] === optIdx;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setAnswers((prev) => ({
										...prev,
										[activeIdx]: prev[activeIdx] === optIdx ? -1 : optIdx
									})),
									className: `rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${picked ? "border-violet-600 bg-violet-600 text-white" : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 hover:border-violet-400"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono font-bold mr-2",
										children: [String.fromCharCode(65 + optIdx), "."]
									}), opt]
								}, optIdx);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: questions.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveIdx(i),
								className: `h-8 w-8 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors ${i === activeIdx ? "bg-violet-600 text-white" : answers[i] !== void 0 && answers[i] >= 0 ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-400/50" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400"}`,
								children: i + 1
							}, i))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [activeIdx < questions.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveIdx((p) => Math.min(questions.length - 1, p + 1)),
								className: "rounded-xl border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer",
								children: t("Next", "পরবর্তী")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									const normalized = {};
									for (const [k, v] of Object.entries(answers)) if (v >= 0) normalized[Number(k)] = v;
									finishExam(normalized, questions);
								},
								className: "rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer",
								children: t("Submit & Score", "জমা দিন ও স্কোর দেখুন")
							})]
						})]
					})
				]
			}),
			mode === "result" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-violet-300/70 dark:border-violet-800/70 bg-violet-50/60 dark:bg-violet-950/35 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-zinc-500",
									children: t("Net Score", "চূড়ান্ত স্কোর")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-display text-xl font-bold tabular-nums text-violet-700 dark:text-violet-300",
									children: [
										scoreSummary.net,
										" / ",
										questions.length
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-emerald-300/70 dark:border-emerald-800/70 bg-emerald-50/60 dark:bg-emerald-950/35 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-emerald-700 dark:text-emerald-300",
									children: t("Correct (+1)", "সঠিক (+১)")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-xl font-bold tabular-nums text-emerald-700 dark:text-emerald-300",
									children: scoreSummary.correct
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-rose-300/70 dark:border-rose-800/70 bg-rose-50/60 dark:bg-rose-950/35 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-rose-700 dark:text-rose-300",
									children: t("Wrong (−0.25)", "ভুল (−০.২৫)")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-xl font-bold tabular-nums text-rose-700 dark:text-rose-300",
									children: scoreSummary.wrong
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-zinc-500",
									children: t("Skipped (0)", "বাদ (০)")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-xl font-bold tabular-nums text-zinc-700 dark:text-zinc-200",
									children: scoreSummary.skipped
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2 max-h-[340px] overflow-y-auto pr-1",
						children: questions.map((q, idx) => {
							const picked = answers[idx] !== void 0 && answers[idx] >= 0 ? answers[idx] : void 0;
							const isRight = picked === q.correctIndex;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-3 space-y-1 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2",
										children: [picked === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-zinc-400 shrink-0 mt-0.5" }) : isRight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-500 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4 text-rose-500 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-semibold text-zinc-900 dark:text-zinc-100",
											children: [
												idx + 1,
												". ",
												q.question
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "pl-6 text-[11px] text-emerald-700 dark:text-emerald-300 font-medium",
										children: [
											t("Answer:", "সঠিক উত্তর:"),
											" ",
											q.options[q.correctIndex]
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "pl-6 text-[11px] text-zinc-600 dark:text-zinc-400",
										children: q.explanation
									})
								]
							}, q.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setMode("lobby"),
						className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), t("Back to Admission Lobby", "আবার মক লবিতে ফিরুন")]
					})
				]
			})
		]
	});
}
// src/data/hscChapterBank.ts
var CHAPTER_SUBJECT_FILTERS = [
	{
		id: "physics",
		label: "Physics",
		labelBn: "পদার্থবিজ্ঞান",
		group: "Science"
	},
	{
		id: "chemistry",
		label: "Chemistry",
		labelBn: "রসায়ন",
		group: "Science"
	},
	{
		id: "higher_math",
		label: "Higher Math",
		labelBn: "উচ্চতর গণিত",
		group: "Science"
	},
	{
		id: "biology",
		label: "Biology",
		labelBn: "জীববিজ্ঞান",
		group: "Science"
	},
	{
		id: "ict",
		label: "ICT",
		labelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		group: "Common"
	},
	{
		id: "bangla",
		label: "Bangla",
		labelBn: "বাংলা",
		group: "Common"
	},
	{
		id: "english",
		label: "English",
		labelBn: "ইংরেজি",
		group: "Common"
	}
];
var HSC_CHAPTER_CATALOG = [
	{
		id: "phy-vector",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "1st Paper",
		chapterNo: "Ch 2",
		chapterName: "Vectors",
		chapterNameBn: "ভেক্টর",
		formulaQuery: "vector resultant"
	},
	{
		id: "phy-dynamics",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "1st Paper",
		chapterNo: "Ch 3",
		chapterName: "Dynamics & Projectile",
		chapterNameBn: "গতিবিদ্যা ও প্রাস",
		formulaQuery: "projectile"
	},
	{
		id: "phy-work-grav",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "1st Paper",
		chapterNo: "Ch 5-6",
		chapterName: "Work, Energy & Gravitation",
		chapterNameBn: "কাজ, শক্তি ও মহাকর্ষ",
		formulaQuery: "escape velocity"
	},
	{
		id: "phy-thermo-elec",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "2nd Paper",
		chapterNo: "Ch 1 & 3",
		chapterName: "Thermodynamics & Current Electricity",
		chapterNameBn: "তাপগতিবিদ্যা ও চল তড়িৎ",
		formulaQuery: "carnot"
	},
	{
		id: "chem-qualitative",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "1st Paper",
		chapterNo: "Ch 2",
		chapterName: "Qualitative Chemistry",
		chapterNameBn: "গুণগত রসায়ন",
		formulaQuery: "quantum"
	},
	{
		id: "chem-bonding",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "1st Paper",
		chapterNo: "Ch 3",
		chapterName: "Periodic Properties & Bonding",
		chapterNameBn: "মৌলের পর্যায়বৃত্ত ধর্ম ও বন্ধন",
		formulaQuery: "hybrid"
	},
	{
		id: "chem-changes",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "1st Paper",
		chapterNo: "Ch 4",
		chapterName: "Chemical Changes, pH & Buffer",
		chapterNameBn: "রাসায়নিক পরিবর্তন, pH ও বাফার",
		formulaQuery: "henderson"
	},
	{
		id: "chem-gas-organic",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "2nd Paper",
		chapterNo: "Ch 1-2",
		chapterName: "Gas Laws & Organic Chemistry",
		chapterNameBn: "গ্যাসের সূত্র ও জৈব রসায়ন",
		formulaQuery: "boyle"
	},
	{
		id: "math-matrix",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "1st Paper",
		chapterNo: "Ch 1",
		chapterName: "Matrices & Determinants",
		chapterNameBn: "ম্যাট্রিক্স ও নির্ণায়ক",
		formulaQuery: "matrix"
	},
	{
		id: "math-line-circle",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "1st Paper",
		chapterNo: "Ch 3-4",
		chapterName: "Straight Line & Circle",
		chapterNameBn: "সরলরেখা ও বৃত্ত",
		formulaQuery: "circle"
	},
	{
		id: "math-calculus",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "1st Paper",
		chapterNo: "Ch 9-10",
		chapterName: "Differentiation & Integration",
		chapterNameBn: "অন্তরীকরণ ও যোগজীকরণ",
		formulaQuery: "derivative"
	},
	{
		id: "math-complex-poly",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "2nd Paper",
		chapterNo: "Ch 3-4",
		chapterName: "Complex Numbers & Polynomials",
		chapterNameBn: "জটিল সংখ্যা ও বহুপদী",
		formulaQuery: "quadratic"
	},
	{
		id: "bio-cell",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "1st Paper",
		chapterNo: "Ch 1-2",
		chapterName: "Cell Structure & Division",
		chapterNameBn: "কোষ ও কোষ বিভাজন"
	},
	{
		id: "bio-plant-phys",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "1st Paper",
		chapterNo: "Ch 9",
		chapterName: "Plant Physiology",
		chapterNameBn: "উদ্ভিদ শারীরতত্ত্ব"
	},
	{
		id: "bio-human-phys",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "2nd Paper",
		chapterNo: "Ch 3-4",
		chapterName: "Digestion & Blood Circulation",
		chapterNameBn: "পরিপাক ও রক্ত সংবহন"
	},
	{
		id: "bio-genetics",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "2nd Paper",
		chapterNo: "Ch 11",
		chapterName: "Genetics & Evolution",
		chapterNameBn: "জিনতত্ত্ব ও বিবর্তন"
	},
	{
		id: "ict-number",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterNo: "Ch 3.1",
		chapterName: "Number Systems & Codes",
		chapterNameBn: "সংখ্যা পদ্ধতি ও কোড",
		formulaQuery: "binary"
	},
	{
		id: "ict-logic",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterNo: "Ch 3.2",
		chapterName: "Digital Devices & Logic Gates",
		chapterNameBn: "ডিজিটাল ডিভাইস ও লজিক গেট",
		formulaQuery: "de morgan"
	},
	{
		id: "ict-web",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterNo: "Ch 4",
		chapterName: "Web Design & HTML",
		chapterNameBn: "ওয়েব ডিজাইন ও HTML"
	},
	{
		id: "ict-c-db",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterNo: "Ch 5-6",
		chapterName: "C Programming & Database (SQL)",
		chapterNameBn: "সি প্রোগ্রামিং ও ডেটাবেজ (SQL)"
	},
	{
		id: "bn-prose",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "1st Paper",
		chapterNo: "গদ্য",
		chapterName: "Prose (সাহিত্য পাঠ - গদ্য)",
		chapterNameBn: "সাহিত্য পাঠ — গদ্য"
	},
	{
		id: "bn-poetry",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "1st Paper",
		chapterNo: "পদ্য",
		chapterName: "Poetry (সাহিত্য পাঠ - পদ্য)",
		chapterNameBn: "সাহিত্য পাঠ — পদ্য"
	},
	{
		id: "bn-shondhi-shomash",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "2nd Paper",
		chapterNo: "ব্যাকরণ ১",
		chapterName: "Sandhi & Samas (সন্ধি ও সমাস)",
		chapterNameBn: "সন্ধি ও সমাস"
	},
	{
		id: "bn-grammar-spelling",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "2nd Paper",
		chapterNo: "ব্যাকরণ ২",
		chapterName: "Prefix, Suffix & Spelling",
		chapterNameBn: "উপসর্গ, প্রত্যয় ও বানান শুদ্ধি"
	},
	{
		id: "en-vocab-lit",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "1st Paper",
		chapterNo: "Reading",
		chapterName: "Vocabulary & Literary Terms",
		chapterNameBn: "শব্দভাণ্ডার ও সাহিত্যিক পরিভাষা"
	},
	{
		id: "en-prep-verbs",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "2nd Paper",
		chapterNo: "Grammar 1",
		chapterName: "Prepositions & Right Form of Verbs",
		chapterNameBn: "Preposition ও Right Form of Verbs"
	},
	{
		id: "en-narration-trans",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "2nd Paper",
		chapterNo: "Grammar 2",
		chapterName: "Narration & Transformation",
		chapterNameBn: "Narration ও Sentence Transformation"
	},
	{
		id: "en-mod-conn",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "2nd Paper",
		chapterNo: "Grammar 3",
		chapterName: "Modifiers & Sentence Connectors",
		chapterNameBn: "Modifiers ও Sentence Connectors"
	}
];
var HSC_CHAPTER_QUESTIONS = [
	{
		id: "cp-phy-vec-1",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "1st Paper",
		chapterId: "phy-vector",
		chapterName: "Vectors",
		chapterNameBn: "ভেক্টর",
		difficulty: "Core",
		question: "If two equal vectors $\\vec{P}$ and $\\vec{P}$ have a resultant of magnitude $P$, what is the angle between them?",
		questionBn: "দুটি সমান মানের ভেক্টর $\\vec{P}$ ও $\\vec{P}$-এর লব্ধির মান $P$ হলে তাদের মধ্যবর্তী কোণ কত?",
		options: [
			"$60^\\circ$",
			"$90^\\circ$",
			"$120^\\circ$",
			"$180^\\circ$"
		],
		optionsBn: [
			"$60^\\circ$",
			"$90^\\circ$",
			"$120^\\circ$",
			"$180^\\circ$"
		],
		correctIndex: 2,
		explanation: "From $R^2 = P^2 + P^2 + 2P^2\\cos\\alpha$: putting $R=P$ gives $1 = 2 + 2\\cos\\alpha \\Rightarrow \\cos\\alpha = -\\frac{1}{2} \\Rightarrow \\alpha = 120^\\circ$.",
		explanationBn: "$R^2 = P^2 + P^2 + 2P^2\\cos\\alpha$ সূত্রে $R=P$ বসালে $\\cos\\alpha = -\\frac{1}{2}$, অর্থাৎ $\\alpha = 120^\\circ$।",
		formulaHint: "vector resultant"
	},
	{
		id: "cp-phy-vec-2",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "1st Paper",
		chapterId: "phy-vector",
		chapterName: "Vectors",
		chapterNameBn: "ভেক্টর",
		difficulty: "Board",
		question: "Which condition confirms that two non-zero vectors $\\vec{A}$ and $\\vec{B}$ are perpendicular?",
		questionBn: "দুটি অশূন্য ভেক্টর $\\vec{A}$ ও $\\vec{B}$ পরস্পর লম্ব হওয়ার শর্ত কোনটি?",
		options: [
			"$\\vec{A} \\cdot \\vec{B} = 0$",
			"$\\vec{A} \\times \\vec{B} = 0$",
			"$\\vec{A} + \\vec{B} = 0$",
			"$|\\vec{A} \\cdot \\vec{B}| = AB$"
		],
		optionsBn: [
			"$\\vec{A} \\cdot \\vec{B} = 0$",
			"$\\vec{A} \\times \\vec{B} = 0$",
			"$\\vec{A} + \\vec{B} = 0$",
			"$|\\vec{A} \\cdot \\vec{B}| = AB$"
		],
		correctIndex: 0,
		explanation: "Since $\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta$, at $\\theta = 90^\\circ$ we have $\\cos 90^\\circ = 0$, so the dot product vanishes.",
		explanationBn: "$\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta$; মধ্যবর্তী কোণ $90^\\circ$ হলে $\\cos 90^\\circ = 0$, তাই ডট গুণফল শূন্য হয়।",
		formulaHint: "vector"
	},
	{
		id: "cp-phy-vec-3",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "1st Paper",
		chapterId: "phy-vector",
		chapterName: "Vectors",
		chapterNameBn: "ভেক্টর",
		difficulty: "Board",
		question: "What is the value of $\\hat{i} \\cdot (\\hat{j} \\times \\hat{k})$?",
		questionBn: "$\\hat{i} \\cdot (\\hat{j} \\times \\hat{k})$-এর মান কত?",
		options: [
			"$0$",
			"$1$",
			"$-1$",
			"$\\hat{i}$"
		],
		optionsBn: [
			"$0$",
			"$1$",
			"$-1$",
			"$\\hat{i}$"
		],
		correctIndex: 1,
		explanation: "In a right-handed coordinate system, $\\hat{j}\\times\\hat{k} = \\hat{i}$, and $\\hat{i}\\cdot\\hat{i} = 1$.",
		explanationBn: "ডানহাতি স্থানাঙ্ক ব্যবস্থায় $\\hat{j}\\times\\hat{k} = \\hat{i}$ এবং $\\hat{i}\\cdot\\hat{i} = 1$।",
		formulaHint: "vector"
	},
	{
		id: "cp-phy-dyn-1",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "1st Paper",
		chapterId: "phy-dynamics",
		chapterName: "Dynamics & Projectile",
		chapterNameBn: "গতিবিদ্যা ও প্রাস",
		difficulty: "Core",
		question: "At which projection angle does a projectile attain maximum horizontal range (neglecting air drag)?",
		questionBn: "বায়ুর বাধা উপেক্ষা করলে কোন নিক্ষেপণ কোণে প্রাসের আনুভূমিক পাল্লা সর্বাধিক হয়?",
		options: [
			"$30^\\circ$",
			"$45^\\circ$",
			"$60^\\circ$",
			"$90^\\circ$"
		],
		optionsBn: [
			"$30^\\circ$",
			"$45^\\circ$",
			"$60^\\circ$",
			"$90^\\circ$"
		],
		correctIndex: 1,
		explanation: "$R = \\frac{v_0^2 \\sin 2\\theta}{g}$ is maximum when $\\sin 2\\theta = 1$, i.e., $2\\theta = 90^\\circ \\Rightarrow \\theta = 45^\\circ$.",
		explanationBn: "$R = \\frac{v_0^2 \\sin 2\\theta}{g}$ সর্বোচ্চ হয় যখন $\\sin 2\\theta = 1$, অর্থাৎ $\\theta = 45^\\circ$।",
		formulaHint: "projectile"
	},
	{
		id: "cp-phy-dyn-2",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "1st Paper",
		chapterId: "phy-dynamics",
		chapterName: "Dynamics & Projectile",
		chapterNameBn: "গতিবিদ্যা ও প্রাস",
		difficulty: "Board",
		question: "At the highest point of a projectile trajectory, what is the angle between velocity and acceleration?",
		questionBn: "প্রাসের গতিপথের সর্বোচ্চ বিন্দুতে বেগ ও ত্বরণের মধ্যবর্তী কোণ কত?",
		options: [
			"$0^\\circ$",
			"$45^\\circ$",
			"$90^\\circ$",
			"$180^\\circ$"
		],
		optionsBn: [
			"$0^\\circ$",
			"$45^\\circ$",
			"$90^\\circ$",
			"$180^\\circ$"
		],
		correctIndex: 2,
		explanation: "At the peak, velocity is purely horizontal while acceleration $g$ acts vertically downward, so the angle is $90^\\circ$.",
		explanationBn: "সর্বোচ্চ বিন্দুতে বেগ কেবল আনুভূমিক দিকে এবং অভিকর্ষজ ত্বরণ $g$ খাড়া নিচের দিকে ক্রিয়া করে; তাই কোণ $90^\\circ$।",
		formulaHint: "projectile"
	},
	{
		id: "cp-phy-dyn-3",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "1st Paper",
		chapterId: "phy-dynamics",
		chapterName: "Dynamics & Projectile",
		chapterNameBn: "গতিবিদ্যা ও প্রাস",
		difficulty: "Challenge",
		question: "For a projectile with $R = 4H$, the projection angle $\\theta$ is:",
		questionBn: "কোনো প্রাসের ক্ষেত্রে $R = 4H$ হলে নিক্ষেপণ কোণ $\\theta$ কত?",
		options: [
			"$30^\\circ$",
			"$45^\\circ$",
			"$60^\\circ$",
			"$76^\\circ$"
		],
		optionsBn: [
			"$30^\\circ$",
			"$45^\\circ$",
			"$60^\\circ$",
			"$76^\\circ$"
		],
		correctIndex: 1,
		explanation: "Using the identity $\\tan\\theta = \\frac{4H}{R}$: when $R=4H$, $\\tan\\theta = 1 \\Rightarrow \\theta = 45^\\circ$.",
		explanationBn: "$\\tan\\theta = \\frac{4H}{R}$ সূত্রে $R=4H$ বসালে $\\tan\\theta = 1$, সুতরাং $\\theta = 45^\\circ$।",
		formulaHint: "projectile"
	},
	{
		id: "cp-phy-wg-1",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "1st Paper",
		chapterId: "phy-work-grav",
		chapterName: "Work, Energy & Gravitation",
		chapterNameBn: "কাজ, শক্তি ও মহাকর্ষ",
		difficulty: "Core",
		question: "What is the escape velocity from Earth’s surface (approximately)?",
		questionBn: "ভূপৃষ্ঠ থেকে মুক্তিবেগের মান প্রায় কত?",
		options: [
			"$7.9\\text{ km/s}$",
			"$9.8\\text{ km/s}$",
			"$11.2\\text{ km/s}$",
			"$15.6\\text{ km/s}$"
		],
		optionsBn: [
			"$7.9\\text{ km/s}$",
			"$9.8\\text{ km/s}$",
			"$11.2\\text{ km/s}$",
			"$15.6\\text{ km/s}$"
		],
		correctIndex: 2,
		explanation: "$v_e = \\sqrt{2gR} \\approx \\sqrt{2 \\times 9.8 \\times 6.4 \\times 10^6} \\approx 11.2\\text{ km/s}$.",
		explanationBn: "$v_e = \\sqrt{2gR} \\approx 11.2\\text{ km/s}$, যা বস্তুর ভরের উপর নির্ভর করে না।",
		formulaHint: "escape velocity"
	},
	{
		id: "cp-phy-wg-2",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "1st Paper",
		chapterId: "phy-work-grav",
		chapterName: "Work, Energy & Gravitation",
		chapterNameBn: "কাজ, শক্তি ও মহাকর্ষ",
		difficulty: "Board",
		question: "If the momentum of a body is doubled, its kinetic energy becomes:",
		questionBn: "কোনো বস্তুর ভরবেগ দ্বিগুণ করলে তার গতিশক্তি কতগুণ হবে?",
		options: [
			"2 times",
			"3 times",
			"4 times",
			"8 times"
		],
		optionsBn: [
			"২ গুণ",
			"৩ গুণ",
			"৪ গুণ",
			"৮ গুণ"
		],
		correctIndex: 2,
		explanation: "Since $E_k = \\frac{p^2}{2m}$, doubling $p$ multiplies $E_k$ by $2^2 = 4$.",
		explanationBn: "$E_k = \\frac{p^2}{2m}$ হওয়ায় ভরবেগ দ্বিগুণ করলে গতিশক্তি $2^2 = 4$ গুণ হয়।",
		formulaHint: "work energy"
	},
	{
		id: "cp-phy-wg-3",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "1st Paper",
		chapterId: "phy-work-grav",
		chapterName: "Work, Energy & Gravitation",
		chapterNameBn: "কাজ, শক্তি ও মহাকর্ষ",
		difficulty: "Board",
		question: "Where on Earth is the value of acceleration due to gravity $g$ zero?",
		questionBn: "পৃথিবীর কোথায় অভিকর্ষজ ত্বরণ $g$-এর মান শূন্য?",
		options: [
			"At the poles",
			"At the equator",
			"At the center of Earth",
			"At sea level"
		],
		optionsBn: [
			"মেরু অঞ্চলে",
			"বিষুব অঞ্চলে",
			"পৃথিবীর কেন্দ্রে",
			"সমুদ্রপৃষ্ঠে"
		],
		correctIndex: 2,
		explanation: "Inside Earth, $g' = g\\left(1 - \\frac{h}{R}\\right)$. At the center $h = R$, so $g' = 0$.",
		explanationBn: "ভূপৃষ্ঠের গভীরে $g' = g\\left(1 - \\frac{h}{R}\\right)$; কেন্দ্রে $h = R$ হওয়ায় $g' = 0$।",
		formulaHint: "gravitation"
	},
	{
		id: "cp-phy-te-1",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "2nd Paper",
		chapterId: "phy-thermo-elec",
		chapterName: "Thermodynamics & Current Electricity",
		chapterNameBn: "তাপগতিবিদ্যা ও চল তড়িৎ",
		difficulty: "Board",
		question: "A Carnot engine operates between $500\\text{ K}$ and $300\\text{ K}$. What is its maximum efficiency?",
		questionBn: "একটি কার্নো ইঞ্জিন $500\\text{ K}$ ও $300\\text{ K}$ তাপমাত্রার মধ্যে কাজ করে। এর সর্বোচ্চ দক্ষতা কত?",
		options: [
			"$20\\%$",
			"$40\\%$",
			"$60\\%$",
			"$80\\%$"
		],
		optionsBn: [
			"$20\\%$",
			"$40\\%$",
			"$60\\%$",
			"$80\\%$"
		],
		correctIndex: 1,
		explanation: "$\\eta = \\left(1 - \\frac{T_2}{T_1}\\right)\\times 100\\% = \\left(1 - \\frac{300}{500}\\right)\\times 100\\% = 40\\%$.",
		explanationBn: "$\\eta = \\left(1 - \\frac{T_2}{T_1}\\right)\\times 100\\% = \\left(1 - \\frac{300}{500}\\right)\\times 100\\% = 40\\%$।",
		formulaHint: "carnot"
	},
	{
		id: "cp-phy-te-2",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "2nd Paper",
		chapterId: "phy-thermo-elec",
		chapterName: "Thermodynamics & Current Electricity",
		chapterNameBn: "তাপগতিবিদ্যা ও চল তড়িৎ",
		difficulty: "Core",
		question: "Kirchhoff’s First Law (Junction Rule) is a direct consequence of conservation of:",
		questionBn: "কার্শফের প্রথম সূত্র (জংশন সূত্র) কোন রাশির সংরক্ষণশীলতা নির্দেশ করে?",
		options: [
			"Energy",
			"Charge",
			"Momentum",
			"Power"
		],
		optionsBn: [
			"শক্তি",
			"আধান (চার্জ)",
			"ভরবেগ",
			"ক্ষমতা"
		],
		correctIndex: 1,
		explanation: "KCL states $\\sum I = 0$ at a junction because electric charge cannot accumulate or disappear there.",
		explanationBn: "কোনো সংযোগ বিন্দুতে $\\sum I = 0$ হয় কারণ আধান বা চার্জ সংরক্ষিত থাকে।",
		formulaHint: "kirchhoff"
	},
	{
		id: "cp-phy-te-3",
		subjectId: "physics",
		subjectLabel: "Physics",
		subjectLabelBn: "পদার্থবিজ্ঞান",
		paper: "2nd Paper",
		chapterId: "phy-thermo-elec",
		chapterName: "Thermodynamics & Current Electricity",
		chapterNameBn: "তাপগতিবিদ্যা ও চল তড়িৎ",
		difficulty: "Board",
		question: "In an adiabatic process, which thermodynamic quantity remains constant?",
		questionBn: "রুদ্ধতাপীয় প্রক্রিয়ায় নিচের কোন তাপগতীয় রাশিটি ধ্রুব থাকে?",
		options: [
			"Temperature",
			"Pressure",
			"Entropy",
			"Volume"
		],
		optionsBn: [
			"তাপমাত্রা",
			"চাপ",
			"এনট্রপি",
			"আয়তন"
		],
		correctIndex: 2,
		explanation: "In a reversible adiabatic process $dQ = 0$, hence $\\Delta S = \\int \\frac{dQ}{T} = 0$, so entropy stays constant.",
		explanationBn: "প্রত্যাগামী রুদ্ধতাপীয় প্রক্রিয়ায় $dQ = 0$ হওয়ায় এনট্রপির পরিবর্তন শূন্য ($\\Delta S = 0$), অর্থাৎ এনট্রপি ধ্রুব থাকে।",
		formulaHint: "entropy"
	},
	{
		id: "cp-chem-qual-1",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "1st Paper",
		chapterId: "chem-qualitative",
		chapterName: "Qualitative Chemistry",
		chapterNameBn: "গুণগত রসায়ন",
		difficulty: "Core",
		question: "How many orbitals are present in the $n=3$ principal energy shell?",
		questionBn: "$n=3$ প্রধান শক্তিস্তরে মোট কতটি অরবিটাল থাকে?",
		options: [
			"$3$",
			"$6$",
			"$9$",
			"$18$"
		],
		optionsBn: [
			"$3$",
			"$6$",
			"$9$",
			"$18$"
		],
		correctIndex: 2,
		explanation: "Total orbitals in shell $n$ is $n^2$. For $n=3$, $3^2 = 9$ (one $3s$, three $3p$, five $3d$).",
		explanationBn: "$n$-তম শক্তিস্তরে অরবিটাল সংখ্যা $n^2$; তাই $n=3$ হলে $3^2 = 9$টি অরবিটাল থাকে।"
	},
	{
		id: "cp-chem-qual-2",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "1st Paper",
		chapterId: "chem-qualitative",
		chapterName: "Qualitative Chemistry",
		chapterNameBn: "গুণগত রসায়ন",
		difficulty: "Board",
		question: "Which quantum number determines the three-dimensional orientation of an orbital?",
		questionBn: "কোন কোয়ান্টাম সংখ্যা অরবিটালের ত্রিমাত্রিক দিকবিন্যাস নির্দেশ করে?",
		options: [
			"Principal ($n$)",
			"Azimuthal ($l$)",
			"Magnetic ($m$)",
			"Spin ($s$)"
		],
		optionsBn: [
			"প্রধান ($n$)",
			"সহকারী ($l$)",
			"চৌম্বকীয় ($m$)",
			"স্পিন ($s$)"
		],
		correctIndex: 2,
		explanation: "The magnetic quantum number $m$ (from $-l$ to $+l$) gives the spatial orientation of each orbital.",
		explanationBn: "চৌম্বকীয় কোয়ান্টাম সংখ্যা $m$ ($-l$ থেকে $+l$) অরবিটালের ত্রিমাত্রিক দিকবিন্যাস নির্ধারণ করে।"
	},
	{
		id: "cp-chem-qual-3",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "1st Paper",
		chapterId: "chem-qualitative",
		chapterName: "Qualitative Chemistry",
		chapterNameBn: "গুণগত রসায়ন",
		difficulty: "Board",
		question: "According to the $(n+l)$ rule, which subshell fills first?",
		questionBn: "$(n+l)$ নীতি অনুসারে কোন উপশক্তিস্তরে ইলেকট্রন আগে প্রবেশ করবে?",
		options: [
			"$3d$",
			"$4s$",
			"$4p$",
			"$4d$"
		],
		optionsBn: [
			"$3d$",
			"$4s$",
			"$4p$",
			"$4d$"
		],
		correctIndex: 1,
		explanation: "For $4s$, $n+l = 4+0 = 4$. For $3d$, $n+l = 3+2 = 5$. Lower $(n+l)$ fills first, so $4s$ fills before $3d$.",
		explanationBn: "$4s$-এর জন্য $n+l = 4$ এবং $3d$-এর জন্য $n+l = 5$; তাই কম শক্তির $4s$ আগে পূর্ণ হয়।"
	},
	{
		id: "cp-chem-bond-1",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "1st Paper",
		chapterId: "chem-bonding",
		chapterName: "Periodic Properties & Bonding",
		chapterNameBn: "মৌলের পর্যায়বৃত্ত ধর্ম ও বন্ধন",
		difficulty: "Core",
		question: "What is the hybridization and bond angle of carbon in methane ($\\text{CH}_4$)?",
		questionBn: "মিথেন ($\\text{CH}_4$) অণুতে কার্বনের সংকরায়ন ও বন্ধন কোণ কত?",
		options: [
			"$sp$, $180^\\circ$",
			"$sp^2$, $120^\\circ$",
			"$sp^3$, $109.5^\\circ$",
			"$sp^3$, $107^\\circ$"
		],
		optionsBn: [
			"$sp$, $180^\\circ$",
			"$sp^2$, $120^\\circ$",
			"$sp^3$, $109.5^\\circ$",
			"$sp^3$, $107^\\circ$"
		],
		correctIndex: 2,
		explanation: "Methane has 4 bond pairs and 0 lone pairs around C, giving tetrahedral $sp^3$ geometry with $109.5^\\circ$.",
		explanationBn: "$\\text{CH}_4$-এ ৪টি বন্ধন জোড় ও কোনো মুক্তজোড় না থাকায় $sp^3$ সংকরায়ন এবং চতুস্তলকীয় কোণ $109.5^\\circ$ হয়।"
	},
	{
		id: "cp-chem-bond-2",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "1st Paper",
		chapterId: "chem-bonding",
		chapterName: "Periodic Properties & Bonding",
		chapterNameBn: "মৌলের পর্যায়বৃত্ত ধর্ম ও বন্ধন",
		difficulty: "Board",
		question: "Which element has the highest electronegativity on the Pauling scale?",
		questionBn: "পলিং স্কেলে কোন মৌলটির তড়িৎ ঋণাত্মকতা সর্বাধিক?",
		options: [
			"Oxygen",
			"Nitrogen",
			"Chlorine",
			"Fluorine"
		],
		optionsBn: [
			"অক্সিজেন",
			"নাইট্রোজেন",
			"ক্লোরিন",
			"ফ্লোরিন"
		],
		correctIndex: 3,
		explanation: "Fluorine (F) has the smallest atomic radius among halogens and highest effective nuclear charge, with electronegativity $4.0$.",
		explanationBn: "ক্ষুদ্র পারমাণবিক ব্যাসার্ধের কারণে ফ্লোরিনের (F) তড়িৎ ঋণাত্মকতা সর্বাধিক ($4.0$)।"
	},
	{
		id: "cp-chem-bond-3",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "1st Paper",
		chapterId: "chem-bonding",
		chapterName: "Periodic Properties & Bonding",
		chapterNameBn: "মৌলের পর্যায়বৃত্ত ধর্ম ও বন্ধন",
		difficulty: "Challenge",
		question: "According to Fajan’s Rule, which cation causes the greatest covalent character in an ionic bond?",
		questionBn: "ফাজানের নীতি অনুযায়ী কোন ক্যাটায়নটি আয়নিক যৌগে সর্বাধিক সমযোজী ধর্ম সৃষ্টি করে?",
		options: [
			"Large cation, low charge",
			"Small cation, high charge",
			"Large anion, low charge",
			"Equal ion sizes"
		],
		optionsBn: [
			"বড় ক্যাটায়ন, কম চার্জ",
			"ছোট ক্যাটায়ন, বেশি চার্জ",
			"বড় অ্যানায়ন, কম চার্জ",
			"সমান আকারের আয়ন"
		],
		correctIndex: 1,
		explanation: "High charge density (small cation radius + high positive charge) maximizes polarizing power and covalent character.",
		explanationBn: "ছোট আকার ও উচ্চ চার্জযুক্ত ক্যাটায়নের পোলারায়ন ক্ষমতা সবচেয়ে বেশি হওয়ায় সমযোজী বৈশিষ্ট্য বাড়ে।"
	},
	{
		id: "cp-chem-chg-1",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "1st Paper",
		chapterId: "chem-changes",
		chapterName: "Chemical Changes, pH & Buffer",
		chapterNameBn: "রাসায়নিক পরিবর্তন, pH ও বাফার",
		difficulty: "Core",
		question: "What is the pH of a $0.01\\text{ M}$ aqueous $\\text{HCl}$ solution at $25^\\circ\\text{C}$?",
		questionBn: "$25^\\circ\\text{C}$ তাপমাত্রায় $0.01\\text{ M}$ জলীয় $\\text{HCl}$ দ্রবণের pH কত?",
		options: [
			"$1$",
			"$2$",
			"$12$",
			"$0.01$"
		],
		optionsBn: [
			"$1$",
			"$2$",
			"$12$",
			"$0.01$"
		],
		correctIndex: 1,
		explanation: "HCl is a strong acid: $[\\text{H}^+] = 10^{-2}\\text{ M}$, so $\\text{pH} = -\\log(10^{-2}) = 2$.",
		explanationBn: "তীব্র অ্যাসিড $\\text{HCl}$-এ $[\\text{H}^+] = 10^{-2}\\text{ M}$, তাই $\\text{pH} = -\\log(10^{-2}) = 2$।",
		formulaHint: "pH"
	},
	{
		id: "cp-chem-chg-2",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "1st Paper",
		chapterId: "chem-changes",
		chapterName: "Chemical Changes, pH & Buffer",
		chapterNameBn: "রাসায়নিক পরিবর্তন, pH ও বাফার",
		difficulty: "Board",
		question: "In the Henderson–Hasselbalch equation for an acidic buffer, when $[\\text{Salt}] = [\\text{Acid}]$, then:",
		questionBn: "অম্লীয় বাফার দ্রবণে $[\\text{লবণ}] = [\\text{অ্যাসিড}]$ হলে হেন্ডারসন–হ্যাসেলবাল্ক সমীকরণে:",
		options: [
			"$\\text{pH} = 0$",
			"$\\text{pH} = 7$",
			"$\\text{pH} = \\text{p}K_a$",
			"$\\text{pH} = 14 - \\text{p}K_a$"
		],
		optionsBn: [
			"$\\text{pH} = 0$",
			"$\\text{pH} = 7$",
			"$\\text{pH} = \\text{p}K_a$",
			"$\\text{pH} = 14 - \\text{p}K_a$"
		],
		correctIndex: 2,
		explanation: "$\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}$. Since $\\log(1) = 0$, $\\text{pH} = \\text{p}K_a$.",
		explanationBn: "$\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}$; এখানে $\\log(1)=0$, তাই $\\text{pH} = \\text{p}K_a$।",
		formulaHint: "henderson"
	},
	{
		id: "cp-chem-chg-3",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "1st Paper",
		chapterId: "chem-changes",
		chapterName: "Chemical Changes, pH & Buffer",
		chapterNameBn: "রাসায়নিক পরিবর্তন, pH ও বাফার",
		difficulty: "Board",
		question: "For an exothermic reaction ($\\Delta H < 0$), increasing temperature shifts equilibrium toward:",
		questionBn: "একটি তাপোৎপাদী বিক্রিয়ায় ($\\Delta H < 0$) তাপমাত্রা বাড়ালে সাম্যাবস্থা কোন দিকে সরে যায়?",
		options: [
			"Forward (products)",
			"Backward (reactants)",
			"No shift",
			"Depends on catalyst"
		],
		optionsBn: [
			"সম্মুখ দিকে (উৎপাদ)",
			"পশ্চাৎ দিকে (বিক্রিয়ক)",
			"কোনো পরিবর্তন হয় না",
			"প্রভাবকের উপর নির্ভরশীল"
		],
		correctIndex: 1,
		explanation: "By Le Chatelier’s principle, adding heat favors the endothermic (backward) direction for an exothermic reaction.",
		explanationBn: "লা শাতেলিয়ার নীতি অনুসারে তাপ বাড়ালে বিক্রিয়া তাপহারী অর্থাৎ পশ্চাৎ দিকে সরে যায়।"
	},
	{
		id: "cp-chem-go-1",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "2nd Paper",
		chapterId: "chem-gas-organic",
		chapterName: "Gas Laws & Organic Chemistry",
		chapterNameBn: "গ্যাসের সূত্র ও জৈব রসায়ন",
		difficulty: "Core",
		question: "At constant temperature, Boyle’s Law states that for a fixed mass of ideal gas:",
		questionBn: "স্থির তাপমাত্রায় নির্দিষ্ট ভরের আদর্শ গ্যাসের ক্ষেত্রে বয়েলের সূত্র কোনটি?",
		options: [
			"$V \\propto T$",
			"$P \\propto T$",
			"$PV = \\text{constant}$",
			"$V/T = \\text{constant}$"
		],
		optionsBn: [
			"$V \\propto T$",
			"$P \\propto T$",
			"$PV = \\text{constant}$",
			"$V/T = \\text{constant}$"
		],
		correctIndex: 2,
		explanation: "Boyle’s law states $P \\propto \\frac{1}{V}$ at constant $T$ and $n$, so $P_1V_1 = P_2V_2 = \\text{constant}$.",
		explanationBn: "স্থির তাপমাত্রায় আয়তন চাপের ব্যস্তানুপাতিক, অর্থাৎ $P_1V_1 = P_2V_2 = \\text{ধ্রুবক}$।",
		formulaHint: "boyle"
	},
	{
		id: "cp-chem-go-2",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "2nd Paper",
		chapterId: "chem-gas-organic",
		chapterName: "Gas Laws & Organic Chemistry",
		chapterNameBn: "গ্যাসের সূত্র ও জৈব রসায়ন",
		difficulty: "Board",
		question: "Which reagent distinguishes aldehydes from ketones by forming a silver mirror?",
		questionBn: "কোন বিকারকটি সিলভার দর্পণ পরীক্ষার মাধ্যমে অ্যালডিহাইড ও কিটোনকে পৃথক করে?",
		options: [
			"Lucas reagent",
			"Tollen’s reagent",
			"Grignard reagent",
			"Bromine water"
		],
		optionsBn: [
			"লুকাস বিকারক",
			"টলেন বিকারক",
			"গ্রিগনার্ড বিকারক",
			"ব্রোমিন পানি"
		],
		correctIndex: 1,
		explanation: "Aldehydes reduce ammoniacal silver nitrate (Tollen’s reagent) to metallic Ag, producing a silver mirror; ketones do not.",
		explanationBn: "অ্যালডিহাইড টলেন বিকারককে বিজারিত করে সিলভার দর্পণ তৈরি করে, কিন্তু কিটোন তা করে না।"
	},
	{
		id: "cp-chem-go-3",
		subjectId: "chemistry",
		subjectLabel: "Chemistry",
		subjectLabelBn: "রসায়ন",
		paper: "2nd Paper",
		chapterId: "chem-gas-organic",
		chapterName: "Gas Laws & Organic Chemistry",
		chapterNameBn: "গ্যাসের সূত্র ও জৈব রসায়ন",
		difficulty: "Challenge",
		question: "How many $\\pi$-electrons are required for a planar cyclic conjugated molecule to be aromatic (Hückel rule)?",
		questionBn: "হুকেলের নীতি অনুযায়ী অ্যারোমেটিক যৌগে কতটি সঞ্চারণশীল $\\pi$-ইলেকট্রন থাকতে হয়?",
		options: [
			"$4n$",
			"$4n+2$",
			"$2n+1$",
			"$2n$"
		],
		optionsBn: [
			"$4n$",
			"$4n+2$",
			"$2n+1$",
			"$2n$"
		],
		correctIndex: 1,
		explanation: "Hückel’s rule requires $(4n+2)$ $\\pi$-electrons ($2, 6, 10, \\dots$) for integer $n \\ge 0$. Benzene has $6$ ($n=1$).",
		explanationBn: "হুকেলের নিয়ম অনুযায়ী $(4n+2)$ সংখ্যক $\\pi$-ইলেকট্রন ($2, 6, 10, \\dots$) থাকতে হবে; বেনজিনে ৬টি ($n=1$)।"
	},
	{
		id: "cp-math-mat-1",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "1st Paper",
		chapterId: "math-matrix",
		chapterName: "Matrices & Determinants",
		chapterNameBn: "ম্যাট্রিক্স ও নির্ণায়ক",
		difficulty: "Core",
		question: "A square matrix $A$ is called singular if:",
		questionBn: "একটি বর্গ ম্যাট্রিক্স $A$ ব্যতিক্রমী (singular) হবে যখন:",
		options: [
			"$|A| = 1$",
			"$|A| = 0$",
			"$A = A^T$",
			"$A^2 = I$"
		],
		optionsBn: [
			"$|A| = 1$",
			"$|A| = 0$",
			"$A = A^T$",
			"$A^2 = I$"
		],
		correctIndex: 1,
		explanation: "A singular matrix has determinant $|A| = 0$, which means its inverse $A^{-1}$ does not exist.",
		explanationBn: "যে বর্গ ম্যাট্রিক্সের নির্ণায়কের মান শূন্য ($|A|=0$), তাকে ব্যতিক্রমী ম্যাট্রিক্স বলে; এর বিপরীত ম্যাট্রিক্স থাকে না।",
		formulaHint: "matrix"
	},
	{
		id: "cp-math-mat-2",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "1st Paper",
		chapterId: "math-matrix",
		chapterName: "Matrices & Determinants",
		chapterNameBn: "ম্যাট্রিক্স ও নির্ণায়ক",
		difficulty: "Board",
		question: "If $A$ has order $2\\times 3$ and $B$ has order $3\\times 4$, what is the order of $AB$?",
		questionBn: "$A$ ম্যাট্রিক্সের ক্রম $2\\times 3$ এবং $B$-এর ক্রম $3\\times 4$ হলে $AB$-এর ক্রম কত?",
		options: [
			"$3\\times 3$",
			"$2\\times 4$",
			"$4\\times 2$",
			"Undefined"
		],
		optionsBn: [
			"$3\\times 3$",
			"$2\\times 4$",
			"$4\\times 2$",
			"অসংজ্ঞায়িত"
		],
		correctIndex: 1,
		explanation: "Multiplying $(m\\times n)(n\\times p)$ yields an $(m\\times p)$ matrix, so $(2\\times 3)(3\\times 4) \\to 2\\times 4$.",
		explanationBn: "$(m\\times n)$ ও $(n\\times p)$ ম্যাট্রিক্স গুণ করলে গুণফলের ক্রম হয় $(m\\times p)$, অর্থাৎ $2\\times 4$।",
		formulaHint: "matrix"
	},
	{
		id: "cp-math-mat-3",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "1st Paper",
		chapterId: "math-matrix",
		chapterName: "Matrices & Determinants",
		chapterNameBn: "ম্যাট্রিক্স ও নির্ণায়ক",
		difficulty: "Board",
		question: "What is the determinant of $\\begin{pmatrix} 3 & 5 \\\\ 2 & 4 \\end{pmatrix}$?",
		questionBn: "$\\begin{pmatrix} 3 & 5 \\\\ 2 & 4 \\end{pmatrix}$ ম্যাট্রিক্সটির নির্ণায়কের মান কত?",
		options: [
			"$2$",
			"$12$",
			"$-2$",
			"$22$"
		],
		optionsBn: [
			"$2$",
			"$12$",
			"$-2$",
			"$22$"
		],
		correctIndex: 0,
		explanation: "$\\det = (3)(4) - (5)(2) = 12 - 10 = 2$.",
		explanationBn: "নির্ণায়ক $= (3\\times 4) - (5\\times 2) = 12 - 10 = 2$।",
		formulaHint: "matrix"
	},
	{
		id: "cp-math-lc-1",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "1st Paper",
		chapterId: "math-line-circle",
		chapterName: "Straight Line & Circle",
		chapterNameBn: "সরলরেখা ও বৃত্ত",
		difficulty: "Core",
		question: "If two straight lines with slopes $m_1$ and $m_2$ are perpendicular, then:",
		questionBn: "$m_1$ ও $m_2$ ঢালবিশিষ্ট দুটি সরলরেখা পরস্পর লম্ব হলে:",
		options: [
			"$m_1 = m_2$",
			"$m_1 + m_2 = 0$",
			"$m_1 m_2 = -1$",
			"$m_1 m_2 = 1$"
		],
		optionsBn: [
			"$m_1 = m_2$",
			"$m_1 + m_2 = 0$",
			"$m_1 m_2 = -1$",
			"$m_1 m_2 = 1$"
		],
		correctIndex: 2,
		explanation: "Non-vertical perpendicular lines satisfy $m_1 m_2 = -1$ (parallel lines satisfy $m_1 = m_2$).",
		explanationBn: "দুটি সরলরেখা পরস্পর লম্ব হলে তাদের ঢালদ্বয়ের গুণফল $m_1 m_2 = -1$ হয়।"
	},
	{
		id: "cp-math-lc-2",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "1st Paper",
		chapterId: "math-line-circle",
		chapterName: "Straight Line & Circle",
		chapterNameBn: "সরলরেখা ও বৃত্ত",
		difficulty: "Board",
		question: "What is the center of the circle $x^2 + y^2 - 6x + 4y - 12 = 0$?",
		questionBn: "$x^2 + y^2 - 6x + 4y - 12 = 0$ বৃত্তটির কেন্দ্র কত?",
		options: [
			"$(-3, 2)$",
			"$(3, -2)$",
			"$(6, -4)$",
			"$(-6, 4)$"
		],
		optionsBn: [
			"$(-3, 2)$",
			"$(3, -2)$",
			"$(6, -4)$",
			"$(-6, 4)$"
		],
		correctIndex: 1,
		explanation: "Comparing with $x^2+y^2+2gx+2fy+c=0$: $g=-3, f=2$, so center is $(-g, -f) = (3, -2)$.",
		explanationBn: "$2g = -6 \\Rightarrow g=-3$, $2f = 4 \\Rightarrow f=2$; কেন্দ্র $(-g,-f) = (3,-2)$।"
	},
	{
		id: "cp-math-lc-3",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "1st Paper",
		chapterId: "math-line-circle",
		chapterName: "Straight Line & Circle",
		chapterNameBn: "সরলরেখা ও বৃত্ত",
		difficulty: "Board",
		question: "What is the radius of $x^2 + y^2 - 6x + 4y - 12 = 0$?",
		questionBn: "$x^2 + y^2 - 6x + 4y - 12 = 0$ বৃত্তটির ব্যাসার্ধ কত?",
		options: [
			"$3$",
			"$4$",
			"$5$",
			"$\\sqrt{12}$"
		],
		optionsBn: [
			"$3$",
			"$4$",
			"$5$",
			"$\\sqrt{12}$"
		],
		correctIndex: 2,
		explanation: "$r = \\sqrt{g^2 + f^2 - c} = \\sqrt{(-3)^2 + 2^2 - (-12)} = \\sqrt{9+4+12} = \\sqrt{25} = 5$.",
		explanationBn: "$r = \\sqrt{g^2 + f^2 - c} = \\sqrt{9 + 4 + 12} = \\sqrt{25} = 5$।"
	},
	{
		id: "cp-math-cal-1",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "1st Paper",
		chapterId: "math-calculus",
		chapterName: "Differentiation & Integration",
		chapterNameBn: "অন্তরীকরণ ও যোগজীকরণ",
		difficulty: "Core",
		question: "Evaluate $\\lim_{x \\to 0} \\frac{\\sin(3x)}{x}$.",
		questionBn: "$\\lim_{x \\to 0} \\frac{\\sin(3x)}{x}$-এর মান কত?",
		options: [
			"$0$",
			"$1$",
			"$3$",
			"$\\frac{1}{3}$"
		],
		optionsBn: [
			"$0$",
			"$1$",
			"$3$",
			"$\\frac{1}{3}$"
		],
		correctIndex: 2,
		explanation: "Multiply and divide by $3$: $3\\lim_{x\\to 0}\\frac{\\sin(3x)}{3x} = 3 \\times 1 = 3$.",
		explanationBn: "$3 \\cdot \\lim_{x\\to 0}\\frac{\\sin(3x)}{3x} = 3 \\times 1 = 3$।",
		formulaHint: "derivative"
	},
	{
		id: "cp-math-cal-2",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "1st Paper",
		chapterId: "math-calculus",
		chapterName: "Differentiation & Integration",
		chapterNameBn: "অন্তরীকরণ ও যোগজীকরণ",
		difficulty: "Board",
		question: "What is $\\frac{d}{dx}\\left(e^{2x}\\right)$?",
		questionBn: "$\\frac{d}{dx}\\left(e^{2x}\\right)$-এর মান কত?",
		options: [
			"$e^{2x}$",
			"$2e^{2x}$",
			"$\\frac{1}{2}e^{2x}$",
			"$2xe^{2x-1}$"
		],
		optionsBn: [
			"$e^{2x}$",
			"$2e^{2x}$",
			"$\\frac{1}{2}e^{2x}$",
			"$2xe^{2x-1}$"
		],
		correctIndex: 1,
		explanation: "By the chain rule, $\\frac{d}{dx}(e^{kx}) = k e^{kx}$, so for $k=2$ the answer is $2e^{2x}$.",
		explanationBn: "চেইন রুল অনুসারে $\\frac{d}{dx}(e^{2x}) = 2e^{2x}$।",
		formulaHint: "derivative"
	},
	{
		id: "cp-math-cal-3",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "1st Paper",
		chapterId: "math-calculus",
		chapterName: "Differentiation & Integration",
		chapterNameBn: "অন্তরীকরণ ও যোগজীকরণ",
		difficulty: "Board",
		question: "Evaluate the definite integral $\\int_0^2 3x^2\\,dx$.",
		questionBn: "$\\int_0^2 3x^2\\,dx$ নির্দিষ্ট যোগজের মান কত?",
		options: [
			"$4$",
			"$6$",
			"$8$",
			"$12$"
		],
		optionsBn: [
			"$4$",
			"$6$",
			"$8$",
			"$12$"
		],
		correctIndex: 2,
		explanation: "Antiderivative of $3x^2$ is $x^3$. Evaluating $[x^3]_0^2 = 2^3 - 0^3 = 8$.",
		explanationBn: "$\\int 3x^2\\,dx = x^3$; সীমা বসিয়ে পাই $2^3 - 0^3 = 8$।",
		formulaHint: "integral"
	},
	{
		id: "cp-math-cp-1",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "2nd Paper",
		chapterId: "math-complex-poly",
		chapterName: "Complex Numbers & Polynomials",
		chapterNameBn: "জটিল সংখ্যা ও বহুপদী",
		difficulty: "Core",
		question: "What is the modulus of the complex number $z = 3 - 4i$?",
		questionBn: "$z = 3 - 4i$ জটিল সংখ্যাটির মডুলাস কত?",
		options: [
			"$1$",
			"$5$",
			"$7$",
			"$\\sqrt{7}$"
		],
		optionsBn: [
			"$1$",
			"$5$",
			"$7$",
			"$\\sqrt{7}$"
		],
		correctIndex: 1,
		explanation: "$|z| = \\sqrt{3^2 + (-4)^2} = \\sqrt{9+16} = \\sqrt{25} = 5$.",
		explanationBn: "$|z| = \\sqrt{3^2 + (-4)^2} = \\sqrt{25} = 5$।"
	},
	{
		id: "cp-math-cp-2",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "2nd Paper",
		chapterId: "math-complex-poly",
		chapterName: "Complex Numbers & Polynomials",
		chapterNameBn: "জটিল সংখ্যা ও বহুপদী",
		difficulty: "Board",
		question: "If $\\omega$ is a complex cube root of unity, what is $1 + \\omega + \\omega^2$?",
		questionBn: "$\\omega$ এককের কাল্পনিক ঘনমূল হলে $1 + \\omega + \\omega^2$-এর মান কত?",
		options: [
			"$0$",
			"$1$",
			"$-1$",
			"$3$"
		],
		optionsBn: [
			"$0$",
			"$1$",
			"$-1$",
			"$3$"
		],
		correctIndex: 0,
		explanation: "From $\\omega^3 - 1 = (\\omega-1)(1+\\omega+\\omega^2) = 0$ and $\\omega \\ne 1$, we get $1+\\omega+\\omega^2 = 0$.",
		explanationBn: "এককের তিনটি ঘনমূলের যোগফল সর্বদা শূন্য: $1 + \\omega + \\omega^2 = 0$।"
	},
	{
		id: "cp-math-cp-3",
		subjectId: "higher_math",
		subjectLabel: "Higher Math",
		subjectLabelBn: "উচ্চতর গণিত",
		paper: "2nd Paper",
		chapterId: "math-complex-poly",
		chapterName: "Complex Numbers & Polynomials",
		chapterNameBn: "জটিল সংখ্যা ও বহুপদী",
		difficulty: "Board",
		question: "For a quadratic $ax^2 + bx + c = 0$ ($a\\ne 0$), the roots are real and equal when:",
		questionBn: "$ax^2 + bx + c = 0$ দ্বিঘাত সমীকরণের মূলদ্বয় বাস্তব ও সমান হবে যখন:",
		options: [
			"$b^2 - 4ac > 0$",
			"$b^2 - 4ac = 0$",
			"$b^2 - 4ac < 0$",
			"$b = 0$"
		],
		optionsBn: [
			"$b^2 - 4ac > 0$",
			"$b^2 - 4ac = 0$",
			"$b^2 - 4ac < 0$",
			"$b = 0$"
		],
		correctIndex: 1,
		explanation: "The discriminant $D = b^2 - 4ac$ equals $0$ when both roots coincide at $-b/(2a)$.",
		explanationBn: "নিশ্চায়ক $b^2 - 4ac = 0$ হলে মূলদ্বয় বাস্তব ও পরস্পর সমান ($-b/2a$) হয়।",
		formulaHint: "quadratic"
	},
	{
		id: "cp-bio-cell-1",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "1st Paper",
		chapterId: "bio-cell",
		chapterName: "Cell Structure & Division",
		chapterNameBn: "কোষ ও কোষ বিভাজন",
		difficulty: "Core",
		question: "Which cell organelle is famously called the “Powerhouse of the Cell”?",
		questionBn: "কোন কোষীয় অঙ্গাণুকে “কোষের পাওয়ার হাউস” বলা হয়?",
		options: [
			"Ribosome",
			"Golgi body",
			"Mitochondria",
			"Lysosome"
		],
		optionsBn: [
			"রাইবোজোম",
			"গলজি বডি",
			"মাইটোকন্ড্রিয়া",
			"লাইসোজোম"
		],
		correctIndex: 2,
		explanation: "Mitochondria perform aerobic respiration (Krebs cycle & oxidative phosphorylation) to generate most cellular ATP.",
		explanationBn: "মাইটোকন্ড্রিয়ায় সবাত শ্বসনের মাধ্যমে ATP উৎপন্ন হয় বলে একে কোষের পাওয়ার হাউস বলে।"
	},
	{
		id: "cp-bio-cell-2",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "1st Paper",
		chapterId: "bio-cell",
		chapterName: "Cell Structure & Division",
		chapterNameBn: "কোষ ও কোষ বিভাজন",
		difficulty: "Board",
		question: "Crossing-over between non-sister chromatids takes place during which substage of Meiosis I?",
		questionBn: "মায়োসিস-১ এর কোন উপপর্যায়ে নন-সিস্টার ক্রোমাটিডের মধ্যে ক্রসিং ওভার ঘটে?",
		options: [
			"Leptotene",
			"Zygotene",
			"Pachytene",
			"Diplotene"
		],
		optionsBn: [
			"লেপ্টোটিন",
			"জাইগোটিন",
			"প্যাকাইটিন",
			"ডিপ্লোটিন"
		],
		correctIndex: 2,
		explanation: "In Pachytene of Prophase I, homologous chromatids exchange genetic segments (crossing-over), driving variation.",
		explanationBn: "প্রোফেজ-১ এর প্যাকাইটিন উপপর্যায়ে ক্রোমোজোমের মধ্যে জিনের বিনিময় বা ক্রসিং ওভার ঘটে।"
	},
	{
		id: "cp-bio-cell-3",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "1st Paper",
		chapterId: "bio-cell",
		chapterName: "Cell Structure & Division",
		chapterNameBn: "কোষ ও কোষ বিভাজন",
		difficulty: "Board",
		question: "During which phase of mitosis do chromosomes align cleanly along the equatorial plate?",
		questionBn: "মাইটোসিসের কোন ধাপে ক্রোমোজোমগুলো কোষের বিষুবীয় অঞ্চলে সারিবদ্ধ হয়?",
		options: [
			"Prophase",
			"Metaphase",
			"Anaphase",
			"Telophase"
		],
		optionsBn: [
			"প্রোফেজ",
			"মেটাফেজ",
			"অ্যানাফেজ",
			"টেলোফেজ"
		],
		correctIndex: 1,
		explanation: "Chromosomes reach maximum condensation and line up at the equator (metakinesis) during Metaphase.",
		explanationBn: "মেটাফেজ ধাপে ক্রোমোজোম সবচেয়ে খাটো ও মোটা হয় এবং বিষুবীয় তলে বিন্যস্ত থাকে।"
	},
	{
		id: "cp-bio-pl-1",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "1st Paper",
		chapterId: "bio-plant-phys",
		chapterName: "Plant Physiology",
		chapterNameBn: "উদ্ভিদ শারীরতত্ত্ব",
		difficulty: "Core",
		question: "What is the first stable compound formed in the $C_3$ (Calvin) cycle?",
		questionBn: "$C_3$ (কেলভিন) চক্রে উৎপন্ন প্রথম স্থায়ী যৌগ কোনটি?",
		options: [
			"Oxaloacetic acid",
			"3-Phosphoglyceric acid (3-PGA)",
			"Malic acid",
			"Pyruvic acid"
		],
		optionsBn: [
			"অক্সালোঅ্যাসিটিক অ্যাসিড",
			"৩-ফসফোগ্লিসারিক অ্যাসিড (3-PGA)",
			"ম্যালিক অ্যাসিড",
			"পাইরুভিক অ্যাসিড"
		],
		correctIndex: 1,
		explanation: "CO2 combines with RuBP via RuBisCO to produce two 3-carbon 3-PGA molecules.",
		explanationBn: "RuBisCO এনজাইমের সাহায্যে প্রথম স্থায়ী যৌগ হিসেবে ৩-কার্বনবিশিষ্ট 3-PGA উৎপন্ন হয়।"
	},
	{
		id: "cp-bio-pl-2",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "1st Paper",
		chapterId: "bio-plant-phys",
		chapterName: "Plant Physiology",
		chapterNameBn: "উদ্ভিদ শারীরতত্ত্ব",
		difficulty: "Board",
		question: "Which plant tissue primarily transports water and dissolved minerals from roots to leaves?",
		questionBn: "কোন উদ্ভিদ টিস্যু মূল থেকে পাতায় পানি ও খনিজ লবণ পরিবহন করে?",
		options: [
			"Phloem",
			"Xylem",
			"Collenchyma",
			"Parenchyma"
		],
		optionsBn: [
			"ফ্লোয়েম",
			"জাইলেম",
			"কোলেনকাইমা",
			"প্যারেনকাইমা"
		],
		correctIndex: 1,
		explanation: "Xylem conducts water and minerals upward; phloem translocates synthesized sugars.",
		explanationBn: "জাইলেম পানি ও খনিজ লবণ পরিবহন করে এবং ফ্লোয়েম খাদ্য পরিবহন করে।"
	},
	{
		id: "cp-bio-pl-3",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "1st Paper",
		chapterId: "bio-plant-phys",
		chapterName: "Plant Physiology",
		chapterNameBn: "উদ্ভিদ শারীরতত্ত্ব",
		difficulty: "Board",
		question: "Which pair of ions mainly regulates stomatal opening and closing in modern physiology?",
		questionBn: "পত্ররন্ধ্র খোলা ও বন্ধ হওয়ার আধুনিক মতবাদে কোন আয়নটি প্রধান ভূমিকা রাখে?",
		options: [
			"$\\text{Ca}^{2+}$",
			"$\\text{K}^+$",
			"$\\text{Fe}^{2+}$",
			"$\\text{Mg}^{2+}$"
		],
		optionsBn: [
			"$\\text{Ca}^{2+}$",
			"$\\text{K}^+$",
			"$\\text{Fe}^{2+}$",
			"$\\text{Mg}^{2+}$"
		],
		correctIndex: 1,
		explanation: "Guard cells actively pump $\\text{K}^+$ ions in during light, lowering water potential so water enters and stomata open.",
		explanationBn: "রক্ষীকোষে পটাশিয়াম আয়ন ($\\text{K}^+$) প্রবেশ করলে অভিস্রবণ চাপে পানি ঢোকে এবং পত্ররন্ধ্র খুলে যায়।"
	},
	{
		id: "cp-bio-hum-1",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "2nd Paper",
		chapterId: "bio-human-phys",
		chapterName: "Digestion & Blood Circulation",
		chapterNameBn: "পরিপাক ও রক্ত সংবহন",
		difficulty: "Core",
		question: "Which blood group is known as the universal donor for red blood cell transfusion?",
		questionBn: "কোন রক্তের গ্রুপকে সর্বজনীন দাতা (Universal Donor) বলা হয়?",
		options: [
			"AB+",
			"AB-",
			"O+",
			"O-"
		],
		optionsBn: [
			"AB+",
			"AB-",
			"O+",
			"O-"
		],
		correctIndex: 3,
		explanation: "Type O- red blood cells lack A, B, and Rh antigens on their surface, minimizing agglutination risk.",
		explanationBn: "O- রক্তে A, B ও Rh কোনো অ্যান্টিজেন থাকে না বলে একে সর্বজনীন দাতা বলা হয়।"
	},
	{
		id: "cp-bio-hum-2",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "2nd Paper",
		chapterId: "bio-human-phys",
		chapterName: "Digestion & Blood Circulation",
		chapterNameBn: "পরিপাক ও রক্ত সংবহন",
		difficulty: "Board",
		question: "Which part of the human heart acts as the natural pacemaker?",
		questionBn: "মানব হৃৎপিণ্ডের কোন অংশকে প্রাকৃতিক পেসমেকার বলা হয়?",
		options: [
			"AV Node",
			"SA Node",
			"Bundle of His",
			"Purkinje fibers"
		],
		optionsBn: [
			"AV নোড",
			"SA নোড",
			"বান্ডল অব হিজ",
			"পার্কিনজি তন্তু"
		],
		correctIndex: 1,
		explanation: "The Sinoatrial (SA) node in the right atrium initiates rhythmic electrical impulses (~72 bpm).",
		explanationBn: "ডান অলিন্দের SA নোড (সাইনো-অ্যাট্রিয়াল নোড) হৃৎস্পন্দনের বৈদ্যুতিক তরঙ্গ তৈরি করে।"
	},
	{
		id: "cp-bio-hum-3",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "2nd Paper",
		chapterId: "bio-human-phys",
		chapterName: "Digestion & Blood Circulation",
		chapterNameBn: "পরিপাক ও রক্ত সংবহন",
		difficulty: "Board",
		question: "Which enzyme in gastric juice initiates protein digestion in the stomach?",
		questionBn: "পাকস্থলীর গ্যাস্ট্রিক রসে কোন এনজাইমটি আমিষ পরিপাক শুরু করে?",
		options: [
			"Amylase",
			"Pepsin",
			"Lipase",
			"Lactase"
		],
		optionsBn: [
			"অ্যামাইলেজ",
			"পেপসিন",
			"লাইপেজ",
			"ল্যাকটেজ"
		],
		correctIndex: 1,
		explanation: "HCl activates pepsinogen into active pepsin, which breaks proteins down into proteoses and peptones.",
		explanationBn: "HCl পেপসিনোজেনকে সক্রিয় পেপসিনে পরিণত করে, যা আমিষকে পেপটোনে ভাঙে।"
	},
	{
		id: "cp-bio-gen-1",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "2nd Paper",
		chapterId: "bio-genetics",
		chapterName: "Genetics & Evolution",
		chapterNameBn: "জিনতত্ত্ব ও বিবর্তন",
		difficulty: "Core",
		question: "What is the phenotypic ratio in Mendel’s monohybrid $F_2$ generation?",
		questionBn: "মেন্ডেলের একসংকর জননের (Monohybrid Cross) $F_2$ জনুর ফিনোটাইপিক অনুপাত কত?",
		options: [
			"$1:1$",
			"$3:1$",
			"$1:2:1$",
			"$9:3:3:1$"
		],
		optionsBn: [
			"$1:1$",
			"$3:1$",
			"$1:2:1$",
			"$9:3:3:1$"
		],
		correctIndex: 1,
		explanation: "Crossing $Tt \\times Tt$ yields $1\\,TT : 2\\,Tt : 1\\,tt$ (genotype), which shows $3$ dominant : $1$ recessive phenotype.",
		explanationBn: "ফিনোটাইপিক অনুপাত $3:1$ (জিনোটাইপিক অনুপাত $1:2:1$)।"
	},
	{
		id: "cp-bio-gen-2",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "2nd Paper",
		chapterId: "bio-genetics",
		chapterName: "Genetics & Evolution",
		chapterNameBn: "জিনতত্ত্ব ও বিবর্তন",
		difficulty: "Board",
		question: "What is the phenotypic ratio of Mendel’s dihybrid $F_2$ cross under independent assortment?",
		questionBn: "মেন্ডেলের দ্বিসংকর জননের $F_2$ জনুতে ফিনোটাইপিক অনুপাত কত?",
		options: [
			"$3:1$",
			"$9:3:3:1$",
			"$9:7$",
			"$13:3$"
		],
		optionsBn: [
			"$3:1$",
			"$9:3:3:1$",
			"$9:7$",
			"$13:3$"
		],
		correctIndex: 1,
		explanation: "Independent assortment of two unlinked traits gives the classic $9:3:3:1$ ratio.",
		explanationBn: "স্বাধীনভাবে সঞ্চারণের সূত্র অনুসারে দ্বিসংকর জননের ফিনোটাইপিক অনুপাত $9:3:3:1$।"
	},
	{
		id: "cp-bio-gen-3",
		subjectId: "biology",
		subjectLabel: "Biology",
		subjectLabelBn: "জীববিজ্ঞান",
		paper: "2nd Paper",
		chapterId: "bio-genetics",
		chapterName: "Genetics & Evolution",
		chapterNameBn: "জিনতত্ত্ব ও বিবর্তন",
		difficulty: "Board",
		question: "Which nitrogenous base is present in RNA but absent in DNA?",
		questionBn: "কোন নাইট্রোজেনাস ক্ষারকটি RNA-তে থাকে কিন্তু DNA-তে থাকে না?",
		options: [
			"Adenine",
			"Cytosine",
			"Uracil",
			"Thymine"
		],
		optionsBn: [
			"অ্যাডেনিন",
			"সাইটোসিন",
			"ইউরাসিল",
			"থাইমিন"
		],
		correctIndex: 2,
		explanation: "RNA uses Uracil (U) instead of Thymine (T) to pair with Adenine.",
		explanationBn: "RNA-তে থাইমিনের (T) পরিবর্তে ইউরাসিল (U) থাকে।"
	},
	{
		id: "cp-ict-num-1",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterId: "ict-number",
		chapterName: "Number Systems & Codes",
		chapterNameBn: "সংখ্যা পদ্ধতি ও কোড",
		difficulty: "Core",
		question: "What is the decimal equivalent of the binary number $(1101)_2$?",
		questionBn: "$(1101)_2$ বাইনারি সংখ্যাটির দশমিক মান কত?",
		options: [
			"$11$",
			"$12$",
			"$13$",
			"$14$"
		],
		optionsBn: [
			"$11$",
			"$12$",
			"$13$",
			"$14$"
		],
		correctIndex: 2,
		explanation: "$1\\cdot 2^3 + 1\\cdot 2^2 + 0\\cdot 2^1 + 1\\cdot 2^0 = 8 + 4 + 0 + 1 = 13$.",
		explanationBn: "$8 + 4 + 0 + 1 = (13)_{10}$।",
		formulaHint: "binary"
	},
	{
		id: "cp-ict-num-2",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterId: "ict-number",
		chapterName: "Number Systems & Codes",
		chapterNameBn: "সংখ্যা পদ্ধতি ও কোড",
		difficulty: "Board",
		question: "What is the hexadecimal equivalent of $(255)_{10}$?",
		questionBn: "$(255)_{10}$ দশমিক সংখ্যাটির হেক্সাডেসিমেল মান কত?",
		options: [
			"$(FE)_{16}$",
			"$(FF)_{16}$",
			"$(100)_{16}$",
			"$(EE)_{16}$"
		],
		optionsBn: [
			"$(FE)_{16}$",
			"$(FF)_{16}$",
			"$(100)_{16}$",
			"$(EE)_{16}$"
		],
		correctIndex: 1,
		explanation: "$15 \\times 16^1 + 15 \\times 16^0 = 240 + 15 = 255$, and $15 = F$ in hexadecimal, giving $(FF)_{16}$.",
		explanationBn: "$F=15$; $15\\times 16 + 15 = 255$, তাই মান $(FF)_{16}$।",
		formulaHint: "binary"
	},
	{
		id: "cp-ict-num-3",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterId: "ict-number",
		chapterName: "Number Systems & Codes",
		chapterNameBn: "সংখ্যা পদ্ধতি ও কোড",
		difficulty: "Board",
		question: "How is the 2’s complement of a binary number formed?",
		questionBn: "কোনো বাইনারি সংখ্যার ২-এর পরিপূরক (2’s complement) কীভাবে গঠিত হয়?",
		options: [
			"Invert all bits only",
			"1’s complement + 1",
			"1’s complement - 1",
			"Multiply by 2"
		],
		optionsBn: [
			"শুধু বিটগুলো উল্টে দিলে",
			"১-এর পরিপূরক + ১",
			"১-এর পরিপূরক - ১",
			"২ দিয়ে গুণ করলে"
		],
		correctIndex: 1,
		explanation: "Invert every bit (1’s complement), then add binary 1 to obtain the 2’s complement.",
		explanationBn: "প্রতিটি বিট উল্টে ১-এর পরিপূরক বের করে তার সাথে ১ যোগ করলেই ২-এর পরিপূরক পাওয়া যায়।",
		formulaHint: "binary"
	},
	{
		id: "cp-ict-log-1",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterId: "ict-logic",
		chapterName: "Digital Devices & Logic Gates",
		chapterNameBn: "ডিজিটাল ডিভাইস ও লজিক গেট",
		difficulty: "Core",
		question: "Which pair of logic gates are known as universal gates?",
		questionBn: "কোন দুটি লজিক গেটকে সার্বজনীন (Universal) গেট বলা হয়?",
		options: [
			"AND & OR",
			"NAND & NOR",
			"XOR & XNOR",
			"NOT & AND"
		],
		optionsBn: [
			"AND ও OR",
			"NAND ও NOR",
			"XOR ও XNOR",
			"NOT ও AND"
		],
		correctIndex: 1,
		explanation: "Any Boolean function or basic gate (AND, OR, NOT) can be constructed solely from NAND gates or solely from NOR gates.",
		explanationBn: "শুধু NAND অথবা শুধু NOR গেট ব্যবহার করে যেকোনো মৌলিক গেট ও লজিক সার্কিট তৈরি করা যায়।",
		formulaHint: "boolean"
	},
	{
		id: "cp-ict-log-2",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterId: "ict-logic",
		chapterName: "Digital Devices & Logic Gates",
		chapterNameBn: "ডিজিটাল ডিভাইস ও লজিক গেট",
		difficulty: "Board",
		question: "According to De Morgan’s Theorem, $\\overline{A + B}$ equals:",
		questionBn: "ডি মরগানের উপপাদ্য অনুযায়ী $\\overline{A + B}$ এর সমান কোনটি?",
		options: [
			"$\\overline{A} + \\overline{B}$",
			"$\\overline{A} \\cdot \\overline{B}$",
			"$A \\cdot B$",
			"$\\overline{AB}$"
		],
		optionsBn: [
			"$\\overline{A} + \\overline{B}$",
			"$\\overline{A} \\cdot \\overline{B}$",
			"$A \\cdot B$",
			"$\\overline{AB}$"
		],
		correctIndex: 1,
		explanation: "“Break the line, change the sign”: the complement of an OR is the AND of the complements.",
		explanationBn: "ডি মরগানের সূত্র: $\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$।",
		formulaHint: "de morgan"
	},
	{
		id: "cp-ict-log-3",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterId: "ict-logic",
		chapterName: "Digital Devices & Logic Gates",
		chapterNameBn: "ডিজিটাল ডিভাইস ও লজিক গেট",
		difficulty: "Board",
		question: "When does a 2-input XOR gate output $1$?",
		questionBn: "একটি ২-ইনপুট XOR গেটের আউটপুট কখন $1$ হয়?",
		options: [
			"When both inputs are 0",
			"When both inputs are 1",
			"When the two inputs are different",
			"Always 1"
		],
		optionsBn: [
			"উভয় ইনপুট ০ হলে",
			"উভয় ইনপুট ১ হলে",
			"ইনপুট দুটি ভিন্ন হলে",
			"সর্বদা ১"
		],
		correctIndex: 2,
		explanation: "$A \\oplus B = \\overline{A}B + A\\overline{B}$ outputs $1$ strictly when an odd number of inputs are $1$.",
		explanationBn: "XOR গেটে বিজোড় সংখ্যক ইনপুট ১ হলে (অর্থাৎ ইনপুট ভিন্ন হলে) আউটপুট ১ হয়।",
		formulaHint: "boolean"
	},
	{
		id: "cp-ict-web-1",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterId: "ict-web",
		chapterName: "Web Design & HTML",
		chapterNameBn: "ওয়েব ডিজাইন ও HTML",
		difficulty: "Core",
		question: "Which HTML tag creates a clickable hyperlink?",
		questionBn: "HTML-এ হাইপারলিঙ্ক তৈরি করতে কোন ট্যাগ ব্যবহৃত হয়?",
		options: [
			"<link>",
			"<a>",
			"<href>",
			"<url>"
		],
		optionsBn: [
			"<link>",
			"<a>",
			"<href>",
			"<url>"
		],
		correctIndex: 1,
		explanation: "The anchor tag `<a href=\"...\">Text</a>` defines a hyperlink in HTML.",
		explanationBn: "হাইপারলিঙ্ক তৈরির জন্য অ্যাংকর ট্যাগ `<a href=\"...\">` ব্যবহৃত হয়।"
	},
	{
		id: "cp-ict-web-2",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterId: "ict-web",
		chapterName: "Web Design & HTML",
		chapterNameBn: "ওয়েব ডিজাইন ও HTML",
		difficulty: "Board",
		question: "Which HTML attribute merges two or more horizontal table cells across columns?",
		questionBn: "HTML টেবিলে পাশাপাশি একাধিক কলামকে একত্রিত করতে কোন অ্যাট্রিবিউট ব্যবহৃত হয়?",
		options: [
			"rowspan",
			"colspan",
			"cellpadding",
			"merge"
		],
		optionsBn: [
			"rowspan",
			"colspan",
			"cellpadding",
			"merge"
		],
		correctIndex: 1,
		explanation: "`colspan` merges adjacent cells horizontally across columns; `rowspan` merges vertically across rows.",
		explanationBn: "পাশাপাশি কলাম জোড়া লাগাতে `colspan` এবং উপর-নিচ সারি জোড়া লাগাতে `rowspan` ব্যবহৃত হয়।"
	},
	{
		id: "cp-ict-web-3",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterId: "ict-web",
		chapterName: "Web Design & HTML",
		chapterNameBn: "ওয়েব ডিজাইন ও HTML",
		difficulty: "Core",
		question: "Which of the following is an empty (self-closing) HTML tag?",
		questionBn: "নিচের কোনটি HTML-এর একটি Empty (ফাঁকা) ট্যাগ?",
		options: [
			"<p>",
			"<table>",
			"<br>",
			"<h1>"
		],
		optionsBn: [
			"<p>",
			"<table>",
			"<br>",
			"<h1>"
		],
		correctIndex: 2,
		explanation: "`<br>` (line break) and `<img>` have no closing tag, unlike paired container tags.",
		explanationBn: "`<br>` ও `<img>` হলো এম্পটি ট্যাগ, কারণ এদের কোনো ক্লোজিং ট্যাগ নেই।"
	},
	{
		id: "cp-ict-cdb-1",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterId: "ict-c-db",
		chapterName: "C Programming & Database (SQL)",
		chapterNameBn: "সি প্রোগ্রামিং ও ডেটাবেজ (SQL)",
		difficulty: "Core",
		question: "Which format specifier is used to print an integer (`int`) in C using `printf()`?",
		questionBn: "C প্রোগ্রামিংয়ে পূর্ণসংখ্যা (`int`) প্রিন্ট করতে কোন ফরম্যাট স্পেসিফায়ার ব্যবহৃত হয়?",
		options: [
			"%f",
			"%c",
			"%d",
			"%s"
		],
		optionsBn: [
			"%f",
			"%c",
			"%d",
			"%s"
		],
		correctIndex: 2,
		explanation: "`%d` prints integers (`int`), `%f` floats, `%c` single characters, and `%s` strings.",
		explanationBn: "পূর্ণসংখ্যার জন্য `%d`, ভগ্নাংশের জন্য `%f`, অক্ষরের জন্য `%c` ব্যবহৃত হয়।"
	},
	{
		id: "cp-ict-cdb-2",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterId: "ict-c-db",
		chapterName: "C Programming & Database (SQL)",
		chapterNameBn: "সি প্রোগ্রামিং ও ডেটাবেজ (SQL)",
		difficulty: "Board",
		question: "Which SQL command retrieves specific rows from a database table?",
		questionBn: "ডেটাবেজ টেবিল থেকে নির্দিষ্ট ডেটা খুঁজে বের করতে কোন SQL কমান্ড ব্যবহৃত হয়?",
		options: [
			"INSERT",
			"SELECT",
			"UPDATE",
			"CREATE"
		],
		optionsBn: [
			"INSERT",
			"SELECT",
			"UPDATE",
			"CREATE"
		],
		correctIndex: 1,
		explanation: "`SELECT ... FROM ... WHERE ...` queries and displays matching records from a table.",
		explanationBn: "টেবিল থেকে ডেটা অনুসন্ধান ও প্রদর্শনের জন্য `SELECT` কমান্ড ব্যবহৃত হয়।"
	},
	{
		id: "cp-ict-cdb-3",
		subjectId: "ict",
		subjectLabel: "ICT",
		subjectLabelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterId: "ict-c-db",
		chapterName: "C Programming & Database (SQL)",
		chapterNameBn: "সি প্রোগ্রামিং ও ডেটাবেজ (SQL)",
		difficulty: "Board",
		question: "A field that uniquely identifies every record in a relational table and cannot be NULL is a:",
		questionBn: "যে ফিল্ড টেবিলের প্রতিটি রেকর্ডকে অদ্বিতীয়ভাবে শনাক্ত করে এবং ফাঁকা (NULL) হতে পারে না তাকে কী বলে?",
		options: [
			"Foreign Key",
			"Primary Key",
			"Composite Row",
			"Index Field"
		],
		optionsBn: [
			"ফরেন কি",
			"প্রাইমারি কি",
			"কম্পোজিট রো",
			"ইনডেক্স ফিল্ড"
		],
		correctIndex: 1,
		explanation: "A Primary Key enforces entity integrity: every value must be unique and non-null.",
		explanationBn: "প্রাইমারি কি-এর মান কখনোই পুনরাবৃত্তি বা NULL হতে পারে না।"
	},
	{
		id: "cp-bn-pr-1",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "1st Paper",
		chapterId: "bn-prose",
		chapterName: "Prose (সাহিত্য পাঠ - গদ্য)",
		chapterNameBn: "সাহিত্য পাঠ — গদ্য",
		difficulty: "Core",
		question: "Who is the author of the iconic HSC prose “অপরিচিতা”?",
		questionBn: "“অপরিচিতা” গল্পটির রচয়িতা কে?",
		options: [
			"শরৎচন্দ্র চট্টোপাধ্যায়",
			"রবীন্দ্রনাথ ঠাকুর",
			"মানিক বন্দ্যোপাধ্যায়",
			"বিভূতিভূষণ বন্দ্যোপাধ্যায়"
		],
		optionsBn: [
			"শরৎচন্দ্র চট্টোপাধ্যায়",
			"রবীন্দ্রনাথ ঠাকুর",
			"মানিক বন্দ্যোপাধ্যায়",
			"বিভূতিভূষণ বন্দ্যোপাধ্যায়"
		],
		correctIndex: 1,
		explanation: "Rabindranath Tagore published “Oporichita” in *Sabujpatra* in 1914 (1321 BS).",
		explanationBn: "“অপরিচিতা” রবীন্দ্রনাথ ঠাকুরের লেখা এবং এটি সবুজপত্র পত্রিকায় প্রকাশিত হয়।"
	},
	{
		id: "cp-bn-pr-2",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "1st Paper",
		chapterId: "bn-prose",
		chapterName: "Prose (সাহিত্য পাঠ - গদ্য)",
		chapterNameBn: "সাহিত্য পাঠ — গদ্য",
		difficulty: "Board",
		question: "In “অপরিচিতা”, what is the name of Kalyani’s father?",
		questionBn: "“অপরিচিতা” গল্পে কল্যাণীর পিতার নাম কী?",
		options: [
			"হরিশ",
			"শম্ভুনাথ সেন",
			"বিনু দাদা",
			"অনুপম"
		],
		optionsBn: [
			"হরিশ",
			"শম্ভুনাথ সেন",
			"বিনু দাদা",
			"অনুপম"
		],
		correctIndex: 1,
		explanation: "Dr. Shambhunath Sen stands firmly against dowry and insults to his daughter’s dignity.",
		explanationBn: "কল্যাণীর পিতা শম্ভুনাথ সেন যৌতুকপ্রথা ও অপমানের বিরুদ্ধে দৃঢ় অবস্থান নেন।"
	},
	{
		id: "cp-bn-pr-3",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "1st Paper",
		chapterId: "bn-prose",
		chapterName: "Prose (সাহিত্য পাঠ - গদ্য)",
		chapterNameBn: "সাহিত্য পাঠ — গদ্য",
		difficulty: "Board",
		question: "Who wrote the classic short story “বিলাসী”?",
		questionBn: "“বিলাসী” গল্পটি কার রচনা?",
		options: [
			"রবীন্দ্রনাথ ঠাকুর",
			"শরৎচন্দ্র চট্টোপাধ্যায়",
			"আবুল ফজল",
			"আখতারুজ্জামান ইলিয়াস"
		],
		optionsBn: [
			"রবীন্দ্রনাথ ঠাকুর",
			"শরৎচন্দ্র চট্টোপাধ্যায়",
			"আবুল ফজল",
			"আখতারুজ্জামান ইলিয়াস"
		],
		correctIndex: 1,
		explanation: "“Bilasi” was written by Sarat Chandra Chattopadhyay and first published in *Bharati* in 1918.",
		explanationBn: "“বিলাসী” শরৎচন্দ্র চট্টোপাধ্যায়ের লেখা, যা প্রথম ‘ভারতী’ পত্রিকায় প্রকাশিত হয়।"
	},
	{
		id: "cp-bn-po-1",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "1st Paper",
		chapterId: "bn-poetry",
		chapterName: "Poetry (সাহিত্য পাঠ - পদ্য)",
		chapterNameBn: "সাহিত্য পাঠ — পদ্য",
		difficulty: "Core",
		question: "From which poetry book of Kazi Nazrul Islam is “বিদ্রোহী” taken?",
		questionBn: "কাজী নজরুল ইসলামের “বিদ্রোহী” কবিতাটি কোন কাব্যগ্রন্থের অন্তর্গত?",
		options: [
			"বিষের বাঁশী",
			"অগ্নিবীণা",
			"সাম্যবাদী",
			"সর্বহারা"
		],
		optionsBn: [
			"বিষের বাঁশী",
			"অগ্নিবীণা",
			"সাম্যবাদী",
			"সর্বহারা"
		],
		correctIndex: 1,
		explanation: "“Bidrohi” appears in Nazrul’s celebrated first poetry collection *Agnibina* (1922).",
		explanationBn: "“বিদ্রোহী” কবিতাটি ১৯২২ সালে প্রকাশিত ‘অগ্নিবীণা’ কাব্যগ্রন্থের অন্তর্ভুক্ত।"
	},
	{
		id: "cp-bn-po-2",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "1st Paper",
		chapterId: "bn-poetry",
		chapterName: "Poetry (সাহিত্য পাঠ - পদ্য)",
		chapterNameBn: "সাহিত্য পাঠ — পদ্য",
		difficulty: "Board",
		question: "Who composed the poem “সোনার তরী”?",
		questionBn: "“সোনার তরী” কবিতাটির রচয়িতা কে?",
		options: [
			"জসীমউদ্দীন",
			"রবীন্দ্রনাথ ঠাকুর",
			"জীবনানন্দ দাশ",
			"সুকান্ত ভট্টাচার্য"
		],
		optionsBn: [
			"জসীমউদ্দীন",
			"রবীন্দ্রনাথ ঠাকুর",
			"জীবনানন্দ দাশ",
			"সুকান্ত ভট্টাচার্য"
		],
		correctIndex: 1,
		explanation: "“Sonar Tori” is the title poem of Rabindranath Tagore’s 1894 collection, written in *matrabritta* meter.",
		explanationBn: "“সোনার তরী” রবীন্দ্রনাথ ঠাকুরের মাত্রাবৃত্ত ছন্দে রচিত বিখ্যাত কবিতা।"
	},
	{
		id: "cp-bn-po-3",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "1st Paper",
		chapterId: "bn-poetry",
		chapterName: "Poetry (সাহিত্য পাঠ - পদ্য)",
		chapterNameBn: "সাহিত্য পাঠ — পদ্য",
		difficulty: "Board",
		question: "Who is known as the poet of “তাহারেই পড়ে মনে”?",
		questionBn: "“তাহারেই পড়ে মনে” কবিতাটি কোন কবির লেখা?",
		options: [
			"বেগম রোকেয়া",
			"সুফিয়া কামাল",
			"কামিনী রায়",
			"মাহমুদা খাতুন সিদ্দিকা"
		],
		optionsBn: [
			"বেগম রোকেয়া",
			"সুফিয়া কামাল",
			"কামিনী রায়",
			"মাহমুদা খাতুন সিদ্দিকা"
		],
		correctIndex: 1,
		explanation: "Sufia Kamal wrote “Taharei Pore Mone” expressing deep grief after her husband’s passing.",
		explanationBn: "“তাহারেই পড়ে মনে” কবি সুফিয়া কামালের সংলাপধর্মী শোককবিতা।"
	},
	{
		id: "cp-bn-ss-1",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "2nd Paper",
		chapterId: "bn-shondhi-shomash",
		chapterName: "Sandhi & Samas (সন্ধি ও সমাস)",
		chapterNameBn: "সন্ধি ও সমাস",
		difficulty: "Core",
		question: "What is the correct sandhi decomposition of “বিদ্যালয়”?",
		questionBn: "“বিদ্যালয়” শব্দের সঠিক সন্ধি বিচ্ছেদ কোনটি?",
		options: [
			"বিদ্যা + লয়",
			"বিদ্য + আলয়",
			"বিদ্যা + আলয়",
			"বিদ + আলয়"
		],
		optionsBn: [
			"বিদ্যা + লয়",
			"বিদ্য + আলয়",
			"বিদ্যা + আলয়",
			"বিদ + আলয়"
		],
		correctIndex: 2,
		explanation: "আ + আ = আ rule: বিদ্যা + আলয় = বিদ্যালয়।",
		explanationBn: "আ + আ = আ নিয়মে বিদ্যা + আলয় = বিদ্যালয়।"
	},
	{
		id: "cp-bn-ss-2",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "2nd Paper",
		chapterId: "bn-shondhi-shomash",
		chapterName: "Sandhi & Samas (সন্ধি ও সমাস)",
		chapterNameBn: "সন্ধি ও সমাস",
		difficulty: "Board",
		question: "“নীরদ” শব্দটির সঠিক ব্যাসবাক্য ও সমাস কোনটি?",
		questionBn: "“নীরদ” (নীর দেয় যে) কোন সমাসের উদাহরণ?",
		options: [
			"দ্বন্দ্ব সমাস",
			"উপপদ তৎপুরুষ",
			"বহুব্রীহি সমাস",
			"অব্যয়ীভাব সমাস"
		],
		optionsBn: [
			"দ্বন্দ্ব সমাস",
			"উপপদ তৎপুরুষ",
			"বহুব্রীহি সমাস",
			"অব্যয়ীভাব সমাস"
		],
		correctIndex: 1,
		explanation: "Words formed with verbal stems preceded by an object/upapada (নীর দেয় যে = নীরদ) are Upapada Tatpurush.",
		explanationBn: "কৃদন্ত পদের সাথে উপপদের সমাস হওয়ায় “নীরদ” উপপদ তৎপুরুষ সমাস।"
	},
	{
		id: "cp-bn-ss-3",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "2nd Paper",
		chapterId: "bn-shondhi-shomash",
		chapterName: "Sandhi & Samas (সন্ধি ও সমাস)",
		chapterNameBn: "সন্ধি ও সমাস",
		difficulty: "Board",
		question: "“চৌরাস্তা” (চার রাস্তার সমাহার) কোন সমাস?",
		questionBn: "“চৌরাস্তা” (চার রাস্তার সমাহার) কোন সমাস?",
		options: [
			"দ্বিগু সমাস",
			"দ্বন্দ্ব সমাস",
			"কর্মধারয় সমাস",
			"তৎপুরুষ সমাস"
		],
		optionsBn: [
			"দ্বিগু সমাস",
			"দ্বন্দ্ব সমাস",
			"কর্মধারয় সমাস",
			"তৎপুরুষ সমাস"
		],
		correctIndex: 0,
		explanation: "When a numeral precedes a noun and denotes a collective group (সমাহার), it is Dwigu Samas.",
		explanationBn: "সমাহার অর্থে সংখ্যাবাচক শব্দ পূর্বে থাকায় এটি দ্বিগু সমাস।"
	},
	{
		id: "cp-bn-gs-1",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "2nd Paper",
		chapterId: "bn-grammar-spelling",
		chapterName: "Prefix, Suffix & Spelling",
		chapterNameBn: "উপসর্গ, প্রত্যয় ও বানান শুদ্ধি",
		difficulty: "Core",
		question: "How many pure Bangla prefixes (খাঁটি বাংলা উপসর্গ) exist in Bangla grammar?",
		questionBn: "খাঁটি বাংলা উপসর্গের সংখ্যা কয়টি?",
		options: [
			"২০টি",
			"২১টি",
			"২২টি",
			"১৯টি"
		],
		optionsBn: [
			"২০টি",
			"২১টি",
			"২২টি",
			"১৯টি"
		],
		correctIndex: 1,
		explanation: "Traditional Bangla grammar lists 21 native Bangla prefixes (অ, অঘা, অজ, অনা, ... সু, হা) and 20 Sanskrit prefixes.",
		explanationBn: "খাঁটি বাংলা উপসর্গ ২১টি এবং তৎসম (সংস্কৃত) উপসর্গ ২০টি।"
	},
	{
		id: "cp-bn-gs-2",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "2nd Paper",
		chapterId: "bn-grammar-spelling",
		chapterName: "Prefix, Suffix & Spelling",
		chapterNameBn: "উপসর্গ, প্রত্যয় ও বানান শুদ্ধি",
		difficulty: "Board",
		question: "Which spelling is standard according to Bangla Academy rules?",
		questionBn: "বাংলা একাডেমির প্রমিত বানানরীতি অনুযায়ী নিচের কোন বানানটি শুদ্ধ?",
		options: [
			"সমীচীন",
			"সমিচীন",
			"সমীচিন",
			"সমিচিন"
		],
		optionsBn: [
			"সমীচীন",
			"সমিচীন",
			"সমীচিন",
			"সমিচিন"
		],
		correctIndex: 0,
		explanation: "“সমীচীন” retains both long ঈ-কার (ঈ, ঈ) in standard Bangla spelling.",
		explanationBn: "“সমীচীন” শব্দের সঠিক বানানে দুটিই দীর্ঘ ঈ-কার (সমীচীন)।"
	},
	{
		id: "cp-bn-gs-3",
		subjectId: "bangla",
		subjectLabel: "Bangla",
		subjectLabelBn: "বাংলা",
		paper: "2nd Paper",
		chapterId: "bn-grammar-spelling",
		chapterName: "Prefix, Suffix & Spelling",
		chapterNameBn: "উপসর্গ, প্রত্যয় ও বানান শুদ্ধি",
		difficulty: "Board",
		question: "Which of the following is the correct spelling?",
		questionBn: "নিচের কোন বানানটি শুদ্ধ?",
		options: [
			"মুহূর্মুহু",
			"মুহুর্মুহু",
			"মূহূর্মুহূ",
			"মুহুর্মূহু"
		],
		optionsBn: [
			"মুহূর্মুহু",
			"মুহুর্মুহু",
			"মূহূর্মুহূ",
			"মুহুর্মূহু"
		],
		correctIndex: 0,
		explanation: "“মুহূর্মুহু” follows উ – ঊ – উ – উ pattern in standard HSC Bangla orthography.",
		explanationBn: "শুদ্ধ বানান “মুহূর্মুহু” (দ্বিতীয় অক্ষরে দীর্ঘ ঊ-কার)।"
	},
	{
		id: "cp-en-vl-1",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "1st Paper",
		chapterId: "en-vocab-lit",
		chapterName: "Vocabulary & Literary Terms",
		chapterNameBn: "শব্দভাণ্ডার ও সাহিত্যিক পরিভাষা",
		difficulty: "Core",
		question: "What is the closest synonym of “Resilient”?",
		questionBn: "“Resilient” শব্দের সবচেয়ে কাছাকাছি সমার্থক শব্দ কোনটি?",
		options: [
			"Fragile",
			"Adaptable / Tough",
			"Careless",
			"Temporary"
		],
		optionsBn: [
			"Fragile (ভঙ্গুর)",
			"Adaptable / Tough (স্থিতিস্থাপক/সহনশীল)",
			"Careless (অসতর্ক)",
			"Temporary (অস্থায়ী)"
		],
		correctIndex: 1,
		explanation: "Resilient means able to recover quickly from difficulties; fragile is its antonym.",
		explanationBn: "Resilient অর্থ প্রতিকূলতা কাটিয়ে উঠতে সক্ষম বা সহনশীল।"
	},
	{
		id: "cp-en-vl-2",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "1st Paper",
		chapterId: "en-vocab-lit",
		chapterName: "Vocabulary & Literary Terms",
		chapterNameBn: "শব্দভাণ্ডার ও সাহিত্যিক পরিভাষা",
		difficulty: "Board",
		question: "“Time is a thief” is an example of which literary device?",
		questionBn: "“Time is a thief” কোন সাহিত্যিক অলংকারের (literary device) উদাহরণ?",
		options: [
			"Simile",
			"Metaphor",
			"Alliteration",
			"Oxymoron"
		],
		optionsBn: [
			"Simile",
			"Metaphor",
			"Alliteration",
			"Oxymoron"
		],
		correctIndex: 1,
		explanation: "It directly equates time with a thief without using “like” or “as”, making it a metaphor.",
		explanationBn: "‘like’ বা ‘as’ ছাড়া সরাসরি তুলনা করা হয়েছে, তাই এটি Metaphor।"
	},
	{
		id: "cp-en-vl-3",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "1st Paper",
		chapterId: "en-vocab-lit",
		chapterName: "Vocabulary & Literary Terms",
		chapterNameBn: "শব্দভাণ্ডার ও সাহিত্যিক পরিভাষা",
		difficulty: "Board",
		question: "Choose the antonym of “Benevolent”:",
		questionBn: "“Benevolent” শব্দের বিপরীত শব্দ (antonym) কোনটি?",
		options: [
			"Kind",
			"Generous",
			"Malevolent",
			"Helpful"
		],
		optionsBn: [
			"Kind",
			"Generous",
			"Malevolent",
			"Helpful"
		],
		correctIndex: 2,
		explanation: "Benevolent means well-meaning and kind; malevolent means wishing harm to others.",
		explanationBn: "Benevolent অর্থ পরোপকারী; এর বিপরীত শব্দ Malevolent (ক্ষতিকর/অশুভকামী)।"
	},
	{
		id: "cp-en-pv-1",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "2nd Paper",
		chapterId: "en-prep-verbs",
		chapterName: "Prepositions & Right Form of Verbs",
		chapterNameBn: "Preposition ও Right Form of Verbs",
		difficulty: "Core",
		question: "She is proficient ___ Mathematics and Physics.",
		questionBn: "শূন্যস্থানে সঠিক Preposition বসান: She is proficient ___ Mathematics and Physics.",
		options: [
			"at",
			"in",
			"with",
			"on"
		],
		optionsBn: [
			"at",
			"in",
			"with",
			"on"
		],
		correctIndex: 1,
		explanation: "The appropriate preposition after “proficient” (for a field/subject) is “in”.",
		explanationBn: "কোনো বিষয়ে দক্ষ বোঝাতে “proficient in” ব্যবহৃত হয়।"
	},
	{
		id: "cp-en-pv-2",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "2nd Paper",
		chapterId: "en-prep-verbs",
		chapterName: "Prepositions & Right Form of Verbs",
		chapterNameBn: "Preposition ও Right Form of Verbs",
		difficulty: "Board",
		question: "It is high time we ___ our study habits.",
		questionBn: "সঠিক verb রূপ বসান: It is high time we ___ our study habits.",
		options: [
			"change",
			"changed",
			"will change",
			"changing"
		],
		optionsBn: [
			"change",
			"changed",
			"will change",
			"changing"
		],
		correctIndex: 1,
		explanation: "After “It is high time + subject”, English grammar requires the past simple verb (`changed`).",
		explanationBn: "“It is high time + subject” এর পর verb-এর Past form বসে, তাই উত্তর `changed`।"
	},
	{
		id: "cp-en-pv-3",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "2nd Paper",
		chapterId: "en-prep-verbs",
		chapterName: "Prepositions & Right Form of Verbs",
		chapterNameBn: "Preposition ও Right Form of Verbs",
		difficulty: "Board",
		question: "Hardly had he reached the station ___ the train left.",
		questionBn: "সঠিক conjunction বসান: Hardly had he reached the station ___ the train left.",
		options: [
			"than",
			"when",
			"then",
			"while"
		],
		optionsBn: [
			"than",
			"when",
			"then",
			"while"
		],
		correctIndex: 1,
		explanation: "“Hardly / Scarcely ... when” is the standard correlative pair (“No sooner ... than”).",
		explanationBn: "Hardly/Scarcely থাকলে `when` বসে (আর No sooner থাকলে `than` বসে)।"
	},
	{
		id: "cp-en-nt-1",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "2nd Paper",
		chapterId: "en-narration-trans",
		chapterName: "Narration & Transformation",
		chapterNameBn: "Narration ও Sentence Transformation",
		difficulty: "Board",
		question: "He said, “I am reading a novel.” — Indirect form is:",
		questionBn: "Indirect speech কোনটি? He said, “I am reading a novel.”",
		options: [
			"He said that he is reading a novel.",
			"He said that he was reading a novel.",
			"He told that he reads a novel.",
			"He asked if he was reading a novel."
		],
		optionsBn: [
			"He said that he is reading a novel.",
			"He said that he was reading a novel.",
			"He told that he reads a novel.",
			"He asked if he was reading a novel."
		],
		correctIndex: 1,
		explanation: "With a past reporting verb (“said”), Present Continuous shifts to Past Continuous (“was reading”).",
		explanationBn: "Reporting verb Past tense-এ থাকায় Present Continuous পরিবর্তিত হয়ে Past Continuous (`was reading`) হয়।"
	},
	{
		id: "cp-en-nt-2",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "2nd Paper",
		chapterId: "en-narration-trans",
		chapterName: "Narration & Transformation",
		chapterNameBn: "Narration ও Sentence Transformation",
		difficulty: "Core",
		question: "The correct passive voice of “She wrote a letter” is:",
		questionBn: "“She wrote a letter” এর সঠিক Passive voice কোনটি?",
		options: [
			"A letter is written by her.",
			"A letter was written by her.",
			"A letter has been written by her.",
			"A letter wrote by her."
		],
		optionsBn: [
			"A letter is written by her.",
			"A letter was written by her.",
			"A letter has been written by her.",
			"A letter wrote by her."
		],
		correctIndex: 1,
		explanation: "Past simple active (`wrote`) transforms into `was/were + past participle` (`was written`).",
		explanationBn: "Past indefinite-এর Passive গঠনে `was/were + V3` ব্যবহৃত হয়।"
	},
	{
		id: "cp-en-nt-3",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "2nd Paper",
		chapterId: "en-narration-trans",
		chapterName: "Narration & Transformation",
		chapterNameBn: "Narration ও Sentence Transformation",
		difficulty: "Board",
		question: "Choose the simple sentence equivalent of “He worked hard so that he could pass.”",
		questionBn: "সঠিক Simple sentence রূপ কোনটি? “He worked hard so that he could pass.”",
		options: [
			"He worked hard to pass.",
			"He worked hard and passed.",
			"Though he worked hard, he passed.",
			"He worked hard because he passed."
		],
		optionsBn: [
			"He worked hard to pass.",
			"He worked hard and passed.",
			"Though he worked hard, he passed.",
			"He worked hard because he passed."
		],
		correctIndex: 0,
		explanation: "A purpose clause introduced by “so that ... could” condenses into an infinitive phrase (“to pass”) in a simple sentence.",
		explanationBn: "“so that ... could” যুক্ত Complex sentence-কে Simple করতে `to + V1` ব্যবহৃত হয়।"
	},
	{
		id: "cp-en-mc-1",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "2nd Paper",
		chapterId: "en-mod-conn",
		chapterName: "Modifiers & Sentence Connectors",
		chapterNameBn: "Modifiers ও Sentence Connectors",
		difficulty: "Core",
		question: "He was ill; ___, he attended the HSC model test.",
		questionBn: "সঠিক connector বসান: He was ill; ___, he attended the HSC model test.",
		options: [
			"therefore",
			"however",
			"because",
			"moreover"
		],
		optionsBn: [
			"therefore",
			"however",
			"because",
			"moreover"
		],
		correctIndex: 1,
		explanation: "“However” expresses contrast between being ill and still attending the exam.",
		explanationBn: "বিপরীত ভাব প্রকাশ করতে `however` (তবুও/যাহোক) ব্যবহৃত হয়।"
	},
	{
		id: "cp-en-mc-2",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "2nd Paper",
		chapterId: "en-mod-conn",
		chapterName: "Modifiers & Sentence Connectors",
		chapterNameBn: "Modifiers ও Sentence Connectors",
		difficulty: "Board",
		question: "Identify the type of modifier: “The boy *standing near the gate* is my cousin.”",
		questionBn: "“The boy *standing near the gate* is my cousin.” — এখানে চিহ্নিত অংশটি কী?",
		options: [
			"Pre-modifier (Adverb)",
			"Post-modifier (Present Participle Phrase)",
			"Appositive",
			"Determiner"
		],
		optionsBn: [
			"Pre-modifier (Adverb)",
			"Post-modifier (Present Participle Phrase)",
			"Appositive",
			"Determiner"
		],
		correctIndex: 1,
		explanation: "The phrase comes after the noun “boy” and begins with a present participle (“standing”), acting as a post-modifier.",
		explanationBn: "বিশেষ্যের (`boy`) পরে বসে তার অবস্থা বর্ণনা করায় এটি Post-modifier (Present Participle Phrase)।"
	},
	{
		id: "cp-en-mc-3",
		subjectId: "english",
		subjectLabel: "English",
		subjectLabelBn: "ইংরেজি",
		paper: "2nd Paper",
		chapterId: "en-mod-conn",
		chapterName: "Modifiers & Sentence Connectors",
		chapterNameBn: "Modifiers ও Sentence Connectors",
		difficulty: "Board",
		question: "Study regularly ___ you will miss key board-exam concepts.",
		questionBn: "সঠিক connector বসান: Study regularly ___ you will miss key board-exam concepts.",
		options: [
			"and",
			"otherwise",
			"since",
			"besides"
		],
		optionsBn: [
			"and",
			"otherwise",
			"since",
			"besides"
		],
		correctIndex: 1,
		explanation: "“Otherwise” warns of the negative consequence if the condition is not followed.",
		explanationBn: "নাহলে/অন্যথায় অর্থ প্রকাশ করতে `otherwise` ব্যবহৃত হয়।"
	}
];
// src/lib/chapterPracticeStore.ts
var CHAPTER_PRACTICE_UPDATED_EVENT = "hsc-os-chapter-practice-updated";
function getStorageKey(userId) {
	return `hsc_os_chapter_practice_v1_${userId || "guest"}`;
}
function getTodayDateKey() {
	const now = /* @__PURE__ */ new Date();
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function createEmptyChapterPracticeState() {
	return {
		schema: "hsc_os_chapter_practice_v1",
		chapterStats: {},
		mistakes: {},
		recentSessions: [],
		dailyCompletedByDate: {},
		updatedAt: Date.now()
	};
}
function loadChapterPracticeState(userId) {
	if (typeof window === "undefined") return createEmptyChapterPracticeState();
	try {
		const raw = window.localStorage.getItem(getStorageKey(userId));
		if (!raw) return createEmptyChapterPracticeState();
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object") return createEmptyChapterPracticeState();
		return {
			schema: "hsc_os_chapter_practice_v1",
			chapterStats: parsed.chapterStats && typeof parsed.chapterStats === "object" ? parsed.chapterStats : {},
			mistakes: parsed.mistakes && typeof parsed.mistakes === "object" ? parsed.mistakes : {},
			recentSessions: Array.isArray(parsed.recentSessions) ? parsed.recentSessions.slice(0, 30) : [],
			dailyCompletedByDate: parsed.dailyCompletedByDate && typeof parsed.dailyCompletedByDate === "object" ? parsed.dailyCompletedByDate : {},
			updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now()
		};
	} catch {
		return createEmptyChapterPracticeState();
	}
}
function saveChapterPracticeState(userId, state) {
	if (typeof window === "undefined") return;
	const payload = {
		...state,
		schema: "hsc_os_chapter_practice_v1",
		updatedAt: Date.now()
	};
	try {
		window.localStorage.setItem(getStorageKey(userId), JSON.stringify(payload));
	} catch {}
	window.dispatchEvent(new CustomEvent(CHAPTER_PRACTICE_UPDATED_EVENT, { detail: { userId } }));
}
function recordChapterAnswer(userId, question, isCorrect) {
	const state = loadChapterPracticeState(userId);
	const now = Date.now();
	const prev = state.chapterStats[question.chapterId] || {
		chapterId: question.chapterId,
		subjectId: question.subjectId,
		attempts: 0,
		correct: 0,
		wrong: 0,
		lastPracticedAt: now,
		bestAccuracyPct: 0
	};
	const attempts = prev.attempts + 1;
	const correct = prev.correct + (isCorrect ? 1 : 0);
	const wrong = prev.wrong + (isCorrect ? 0 : 1);
	const accuracy = Math.round(correct / attempts * 100);
	state.chapterStats[question.chapterId] = {
		...prev,
		attempts,
		correct,
		wrong,
		lastPracticedAt: now,
		bestAccuracyPct: Math.max(prev.bestAccuracyPct, accuracy)
	};
	if (!isCorrect) {
		const existing = state.mistakes[question.id];
		state.mistakes[question.id] = {
			questionId: question.id,
			subjectId: question.subjectId,
			chapterId: question.chapterId,
			chapterName: question.chapterName,
			chapterNameBn: question.chapterNameBn,
			wrongCount: (existing?.wrongCount || 0) + 1,
			lastWrongAt: now,
			masteredAt: void 0
		};
	} else if (state.mistakes[question.id]) state.mistakes[question.id] = {
		...state.mistakes[question.id],
		masteredAt: now
	};
	saveChapterPracticeState(userId, state);
	return state;
}
function recordChapterSessionComplete(userId, summary) {
	const state = loadChapterPracticeState(userId);
	const entry = {
		...summary,
		id: `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
		completedAt: Date.now()
	};
	if (summary.chapterId && summary.chapterId !== "mixed-mistakes") {
		const prev = state.chapterStats[summary.chapterId];
		if (prev) state.chapterStats[summary.chapterId] = {
			...prev,
			bestAccuracyPct: Math.max(prev.bestAccuracyPct, summary.accuracyPct),
			lastPracticedAt: entry.completedAt
		};
	}
	state.recentSessions = [entry, ...state.recentSessions].slice(0, 25);
	saveChapterPracticeState(userId, state);
	return state;
}
function toggleDailyQueueItemDone(userId, itemId) {
	const state = loadChapterPracticeState(userId);
	const today = getTodayDateKey();
	const current = new Set(state.dailyCompletedByDate[today] || []);
	if (current.has(itemId)) current.delete(itemId);
	else current.add(itemId);
	state.dailyCompletedByDate[today] = Array.from(current);
	const keys = Object.keys(state.dailyCompletedByDate).sort().reverse().slice(0, 14);
	const pruned = {};
	for (const k of keys) pruned[k] = state.dailyCompletedByDate[k];
	state.dailyCompletedByDate = pruned;
	saveChapterPracticeState(userId, state);
	return state;
}
function resetChapterPracticeData(userId) {
	const empty = createEmptyChapterPracticeState();
	saveChapterPracticeState(userId, empty);
	return empty;
}
function readSavedFormulaIdsForUser(userId) {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(`hsc_os_formula_vault_summary_${userId}`);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed?.savedFormulaIds)) return [];
		return parsed.savedFormulaIds.filter((id) => typeof id === "string");
	} catch {
		return [];
	}
}
function getAccuracyStatus(accuracyPct) {
	if (accuracyPct === null) return "unstarted";
	if (accuracyPct >= 75) return "strong";
	if (accuracyPct >= 50) return "developing";
	return "weak";
}
function computeGradeBand(accuracyPct) {
	if (accuracyPct === null) return "New";
	if (accuracyPct >= 80) return "A+";
	if (accuracyPct >= 70) return "A";
	if (accuracyPct >= 60) return "A-";
	if (accuracyPct >= 50) return "B";
	if (accuracyPct >= 40) return "C";
	return "Focus";
}
function buildChapterDiagnosticsReport(userId, allQuestions = HSC_CHAPTER_QUESTIONS) {
	const state = loadChapterPracticeState(userId);
	const questionsByChapter = /* @__PURE__ */ new Map();
	for (const q of allQuestions) questionsByChapter.set(q.chapterId, (questionsByChapter.get(q.chapterId) || 0) + 1);
	const activeMistakesByChapter = /* @__PURE__ */ new Map();
	let activeMistakesCount = 0;
	for (const m of Object.values(state.mistakes)) if (!m.masteredAt) {
		activeMistakesCount += 1;
		activeMistakesByChapter.set(m.chapterId, (activeMistakesByChapter.get(m.chapterId) || 0) + 1);
	}
	const chapterRows = HSC_CHAPTER_CATALOG.map((meta) => {
		const stat = state.chapterStats[meta.id];
		const attempts = stat?.attempts || 0;
		const correct = stat?.correct || 0;
		const wrong = stat?.wrong || 0;
		const accuracyPct = attempts > 0 ? Math.round(correct / attempts * 100) : null;
		return {
			meta,
			totalQuestions: questionsByChapter.get(meta.id) || 0,
			attempts,
			correct,
			wrong,
			accuracyPct,
			bestAccuracyPct: attempts > 0 ? stat?.bestAccuracyPct ?? accuracyPct : null,
			activeMistakes: activeMistakesByChapter.get(meta.id) || 0,
			lastPracticedAt: stat?.lastPracticedAt || null,
			status: getAccuracyStatus(accuracyPct)
		};
	});
	const subjectSummaries = CHAPTER_SUBJECT_FILTERS.map((subj) => {
		const rows = chapterRows.filter((r) => r.meta.subjectId === subj.id);
		const attempts = rows.reduce((sum, r) => sum + r.attempts, 0);
		const correct = rows.reduce((sum, r) => sum + r.correct, 0);
		const wrong = rows.reduce((sum, r) => sum + r.wrong, 0);
		const accuracyPct = attempts > 0 ? Math.round(correct / attempts * 100) : null;
		return {
			subjectId: subj.id,
			label: subj.label,
			labelBn: subj.labelBn,
			group: subj.group,
			totalChapters: rows.length,
			practicedChapters: rows.filter((r) => r.attempts > 0).length,
			masteredChapters: rows.filter((r) => r.status === "strong").length,
			weakChapters: rows.filter((r) => r.status === "weak").length,
			attempts,
			correct,
			wrong,
			accuracyPct,
			activeMistakes: rows.reduce((sum, r) => sum + r.activeMistakes, 0),
			status: getAccuracyStatus(accuracyPct)
		};
	});
	const practicedSubjects = subjectSummaries.filter((s) => s.accuracyPct !== null).sort((a, b) => (a.accuracyPct ?? 0) - (b.accuracyPct ?? 0));
	const totalAttempts = chapterRows.reduce((sum, r) => sum + r.attempts, 0);
	const totalCorrect = chapterRows.reduce((sum, r) => sum + r.correct, 0);
	const totalWrong = chapterRows.reduce((sum, r) => sum + r.wrong, 0);
	const overallAccuracyPct = totalAttempts > 0 ? Math.round(totalCorrect / totalAttempts * 100) : null;
	const practicedChapters = chapterRows.filter((r) => r.attempts > 0).length;
	const masteredChapters = chapterRows.filter((r) => r.status === "strong").length;
	const developingChapters = chapterRows.filter((r) => r.status === "developing").length;
	const weakChapters = chapterRows.filter((r) => r.status === "weak").length;
	const coveragePct = chapterRows.length > 0 ? practicedChapters / chapterRows.length * 100 : 0;
	const readinessScorePct = overallAccuracyPct === null ? 0 : Math.round(overallAccuracyPct * .7 + coveragePct * .3);
	const priorityWeakChapters = chapterRows.filter((r) => r.attempts > 0 && (r.status === "weak" || r.status === "developing" || r.activeMistakes > 0)).sort((a, b) => {
		if (b.activeMistakes !== a.activeMistakes) return b.activeMistakes - a.activeMistakes;
		return (a.accuracyPct ?? 0) - (b.accuracyPct ?? 0);
	}).slice(0, 6);
	const masteredChapterRows = chapterRows.filter((r) => r.status === "strong").sort((a, b) => (b.accuracyPct ?? 0) - (a.accuracyPct ?? 0));
	return {
		generatedAt: Date.now(),
		totalChapters: chapterRows.length,
		practicedChapters,
		masteredChapters,
		developingChapters,
		weakChapters,
		totalAttempts,
		totalCorrect,
		totalWrong,
		overallAccuracyPct,
		readinessScorePct,
		gradeBand: computeGradeBand(overallAccuracyPct),
		activeMistakesCount,
		weakestSubject: practicedSubjects[0] || null,
		strongestSubject: practicedSubjects.length > 0 ? practicedSubjects[practicedSubjects.length - 1] : null,
		subjectSummaries,
		chapterRows,
		priorityWeakChapters,
		masteredChapterRows,
		recentSessions: state.recentSessions
	};
}
function buildDailyReviewQueue(params) {
	const { userId, allQuestions = HSC_CHAPTER_QUESTIONS, limit = 6 } = params;
	const state = loadChapterPracticeState(userId);
	const today = getTodayDateKey();
	const completedSet = new Set(state.dailyCompletedByDate[today] || []);
	const questionMap = /* @__PURE__ */ new Map();
	for (const q of allQuestions) questionMap.set(q.id, q);
	const activeMistakes = Object.values(state.mistakes).filter((m) => !m.masteredAt && questionMap.has(m.questionId)).sort((a, b) => {
		if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
		return a.lastWrongAt - b.lastWrongAt;
	});
	const savedIds = readSavedFormulaIdsForUser(userId);
	const formulaMap = new Map(HSC_FORMULAS.map((f) => [f.id, f]));
	const savedFormulas = savedIds.map((id) => formulaMap.get(id)).filter((f) => Boolean(f));
	const mistakeQuota = Math.min(activeMistakes.length, Math.max(3, Math.ceil(limit / 2)));
	const mistakeItems = activeMistakes.slice(0, mistakeQuota).map((m) => {
		const q = questionMap.get(m.questionId);
		const itemId = `mcq:${m.questionId}`;
		const cleanPrompt = q.question.replace(/\$/g, "").slice(0, 74);
		const cleanPromptBn = q.questionBn.replace(/\$/g, "").slice(0, 74);
		return {
			id: itemId,
			kind: "mistake_mcq",
			title: `${q.chapterName}`,
			titleBn: `${q.chapterNameBn}`,
			subtitle: cleanPrompt + (q.question.length > 74 ? "…" : ""),
			subtitleBn: cleanPromptBn + (q.questionBn.length > 74 ? "…" : ""),
			subjectLabel: q.subjectLabel,
			chapterId: q.chapterId,
			questionId: q.id,
			wrongCount: m.wrongCount,
			priority: m.wrongCount * 10,
			completedToday: completedSet.has(itemId)
		};
	});
	const formulaQuota = Math.max(0, limit - mistakeItems.length);
	const formulaItems = savedFormulas.slice(0, formulaQuota).map((f, idx) => {
		const itemId = `formula:${f.id}`;
		return {
			id: itemId,
			kind: "saved_formula",
			title: f.title,
			titleBn: f.banglaTitle || f.title,
			subtitle: `${f.subject} · ${f.chapter}`,
			subtitleBn: `${f.subject} · ${f.chapter}`,
			subjectLabel: f.subject,
			formulaId: f.id,
			formulaQuery: f.title,
			priority: Math.max(1, 5 - idx),
			completedToday: completedSet.has(itemId)
		};
	});
	const items = [];
	const maxLen = Math.max(mistakeItems.length, formulaItems.length);
	for (let i = 0; i < maxLen && items.length < limit; i++) {
		if (mistakeItems[i]) items.push(mistakeItems[i]);
		if (formulaItems[i] && items.length < limit) items.push(formulaItems[i]);
	}
	return {
		items,
		overdueMistakeIds: activeMistakes.map((m) => m.questionId),
		savedFormulaCount: savedFormulas.length,
		completedTodayCount: items.filter((item) => item.completedToday).length
	};
}
function exportChapterPracticeJson(userId) {
	const state = loadChapterPracticeState(userId);
	const json = JSON.stringify(state, null, 2);
	const blob = new Blob([json], { type: "application/json;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	const dateStamp = getTodayDateKey();
	a.href = url;
	a.download = `hsc-chapter-diagnostics-${dateStamp}.json`;
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
	window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function getStatusLabel(status, bn) {
	switch (status) {
		case "strong": return {
			text: bn ? "শক্তিশালী" : "Strong",
			toneClass: "text-emerald-700 dark:text-emerald-300"
		};
		case "developing": return {
			text: bn ? "অনুশীলন দরকার" : "Developing",
			toneClass: "text-amber-700 dark:text-amber-300"
		};
		case "weak": return {
			text: bn ? "দুর্বল" : "Weak",
			toneClass: "text-rose-700 dark:text-rose-300"
		};
		default: return {
			text: bn ? "শুরু হয়নি" : "Not started",
			toneClass: "text-zinc-500 dark:text-zinc-400"
		};
	}
}
// src/components/ChapterMasteryHeatmap.tsx
function statusCellClasses(status) {
	switch (status) {
		case "strong": return "border-emerald-300/80 dark:border-emerald-700/70 bg-emerald-50 dark:bg-emerald-950/45 text-emerald-900 dark:text-emerald-100";
		case "developing": return "border-amber-300/80 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-100";
		case "weak": return "border-rose-300/80 dark:border-rose-700/70 bg-rose-50 dark:bg-rose-950/45 text-rose-900 dark:text-rose-100";
		default: return "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 text-zinc-600 dark:text-zinc-400";
	}
}
function matchFormulasForChapters(rows) {
	if (rows.length === 0) return HSC_FORMULAS.slice(0, 6);
	const keywords = rows.flatMap((r) => {
		return `${r.meta.chapterName} ${r.meta.subjectId}`.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 4);
	});
	const scored = HSC_FORMULAS.map((f) => {
		const haystack = `${f.subject} ${f.chapter} ${f.title}`.toLowerCase();
		let score = 0;
		for (const kw of keywords) if (haystack.includes(kw)) score += 1;
		return {
			f,
			score
		};
	}).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 8).map((x) => x.f);
	return scored.length > 0 ? scored : HSC_FORMULAS.slice(0, 6);
}
function ChapterMasteryHeatmap({ currentUser, appLang, onPracticeChapter, onOpenFormulas }) {
	const t = (en, bn) => tLabel(appLang, en, bn);
	const [selectedSubject, setSelectedSubject] = (0, import_react.useState)("ALL");
	const [examNightMode, setExamNightMode] = (0, import_react.useState)(false);
	const [copiedNotice, setCopiedNotice] = (0, import_react.useState)("");
	const report = (0, import_react.useMemo)(() => buildChapterDiagnosticsReport(currentUser.id), [currentUser.id]);
	const practiceState = (0, import_react.useMemo)(() => loadChapterPracticeState(currentUser.id), [currentUser.id]);
	const activeMistakes = (0, import_react.useMemo)(() => Object.values(practiceState.mistakes).filter((m) => !m.masteredAt).sort((a, b) => b.wrongCount - a.wrongCount).slice(0, 8), [practiceState.mistakes]);
	const subjectOptions = report.subjectSummaries;
	const visibleRows = (0, import_react.useMemo)(() => {
		const base = selectedSubject === "ALL" ? report.chapterRows : report.chapterRows.filter((r) => r.meta.subjectId === selectedSubject);
		if (examNightMode) {
			const priority = base.filter((r) => r.status === "weak" || r.activeMistakes > 0 || r.status === "developing");
			return priority.length > 0 ? priority : base.slice(0, 6);
		}
		return base;
	}, [
		report.chapterRows,
		selectedSubject,
		examNightMode
	]);
	const rapidFormulas = (0, import_react.useMemo)(() => matchFormulasForChapters(report.chapterRows.filter((r) => r.status === "weak" || r.activeMistakes > 0)), [report.chapterRows]);
	const showToast = (msg) => {
		setCopiedNotice(msg);
		window.setTimeout(() => setCopiedNotice(""), 2800);
	};
	const handleShareWeeklyReport = async () => {
		const lines = [
			`HSC Ultimate OS — Weekly Progress Report`,
			`Student: ${currentUser.full_name}`,
			`Readiness: ${report.readinessScorePct}% (Grade Band: ${report.gradeBand})`,
			`Chapters Practiced: ${report.practicedChapters} / ${report.totalChapters}`,
			`Mastered: ${report.masteredChapters} | Needs Focus: ${report.weakChapters} | Active Mistakes: ${report.activeMistakesCount}`,
			`Overall Accuracy: ${report.overallAccuracyPct !== null ? `${report.overallAccuracyPct}%` : "No attempts yet"}`,
			`Challenge Link: ${getPublicOrigin()}`
		];
		try {
			await navigator.clipboard.writeText(lines.join("\n"));
			showToast(t("Progress report copied! Share with parents, teachers, or friends.", "প্রগ্রেস রিপোর্ট কপি হয়েছে! অভিভাবক, শিক্ষক বা বন্ধুদের সাথে শেয়ার করুন।"));
		} catch {
			showToast(t("Could not copy report right now.", "রিপোর্ট কপি করা যায়নি।"));
		}
	};
	const handlePrintRapidSheet = () => {
		const weakList = report.chapterRows.filter((r) => r.status === "weak" || r.activeMistakes > 0).map((r) => `• ${r.meta.chapterName} (${r.meta.chapterNameBn}) — ${r.accuracyPct !== null ? `${r.accuracyPct}%` : "New"} · ${r.activeMistakes} active mistakes`).join("\n");
		const formulaList = rapidFormulas.map((f) => `• ${f.title}: ${f.formula}\n  Tip: ${f.boardTip}`).join("\n\n");
		printStudySheet({
			title: "Exam-Night Rapid Revision Sheet",
			subtitle: `${currentUser.full_name} · Readiness ${report.readinessScorePct}% · ${(/* @__PURE__ */ new Date()).toLocaleDateString()}`,
			sections: [{
				heading: "Priority Weak Chapters",
				body: weakList || "Great job — no weak chapters flagged yet! Keep revising practiced chapters."
			}, {
				heading: "High-Yield Formulas to Memorize",
				body: formulaList
			}],
			footer: "HSC Ultimate OS — Exam-Night Rapid Revision Pack"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60 p-4 sm:p-5 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600/12 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid2x2, { className: "h-4.5 w-4.5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold text-zinc-900 dark:text-zinc-100",
						children: t("Chapter Mastery Heatmap", "অধ্যায়ভিত্তিক দক্ষতার হিটম্যাপ")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 dark:text-zinc-400",
						children: t("Spot strong vs weak NCTB chapters at a glance, or flip on Exam-Night Mode for high-yield mistakes and formulas.", "এক নজরে শক্তিশালী ও দুর্বল অধ্যায় দেখুন—অথবা পরীক্ষার রাতের মোডে শুধু ভুল ও গুরুত্বপূর্ণ সূত্র রিভিশন দিন।")
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setExamNightMode((v) => !v),
							className: `inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${examNightMode ? "bg-amber-500 text-zinc-950 hover:bg-amber-400" : "border border-amber-400/60 dark:border-amber-600/60 bg-amber-50/70 dark:bg-amber-950/35 text-amber-800 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-3.5 w-3.5" }), examNightMode ? t("Exit Exam-Night Mode", "হিটম্যাপে ফিরুন") : t("Exam-Night Revision", "পরীক্ষার রাতের রিভিশন")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void handleShareWeeklyReport(),
							className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-3.5 w-3.5 text-violet-500" }), t("Share Report", "রিপোর্ট শেয়ার")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handlePrintRapidSheet,
							className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-3.5 w-3.5 text-emerald-500" }), t("Print PDF", "PDF প্রিন্ট")]
						})
					]
				})]
			}),
			copiedNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: "rounded-xl border border-emerald-300/70 dark:border-emerald-700/70 bg-emerald-50/90 dark:bg-emerald-950/60 px-3 py-2 text-xs font-medium text-emerald-800 dark:text-emerald-200 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedNotice })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 px-3 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-zinc-500",
							children: t("Readiness", "প্রস্তুতি স্কোর")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "font-display text-lg font-bold tabular-nums text-violet-600 dark:text-violet-400",
							children: [report.readinessScorePct, "%"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-emerald-200/80 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/30 px-3 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-emerald-700 dark:text-emerald-300",
							children: t("Mastered", "দক্ষ (≥80%)")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-lg font-bold tabular-nums text-emerald-700 dark:text-emerald-300",
							children: report.masteredChapters
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-rose-200/80 dark:border-rose-800/70 bg-rose-50/50 dark:bg-rose-950/30 px-3 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-rose-700 dark:text-rose-300",
							children: t("Needs Focus", "দুর্বল অধ্যায়")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-lg font-bold tabular-nums text-rose-700 dark:text-rose-300",
							children: report.weakChapters
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-amber-200/80 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/30 px-3 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-amber-700 dark:text-amber-300",
							children: t("Active Mistakes", "সক্রিয় ভুল")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-lg font-bold tabular-nums text-amber-700 dark:text-amber-300",
							children: report.activeMistakesCount
						})]
					})
				]
			}),
			!examNightMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelectedSubject("ALL"),
						className: `rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${selectedSubject === "ALL" ? "bg-violet-600 text-white" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"}`,
						children: t("All Subjects", "সব বিষয়")
					}), subjectOptions.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelectedSubject(sub.subjectId),
						className: `rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${selectedSubject === sub.subjectId ? "bg-violet-600 text-white" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"}`,
						children: appLang === "bn" ? sub.labelBn : sub.label
					}, sub.subjectId))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 text-[10px] font-medium text-zinc-500",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-sm bg-emerald-500" }), t("≥80%", "≥৮০%")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-sm bg-amber-500" }), t("50–79%", "৫০–৭৯%")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-sm bg-rose-500" }), t("<50%", "<৫০%")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-sm bg-zinc-300 dark:bg-zinc-700" }), t("New", "নতুন")]
						})
					]
				})]
			}),
			examNightMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-rose-300/70 dark:border-rose-800/70 bg-rose-50/40 dark:bg-rose-950/25 p-4 space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-xs font-bold text-rose-700 dark:text-rose-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Top Mistakes to Clear Tonight", "আজ রাতেই যে ভুলগুলো ঠিক করবেন") })]
					}), activeMistakes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-600 dark:text-zinc-400 py-2",
						children: t("No active mistakes recorded yet! Start practicing chapters to build your smart cram sheet.", "এখনো কোনো সক্রিয় ভুল জমা হয়নি! অধ্যায়ভিত্তিক অনুশীলন শুরু করুন।")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-1.5",
						children: activeMistakes.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 rounded-lg bg-white/80 dark:bg-zinc-950/60 border border-rose-200/70 dark:border-rose-900/60 px-3 py-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-semibold truncate text-zinc-900 dark:text-zinc-100",
									children: appLang === "bn" ? m.chapterNameBn : m.chapterName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-rose-600 dark:text-rose-300",
									children: t(`Missed ${m.wrongCount}×`, `${m.wrongCount} বার ভুল হয়েছে`)
								})]
							}), onPracticeChapter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onPracticeChapter(m.chapterId),
								className: "shrink-0 rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-500 cursor-pointer",
								children: t("Retry", "আবার দিন")
							})]
						}, m.questionId))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-violet-300/70 dark:border-violet-800/70 bg-violet-50/40 dark:bg-violet-950/25 p-4 space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs font-bold text-violet-700 dark:text-violet-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("High-Yield Cram Formulas", "জরুরি রিভিশন সূত্র") })]
						}), onOpenFormulas && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onOpenFormulas,
							className: "text-[11px] font-semibold text-violet-600 dark:text-violet-300 hover:underline cursor-pointer",
							children: t("Open Vault", "ভল্ট খুলুন")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2 max-h-[260px] overflow-y-auto pr-1",
						children: rapidFormulas.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-white/85 dark:bg-zinc-950/65 border border-violet-200/70 dark:border-violet-900/60 px-3 py-2 text-xs space-y-0.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-semibold text-zinc-900 dark:text-zinc-100",
									children: appLang === "bn" && f.banglaTitle ? f.banglaTitle : f.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono text-[11px] text-violet-700 dark:text-violet-300 break-words",
									children: f.formula
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-zinc-500 dark:text-zinc-400",
									children: f.boardTip
								})
							]
						}, f.id))
					})]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5",
				children: visibleRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onPracticeChapter?.(row.meta.id),
					className: `rounded-xl border p-3 text-left transition-all hover:scale-[1.01] cursor-pointer ${statusCellClasses(row.status)}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-semibold uppercase tracking-wide opacity-75 truncate",
								children: row.meta.subjectId.replace("_", " ")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs font-bold tabular-nums shrink-0",
								children: row.accuracyPct !== null ? `${row.accuracyPct}%` : "—"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-xs font-bold line-clamp-2",
							children: appLang === "bn" ? row.meta.chapterNameBn : row.meta.chapterName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1.5 flex items-center justify-between text-[10px] opacity-80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.attempts > 0 ? `${row.correct}/${row.attempts} ${t("correct", "সঠিক")}` : t("Tap to start", "শুরু করুন") }), row.activeMistakes > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-rose-600 dark:text-rose-300",
								children: [
									row.activeMistakes,
									" ",
									t("missed", "ভুল")
								]
							})]
						})
					]
				}, row.meta.id))
			})
		]
	});
}
// src/data/hscFullSyllabusChapters.ts
var FULL_SYLLABUS_SUBJECTS = [
	{
		id: "physics",
		label: "Physics",
		labelBn: "পদার্থবিজ্ঞান",
		papers: ["1st Paper", "2nd Paper"]
	},
	{
		id: "chemistry",
		label: "Chemistry",
		labelBn: "রসায়ন",
		papers: ["1st Paper", "2nd Paper"]
	},
	{
		id: "higher_math",
		label: "Higher Math",
		labelBn: "উচ্চতর গণিত",
		papers: ["1st Paper", "2nd Paper"]
	},
	{
		id: "biology",
		label: "Biology",
		labelBn: "জীববিজ্ঞান",
		papers: ["1st Paper", "2nd Paper"]
	},
	{
		id: "ict",
		label: "ICT",
		labelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		papers: ["Combined"]
	},
	{
		id: "bangla",
		label: "Bangla",
		labelBn: "বাংলা",
		papers: ["1st Paper", "2nd Paper"]
	},
	{
		id: "english",
		label: "English",
		labelBn: "ইংরেজি",
		papers: ["1st Paper", "2nd Paper"]
	}
];
var FULL_HSC_SYLLABUS_CHAPTERS = [
	{
		id: "p1-1",
		subjectId: "physics",
		paper: "1st Paper",
		number: 1,
		name: "Physical World and Measurement",
		nameBn: "ভৌতজগৎ ও পরিমাপ"
	},
	{
		id: "p1-2",
		subjectId: "physics",
		paper: "1st Paper",
		number: 2,
		name: "Vectors",
		nameBn: "ভেক্টর",
		bankChapterId: "phy-vector"
	},
	{
		id: "p1-3",
		subjectId: "physics",
		paper: "1st Paper",
		number: 3,
		name: "Dynamics",
		nameBn: "গতিবিদ্যা",
		bankChapterId: "phy-dynamics"
	},
	{
		id: "p1-4",
		subjectId: "physics",
		paper: "1st Paper",
		number: 4,
		name: "Newtonian Mechanics",
		nameBn: "নিউটনিয়ান বলবিদ্যা"
	},
	{
		id: "p1-5",
		subjectId: "physics",
		paper: "1st Paper",
		number: 5,
		name: "Work, Energy and Power",
		nameBn: "কাজ, শক্তি ও ক্ষমতা",
		bankChapterId: "phy-work-grav"
	},
	{
		id: "p1-6",
		subjectId: "physics",
		paper: "1st Paper",
		number: 6,
		name: "Gravitation and Gravity",
		nameBn: "মহাকর্ষ ও অভিকর্ষ",
		bankChapterId: "phy-work-grav"
	},
	{
		id: "p1-7",
		subjectId: "physics",
		paper: "1st Paper",
		number: 7,
		name: "Structural Properties of Matter",
		nameBn: "পদার্থের গাঠনিক ধর্ম"
	},
	{
		id: "p1-8",
		subjectId: "physics",
		paper: "1st Paper",
		number: 8,
		name: "Periodic Motion",
		nameBn: "পর্যাবৃত্তিক গতি"
	},
	{
		id: "p1-9",
		subjectId: "physics",
		paper: "1st Paper",
		number: 9,
		name: "Waves",
		nameBn: "তরঙ্গ"
	},
	{
		id: "p1-10",
		subjectId: "physics",
		paper: "1st Paper",
		number: 10,
		name: "Ideal Gas and Kinetic Theory of Gases",
		nameBn: "আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব"
	},
	{
		id: "p2-1",
		subjectId: "physics",
		paper: "2nd Paper",
		number: 1,
		name: "Thermodynamics",
		nameBn: "তাপগতিবিদ্যা",
		bankChapterId: "phy-thermo-elec"
	},
	{
		id: "p2-2",
		subjectId: "physics",
		paper: "2nd Paper",
		number: 2,
		name: "Electrostatics",
		nameBn: "স্থির তড়িৎ"
	},
	{
		id: "p2-3",
		subjectId: "physics",
		paper: "2nd Paper",
		number: 3,
		name: "Current Electricity",
		nameBn: "চল তড়িৎ",
		bankChapterId: "phy-thermo-elec"
	},
	{
		id: "p2-4",
		subjectId: "physics",
		paper: "2nd Paper",
		number: 4,
		name: "Magnetic Effect of Current and Magnetism",
		nameBn: "তড়িৎ প্রবাহের চৌম্বক ক্রিয়া ও চুম্বকত্ব"
	},
	{
		id: "p2-5",
		subjectId: "physics",
		paper: "2nd Paper",
		number: 5,
		name: "Electromagnetic Induction and Alternating Current",
		nameBn: "তাড়িতচৌম্বকীয় আবেশ ও পরিবর্তী প্রবাহ"
	},
	{
		id: "p2-6",
		subjectId: "physics",
		paper: "2nd Paper",
		number: 6,
		name: "Geometrical Optics",
		nameBn: "জ্যামিতিক আলোকবিজ্ঞান"
	},
	{
		id: "p2-7",
		subjectId: "physics",
		paper: "2nd Paper",
		number: 7,
		name: "Physical Optics",
		nameBn: "ভৌত আলোকবিজ্ঞান"
	},
	{
		id: "p2-8",
		subjectId: "physics",
		paper: "2nd Paper",
		number: 8,
		name: "Introduction to Modern Physics",
		nameBn: "আধুনিক পদার্থবিজ্ঞানের সূচনা"
	},
	{
		id: "p2-9",
		subjectId: "physics",
		paper: "2nd Paper",
		number: 9,
		name: "Atomic Models and Nuclear Physics",
		nameBn: "পরমাণুর মডেল ও নিউক্লিয়ার পদার্থবিজ্ঞান"
	},
	{
		id: "p2-10",
		subjectId: "physics",
		paper: "2nd Paper",
		number: 10,
		name: "Semiconductors and Electronics",
		nameBn: "সেমিকন্ডাক্টর ও ইলেকট্রনিক্স"
	},
	{
		id: "p2-11",
		subjectId: "physics",
		paper: "2nd Paper",
		number: 11,
		name: "Astronomy",
		nameBn: "জ্যোতির্বিজ্ঞান"
	},
	{
		id: "c1-1",
		subjectId: "chemistry",
		paper: "1st Paper",
		number: 1,
		name: "Safe Use of Laboratory",
		nameBn: "ল্যাবরেটরির নিরাপদ ব্যবহার"
	},
	{
		id: "c1-2",
		subjectId: "chemistry",
		paper: "1st Paper",
		number: 2,
		name: "Qualitative Chemistry",
		nameBn: "গুণগত রসায়ন",
		bankChapterId: "chem-qualitative"
	},
	{
		id: "c1-3",
		subjectId: "chemistry",
		paper: "1st Paper",
		number: 3,
		name: "Periodic Properties and Chemical Bonding",
		nameBn: "মৌলের পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধন"
	},
	{
		id: "c1-4",
		subjectId: "chemistry",
		paper: "1st Paper",
		number: 4,
		name: "Chemical Changes",
		nameBn: "রাসায়নিক পরিবর্তন",
		bankChapterId: "chem-changes"
	},
	{
		id: "c1-5",
		subjectId: "chemistry",
		paper: "1st Paper",
		number: 5,
		name: "Vocational Chemistry",
		nameBn: "কর্মমুখী রসায়ন"
	},
	{
		id: "c2-1",
		subjectId: "chemistry",
		paper: "2nd Paper",
		number: 1,
		name: "Environmental Chemistry",
		nameBn: "পরিবেশ রসায়ন"
	},
	{
		id: "c2-2",
		subjectId: "chemistry",
		paper: "2nd Paper",
		number: 2,
		name: "Organic Chemistry",
		nameBn: "জৈব রসায়ন",
		bankChapterId: "chem-organic"
	},
	{
		id: "c2-3",
		subjectId: "chemistry",
		paper: "2nd Paper",
		number: 3,
		name: "Quantitative Chemistry",
		nameBn: "পরিমাণগত রসায়ন",
		bankChapterId: "chem-electro-quant"
	},
	{
		id: "c2-4",
		subjectId: "chemistry",
		paper: "2nd Paper",
		number: 4,
		name: "Electrochemistry",
		nameBn: "তড়িৎ রসায়ন",
		bankChapterId: "chem-electro-quant"
	},
	{
		id: "c2-5",
		subjectId: "chemistry",
		paper: "2nd Paper",
		number: 5,
		name: "Economic Chemistry",
		nameBn: "অর্থনৈতিক রসায়ন"
	},
	{
		id: "m1-1",
		subjectId: "higher_math",
		paper: "1st Paper",
		number: 1,
		name: "Matrices and Determinants",
		nameBn: "ম্যাট্রিক্স ও নির্ণায়ক",
		bankChapterId: "math-matrix-stline"
	},
	{
		id: "m1-2",
		subjectId: "higher_math",
		paper: "1st Paper",
		number: 2,
		name: "Vectors",
		nameBn: "ভেক্টর"
	},
	{
		id: "m1-3",
		subjectId: "higher_math",
		paper: "1st Paper",
		number: 3,
		name: "Straight Lines",
		nameBn: "সরলরেখা",
		bankChapterId: "math-matrix-stline"
	},
	{
		id: "m1-4",
		subjectId: "higher_math",
		paper: "1st Paper",
		number: 4,
		name: "Circles",
		nameBn: "বৃত্ত"
	},
	{
		id: "m1-5",
		subjectId: "higher_math",
		paper: "1st Paper",
		number: 5,
		name: "Permutations and Combinations",
		nameBn: "বিন্যাস ও সমাবেশ"
	},
	{
		id: "m1-6",
		subjectId: "higher_math",
		paper: "1st Paper",
		number: 6,
		name: "Trigonometric Ratios",
		nameBn: "ত্রিকোণমিতিক অনুপাত"
	},
	{
		id: "m1-7",
		subjectId: "higher_math",
		paper: "1st Paper",
		number: 7,
		name: "Trigonometric Ratios of Associated Angles",
		nameBn: "সংযুক্ত কোণের ত্রিকোণমিতিক অনুপাত"
	},
	{
		id: "m1-8",
		subjectId: "higher_math",
		paper: "1st Paper",
		number: 8,
		name: "Functions and Graphs of Functions",
		nameBn: "ফাংশন ও ফাংশনের লেখচিত্র"
	},
	{
		id: "m1-9",
		subjectId: "higher_math",
		paper: "1st Paper",
		number: 9,
		name: "Differentiation",
		nameBn: "অন্তরীকরণ",
		bankChapterId: "math-diff-int"
	},
	{
		id: "m1-10",
		subjectId: "higher_math",
		paper: "1st Paper",
		number: 10,
		name: "Integration",
		nameBn: "যোগজীকরণ",
		bankChapterId: "math-diff-int"
	},
	{
		id: "m2-1",
		subjectId: "higher_math",
		paper: "2nd Paper",
		number: 1,
		name: "Real Numbers and Inequalities",
		nameBn: "বাস্তব সংখ্যা ও অসমতা"
	},
	{
		id: "m2-2",
		subjectId: "higher_math",
		paper: "2nd Paper",
		number: 2,
		name: "Linear Programming",
		nameBn: "যোগাশ্রয়ী প্রোগ্রাম"
	},
	{
		id: "m2-3",
		subjectId: "higher_math",
		paper: "2nd Paper",
		number: 3,
		name: "Complex Numbers",
		nameBn: "জটিল সংখ্যা",
		bankChapterId: "math-complex-poly"
	},
	{
		id: "m2-4",
		subjectId: "higher_math",
		paper: "2nd Paper",
		number: 4,
		name: "Polynomials and Polynomial Equations",
		nameBn: "বহুপদী ও বহুপদী সমীকরণ",
		bankChapterId: "math-complex-poly"
	},
	{
		id: "m2-5",
		subjectId: "higher_math",
		paper: "2nd Paper",
		number: 5,
		name: "Binomial Expansion",
		nameBn: "দ্বিপদী বিস্তৃতি"
	},
	{
		id: "m2-6",
		subjectId: "higher_math",
		paper: "2nd Paper",
		number: 6,
		name: "Conics",
		nameBn: "কনিক",
		bankChapterId: "math-conics-prob"
	},
	{
		id: "m2-7",
		subjectId: "higher_math",
		paper: "2nd Paper",
		number: 7,
		name: "Inverse Trigonometric Functions & Equations",
		nameBn: "বিপরীত ত্রিকোণমিতিক ফাংশন ও সমীকরণ"
	},
	{
		id: "m2-8",
		subjectId: "higher_math",
		paper: "2nd Paper",
		number: 8,
		name: "Statics",
		nameBn: "স্থিতিবিদ্যা"
	},
	{
		id: "m2-9",
		subjectId: "higher_math",
		paper: "2nd Paper",
		number: 9,
		name: "Motion of Particles in a Plane",
		nameBn: "সমতলে বস্তুকণার গতি"
	},
	{
		id: "m2-10",
		subjectId: "higher_math",
		paper: "2nd Paper",
		number: 10,
		name: "Measures of Dispersion and Probability",
		nameBn: "বিস্তার পরিমাপ ও সম্ভাবনা",
		bankChapterId: "math-conics-prob"
	},
	{
		id: "b1-1",
		subjectId: "biology",
		paper: "1st Paper",
		number: 1,
		name: "Cell and Its Structure",
		nameBn: "কোষ ও এর গঠন",
		bankChapterId: "bio-cell-division"
	},
	{
		id: "b1-2",
		subjectId: "biology",
		paper: "1st Paper",
		number: 2,
		name: "Cell Division",
		nameBn: "কোষ বিভাজন",
		bankChapterId: "bio-cell-division"
	},
	{
		id: "b1-3",
		subjectId: "biology",
		paper: "1st Paper",
		number: 3,
		name: "Cell Chemistry",
		nameBn: "কোষ রসায়ন"
	},
	{
		id: "b1-4",
		subjectId: "biology",
		paper: "1st Paper",
		number: 4,
		name: "Microorganisms",
		nameBn: "অণুজীব"
	},
	{
		id: "b1-7",
		subjectId: "biology",
		paper: "1st Paper",
		number: 7,
		name: "Gymnosperms and Angiosperms",
		nameBn: "নগ্নবীজী ও আবৃতবীজী উদ্ভিদ"
	},
	{
		id: "b1-8",
		subjectId: "biology",
		paper: "1st Paper",
		number: 8,
		name: "Tissue and Tissue System",
		nameBn: "টিস্যু ও টিস্যুতন্ত্র"
	},
	{
		id: "b1-9",
		subjectId: "biology",
		paper: "1st Paper",
		number: 9,
		name: "Plant Physiology",
		nameBn: "উদ্ভিদ শারীরতত্ত্ব",
		bankChapterId: "bio-physiology"
	},
	{
		id: "b1-10",
		subjectId: "biology",
		paper: "1st Paper",
		number: 10,
		name: "Plant Reproduction",
		nameBn: "উদ্ভিদ প্রজনন"
	},
	{
		id: "b1-11",
		subjectId: "biology",
		paper: "1st Paper",
		number: 11,
		name: "Biotechnology",
		nameBn: "জীবপ্রযুক্তি"
	},
	{
		id: "b2-1",
		subjectId: "biology",
		paper: "2nd Paper",
		number: 1,
		name: "Animal Diversity and Classification",
		nameBn: "প্রাণীর বিভিন্নতা ও শ্রেণিবিন্যাস"
	},
	{
		id: "b2-2",
		subjectId: "biology",
		paper: "2nd Paper",
		number: 2,
		name: "Introduction to Animals (Hydra, Grasshopper, Rui Fish)",
		nameBn: "প্রাণীর পরিচিতি (হাইড্রা, ঘাসফড়িং, রুই মাছ)"
	},
	{
		id: "b2-3",
		subjectId: "biology",
		paper: "2nd Paper",
		number: 3,
		name: "Human Physiology: Digestion and Absorption",
		nameBn: "মানব শারীরতত্ত্ব: পরিপাক ও শোষণ"
	},
	{
		id: "b2-4",
		subjectId: "biology",
		paper: "2nd Paper",
		number: 4,
		name: "Human Physiology: Blood and Circulation",
		nameBn: "মানব শারীরতত্ত্ব: রক্ত ও সঞ্চালন",
		bankChapterId: "bio-human"
	},
	{
		id: "b2-5",
		subjectId: "biology",
		paper: "2nd Paper",
		number: 5,
		name: "Human Physiology: Breathing and Respiration",
		nameBn: "মানব শারীরতত্ত্ব: শ্বসন ও শ্বাসক্রিয়া"
	},
	{
		id: "b2-6",
		subjectId: "biology",
		paper: "2nd Paper",
		number: 6,
		name: "Human Physiology: Waste and Excretion",
		nameBn: "মানব শারীরতত্ত্ব: বর্জ্য ও নিষ্কাশন"
	},
	{
		id: "b2-7",
		subjectId: "biology",
		paper: "2nd Paper",
		number: 7,
		name: "Human Physiology: Locomotion and Organ Movement",
		nameBn: "মানব শারীরতত্ত্ব: চলন ও অঙ্গচালনা"
	},
	{
		id: "b2-8",
		subjectId: "biology",
		paper: "2nd Paper",
		number: 8,
		name: "Human Physiology: Coordination and Control",
		nameBn: "মানব শারীরতত্ত্ব: সমন্বয় ও নিয়ন্ত্রণ"
	},
	{
		id: "b2-11",
		subjectId: "biology",
		paper: "2nd Paper",
		number: 11,
		name: "Genetics and Evolution",
		nameBn: "জিনতত্ত্ব ও বিবর্তন",
		bankChapterId: "bio-genetics"
	},
	{
		id: "ict-1",
		subjectId: "ict",
		paper: "Combined",
		number: 1,
		name: "ICT: World and Bangladesh Perspective",
		nameBn: "তথ্য ও যোগাযোগ প্রযুক্তি: বিশ্ব ও বাংলাদেশ প্রেক্ষিত"
	},
	{
		id: "ict-2",
		subjectId: "ict",
		paper: "Combined",
		number: 2,
		name: "Communication Systems and Networking",
		nameBn: "কমিউনিকেশন সিস্টেমস ও নেটওয়ার্কিং"
	},
	{
		id: "ict-3",
		subjectId: "ict",
		paper: "Combined",
		number: 3,
		name: "Number Systems and Digital Devices",
		nameBn: "সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস",
		bankChapterId: "ict-number-logic"
	},
	{
		id: "ict-4",
		subjectId: "ict",
		paper: "Combined",
		number: 4,
		name: "Introduction to Web Design and HTML",
		nameBn: "ওয়েব ডিজাইন পরিচিতি ও HTML",
		bankChapterId: "ict-html-sql"
	},
	{
		id: "ict-5",
		subjectId: "ict",
		paper: "Combined",
		number: 5,
		name: "Programming Language (C)",
		nameBn: "প্রোগ্রামিং ভাষা (C)",
		bankChapterId: "ict-c-prog"
	},
	{
		id: "ict-6",
		subjectId: "ict",
		paper: "Combined",
		number: 6,
		name: "Database Management System (SQL)",
		nameBn: "ডেটাবেজ ম্যানেজমেন্ট সিস্টেম (SQL)",
		bankChapterId: "ict-sql"
	},
	{
		id: "bn1-1",
		subjectId: "bangla",
		paper: "1st Paper",
		number: 1,
		name: "Prose (গদ্য): অপরিচিতা, বিলাসী, আমার পথ, মানব-কল্যাণ, মাসি-পিসি, বায়ান্নর দিনগুলো, রেইনকোট",
		nameBn: "গদ্য (অপরিচিতা, বিলাসী, আমার পথ, মাসি-পিসি, বায়ান্নর দিনগুলো, রেইনকোট)",
		bankChapterId: "bn-prose"
	},
	{
		id: "bn1-2",
		subjectId: "bangla",
		paper: "1st Paper",
		number: 2,
		name: "Poetry (পদ্য): সোনার তরী, বিদ্রোহী, প্রতিদান, তাহারেই পড়ে মনে, আঠারো বছর বয়স, ফেব্রুয়ারি ১৯৬৯",
		nameBn: "পদ্য (সোনার তরী, বিদ্রোহী, প্রতিদান, তাহারেই পড়ে মনে, আঠারো বছর বয়স)",
		bankChapterId: "bn-poetry"
	},
	{
		id: "bn1-3",
		subjectId: "bangla",
		paper: "1st Paper",
		number: 3,
		name: "Novel: লালসালু (Lalsalu)",
		nameBn: "উপন্যাস: লালসালু"
	},
	{
		id: "bn1-4",
		subjectId: "bangla",
		paper: "1st Paper",
		number: 4,
		name: "Drama: সিরাজউদ্দৌলা (Sirajuddaula)",
		nameBn: "নাটক: সিরাজউদ্দৌলা"
	},
	{
		id: "bn2-1",
		subjectId: "bangla",
		paper: "2nd Paper",
		number: 1,
		name: "Bangla Pronunciation Rules (উচ্চারণের নিয়ম)",
		nameBn: "বাংলা উচ্চারণের নিয়ম",
		bankChapterId: "bn-grammar"
	},
	{
		id: "bn2-2",
		subjectId: "bangla",
		paper: "2nd Paper",
		number: 2,
		name: "Bangla Spelling Rules (বানানের নিয়ম)",
		nameBn: "বাংলা বানানের নিয়ম",
		bankChapterId: "bn-grammar"
	},
	{
		id: "bn2-3",
		subjectId: "bangla",
		paper: "2nd Paper",
		number: 3,
		name: "Word Formation & Samas (সমাস ও প্রত্যয়)",
		nameBn: "ব্যাকরণিক শব্দশ্রেণি, সমাস ও প্রত্যয়",
		bankChapterId: "bn-grammar"
	},
	{
		id: "bn2-4",
		subjectId: "bangla",
		paper: "2nd Paper",
		number: 4,
		name: "Syntax & Sentence Transformation (বাক্যতত্ত্ব)",
		nameBn: "বাক্যতত্ত্ব ও বাক্য রূপান্তর",
		bankChapterId: "bn-writing"
	},
	{
		id: "en1-1",
		subjectId: "english",
		paper: "1st Paper",
		number: 1,
		name: "Reading Comprehension & Vocabulary",
		nameBn: "রিডিং কম্প্রিহেনশন ও ভোকাবুলারি",
		bankChapterId: "en-reading"
	},
	{
		id: "en1-2",
		subjectId: "english",
		paper: "1st Paper",
		number: 2,
		name: "Cloze Test (With & Without Clues)",
		nameBn: "ক্লোজ টেস্ট ও রিঅ্যারেঞ্জ"
	},
	{
		id: "en2-1",
		subjectId: "english",
		paper: "2nd Paper",
		number: 1,
		name: "Prepositions & Special Phrases",
		nameBn: "Prepositions ও Special Phrases",
		bankChapterId: "en-prep-phrases"
	},
	{
		id: "en2-2",
		subjectId: "english",
		paper: "2nd Paper",
		number: 2,
		name: "Completing Sentences",
		nameBn: "Completing Sentences",
		bankChapterId: "en-verbs-modifiers"
	},
	{
		id: "en2-3",
		subjectId: "english",
		paper: "2nd Paper",
		number: 3,
		name: "Right Form of Verbs",
		nameBn: "Right Form of Verbs",
		bankChapterId: "en-verbs-modifiers"
	},
	{
		id: "en2-4",
		subjectId: "english",
		paper: "2nd Paper",
		number: 4,
		name: "Narration (Direct to Indirect)",
		nameBn: "Narration (Direct & Indirect)"
	},
	{
		id: "en2-5",
		subjectId: "english",
		paper: "2nd Paper",
		number: 5,
		name: "Modifiers & Sentence Connectors",
		nameBn: "Modifiers ও Sentence Connectors",
		bankChapterId: "en-connectors"
	}
];
// src/components/CustomChapterMcqBuilder.tsx
var RECENT_EXAMS_KEY = "hsc_os_recent_custom_mcq_exams_v1";
var QUESTION_COUNTS = [
	5,
	10,
	15,
	20,
	25,
	30
];
function CustomChapterMcqBuilder({ appLang, onStartExam }) {
	const bn = appLang === "bn";
	const [subjectId, setSubjectId] = (0, import_react.useState)("physics");
	const [paper, setPaper] = (0, import_react.useState)("1st Paper");
	const [chapterId, setChapterId] = (0, import_react.useState)("p1-2");
	const [count, setCount] = (0, import_react.useState)(10);
	const [timed, setTimed] = (0, import_react.useState)(true);
	const [durationMinutes, setDurationMinutes] = (0, import_react.useState)(10);
	const [autoTimerSynced, setAutoTimerSynced] = (0, import_react.useState)(true);
	const [difficulty, setDifficulty] = (0, import_react.useState)("board");
	const [sourceMode, setSourceMode] = (0, import_react.useState)("ai");
	const [quizLang, setQuizLang] = (0, import_react.useState)(bn ? "bn" : "en");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const abortRef = (0, import_react.useRef)(null);
	const [recentExams, setRecentExams] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem(RECENT_EXAMS_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) return parsed.slice(0, 4);
			}
		} catch {}
		return [];
	});
	(0, import_react.useEffect)(() => {
		return () => {
			abortRef.current?.abort();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (autoTimerSynced) setDurationMinutes(count);
	}, [count, autoTimerSynced]);
	const subjectMeta = (0, import_react.useMemo)(() => FULL_SYLLABUS_SUBJECTS.find((s) => s.id === subjectId) || FULL_SYLLABUS_SUBJECTS[0], [subjectId]);
	(0, import_react.useEffect)(() => {
		if (!subjectMeta.papers.includes(paper)) setPaper(subjectMeta.papers[0]);
	}, [subjectMeta, paper]);
	const chaptersForSelection = (0, import_react.useMemo)(() => FULL_HSC_SYLLABUS_CHAPTERS.filter((c) => c.subjectId === subjectId && c.paper === (subjectMeta.papers.includes(paper) ? paper : subjectMeta.papers[0])), [
		subjectId,
		paper,
		subjectMeta
	]);
	(0, import_react.useEffect)(() => {
		if (chaptersForSelection.length > 0 && !chaptersForSelection.some((c) => c.id === chapterId)) setChapterId(chaptersForSelection[0].id);
	}, [chaptersForSelection, chapterId]);
	const selectedChapter = (0, import_react.useMemo)(() => chaptersForSelection.find((c) => c.id === chapterId) || chaptersForSelection[0], [chaptersForSelection, chapterId]);
	const savedMatchingQuestions = (0, import_react.useMemo)(() => {
		if (!selectedChapter) return [];
		if (selectedChapter.bankChapterId) return HSC_CHAPTER_QUESTIONS.filter((q) => q.chapterId === selectedChapter.bankChapterId);
		return HSC_CHAPTER_QUESTIONS.filter((q) => q.subjectId === selectedChapter.subjectId);
	}, [selectedChapter]);
	const persistRecent = (entry) => {
		const next = [entry, ...recentExams.filter((r) => r.key !== entry.key)].slice(0, 4);
		setRecentExams(next);
		try {
			localStorage.setItem(RECENT_EXAMS_KEY, JSON.stringify(next));
		} catch {}
	};
	const stopGeneration = () => {
		abortRef.current?.abort();
		abortRef.current = null;
		setLoading(false);
	};
	const mapAiItemToPractice = (item, ch) => ({
		id: item.id,
		subjectId: ch.subjectId,
		subjectLabel: subjectMeta.label,
		subjectLabelBn: subjectMeta.labelBn,
		paper: ch.paper,
		chapterId: ch.bankChapterId || ch.id,
		chapterName: `Ch ${ch.number}: ${ch.name}`,
		chapterNameBn: `অধ্যায় ${ch.number}: ${ch.nameBn}`,
		difficulty: difficulty === "easy" ? "Core" : difficulty === "admission" ? "Challenge" : "Board",
		question: item.question,
		questionBn: item.question,
		options: item.options,
		optionsBn: item.options,
		correctIndex: item.correctIndex,
		explanation: item.explanation,
		explanationBn: item.explanation,
		formulaHint: item.formulaHint
	});
	const handleLaunchExam = async (override) => {
		const targetChapter = override ? FULL_HSC_SYLLABUS_CHAPTERS.find((c) => c.id === override.chapterId) || selectedChapter : selectedChapter;
		if (!targetChapter) return;
		const targetCount = override ? override.count : count;
		const targetDiff = override ? override.difficulty : difficulty;
		const targetSubjectMeta = FULL_SYLLABUS_SUBJECTS.find((s) => s.id === targetChapter.subjectId) || subjectMeta;
		const totalSeconds = timed ? Math.max(60, (override ? override.count : durationMinutes) * 60) : 0;
		setError("");
		const titleEn = `${targetSubjectMeta.label} (${targetChapter.paper}) — Ch ${targetChapter.number}: ${targetChapter.name}`;
		const titleBn = `${targetSubjectMeta.labelBn} — অধ্যায় ${targetChapter.number}: ${targetChapter.nameBn}`;
		if (sourceMode === "saved" && !override) {
			const picked = (targetChapter.bankChapterId ? HSC_CHAPTER_QUESTIONS.filter((q) => q.chapterId === targetChapter.bankChapterId) : HSC_CHAPTER_QUESTIONS.filter((q) => q.subjectId === targetChapter.subjectId)).slice(0, targetCount);
			if (picked.length === 0) {
				setError(bn ? "এই অধ্যায়ে সংরক্ষিত প্রশ্ন নেই। \"AI Fresh\" বেছে নিন!" : "No saved questions for this exact chapter yet. Switch to AI Fresh!");
				return;
			}
			persistRecent({
				key: `${targetChapter.id}:${targetCount}:${targetDiff}`,
				subjectId: targetChapter.subjectId,
				paper: targetChapter.paper,
				chapterId: targetChapter.id,
				label: `Ch ${targetChapter.number}: ${bn ? targetChapter.nameBn : targetChapter.name}`,
				count: targetCount,
				difficulty: targetDiff
			});
			onStartExam({
				chapterId: targetChapter.bankChapterId || targetChapter.id,
				title: titleEn,
				titleBn,
				subjectId: targetChapter.subjectId,
				questions: picked,
				timed,
				totalSeconds: timed ? picked.length * 60 : 0,
				isAiGenerated: false
			});
			return;
		}
		const bankSeed = sourceMode === "mixed" ? (targetChapter.bankChapterId ? HSC_CHAPTER_QUESTIONS.filter((q) => q.chapterId === targetChapter.bankChapterId) : []).slice(0, Math.min(3, Math.floor(targetCount / 2))) : [];
		const needAiCount = Math.max(1, targetCount - bankSeed.length);
		abortRef.current?.abort();
		const controller = new AbortController();
		abortRef.current = controller;
		setLoading(true);
		try {
			const res = await generateChapterAiMcqs({
				subject: targetSubjectMeta.label,
				paper: targetChapter.paper,
				chapterName: `Chapter ${targetChapter.number}: ${targetChapter.name} (${targetChapter.nameBn})`,
				count: needAiCount,
				difficulty: targetDiff,
				language: quizLang
			}, controller.signal);
			if (abortRef.current !== controller) return;
			const aiQuestions = res.questions.map((q) => mapAiItemToPractice(q, targetChapter));
			const finalQuestions = [...bankSeed, ...aiQuestions].slice(0, targetCount);
			persistRecent({
				key: `${targetChapter.id}:${targetCount}:${targetDiff}`,
				subjectId: targetChapter.subjectId,
				paper: targetChapter.paper,
				chapterId: targetChapter.id,
				label: `Ch ${targetChapter.number}: ${bn ? targetChapter.nameBn : targetChapter.name}`,
				count: targetCount,
				difficulty: targetDiff
			});
			onStartExam({
				chapterId: targetChapter.bankChapterId || targetChapter.id,
				title: titleEn,
				titleBn,
				subjectId: targetChapter.subjectId,
				questions: finalQuestions,
				timed,
				totalSeconds,
				isAiGenerated: true
			});
		} catch (err) {
			if (controller.signal.aborted) return;
			const msg = err instanceof Error ? err.message : "";
			if (msg.toLowerCase().includes("sign in")) setError(bn ? "AI MCQ পরীক্ষা শুরু করতে আগে সাইন ইন করুন।" : "Please sign in first to generate fresh AI MCQs.");
			else setError(bn ? msg || "AI MCQ তৈরি করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।" : msg || "Could not generate AI MCQs right now. Please try again.");
		} finally {
			if (abortRef.current === controller) {
				abortRef.current = null;
				setLoading(false);
			}
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-violet-500/35 bg-gradient-to-br from-violet-50/80 via-white to-indigo-50/50 dark:from-violet-950/25 dark:via-zinc-950 dark:to-indigo-950/15 p-4 sm:p-5 space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50",
						children: tLabel(appLang, "Custom Chapter-Wise AI MCQ Exam", "কাস্টম অধ্যায়ভিত্তিক AI MCQ পরীক্ষা")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] sm:text-xs text-zinc-600 dark:text-zinc-400",
						children: tLabel(appLang, "Pick any Subject → Chapter → MCQ count. Time auto-sets to 1 min/MCQ and AI generates fresh board-standard questions.", "যেকোনো বিষয় → অধ্যায় → MCQ সংখ্যা বেছে নিন। সময় অটো সেট হবে (১ মিনিট/প্রশ্ন) এবং AI সাথে সাথে নতুন প্রশ্ন বানিয়ে পরীক্ষা নেবে।")
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-3 w-3" }), bn ? "ফাস্ট AI" : "Fast AI"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-12 gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:col-span-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1",
							children: bn ? "১. বিষয়" : "1. Subject"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: subjectId,
							onChange: (e) => setSubjectId(e.target.value),
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500",
							children: FULL_SYLLABUS_SUBJECTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: s.id,
								children: bn ? s.labelBn : s.label
							}, s.id))
						})]
					}),
					subjectMeta.papers.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:col-span-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1",
							children: bn ? "২. পত্র" : "2. Paper"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800",
							children: subjectMeta.papers.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPaper(p),
								className: `rounded-lg py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${paper === p ? "bg-white dark:bg-zinc-950 text-violet-700 dark:text-violet-300 shadow-xs" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"}`,
								children: p === "1st Paper" ? bn ? "১ম পত্র" : "1st Paper" : bn ? "২য় পত্র" : "2nd Paper"
							}, p))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: subjectMeta.papers.length > 1 ? "sm:col-span-6" : "sm:col-span-9",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1",
							children: subjectMeta.papers.length > 1 ? bn ? "৩. অধ্যায় নির্বাচন করুন" : "3. Choose Chapter" : bn ? "২. অধ্যায় নির্বাচন করুন" : "2. Choose Chapter"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: chapterId,
							onChange: (e) => setChapterId(e.target.value),
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500",
							children: chaptersForSelection.map((ch) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: ch.id,
								children: bn ? `অধ্যায় ${ch.number}: ${ch.nameBn}` : `Ch ${ch.number}: ${ch.name}`
							}, ch.id))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-12 gap-3 pt-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1",
							children: bn ? "MCQ সংখ্যা" : "MCQ Count"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-6 gap-1",
							children: QUESTION_COUNTS.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCount(n),
								className: `rounded-lg border py-1.5 text-xs font-bold transition-colors cursor-pointer ${count === n ? "border-violet-600 bg-violet-600 text-white" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-violet-400"}`,
								children: n
							}, n))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center justify-between text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3 text-violet-500" }), bn ? "সময় (মিনিট)" : "Time (min)"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setTimed((v) => !v),
								className: "text-[10px] font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer",
								children: timed ? bn ? "অফ করুন" : "Turn off" : bn ? "চালু করুন" : "Enable"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 1,
								max: 90,
								disabled: !timed,
								value: durationMinutes,
								onChange: (e) => {
									setAutoTimerSynced(false);
									const v = Math.min(90, Math.max(1, Number(e.target.value) || 1));
									setDurationMinutes(v);
								},
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-900 dark:text-zinc-100 disabled:opacity-45 focus:outline-none focus:ring-2 focus:ring-violet-500"
							}), !autoTimerSynced && timed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setAutoTimerSynced(true);
									setDurationMinutes(count);
								},
								title: bn ? "অটো (১ মিনিট/প্রশ্ন)" : "Reset to 1 min/MCQ",
								className: "shrink-0 rounded-lg border border-zinc-200 dark:border-zinc-800 p-1.5 text-zinc-500 hover:text-violet-600 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1",
							children: bn ? "কঠিনতার স্তর" : "Difficulty"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: difficulty,
							onChange: (e) => setDifficulty(e.target.value),
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "easy",
									children: bn ? "সহজ (Core)" : "Easy (Core)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "board",
									children: bn ? "বোর্ড স্ট্যান্ডার্ড" : "Board Standard"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "admission",
									children: bn ? "ভর্তি পরীক্ষা" : "Admission Hard"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1",
							children: bn ? "প্রশ্নের উৎস ও ভাষা" : "Source & Language"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: sourceMode,
								onChange: (e) => setSourceMode(e.target.value),
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-1.5 text-[11px] font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "ai",
										children: bn ? "AI নতুন" : "AI Fresh"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "mixed",
										children: bn ? "মিক্সড" : "Mixed"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "saved",
										children: bn ? `সেভ (${savedMatchingQuestions.length})` : `Saved (${savedMatchingQuestions.length})`
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: quizLang,
								onChange: (e) => setQuizLang(e.target.value),
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-1.5 text-[11px] font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "bn",
										children: "বাংলা"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "en",
										children: "English"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "bi",
										children: "Bilingual"
									})
								]
							})]
						})]
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl border border-rose-300/70 dark:border-rose-900/70 bg-rose-50/80 dark:bg-rose-950/30 px-3 py-2 text-xs text-rose-700 dark:text-rose-300",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400",
					children: recentExams.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-zinc-600 dark:text-zinc-300",
						children: bn ? "সাম্প্রতিক:" : "Recent:"
					}), recentExams.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: loading,
						onClick: () => void handleLaunchExam(r),
						className: "rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 px-2 py-0.5 text-[10px] font-medium text-zinc-700 dark:text-zinc-300 hover:border-violet-400 hover:text-violet-600 cursor-pointer truncate max-w-[165px]",
						children: [
							r.label,
							" (",
							r.count,
							"Q)"
						]
					}, r.key))] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? `ডিফল্ট সময়: ${timed ? `${durationMinutes} মিনিট` : "আনটাইমড"} • ${count}টি প্রশ্ন` : `Exam setup: ${count} MCQs • ${timed ? `${durationMinutes} min timer` : "Untimed"}` })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: stopGeneration,
						className: "inline-flex items-center gap-1.5 rounded-xl border border-rose-400 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-600 dark:text-rose-300 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3 w-3 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "থামান" : "Cancel" })]
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: loading,
						onClick: () => void handleLaunchExam(),
						className: "btn-press inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-65 px-5 py-2 text-xs font-bold text-white shadow-sm cursor-pointer whitespace-nowrap",
						children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? `${count}টি AI MCQ তৈরি হচ্ছে...` : `Generating ${count} MCQs...` })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? sourceMode === "saved" ? "পরীক্ষা শুরু করুন" : `AI পরীক্ষা শুরু করুন (${count}টি)` : sourceMode === "saved" ? `Start ${count}Q Test` : `Start ${count}Q AI Exam` })] })
					})]
				})]
			})
		]
	});
}
// src/components/ChapterPracticeCenter.tsx
function downloadReportCardPdf(params) {
	const { studentName, college, groupLabel, report, latestDiagnostic } = params;
	const doc = new E({
		unit: "pt",
		format: "a4"
	});
	const pageW = doc.internal.pageSize.getWidth();
	let y = 48;
	doc.setFillColor(24, 24, 27);
	doc.rect(0, 0, pageW, 92, "F");
	doc.setTextColor(255, 255, 255);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(18);
	doc.text("HSC Ultimate OS — Chapter Readiness Report Card", 40, 42);
	doc.setFont("helvetica", "normal");
	doc.setFontSize(10);
	doc.setTextColor(212, 212, 216);
	const dateStr = new Date(report.generatedAt).toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
	doc.text(`Generated: ${dateStr}  |  Local Diagnostic Assessment`, 40, 62);
	y = 118;
	doc.setTextColor(24, 24, 27);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(11);
	doc.text("Student Profile", 40, y);
	y += 16;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(10);
	doc.text(`Name: ${studentName}`, 40, y);
	doc.text(`Group: ${groupLabel}`, 320, y);
	y += 15;
	doc.text(`College: ${college || "HSC Candidate"}`, 40, y);
	doc.text(`Overall Grade Band: ${report.gradeBand}`, 320, y);
	y += 24;
	doc.setDrawColor(228, 228, 231);
	doc.line(40, y, pageW - 40, y);
	y += 22;
	const kpis = [
		{
			label: "Readiness Score",
			val: `${report.readinessScorePct}%`
		},
		{
			label: "Overall Accuracy",
			val: report.overallAccuracyPct !== null ? `${report.overallAccuracyPct}%` : "—"
		},
		{
			label: "Chapters Practiced",
			val: `${report.practicedChapters} / ${report.totalChapters}`
		},
		{
			label: "Active Mistakes",
			val: String(report.activeMistakesCount)
		}
	];
	const colW = (pageW - 80) / 4;
	kpis.forEach((k, idx) => {
		const x = 40 + idx * colW;
		doc.setFont("helvetica", "normal");
		doc.setFontSize(8.5);
		doc.setTextColor(113, 113, 122);
		doc.text(k.label, x, y);
		doc.setFont("helvetica", "bold");
		doc.setFontSize(16);
		doc.setTextColor(24, 24, 27);
		doc.text(k.val, x, y + 18);
	});
	y += 42;
	doc.setFont("helvetica", "bold");
	doc.setFontSize(11);
	doc.text("Subject-Wise Summary", 40, y);
	y += 14;
	doc.setFillColor(244, 244, 245);
	doc.rect(40, y, pageW - 80, 20, "F");
	doc.setFontSize(9);
	doc.setTextColor(63, 63, 70);
	doc.text("Subject", 48, y + 13);
	doc.text("Chapters", 220, y + 13);
	doc.text("Attempted", 295, y + 13);
	doc.text("Accuracy", 375, y + 13);
	doc.text("Mistakes", 445, y + 13);
	doc.text("Status", 502, y + 13);
	y += 22;
	doc.setFont("helvetica", "normal");
	for (const s of report.subjectSummaries) {
		doc.setTextColor(24, 24, 27);
		doc.text(s.label, 48, y + 12);
		doc.text(`${s.practicedChapters}/${s.totalChapters}`, 220, y + 12);
		doc.text(String(s.attempts), 295, y + 12);
		doc.text(s.accuracyPct !== null ? `${s.accuracyPct}%` : "—", 375, y + 12);
		doc.text(String(s.activeMistakes), 445, y + 12);
		const statusText = s.status === "strong" ? "Strong" : s.status === "developing" ? "Developing" : s.status === "weak" ? "Weak" : "Pending";
		doc.text(statusText, 502, y + 12);
		doc.setDrawColor(228, 228, 231);
		doc.line(40, y + 18, pageW - 40, y + 18);
		y += 20;
	}
	y += 18;
	doc.setFont("helvetica", "bold");
	doc.setFontSize(11);
	doc.setTextColor(24, 24, 27);
	doc.text("Priority Chapters to Revise", 40, y);
	y += 16;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9.5);
	if (report.priorityWeakChapters.length === 0) {
		doc.setTextColor(113, 113, 122);
		doc.text("No weak chapters flagged yet. Complete chapter quizzes to populate diagnostics.", 40, y);
		y += 18;
	} else for (const row of report.priorityWeakChapters) {
		if (y > 760) {
			doc.addPage();
			y = 48;
		}
		doc.setTextColor(24, 24, 27);
		doc.text(`- ${row.meta.subjectLabel} (${row.meta.chapterNo}): ${row.meta.chapterName} — ${row.accuracyPct ?? 0}% (${row.activeMistakes} active mistake${row.activeMistakes === 1 ? "" : "s"})`, 48, y);
		y += 15;
	}
	y += 14;
	doc.setFont("helvetica", "bold");
	doc.setFontSize(11);
	doc.text("Mastered Chapters (>= 75% Accuracy)", 40, y);
	y += 16;
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9.5);
	if (report.masteredChapterRows.length === 0) {
		doc.setTextColor(113, 113, 122);
		doc.text("Keep practicing! Chapters scoring 75% or higher appear here.", 40, y);
		y += 18;
	} else for (const row of report.masteredChapterRows.slice(0, 10)) {
		if (y > 760) {
			doc.addPage();
			y = 48;
		}
		doc.setTextColor(24, 24, 27);
		doc.text(`- ${row.meta.subjectLabel} (${row.meta.chapterNo}): ${row.meta.chapterName} — ${row.accuracyPct ?? 0}%`, 48, y);
		y += 15;
	}
	if (latestDiagnostic && latestDiagnostic.breakdown.length > 0) {
		y += 14;
		if (y > 680) {
			doc.addPage();
			y = 48;
		}
		doc.setFont("helvetica", "bold");
		doc.setFontSize(11);
		doc.setTextColor(24, 24, 27);
		doc.text(`Latest Diagnostic Test: ${latestDiagnostic.title} (${latestDiagnostic.correct}/${latestDiagnostic.total}, ${latestDiagnostic.scorePct}%)`, 40, y);
		y += 15;
		doc.setFont("helvetica", "normal");
		doc.setFontSize(9.5);
		for (const row of latestDiagnostic.breakdown) {
			if (y > 760) {
				doc.addPage();
				y = 48;
			}
			doc.text(`- ${row.label}: ${row.correct}/${row.total} (${row.pct}%) — ${row.pct >= 75 ? "Strong" : row.pct >= 50 ? "Developing" : "Weak"}`, 48, y);
			y += 14;
		}
	}
	doc.setFontSize(8);
	doc.setTextColor(113, 113, 122);
	doc.text("Note: Practice readiness report generated from self-paced HSC practice sets inside HSC Ultimate OS. Not an official NCTB board transcript.", 40, 808);
	doc.save(`hsc-chapter-report-${new Date(report.generatedAt).toISOString().slice(0, 10)}.pdf`);
}
function ChapterPracticeCenter({ currentUser, appLang = "en", launchRequest }) {
	const bn = appLang === "bn";
	const sectionRef = (0, import_react.useRef)(null);
	const [activeTab, setActiveTab] = (0, import_react.useState)("practice");
	const [subjectFilter, setSubjectFilter] = (0, import_react.useState)("all");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [timedMode, setTimedMode] = (0, import_react.useState)(false);
	const [version, setVersion] = (0, import_react.useState)(0);
	const [session, setSession] = (0, import_react.useState)(null);
	const [confirmReset, setConfirmReset] = (0, import_react.useState)(false);
	const [exportNotice, setExportNotice] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const onUpdated = () => setVersion((v) => v + 1);
		window.addEventListener(CHAPTER_PRACTICE_UPDATED_EVENT, onUpdated);
		return () => window.removeEventListener(CHAPTER_PRACTICE_UPDATED_EVENT, onUpdated);
	}, []);
	const report = (0, import_react.useMemo)(() => {
		return buildChapterDiagnosticsReport(currentUser.id, HSC_CHAPTER_QUESTIONS);
	}, [currentUser.id, version]);
	const practiceState = (0, import_react.useMemo)(() => {
		return loadChapterPracticeState(currentUser.id);
	}, [currentUser.id, version]);
	const startQuiz = (0, import_react.useCallback)((params) => {
		if (params.questions.length === 0) return;
		const useTimed = params.timed ?? timedMode;
		const totalSeconds = params.questions.length * 45;
		setActiveTab("practice");
		setSession({
			id: `${Date.now().toString(36)}`,
			chapterId: params.chapterId,
			title: params.title,
			titleBn: params.titleBn,
			subjectId: params.subjectId,
			questions: params.questions,
			timed: useTimed,
			isDiagnostic: params.isDiagnostic,
			secondsLeft: totalSeconds,
			totalSeconds,
			answers: {},
			currentIndex: 0,
			submitted: false
		});
		sectionRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	}, [timedMode]);
	const launchDiagnosticTest = (0, import_react.useCallback)((scope) => {
		const pickBalanced = (perSubject) => {
			const picked = [];
			for (const subj of CHAPTER_SUBJECT_FILTERS) {
				const pool = HSC_CHAPTER_QUESTIONS.filter((q) => q.subjectId === subj.id);
				const offset = Math.floor(Date.now() / 1e3) % Math.max(1, pool.length);
				for (let i = 0; i < Math.min(perSubject, pool.length); i++) picked.push(pool[(offset + i * 2) % pool.length]);
			}
			return picked;
		};
		if (scope === "quick_7") {
			startQuiz({
				chapterId: "mixed-mistakes",
				title: "7-Question Diagnostic Baseline",
				titleBn: "৭ প্রশ্নের ডায়াগনস্টিক টেস্ট",
				subjectId: "mixed",
				questions: pickBalanced(1),
				timed: true,
				isDiagnostic: true
			});
			return;
		}
		if (scope === "full_14") {
			startQuiz({
				chapterId: "mixed-mistakes",
				title: "14-Question Full Diagnostic Test",
				titleBn: "১৪ প্রশ্নের পূর্ণ ডায়াগনস্টিক টেস্ট",
				subjectId: "mixed",
				questions: pickBalanced(2),
				timed: true,
				isDiagnostic: true
			});
			return;
		}
		const chosen = /* @__PURE__ */ new Map();
		const activeMistakeIds = Object.values(practiceState.mistakes).filter((m) => !m.masteredAt).sort((a, b) => b.wrongCount - a.wrongCount).map((m) => m.questionId);
		for (const id of activeMistakeIds) {
			const q = HSC_CHAPTER_QUESTIONS.find((item) => item.id === id);
			if (q && chosen.size < 10) chosen.set(q.id, q);
		}
		for (const row of report.priorityWeakChapters) {
			const qs = HSC_CHAPTER_QUESTIONS.filter((q) => q.chapterId === row.meta.id);
			for (const q of qs) if (chosen.size < 10) chosen.set(q.id, q);
		}
		if (chosen.size < 7) {
			for (const q of pickBalanced(1)) if (chosen.size < 7) chosen.set(q.id, q);
		}
		startQuiz({
			chapterId: "mixed-mistakes",
			title: "Weak-Topic Diagnostic Test",
			titleBn: "দুর্বল অধ্যায়ভিত্তিক ডায়াগনস্টিক টেস্ট",
			subjectId: "mixed",
			questions: Array.from(chosen.values()),
			timed: true,
			isDiagnostic: true
		});
	}, [
		practiceState.mistakes,
		report.priorityWeakChapters,
		startQuiz
	]);
	const launchChapter = (0, import_react.useCallback)((chapterId, onlyMistakes = false) => {
		const meta = HSC_CHAPTER_CATALOG.find((c) => c.id === chapterId);
		if (!meta) return;
		let qs = HSC_CHAPTER_QUESTIONS.filter((q) => q.chapterId === chapterId);
		if (onlyMistakes) {
			const mistakeSet = new Set(Object.values(practiceState.mistakes).filter((m) => !m.masteredAt && m.chapterId === chapterId).map((m) => m.questionId));
			const filtered = qs.filter((q) => mistakeSet.has(q.id));
			if (filtered.length > 0) qs = filtered;
		}
		startQuiz({
			chapterId: meta.id,
			title: `${meta.subjectLabel} · ${meta.chapterName}`,
			titleBn: `${meta.subjectLabelBn} · ${meta.chapterNameBn}`,
			subjectId: meta.subjectId,
			questions: qs
		});
	}, [practiceState.mistakes, startQuiz]);
	const lastLaunchTickRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		if (!launchRequest || launchRequest.tick === lastLaunchTickRef.current) return;
		lastLaunchTickRef.current = launchRequest.tick;
		if (launchRequest.mode === "focus_tab" && launchRequest.tab) {
			setSession(null);
			setActiveTab(launchRequest.tab);
			sectionRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
			return;
		}
		if (launchRequest.mode === "chapter" && launchRequest.chapterId) {
			launchChapter(launchRequest.chapterId, false);
			return;
		}
		if (launchRequest.mode === "mistakes") {
			const requestedIds = new Set(launchRequest.questionIds || []);
			const qs = HSC_CHAPTER_QUESTIONS.filter((q) => requestedIds.size > 0 ? requestedIds.has(q.id) : Boolean(practiceState.mistakes[q.id] && !practiceState.mistakes[q.id].masteredAt));
			if (qs.length > 0) startQuiz({
				chapterId: "mixed-mistakes",
				title: "Daily Mistake Review",
				titleBn: "দৈনিক ভুল প্রশ্ন রিভিশন",
				subjectId: "mixed",
				questions: qs,
				timed: false
			});
			else {
				setActiveTab("practice");
				sectionRef.current?.scrollIntoView({
					behavior: "smooth",
					block: "start"
				});
			}
		}
	}, [
		launchRequest,
		launchChapter,
		practiceState.mistakes,
		startQuiz
	]);
	const finishSession = (0, import_react.useCallback)((current) => {
		if (current.submitted) return;
		const correctCount = current.questions.reduce((sum, q) => sum + (current.answers[q.id] === q.correctIndex ? 1 : 0), 0);
		const accuracyPct = current.questions.length > 0 ? Math.round(correctCount / current.questions.length * 100) : 0;
		recordChapterSessionComplete(currentUser.id, {
			chapterId: current.chapterId,
			label: current.title,
			labelBn: current.titleBn,
			subjectId: current.subjectId,
			total: current.questions.length,
			correct: correctCount,
			accuracyPct
		});
		setSession((prev) => prev ? {
			...prev,
			submitted: true
		} : prev);
	}, [currentUser.id]);
	(0, import_react.useEffect)(() => {
		if (!session || !session.timed || session.submitted) return;
		if (session.secondsLeft <= 0) {
			finishSession(session);
			return;
		}
		const timer = window.setInterval(() => {
			setSession((prev) => {
				if (!prev || prev.submitted || !prev.timed) return prev;
				const next = Math.max(0, prev.secondsLeft - 1);
				return {
					...prev,
					secondsLeft: next
				};
			});
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [session, finishSession]);
	const handleSelectOption = (question, optionIdx) => {
		if (!session || session.submitted) return;
		if (typeof session.answers[question.id] === "number") return;
		const isCorrect = optionIdx === question.correctIndex;
		recordChapterAnswer(currentUser.id, question, isCorrect);
		setSession((prev) => prev ? {
			...prev,
			answers: {
				...prev.answers,
				[question.id]: optionIdx
			}
		} : prev);
	};
	const visibleChapterRows = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return report.chapterRows.filter((row) => {
			if (subjectFilter !== "all" && row.meta.subjectId !== subjectFilter) return false;
			if (!q) return true;
			return `${row.meta.subjectLabel} ${row.meta.subjectLabelBn} ${row.meta.chapterNo} ${row.meta.chapterName} ${row.meta.chapterNameBn} ${row.meta.paper}`.toLowerCase().includes(q);
		});
	}, [
		report.chapterRows,
		subjectFilter,
		searchQuery
	]);
	const formatTimer = (sec) => {
		const m = Math.floor(sec / 60);
		const s = sec % 60;
		return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
	};
	const currentQuestion = session ? session.questions[session.currentIndex] : null;
	const currentSelected = currentQuestion && session ? session.answers[currentQuestion.id] : void 0;
	const currentAnswered = typeof currentSelected === "number";
	const currentFormulaLinks = (0, import_react.useMemo)(() => {
		if (!currentQuestion) return [];
		return findRelatedFormulas({
			subject: currentQuestion.subjectLabel,
			question: `${currentQuestion.question} ${currentQuestion.formulaHint || ""}`,
			explanation: currentQuestion.explanation,
			limit: 2
		});
	}, [currentQuestion]);
	const currentResourceLinks = (0, import_react.useMemo)(() => {
		if (!currentQuestion) return [];
		return findRelatedResources({
			subject: currentQuestion.subjectLabel,
			question: `${currentQuestion.chapterName} ${currentQuestion.question}`,
			limit: 1
		});
	}, [currentQuestion]);
	const sessionScore = (0, import_react.useMemo)(() => {
		if (!session) return {
			answered: 0,
			correct: 0,
			wrongIds: [],
			pct: 0,
			subjectBreakdown: []
		};
		let answered = 0;
		let correct = 0;
		const wrongIds = [];
		const bySubj = /* @__PURE__ */ new Map();
		for (const q of session.questions) {
			const picked = session.answers[q.id];
			const existing = bySubj.get(q.subjectId) || {
				subjectId: q.subjectId,
				label: q.subjectLabel,
				labelBn: q.subjectLabelBn,
				total: 0,
				correct: 0,
				pct: 0
			};
			existing.total += 1;
			if (typeof picked === "number") {
				answered += 1;
				if (picked === q.correctIndex) {
					correct += 1;
					existing.correct += 1;
				} else wrongIds.push(q.id);
			} else if (session.submitted) wrongIds.push(q.id);
			bySubj.set(q.subjectId, existing);
		}
		const subjectBreakdown = Array.from(bySubj.values()).map((s) => ({
			...s,
			pct: s.total > 0 ? Math.round(s.correct / s.total * 100) : 0
		})).sort((a, b) => a.pct - b.pct);
		const pct = session.questions.length > 0 ? Math.round(correct / session.questions.length * 100) : 0;
		return {
			answered,
			correct,
			wrongIds,
			pct,
			subjectBreakdown
		};
	}, [session]);
	const reportDateLabel = new Date(report.generatedAt).toLocaleDateString(bn ? "bn-BD" : "en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: sectionRef,
		id: "chapter-practice-center",
		className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-5 scroll-mt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "print:hidden flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-zinc-200/80 dark:border-zinc-800 pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-zinc-500 dark:text-zinc-400",
						children: tLabel(appLang, `Science, ICT, Bangla & English · ${report.totalChapters} chapters · ${HSC_CHAPTER_QUESTIONS.length} curated MCQs`, `বিজ্ঞান, ICT, বাংলা ও ইংরেজি · ${report.totalChapters}টি অধ্যায় · ${HSC_CHAPTER_QUESTIONS.length}টি বাছাইকৃত MCQ`)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50",
						children: tLabel(appLang, "Chapter-Wise Practice & Report Card", "অধ্যায়ভিত্তিক অনুশীলন ও রিপোর্ট কার্ড")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "tablist",
					"aria-label": tLabel(appLang, "Chapter Practice views", "অধ্যায় অনুশীলন মেনু"),
					className: "inline-flex items-center gap-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 p-1 self-start lg:self-auto",
					children: [
						{
							id: "practice",
							en: "Practice",
							bn: "অনুশীলন",
							icon: BookOpen
						},
						{
							id: "diagnostics",
							en: "Diagnostics",
							bn: "দুর্বল অধ্যায়",
							icon: FileChartColumn
						},
						{
							id: "report",
							en: "Report Card",
							bn: "রিপোর্ট কার্ড",
							icon: Printer
						}
					].map((tab) => {
						const Icon = tab.icon;
						const active = activeTab === tab.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							role: "tab",
							type: "button",
							"aria-selected": active,
							onClick: () => {
								setActiveTab(tab.id);
								if (tab.id !== "practice") setSession(null);
							},
							className: `inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${active ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-sm" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, tab.en, tab.bn) })]
						}, tab.id);
					})
				})]
			}),
			activeTab === "practice" && !session && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "print:hidden space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomChapterMcqBuilder, {
						appLang,
						onStartExam: (payload) => {
							setSession({
								id: `custom_${Date.now()}`,
								chapterId: payload.chapterId,
								title: payload.title,
								titleBn: payload.titleBn,
								subjectId: payload.subjectId,
								questions: payload.questions,
								timed: payload.timed,
								isDiagnostic: false,
								secondsLeft: payload.totalSeconds,
								totalSeconds: payload.totalSeconds,
								answers: {},
								currentIndex: 0,
								submitted: false
							});
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 md:flex-row md:items-center md:justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-zinc-950 dark:text-zinc-50",
								children: tLabel(appLang, "Weak-Topic Diagnostic Test (Instant Scoring + PDF Report)", "দুর্বল অধ্যায় শনাক্তকরণ ডায়াগনস্টিক টেস্ট (তাৎক্ষণিক স্কোর ও PDF)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500 dark:text-zinc-400",
								children: tLabel(appLang, "Test yourself across all 7 core subjects or target your weakest chapters, then export a PDF report card.", "৭টি মূল বিষয়ে দ্রুত নিজেকে যাচাই করুন বা দুর্বল অধ্যায়গুলোর উপর পরীক্ষা দিয়ে সরাসরি PDF রিপোর্ট ডাউনলোড করুন।")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => launchDiagnosticTest("weak_targeted"),
									className: "btn-press inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Target Weak Topics", "দুর্বল অধ্যায় টেস্ট") })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => launchDiagnosticTest("quick_7"),
									className: "inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 hover:border-violet-400 text-zinc-800 dark:text-zinc-200 px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "7Q Quick Check", "৭ প্রশ্নের কুইক") })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => launchDiagnosticTest("full_14"),
									className: "inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 hover:border-violet-400 text-zinc-800 dark:text-zinc-200 px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "14Q Full Test", "১৪ প্রশ্নের পূর্ণ") })
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSubjectFilter("all"),
								className: `rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${subjectFilter === "all" ? "bg-violet-600 text-white" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800"}`,
								children: tLabel(appLang, "All Subjects", "সব বিষয়")
							}), CHAPTER_SUBJECT_FILTERS.map((subj) => {
								const active = subjectFilter === subj.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSubjectFilter(subj.id),
									className: `rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${active ? "bg-violet-600 text-white" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800"}`,
									children: tLabel(appLang, subj.label, subj.labelBn)
								}, subj.id);
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setTimedMode((v) => !v),
								className: `inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${timedMode ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: timedMode ? tLabel(appLang, "Timed: 45s/Q", "টাইমড: ৪৫সে/প্রশ্ন") : tLabel(appLang, "Untimed Practice", "সাধারণ অনুশীলন") })]
							}), report.activeMistakesCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const mistakeIds = new Set(Object.values(practiceState.mistakes).filter((m) => !m.masteredAt).map((m) => m.questionId));
									const qs = HSC_CHAPTER_QUESTIONS.filter((q) => mistakeIds.has(q.id));
									startQuiz({
										chapterId: "mixed-mistakes",
										title: "All Active Mistakes",
										titleBn: "সকল ভুল প্রশ্ন রিভিশন",
										subjectId: "mixed",
										questions: qs,
										timed: false
									});
								},
								className: "inline-flex items-center gap-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums",
									children: tLabel(appLang, `Retry Mistakes (${report.activeMistakesCount})`, `ভুলগুলো আবার (${report.activeMistakesCount})`)
								})]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative max-w-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								placeholder: tLabel(appLang, "Search chapters by voice or text (e.g. Vector, pH, HTML)...", "মাইকে বলে বা লিখে অধ্যায় খুঁজুন (যেমন: ভেক্টর, সন্ধি, HTML)..."),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-9 pr-24 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:border-violet-500 focus:outline-none"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1",
								children: [searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSearchQuery(""),
									"aria-label": tLabel(appLang, "Clear chapter search", "সার্চ মুছুন"),
									className: "flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceSearchButton, {
									appLang,
									showLangChip: true,
									onTranscript: (txt) => setSearchQuery(txt)
								})]
							})
						]
					}),
					visibleChapterRows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl bg-zinc-50 dark:bg-zinc-900/60 p-6 text-center text-xs text-zinc-500",
						children: tLabel(appLang, "No chapters match your search. Clear the filter to see all chapters.", "এই নামে কোনো অধ্যায় পাওয়া যায়নি। ফিল্টার মুছে সব অধ্যায় দেখুন।")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 md:grid-cols-2 xl:grid-cols-3",
						children: visibleChapterRows.map((row) => {
							const statusMeta = getStatusLabel(row.status, bn);
							const barColor = row.status === "strong" ? "bg-emerald-500" : row.status === "developing" ? "bg-amber-500" : row.status === "weak" ? "bg-rose-500" : "bg-zinc-300 dark:bg-zinc-700";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "flex flex-col justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-4 transition-colors hover:border-violet-400/70",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "truncate",
												children: [
													tLabel(appLang, row.meta.subjectLabel, row.meta.subjectLabelBn),
													" ·",
													" ",
													row.meta.paper,
													" · ",
													row.meta.chapterNo
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `font-semibold whitespace-nowrap shrink-0 ${statusMeta.toneClass}`,
												children: statusMeta.text
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 leading-snug",
											children: tLabel(appLang, row.meta.chapterName, row.meta.chapterNameBn)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums",
											children: [
												row.totalQuestions,
												" ",
												bn ? "টি MCQ" : "MCQs",
												row.attempts > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													" · ",
													row.accuracyPct,
													"% ",
													bn ? "নির্ভুলতা" : "accuracy",
													" (",
													row.correct,
													"/",
													row.attempts,
													")"
												] }),
												row.activeMistakes > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-rose-600 dark:text-rose-400 font-medium",
													children: [
														" · ",
														row.activeMistakes,
														" ",
														bn ? "টি ভুল বাকি" : "to fix"
													]
												})
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-1.5 w-full rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `h-full rounded-full transition-all duration-300 ${barColor}`,
											style: { width: `${row.accuracyPct ?? 0}%` }
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => launchChapter(row.meta.id, false),
											className: "btn-press flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:opacity-90 px-3 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.attempts > 0 ? tLabel(appLang, "Practice Again", "আবার অনুশীলন") : tLabel(appLang, "Start Chapter", "শুরু করুন") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3.5 w-3.5" })]
										}), row.activeMistakes > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => launchChapter(row.meta.id, true),
											className: "inline-flex items-center justify-center rounded-lg border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/30 px-2.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer",
											children: tLabel(appLang, "Weak Only", "শুধু ভুল")
										})]
									})]
								})]
							}, row.meta.id);
						})
					})
				]
			}),
			activeTab === "practice" && session && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "print:hidden space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setSession(null),
								className: "inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Back to Chapters", "অধ্যায় তালিকায় ফিরুন") })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-1 font-display text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50 truncate",
								children: tLabel(appLang, session.title, session.titleBn)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 text-xs font-mono tabular-nums shrink-0",
							children: [session.timed && !session.submitted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `inline-flex items-center gap-1 font-bold ${session.secondsLeft <= 20 ? "text-rose-600 dark:text-rose-400" : "text-zinc-700 dark:text-zinc-200"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-3.5 w-3.5" }), formatTimer(session.secondsLeft)]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-zinc-500 dark:text-zinc-400",
								children: [
									sessionScore.answered,
									"/",
									session.questions.length,
									" ",
									bn ? "উত্তর" : "answered"
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-violet-600 transition-all duration-300",
							style: { width: `${session.submitted ? 100 : Math.round((session.currentIndex + 1) / session.questions.length * 100)}%` }
						})
					}),
					!session.submitted && currentQuestion ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									bn ? `প্রশ্ন ${session.currentIndex + 1} / ${session.questions.length}` : `Question ${session.currentIndex + 1} of ${session.questions.length}`,
									" · ",
									currentQuestion.difficulty
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, currentQuestion.subjectLabel, currentQuestion.subjectLabelBn) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 sm:p-5 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm sm:text-base font-semibold text-zinc-950 dark:text-zinc-50 leading-relaxed",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
											text: bn ? currentQuestion.questionBn : currentQuestion.question,
											compact: true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid gap-2.5 sm:grid-cols-2",
										children: (bn ? currentQuestion.optionsBn : currentQuestion.options).map((opt, idx) => {
											const isCorrect = idx === currentQuestion.correctIndex;
											const isPicked = currentSelected === idx;
											let cls = "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-400 text-zinc-900 dark:text-zinc-100";
											if (currentAnswered) {
												if (isCorrect) cls = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-900 dark:text-emerald-100 font-semibold";
												else if (isPicked) cls = "border-rose-500 bg-rose-50 dark:bg-rose-950/35 text-rose-900 dark:text-rose-100";
												else cls = "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 opacity-65 text-zinc-600 dark:text-zinc-400";
											}
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: currentAnswered,
												onClick: () => handleSelectOption(currentQuestion, idx),
												className: `flex items-start gap-2.5 rounded-xl border p-3.5 text-left text-xs sm:text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono text-xs font-bold shrink-0 mt-0.5",
														children: [String.fromCharCode(65 + idx), "."]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "min-w-0 flex-1",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
															text: opt,
															compact: true
														})
													}),
													currentAnswered && isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" }),
													currentAnswered && isPicked && !isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" })
												]
											}, `${currentQuestion.id}_opt_${idx}`);
										})
									}),
									currentAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center gap-2 text-xs font-bold",
												children: currentSelected === currentQuestion.correctIndex ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-600 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-emerald-700 dark:text-emerald-300",
													children: tLabel(appLang, "Correct answer", "সঠিক উত্তর")
												})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4 text-rose-600 dark:text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-rose-700 dark:text-rose-300",
													children: tLabel(appLang, "Added to your Daily Review Queue for revision", "রিভিশনের জন্য আপনার দৈনিক তালিকায় যুক্ত করা হয়েছে")
												})] })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
													text: bn ? currentQuestion.explanationBn : currentQuestion.explanation,
													compact: true
												})
											}),
											(currentFormulaLinks.length > 0 || currentResourceLinks.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-200/80 dark:border-zinc-800",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] font-medium text-zinc-500",
														children: tLabel(appLang, "Revise linked concept:", "সংশ্লিষ্ট সূত্র ও নোট:")
													}),
													currentFormulaLinks.map((fl) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => navigateToFormula(fl.title),
														className: "inline-flex items-center gap-1.5 rounded-lg border border-violet-300 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/40 px-2.5 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/50 whitespace-nowrap cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn && fl.banglaTitle ? fl.banglaTitle : fl.title })]
													}, fl.id)),
													currentResourceLinks.map((rl) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => navigateToResourceSection(rl.kind),
														className: "inline-flex items-center gap-1.5 rounded-lg border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 px-2.5 py-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/50 whitespace-nowrap cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rl.title })]
													}, rl.id))
												]
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: session.currentIndex === 0,
									onClick: () => setSession((prev) => prev ? {
										...prev,
										currentIndex: Math.max(0, prev.currentIndex - 1)
									} : prev),
									className: "inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 disabled:opacity-40 whitespace-nowrap cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Previous", "পূর্ববর্তী") })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-2",
									children: session.currentIndex < session.questions.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSession((prev) => prev ? {
											...prev,
											currentIndex: Math.min(prev.questions.length - 1, prev.currentIndex + 1)
										} : prev),
										className: "inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Next", "পরবর্তী") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => finishSession(session),
										className: "inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Finish & Update Report", "শেষ করুন ও রিপোর্ট দেখুন") })]
									})
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-5 sm:p-6 space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "mx-auto h-9 w-9 text-amber-500" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium text-zinc-500 dark:text-zinc-400",
										children: session.isDiagnostic ? tLabel(appLang, "Instant Diagnostic Score", "তাৎক্ষণিক ডায়াগনস্টিক ফলাফল") : tLabel(appLang, "Instant Chapter Score", "তাৎক্ষণিক অধ্যায় স্কোর")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-4xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50",
										children: [sessionScore.pct, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium text-zinc-600 dark:text-zinc-300 tabular-nums",
										children: bn ? `${session.questions.length}টি প্রশ্নের মধ্যে ${sessionScore.correct}টি সঠিক` : `You scored ${sessionScore.correct} out of ${session.questions.length} correct`
									})
								]
							}),
							sessionScore.subjectBreakdown.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mx-auto max-w-2xl space-y-2 border-t border-zinc-200 dark:border-zinc-800 pt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-zinc-700 dark:text-zinc-300",
									children: tLabel(appLang, "Subject-Wise Diagnostic Breakdown", "বিষয়ভিত্তিক ফলাফল বিশ্লেষণ")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-2 sm:grid-cols-2",
									children: sessionScore.subjectBreakdown.map((item) => {
										const statusText = item.pct >= 75 ? tLabel(appLang, "Strong", "শক্তিশালী") : item.pct >= 50 ? tLabel(appLang, "Developing", "অনুশীলন দরকার") : tLabel(appLang, "Weak", "দুর্বল");
										const tone = item.pct >= 75 ? "text-emerald-700 dark:text-emerald-400" : item.pct >= 50 ? "text-amber-700 dark:text-amber-400" : "text-rose-700 dark:text-rose-400";
										const bar = item.pct >= 75 ? "bg-emerald-500" : item.pct >= 50 ? "bg-amber-500" : "bg-rose-500";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-zinc-900 dark:text-zinc-100",
													children: tLabel(appLang, item.label, item.labelBn)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "tabular-nums font-mono text-zinc-600 dark:text-zinc-300",
													children: [
														item.correct,
														"/",
														item.total,
														" (",
														item.pct,
														"%) ·",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `font-sans font-semibold ${tone}`,
															children: statusText
														})
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `h-full rounded-full ${bar}`,
													style: { width: `${item.pct}%` }
												})
											})]
										}, item.subjectId);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-center gap-2.5 pt-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											downloadReportCardPdf({
												studentName: currentUser.full_name || currentUser.nickname || currentUser.email,
												college: currentUser.college_name || "",
												groupLabel: currentUser.hsc_batch ? `${currentUser.section || "Science"} · ${currentUser.hsc_batch}` : currentUser.section || "Science",
												report,
												bn,
												latestDiagnostic: {
													title: session.title,
													scorePct: sessionScore.pct,
													correct: sessionScore.correct,
													total: session.questions.length,
													breakdown: sessionScore.subjectBreakdown
												}
											});
											setExportNotice(tLabel(appLang, "PDF report card exported.", "PDF রিপোর্ট কার্ড ডাউনলোড হয়েছে।"));
										},
										className: "btn-press inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:opacity-90 px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Export PDF Report Card", "PDF রিপোর্ট কার্ড ডাউনলোড") })]
									}),
									sessionScore.wrongIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											const retryQs = session.questions.filter((q) => sessionScore.wrongIds.includes(q.id));
											startQuiz({
												chapterId: session.chapterId,
												title: `Retry Wrong · ${session.title}`,
												titleBn: `ভুল প্রশ্ন আবার · ${session.titleBn}`,
												subjectId: session.subjectId,
												questions: retryQs,
												timed: false
											});
										},
										className: "inline-flex items-center gap-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, `Retry Wrong (${sessionScore.wrongIds.length})`, `ভুলগুলো আবার (${sessionScore.wrongIds.length})`) })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setSession(null);
											setActiveTab("diagnostics");
										},
										className: "inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileChartColumn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "View Diagnostics", "দুর্বল অধ্যায় দেখুন") })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSession(null),
										className: "inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 whitespace-nowrap cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "All Chapters", "সব অধ্যায়") })
									})
								]
							}),
							exportNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-xs font-medium text-emerald-700 dark:text-emerald-400",
								children: exportNotice
							})
						]
					})
				]
			}),
			activeTab === "diagnostics" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "print:hidden space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-zinc-950 dark:text-zinc-50",
								children: tLabel(appLang, "Run a Fresh Diagnostic Test", "নতুন ডায়াগনস্টিক টেস্ট দিন")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500 dark:text-zinc-400",
								children: tLabel(appLang, "Instant scoring updates every subject bar and your downloadable PDF report card.", "তাৎক্ষণিক স্কোরের সাথে সাথে প্রতিটি বিষয়ের গ্রাফ ও PDF রিপোর্ট কার্ড আপডেট হবে।")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => launchDiagnosticTest("weak_targeted"),
									className: "btn-press inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Target Weak Topics", "দুর্বল অধ্যায় টেস্ট") })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => launchDiagnosticTest("quick_7"),
									className: "inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "7Q Baseline", "৭ প্রশ্নের টেস্ট") })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										downloadReportCardPdf({
											studentName: currentUser.full_name || currentUser.nickname || currentUser.email,
											college: currentUser.college_name || "",
											groupLabel: currentUser.hsc_batch ? `${currentUser.section || "Science"} · ${currentUser.hsc_batch}` : currentUser.section || "Science",
											report,
											bn
										});
										setExportNotice(tLabel(appLang, "PDF report card downloaded.", "PDF রিপোর্ট কার্ড ডাউনলোড হয়েছে।"));
									},
									className: "inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Export PDF", "PDF ডাউনলোড") })]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500 dark:text-zinc-400",
										children: tLabel(appLang, "Readiness Score", "প্রস্তুতি স্কোর")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50",
										children: [report.readinessScorePct, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] text-zinc-500",
										children: tLabel(appLang, `Grade band: ${report.gradeBand}`, `গ্রেড: ${report.gradeBand}`)
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500 dark:text-zinc-400",
										children: tLabel(appLang, "Chapters Mastered", "দক্ষ অধ্যায়")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400",
										children: [
											report.masteredChapters,
											"/",
											report.totalChapters
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] text-zinc-500 tabular-nums",
										children: tLabel(appLang, `${report.practicedChapters} practiced`, `${report.practicedChapters}টি অনুশীলন করা`)
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500 dark:text-zinc-400",
										children: tLabel(appLang, "Active Mistakes", "অসংশোধিত ভুল")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-mono text-2xl font-bold tabular-nums text-rose-700 dark:text-rose-400",
										children: report.activeMistakesCount
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] text-zinc-500",
										children: tLabel(appLang, "Auto-queued for review", "স্বয়ংক্রিয় রিভিশন তালিকায়")
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500 dark:text-zinc-400",
										children: tLabel(appLang, "Weakest Subject", "সবচেয়ে দুর্বল বিষয়")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-display text-lg font-bold text-amber-700 dark:text-amber-300 truncate",
										children: report.weakestSubject ? tLabel(appLang, report.weakestSubject.label, report.weakestSubject.labelBn) : "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] text-zinc-500 tabular-nums",
										children: report.weakestSubject && report.weakestSubject.accuracyPct !== null ? `${report.weakestSubject.accuracyPct}% ${bn ? "নির্ভুলতা" : "accuracy"}` : tLabel(appLang, "Practice to detect", "অনুশীলন করলে দেখাবে")
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
							children: tLabel(appLang, "Subject-Wise Accuracy Breakdown", "বিষয়ভিত্তিক নির্ভুলতার চিত্র")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-3 md:grid-cols-2",
							children: report.subjectSummaries.map((subj) => {
								const st = getStatusLabel(subj.status, bn);
								const barCls = subj.status === "strong" ? "bg-emerald-500" : subj.status === "developing" ? "bg-amber-500" : subj.status === "weak" ? "bg-rose-500" : "bg-zinc-300 dark:bg-zinc-700";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-zinc-900 dark:text-zinc-100",
												children: tLabel(appLang, subj.label, subj.labelBn)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "tabular-nums text-zinc-500 dark:text-zinc-400",
												children: [
													subj.accuracyPct !== null ? `${subj.accuracyPct}%` : "—",
													" ·",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `font-semibold ${st.toneClass}`,
														children: st.text
													})
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `h-full rounded-full transition-all duration-300 ${barCls}`,
												style: { width: `${subj.accuracyPct ?? 0}%` }
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-zinc-500 tabular-nums",
											children: [
												subj.practicedChapters,
												"/",
												subj.totalChapters,
												" ",
												bn ? "অধ্যায় অনুশীলিত" : "chapters practiced",
												" ·",
												" ",
												subj.attempts,
												" ",
												bn ? "উত্তর" : "attempts",
												" · ",
												subj.activeMistakes,
												" ",
												bn ? "ভুল বাকি" : "mistakes open"
											]
										})
									]
								}, subj.subjectId);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
								children: tLabel(appLang, "Priority Revision List (Weakest First)", "অগ্রাধিকার রিভিশন তালিকা (দুর্বল আগে)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveTab("report"),
								className: "text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap cursor-pointer",
								children: tLabel(appLang, "Open Printable Report Card", "প্রিন্টযোগ্য রিপোর্ট কার্ড দেখুন")
							})]
						}), report.priorityWeakChapters.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-5 text-xs text-zinc-500",
							children: tLabel(appLang, "No weak chapters flagged yet. Complete a chapter quiz in the Practice tab to generate your personalized weak-topic plan.", "এখনো কোনো দুর্বল অধ্যায় শনাক্ত হয়নি। অনুশীলন ট্যাব থেকে একটি অধ্যায় কুইজ শেষ করুন।")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-zinc-200 dark:divide-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-800",
							children: report.priorityWeakChapters.map((row) => {
								const st = getStatusLabel(row.status, bn);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold text-zinc-950 dark:text-zinc-50",
											children: [
												tLabel(appLang, row.meta.subjectLabel, row.meta.subjectLabelBn),
												" ·",
												" ",
												row.meta.chapterNo,
												": ",
												tLabel(appLang, row.meta.chapterName, row.meta.chapterNameBn)
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-0.5 text-[11px] text-zinc-500 tabular-nums",
											children: [
												row.accuracyPct ?? 0,
												"% ",
												bn ? "নির্ভুলতা" : "accuracy",
												" ·",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `font-semibold ${st.toneClass}`,
													children: st.text
												}),
												" ·",
												" ",
												row.activeMistakes,
												" ",
												bn ? "টি ভুল প্রশ্ন" : "active mistake(s)"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [row.meta.formulaQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => navigateToFormula(row.meta.formulaQuery),
											className: "inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-700 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-400 whitespace-nowrap cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3 w-3 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Formula", "সূত্র") })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => launchChapter(row.meta.id, row.activeMistakes > 0),
											className: "inline-flex items-center gap-1 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap cursor-pointer",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Revise Now", "এখনই রিভিশন") })
										})]
									})]
								}, row.meta.id);
							})
						})]
					})
				]
			}),
			activeTab === "report" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "print:hidden flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => window.print(),
									className: "btn-press inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:opacity-90 px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Print Report Card", "প্রিন্ট রিপোর্ট কার্ড") })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										downloadReportCardPdf({
											studentName: currentUser.full_name || currentUser.nickname || currentUser.email,
											college: currentUser.college_name || "",
											groupLabel: currentUser.hsc_batch ? `${currentUser.section || "Science"} · ${currentUser.hsc_batch}` : currentUser.section || "Science",
											report,
											bn
										});
										setExportNotice(tLabel(appLang, "PDF report card downloaded.", "PDF রিপোর্ট কার্ড ডাউনলোড হয়েছে।"));
									},
									className: "btn-press inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Download PDF", "PDF ডাউনলোড") })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										exportChapterPracticeJson(currentUser.id);
										setExportNotice(tLabel(appLang, "Chapter diagnostic backup exported (.json).", "অধ্যায়ভিত্তিক ব্যাকআপ (.json) ডাউনলোড হয়েছে।"));
									},
									className: "inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-400 whitespace-nowrap cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Export JSON", "JSON ব্যাকআপ") })
								})
							]
						}), !confirmReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirmReset(true),
							className: "text-xs text-zinc-500 hover:text-rose-600 dark:hover:text-rose-400 whitespace-nowrap cursor-pointer",
							children: tLabel(appLang, "Reset Stats", "পরিসংখ্যান রিসেট")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-rose-600 dark:text-rose-400 font-medium",
									children: tLabel(appLang, "Clear all chapter stats?", "সব অধ্যায় স্কোর মুছে ফেলবেন?")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										resetChapterPracticeData(currentUser.id);
										setConfirmReset(false);
										setExportNotice(tLabel(appLang, "Chapter practice stats reset.", "পরিসংখ্যান রিসেট হয়েছে।"));
									},
									className: "rounded-md bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer",
									children: tLabel(appLang, "Confirm", "নিশ্চিত")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setConfirmReset(false),
									className: "rounded-md border border-zinc-300 dark:border-zinc-700 px-2.5 py-1 text-[11px] cursor-pointer",
									children: tLabel(appLang, "Cancel", "বাতিল")
								})
							]
						})]
					}),
					exportNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "print:hidden text-xs text-emerald-700 dark:text-emerald-400 font-medium",
						children: exportNotice
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hsc-report-printable rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-5 sm:p-8 space-y-6 text-zinc-900 dark:text-zinc-100",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-zinc-300 dark:border-zinc-700 pb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-zinc-500 dark:text-zinc-400",
										children: "HSC Ultimate OS"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-0.5 font-display text-xl sm:text-2xl font-bold tracking-tight",
										children: tLabel(appLang, "Chapter Readiness Report Card", "অধ্যায়ভিত্তিক প্রস্তুতি রিপোর্ট কার্ড")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs text-zinc-500 dark:text-zinc-400",
										children: [
											tLabel(appLang, "Report Date", "তারিখ"),
											": ",
											reportDateLabel
										]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:text-right text-xs space-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-bold text-sm",
											children: currentUser.full_name || currentUser.nickname || currentUser.email
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-zinc-600 dark:text-zinc-400",
											children: currentUser.college_name || (bn ? "এইচএসসি পরীক্ষার্থী" : "HSC Candidate")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-zinc-500 dark:text-zinc-400",
											children: [currentUser.section || "Science", currentUser.hsc_batch ? ` · ${currentUser.hsc_batch}` : ""]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500",
										children: tLabel(appLang, "Readiness", "প্রস্তুতি")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-2xl font-bold tabular-nums",
										children: [report.readinessScorePct, "%"]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500",
										children: tLabel(appLang, "Accuracy", "নির্ভুলতা")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-2xl font-bold tabular-nums",
										children: report.overallAccuracyPct !== null ? `${report.overallAccuracyPct}%` : "—"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500",
										children: tLabel(appLang, "Grade Band", "গ্রেড ব্যান্ড")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-2xl font-bold",
										children: report.gradeBand
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500",
										children: tLabel(appLang, "Chapters Done", "অধ্যায় সম্পন্ন")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-2xl font-bold tabular-nums",
										children: [
											report.practicedChapters,
											"/",
											report.totalChapters
										]
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-sm font-bold",
									children: tLabel(appLang, "Subject Summary", "বিষয়ভিত্তিক ফলাফল")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-xs text-left border-collapse",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-b border-zinc-300 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 pr-3 font-semibold",
													children: tLabel(appLang, "Subject", "বিষয়")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-2 font-semibold tabular-nums",
													children: tLabel(appLang, "Chapters", "অধ্যায়")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-2 font-semibold tabular-nums",
													children: tLabel(appLang, "Attempts", "উত্তর")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-2 font-semibold tabular-nums",
													children: tLabel(appLang, "Accuracy", "নির্ভুলতা")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-2 font-semibold tabular-nums",
													children: tLabel(appLang, "Mistakes", "ভুল")
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 pl-2 font-semibold text-right",
													children: tLabel(appLang, "Status", "অবস্থা")
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "divide-y divide-zinc-200 dark:divide-zinc-800",
											children: report.subjectSummaries.map((s) => {
												const st = getStatusLabel(s.status, bn);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2 pr-3 font-medium",
														children: tLabel(appLang, s.label, s.labelBn)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2 px-2 font-mono tabular-nums",
														children: [
															s.practicedChapters,
															"/",
															s.totalChapters
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2 px-2 font-mono tabular-nums",
														children: s.attempts
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2 px-2 font-mono tabular-nums font-semibold",
														children: s.accuracyPct !== null ? `${s.accuracyPct}%` : "—"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2 px-2 font-mono tabular-nums",
														children: s.activeMistakes
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: `py-2 pl-2 text-right font-semibold ${st.toneClass}`,
														children: st.text
													})
												] }, s.subjectId);
											})
										})]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-5 sm:grid-cols-2 border-t border-zinc-200 dark:border-zinc-800 pt-5 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-display text-sm font-bold text-rose-700 dark:text-rose-400",
										children: tLabel(appLang, "Needs Immediate Revision", "জরুরি রিভিশন প্রয়োজন")
									}), report.priorityWeakChapters.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-zinc-500",
										children: tLabel(appLang, "No weak chapters recorded yet.", "এখনো কোনো দুর্বল অধ্যায় নেই।")
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-1.5",
										children: report.priorityWeakChapters.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "tabular-nums",
											children: [
												tLabel(appLang, r.meta.subjectLabel, r.meta.subjectLabelBn),
												" (",
												r.meta.chapterNo,
												"):",
												" ",
												tLabel(appLang, r.meta.chapterName, r.meta.chapterNameBn),
												" —",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold",
													children: [r.accuracyPct ?? 0, "%"]
												})
											]
										}, r.meta.id))
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-display text-sm font-bold text-emerald-700 dark:text-emerald-400",
										children: tLabel(appLang, "Mastered Chapters (>= 75%)", "দক্ষ অধ্যায় (>= ৭৫%)")
									}), report.masteredChapterRows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-zinc-500",
										children: tLabel(appLang, "Score 75% or above in any chapter quiz to unlock it here.", "যেকোনো অধ্যায়ে ৭৫% বা তার বেশি পেলে এখানে দেখাবে।")
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-1.5",
										children: report.masteredChapterRows.slice(0, 8).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "tabular-nums",
											children: [
												tLabel(appLang, r.meta.subjectLabel, r.meta.subjectLabelBn),
												" (",
												r.meta.chapterNo,
												"):",
												" ",
												tLabel(appLang, r.meta.chapterName, r.meta.chapterNameBn),
												" —",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold",
													children: [r.accuracyPct ?? 0, "%"]
												})
											]
										}, r.meta.id))
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500 border-t border-zinc-200 dark:border-zinc-800 pt-3",
								children: tLabel(appLang, "Practice readiness summary generated locally on this device from HSC Ultimate OS chapter quizzes. Not an official NCTB education board transcript.", "এই রিপোর্ট কার্ডটি HSC Ultimate OS-এর অধ্যায়ভিত্তিক অনুশীলনের ভিত্তিতে আপনার ডিভাইসে তৈরি করা হয়েছে। এটি কোনো সরকারি বোর্ড সনদ নয়।")
							})
						]
					})
				]
			})
		]
	});
}
// src/components/DailyReviewQueueCard.tsx
function DailyReviewQueueCard({ currentUser, appLang = "en", onStartMistakeReview, onOpenChapterPractice, onOpenFormulas }) {
	const [version, setVersion] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const onUpdated = () => setVersion((v) => v + 1);
		const onStorage = (e) => {
			if (!e.key || e.key.includes("hsc_os_chapter_practice_v1") || e.key.includes("hsc_os_formula_vault_summary")) setVersion((v) => v + 1);
		};
		window.addEventListener(CHAPTER_PRACTICE_UPDATED_EVENT, onUpdated);
		window.addEventListener("storage", onStorage);
		return () => {
			window.removeEventListener(CHAPTER_PRACTICE_UPDATED_EVENT, onUpdated);
			window.removeEventListener("storage", onStorage);
		};
	}, []);
	const queue = (0, import_react.useMemo)(() => {
		return buildDailyReviewQueue({
			userId: currentUser.id,
			limit: 6
		});
	}, [currentUser.id, version]);
	const progressPct = queue.items.length > 0 ? Math.round(queue.completedTodayCount / queue.items.length * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "print:hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium text-zinc-500 dark:text-zinc-400 tabular-nums",
					children: tLabel(appLang, `Daily Review Queue · ${queue.overdueMistakeIds.length} mistake(s) due · ${queue.savedFormulaCount} saved formula(s)`, `দৈনিক রিভিশন তালিকা · ${queue.overdueMistakeIds.length}টি ভুল প্রশ্ন · ${queue.savedFormulaCount}টি সংরক্ষিত সূত্র`)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50",
					children: tLabel(appLang, "Today's Smart Revision Mix", "আজকের স্মার্ট রিভিশন পরিকল্পনা")
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 shrink-0",
				children: [
					queue.items.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-mono font-semibold tabular-nums text-zinc-700 dark:text-zinc-300",
						children: [
							queue.completedTodayCount,
							"/",
							queue.items.length,
							" (",
							progressPct,
							"%)"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setVersion((v) => v + 1),
						"aria-label": tLabel(appLang, "Refresh daily queue", "তালিকা রিফ্রেশ করুন"),
						className: "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5" })
					}),
					queue.overdueMistakeIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onStartMistakeReview(queue.overdueMistakeIds.slice(0, 8)),
						className: "btn-press inline-flex items-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-3.5 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Review Mistakes", "ভুল রিভিশন") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
					})
				]
			})]
		}), queue.items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl",
				children: tLabel(appLang, "Your daily queue builds itself automatically. Complete a chapter quiz or bookmark formulas in the Formula Vault, and we will surface your toughest items here every day.", "আপনার দৈনিক রিভিশন তালিকা স্বয়ংক্রিয়ভাবে তৈরি হবে। একটি অধ্যায়ভিত্তিক কুইজ দিন অথবা সূত্র ভাণ্ডারে সূত্র বুকমার্ক করুন—কঠিন প্রশ্ন ও সূত্র প্রতিদিন এখানে চলে আসবে।")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onOpenChapterPractice,
					className: "inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3.5 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Start Chapter Quiz", "অধ্যায় কুইজ শুরু") })]
				}), onOpenFormulas && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onOpenFormulas,
					className: "inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-400 whitespace-nowrap cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3.5 w-3.5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Open Formula Vault", "সূত্র ভাণ্ডার") })]
				})]
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `h-full rounded-full transition-all duration-300 ${progressPct === 100 ? "bg-emerald-500" : "bg-violet-600"}`,
					style: { width: `${progressPct}%` }
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-2 md:grid-cols-2",
				children: queue.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => toggleDailyQueueItemDone(currentUser.id, item.id),
							"aria-label": item.completedToday ? tLabel(appLang, "Mark pending", "অসম্পূর্ণ করুন") : tLabel(appLang, "Mark reviewed", "সম্পন্ন করুন"),
							className: "mt-0.5 text-violet-600 dark:text-violet-400 shrink-0 cursor-pointer",
							children: item.completedToday ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-4.5 w-4.5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-medium text-zinc-500 dark:text-zinc-400 truncate",
									children: [item.kind === "mistake_mcq" ? tLabel(appLang, `Mistake MCQ · ${item.subjectLabel}`, `ভুল MCQ · ${item.subjectLabel}`) : tLabel(appLang, `Saved Formula · ${item.subjectLabel}`, `সংরক্ষিত সূত্র · ${item.subjectLabel}`), item.wrongCount && item.wrongCount > 1 ? ` · ${item.wrongCount}x` : ""]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `text-xs font-semibold truncate ${item.completedToday ? "line-through text-zinc-400" : "text-zinc-950 dark:text-zinc-50"}`,
									children: tLabel(appLang, item.title, item.titleBn)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400 truncate",
									children: tLabel(appLang, item.subtitle, item.subtitleBn)
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								if (item.kind === "saved_formula" && item.formulaQuery) navigateToFormula(item.formulaQuery);
								else if (item.questionId) onStartMistakeReview([item.questionId]);
							},
							className: "self-center rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 hover:border-violet-400 px-2.5 py-1 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 whitespace-nowrap shrink-0 cursor-pointer",
							children: item.kind === "saved_formula" ? tLabel(appLang, "Open", "খুলুন") : tLabel(appLang, "Retry", "আবার")
						})
					]
				}, item.id))
			})]
		})]
	});
}
// src/components/DailyCountdownStudyPlanCard.tsx
function getTodayKey() {
	try {
		return new Intl.DateTimeFormat("en-CA", {
			timeZone: "Asia/Dhaka",
			year: "numeric",
			month: "2-digit",
			day: "2-digit"
		}).format(/* @__PURE__ */ new Date());
	} catch {
		return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	}
}
function DailyCountdownStudyPlanCard({ currentUser, appLang, streaks, onLaunchAction }) {
	const bn = appLang === "bn";
	const todayKey = getTodayKey();
	const storageKey = `hsc_os_daily_plan_done_${currentUser.id}_${todayKey}`;
	const [doneIds, setDoneIds] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem(storageKey);
			if (raw) {
				const arr = JSON.parse(raw);
				if (Array.isArray(arr)) return new Set(arr);
			}
		} catch {}
		return /* @__PURE__ */ new Set();
	});
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(storageKey, JSON.stringify(Array.from(doneIds)));
		} catch {}
	}, [doneIds, storageKey]);
	const myStreak = (0, import_react.useMemo)(() => streaks.find((s) => s.uid === currentUser.id) || null, [streaks, currentUser.id]);
	const examName = myStreak?.target_exam_name || "HSC Board Exam 2027";
	const examDate = myStreak?.target_exam_date || "2027-06-30";
	const daysLeft = (0, import_react.useMemo)(() => {
		const targetMs = Date.parse(`${examDate}T09:00:00+06:00`);
		return Math.max(0, Math.ceil(((Number.isFinite(targetMs) ? targetMs : Date.parse("2027-06-30T09:00:00+06:00")) - Date.now()) / 864e5));
	}, [examDate]);
	const phase = (0, import_react.useMemo)(() => {
		if (daysLeft <= 45) return {
			labelEn: "Final Sprint Mode",
			labelBn: "চূড়ান্ত প্রস্তুতি পর্ব",
			focusEn: "Timed model tests & weak-chapter repair",
			focusBn: "টাইমড মডেল টেস্ট ও দুর্বল অধ্যায় পুনরালোচনা",
			badgeClass: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30"
		};
		if (daysLeft <= 120) return {
			labelEn: "Board Mastery Phase",
			labelBn: "বোর্ড মাস্টারি পর্ব",
			focusEn: "Daily CQ writing + timed chapter MCQs",
			focusBn: "প্রতিদিন CQ অনুশীলন ও টাইমড অধ্যায় MCQ",
			badgeClass: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30"
		};
		return {
			labelEn: "Core Concept Build",
			labelBn: "মৌলিক ধারণা গঠন পর্ব",
			focusEn: "Steady chapter completion + formula fluency",
			focusBn: "নিয়মিত অধ্যায় শেষ করা ও সূত্র আয়ত্ত করা",
			badgeClass: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
		};
	}, [daysLeft]);
	const weakestChapter = (0, import_react.useMemo)(() => {
		try {
			return buildChapterDiagnosticsReport(currentUser.id).priorityWeakChapters[0] || null;
		} catch {
			return null;
		}
	}, [currentUser.id]);
	const missions = (0, import_react.useMemo)(() => [
		{
			id: "m-mcq",
			titleEn: weakestChapter ? `10Q AI MCQ: ${weakestChapter.meta.chapterName}` : "10Q Custom Chapter AI MCQ Test",
			titleBn: weakestChapter ? `১০ প্রশ্নের AI MCQ: ${weakestChapter.meta.chapterNameBn}` : "১০ প্রশ্নের অধ্যায়ভিত্তিক AI MCQ টেস্ট",
			metaEn: weakestChapter ? `${weakestChapter.meta.subjectLabel} · Priority weak topic` : "Timed 10 min · Instant scoring",
			metaBn: weakestChapter ? `${weakestChapter.meta.subjectLabelBn} · দুর্বল অধ্যায় অগ্রাধিকার` : "১০ মিনিট টাইমড · তাৎক্ষণিক স্কোর",
			minutes: 10,
			action: "mcq"
		},
		{
			id: "m-cq",
			titleEn: "1 Creative CQ (ক–ঘ) with AI Marking",
			titleBn: "১টি সৃজনশীল CQ (ক–ঘ) ও AI মার্কিং",
			metaEn: "Practice board stem & check /10 rubric",
			metaBn: "উদ্দীপক সমাধান করে ১০ নম্বরের মূল্যায়ন নিন",
			minutes: 20,
			action: "cq"
		},
		{
			id: "m-writing",
			titleEn: "Bangla / English Writing Check",
			titleBn: "বাংলা বা ইংরেজি রাইটিং চেক",
			metaEn: "Draft 1 paragraph & review live fixes",
			metaBn: "১টি অনুচ্ছেদ/রচনা লিখে লাইভ সংশোধন দেখুন",
			minutes: 15,
			action: "writing"
		},
		{
			id: "m-formulas",
			titleEn: "Quick Formula Vault Revision",
			titleBn: "দ্রুত সূত্র ভল্ট রিভিশন",
			metaEn: "Review 3 derivations or voice-generate 1",
			metaBn: "৩টি সূত্রের প্রমাণ দেখুন বা ভয়েসে ১টি তৈরি করুন",
			minutes: 10,
			action: "formulas"
		}
	], [weakestChapter]);
	const completedCount = missions.filter((m) => doneIds.has(m.id)).length;
	const pct = Math.round(completedCount / missions.length * 100);
	const totalMin = missions.reduce((sum, m) => sum + m.minutes, 0);
	const toggleDone = (id) => {
		setDoneIds((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-3.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-4 w-4 text-violet-600 dark:text-violet-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Auto Daily Study Plan (Synced to Exam Countdown)", "অটো দৈনিক পড়াশোনার রুটিন (পরীক্ষার কাউন্টডাউনের সাথে সিঙ্কড)") })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${phase.badgeClass}`,
							children: bn ? phase.labelBn : phase.labelEn
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-zinc-500 dark:text-zinc-400",
						children: bn ? `${examName}-এর বাকি ${daysLeft} দিন • আজকের লক্ষ্য: ${totalMin} মিনিট • ${phase.focusBn}` : `${daysLeft} days left until ${examName} • Today's target: ${totalMin} min • ${phase.focusEn}`
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-900 dark:text-zinc-100",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-3.5 w-3.5 text-amber-500" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							completedCount,
							"/",
							missions.length
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[10px] font-medium text-zinc-500",
							children: [
								"(",
								pct,
								"%)"
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full rounded-full bg-gradient-to-r from-violet-500 to-emerald-500 transition-all duration-500 ease-out",
					style: { width: `${pct}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",
				children: missions.map((m) => {
					const done = doneIds.has(m.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `flex flex-col justify-between gap-2.5 rounded-xl border p-3 transition-colors ${done ? "border-emerald-500/40 bg-emerald-50/40 dark:bg-emerald-950/15" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => toggleDone(m.id),
							className: "flex items-start gap-2 text-left cursor-pointer",
							children: [done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-500 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-4 w-4 text-zinc-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `text-xs font-semibold leading-snug ${done ? "line-through text-zinc-500 dark:text-zinc-400" : "text-zinc-900 dark:text-zinc-100"}`,
									children: bn ? m.titleBn : m.titleEn
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-zinc-500 dark:text-zinc-400",
									children: [
										bn ? m.metaBn : m.metaEn,
										" · ",
										m.minutes,
										" ",
										bn ? "মিনিট" : "min"
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onLaunchAction(m.action),
							className: "self-end inline-flex items-center gap-1 text-[11px] font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "শুরু করুন" : "Open" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
						})]
					}, m.id);
				})
			})
		]
	});
}
// src/data/hscBoardCqArchive.ts
var HSC_BOARD_CQ_ARCHIVE = [
	{
		id: "bq-phy-proj-1",
		boardTag: "Dhaka Board Style · 2024",
		boardTagBn: "ঢাকা বোর্ড ধাঁচ · ২০২৪",
		subject: "Physics",
		subjectBn: "পদার্থবিজ্ঞান",
		paper: "1st Paper",
		chapterName: "Ch 3: Dynamics (Projectile)",
		chapterNameBn: "অধ্যায় ৩: গতিবিদ্যা (প্রাস)",
		stream: "Science",
		title: "Cricket Ball Six Clearance",
		titleBn: "ক্রিকেট বলের ছক্কা অতিক্রম যাচাই",
		stem: "A batsman strikes a cricket ball with an initial speed of $u = 30\\,\\text{m/s}$ at an angle of $\\theta = 30^\\circ$ above the horizontal toward a boundary fence located $75\\,\\text{m}$ away. Take $g = 9.8\\,\\text{m/s}^2$ and neglect air resistance.",
		stemBn: "একজন ব্যাটার একটি ক্রিকেট বলকে আনুভূমিকের সাথে $\\theta = 30^\\circ$ কোণে $u = 30\\,\\text{m/s}$ আদি বেগে আঘাত করলেন। সীমানা দড়ি (বাউন্ডারি) $75\\,\\text{m}$ দূরে অবস্থিত। বাতাসের বাধা নগণ্য এবং $g = 9.8\\,\\text{m/s}^2$।",
		partK: "What is a projectile?",
		partKBn: "প্রাস কাকে বলে?",
		partKh: "Why is the acceleration at the highest point of a projectile not zero?",
		partKhBn: "প্রাসের সর্বোচ্চ উচ্চতায় ত্বরণ শূন্য হয় না কেন?",
		partG: "Calculate the maximum height attained by the cricket ball.",
		partGBn: "বলটির সর্বোচ্চ উচ্চতা নির্ণয় করো।",
		partGh: "Will the hit clear the boundary fence for a six? Justify mathematically and suggest the optimal launch angle for maximum range.",
		partGhBn: "বলটি কি ছক্কা হবে (৭৫ মিটার অতিক্রম করবে)? গাণিতিকভাবে যাচাই করো এবং সর্বাধিক পাল্লার জন্য প্রয়োজনীয় কোণ উল্লেখ করো।",
		formulaHint: "H = u²sin²θ / (2g),  R = u²sin(2θ) / g",
		walkthroughSteps: [
			{
				label: "Step 1 (গ — Max Height)",
				labelBn: "ধাপ ১ (গ — সর্বোচ্চ উচ্চতা)",
				equation: "H = \\frac{u^2 \\sin^2\\theta}{2g} = \\frac{30^2 \\times (0.5)^2}{2 \\times 9.8} = 11.48\\,\\text{m}",
				note: "Substitute u = 30 m/s and sin 30° = 0.5.",
				noteBn: "u = 30 m/s এবং sin 30° = 0.5 বসাও।"
			},
			{
				label: "Step 2 (ঘ — Horizontal Range)",
				labelBn: "ধাপ ২ (ঘ — আনুভূমিক পাল্লা)",
				equation: "R = \\frac{u^2 \\sin(2\\theta)}{g} = \\frac{900 \\times \\sin 60^\\circ}{9.8} = 79.53\\,\\text{m}",
				note: "Since R = 79.53 m > 75 m, the ball clears the boundary fence.",
				noteBn: "যেহেতু R = 79.53 m > 75 m, তাই বলটি সীমানা অতিক্রম করে ছক্কা হবে।"
			},
			{
				label: "Step 3 (Optimal Angle)",
				labelBn: "ধাপ ৩ (সর্বাধিক পাল্লার কোণ)",
				equation: "R_{\\max} = \\frac{u^2}{g} = \\frac{900}{9.8} = 91.84\\,\\text{m}\\quad (\\theta = 45^\\circ)",
				note: "Range is maximized when sin(2θ) = 1, i.e., θ = 45°.",
				noteBn: "sin(2θ) = 1 হলে অর্থাৎ θ = 45° কোণে পাল্লা সর্বাধিক হয়।"
			}
		],
		keyAnswerG: "Maximum height H = 11.48 m.",
		keyAnswerGBn: "সর্বোচ্চ উচ্চতা H = 11.48 m।",
		keyAnswerGh: "Yes, R = 79.53 m > 75 m so it is a six. Optimal angle for max range is 45° (R_max = 91.84 m).",
		keyAnswerGhBn: "হ্যাঁ, R = 79.53 m > 75 m হওয়ায় এটি ছক্কা হবে। সর্বাধিক পাল্লার কোণ 45° (R_max = 91.84 m)।"
	},
	{
		id: "bq-phy-thermo-2",
		boardTag: "Rajshahi Board Style · 2024",
		boardTagBn: "রাজশাহী বোর্ড ধাঁচ · ২০২৪",
		subject: "Physics",
		subjectBn: "পদার্থবিজ্ঞান",
		paper: "2nd Paper",
		chapterName: "Ch 1: Thermodynamics",
		chapterNameBn: "অধ্যায় ১: তাপগতিবিদ্যা",
		stream: "Science",
		title: "Carnot Engine Efficiency Upgrade",
		titleBn: "কার্নো ইঞ্জিনের দক্ষতা বৃদ্ধি",
		stem: "A Carnot engine operates between a hot reservoir at $T_1 = 227^\\circ\\text{C}$ and a cold sink at $T_2 = 27^\\circ\\text{C}$. It absorbs $Q_1 = 1000\\,\\text{J}$ of heat per cycle from the source.",
		stemBn: "একটি কার্নো ইঞ্জিন $T_1 = 227^\\circ\\text{C}$ উৎস এবং $T_2 = 27^\\circ\\text{C}$ তাপগ্রাহকের মধ্যে কাজ করে এবং প্রতি চক্রে উৎস থেকে $Q_1 = 1000\\,\\text{J}$ তাপ গ্রহণ করে।",
		partK: "State the second law of thermodynamics (Kelvin-Planck statement).",
		partKBn: "তাপগতিবিদ্যার দ্বিতীয় সূত্রের কেলভিন-প্ল্যাঙ্ক বিবৃতি লিখো।",
		partKh: "Why can a practical heat engine never reach 100% efficiency?",
		partKhBn: "কোনো বাস্তব তাপ ইঞ্জিনের দক্ষতা কখনোই ১০০% হতে পারে না কেন?",
		partG: "Find the efficiency of the engine and the useful work done per cycle.",
		partGBn: "ইঞ্জিনটির দক্ষতা ও প্রতি চক্রে কৃতকাজ নির্ণয় করো।",
		partGh: "If the engineer wants to raise efficiency to 50% without changing the source temperature, by how many kelvin must the sink temperature be lowered?",
		partGhBn: "উৎসের তাপমাত্রা অপরিবর্তিত রেখে দক্ষতা ৫০% করতে হলে তাপগ্রাহকের তাপমাত্রা কত কেলভিন কমাতে হবে?",
		formulaHint: "η = (1 − T₂/T₁) × 100%,  W = η Q₁",
		walkthroughSteps: [
			{
				label: "Step 1 (Convert to Kelvin)",
				labelBn: "ধাপ ১ (কেলভিনে রূপান্তর)",
				equation: "T_1 = 227 + 273 = 500\\,\\text{K},\\quad T_2 = 27 + 273 = 300\\,\\text{K}",
				note: "Always convert Celsius to Kelvin before using Carnot equations.",
				noteBn: "কার্নো সমীকরণে অবশ্যই সেলসিয়াসকে কেলভিনে নিতে হবে।"
			},
			{
				label: "Step 2 (Efficiency & Work)",
				labelBn: "ধাপ ২ (দক্ষতা ও কৃতকাজ)",
				equation: "\\eta = 1 - \\frac{300}{500} = 0.40 = 40\\%,\\quad W = 0.40 \\times 1000 = 400\\,\\text{J}",
				note: "Multiply fractional efficiency by absorbed heat Q₁.",
				noteBn: "ভগ্নাংশ দক্ষতাকে গৃহীত তাপ Q₁ দিয়ে গুণ করো।"
			},
			{
				label: "Step 3 (Target Sink Temperature)",
				labelBn: "ধাপ ৩ (নতুন তাপগ্রাহক তাপমাত্রা)",
				equation: "0.50 = 1 - \\frac{T_2'}{500} \\implies T_2' = 250\\,\\text{K},\\quad \\Delta T = 50\\,\\text{K}",
				note: "Lower the cold sink by 50 K (from 300 K down to 250 K).",
				noteBn: "তাপগ্রাহকের তাপমাত্রা 50 K কমাতে হবে (300 K থেকে 250 K)।"
			}
		],
		keyAnswerG: "η = 40%, useful work W = 400 J per cycle.",
		keyAnswerGBn: "দক্ষতা η = 40%, প্রতি চক্রে কৃতকাজ W = 400 J।",
		keyAnswerGh: "Sink temperature must be lowered by 50 K (to 250 K).",
		keyAnswerGhBn: "তাপগ্রাহকের তাপমাত্রা 50 K কমিয়ে 250 K করতে হবে।"
	},
	{
		id: "bq-chem-buffer-1",
		boardTag: "Cumilla Board Style · 2024",
		boardTagBn: "কুমিল্লা বোর্ড ধাঁচ · ২০২৪",
		subject: "Chemistry",
		subjectBn: "রসায়ন",
		paper: "1st Paper",
		chapterName: "Ch 4: Chemical Changes (pH & Buffer)",
		chapterNameBn: "অধ্যায় ৪: রাসায়নিক পরিবর্তন (pH ও বাফার)",
		stream: "Science",
		title: "Acidic Buffer pH Calculation",
		titleBn: "অম্লীয় বাফার দ্রবণের pH নির্ণয়",
		stem: "A buffer solution is prepared by mixing $0.1\\,\\text{M}\\;\\text{CH}_3\\text{COOH}$ and $0.2\\,\\text{M}\\;\\text{CH}_3\\text{COONa}$ in equal volumes. Given $K_a(\\text{CH}_3\\text{COOH}) = 1.8 \\times 10^{-5}$.",
		stemBn: "সমআয়তনে $0.1\\,\\text{M}\\;\\text{CH}_3\\text{COOH}$ এবং $0.2\\,\\text{M}\\;\\text{CH}_3\\text{COONa}$ মিশ্রিত করে একটি বাফার দ্রবণ তৈরি করা হলো। দেওয়া আছে $K_a = 1.8 \\times 10^{-5}$।",
		partK: "What is a buffer solution?",
		partKBn: "বাফার দ্রবণ কাকে বলে?",
		partKh: "Why does human blood maintain a nearly constant pH around 7.4?",
		partKhBn: "মানব রক্তের pH প্রায় ৭.৪ স্থির থাকে কেন?",
		partG: "Calculate the pH of the prepared buffer solution.",
		partGBn: "প্রস্তুত বাফার দ্রবণের pH নির্ণয় করো।",
		partGh: "Explain qualitatively and mathematically what happens to the buffer ratio if equal concentrations of acid and salt are used instead.",
		partGhBn: "অম্ল ও লবণের ঘনমাত্রা সমান হলে দ্রবণের pH কী হবে তা গাণিতিকভাবে বিশ্লেষণ করো।",
		formulaHint: "pH = pKₐ + log([Salt]/[Acid])",
		walkthroughSteps: [{
			label: "Step 1 (Calculate pKₐ)",
			labelBn: "ধাপ ১ (pKₐ নির্ণয়)",
			equation: "pK_a = -\\log_{10}(1.8 \\times 10^{-5}) = 4.745",
			note: "Find the negative logarithm of the acid dissociation constant.",
			noteBn: "Kₐ এর ঋণাত্মক লগারিদম নির্ণয় করো।"
		}, {
			label: "Step 2 (Henderson-Hasselbalch)",
			labelBn: "ধাপ ২ (হেন্ডারসন-হ্যাসেলবাল্ক সমীকরণ)",
			equation: "pH = 4.745 + \\log_{10}\\left(\\frac{0.2}{0.1}\\right) = 4.745 + 0.301 = 5.046",
			note: "Equal volumes halve both concentrations, keeping the ratio [Salt]/[Acid] unchanged at 2.",
			noteBn: "সমআয়তন হওয়ায় উভয় ঘনমাত্রা অর্ধেক হলেও অনুপাত অপরিবর্তিত থাকে (২)।"
		}],
		keyAnswerG: "pH ≈ 5.05.",
		keyAnswerGBn: "বাফার দ্রবণের pH ≈ 5.05।",
		keyAnswerGh: "When [Salt] = [Acid], log(1) = 0 so pH = pKₐ = 4.745 (maximum buffer capacity).",
		keyAnswerGhBn: "[Salt] = [Acid] হলে log(1) = 0, তাই pH = pKₐ = 4.745 (সর্বোচ্চ বাফার ক্ষমতা)।"
	},
	{
		id: "bq-ict-logic-1",
		boardTag: "Chattogram Board Style · 2024",
		boardTagBn: "চট্টগ্রাম বোর্ড ধাঁচ · ২০২৪",
		subject: "ICT",
		subjectBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "Combined",
		chapterName: "Ch 3: Number Systems & Logic Gates",
		chapterNameBn: "অধ্যায় ৩: সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস",
		stream: "Common",
		title: "Boolean Simplification & Universal Gates",
		titleBn: "বুলিয়ান সরলীকরণ ও সার্বজনীন গেট",
		stem: "A digital alarm circuit fires output $Y = \\overline{A + B} + \\overline{A}\\cdot B$, where $A$ and $B$ represent door and window sensors.",
		stemBn: "একটি ডিজিটাল অ্যালার্ম সার্কিটের আউটপুট $Y = \\overline{A + B} + \\overline{A}\\cdot B$, যেখানে $A$ এবং $B$ দরজা ও জানালার সেন্সর নির্দেশ করে।",
		partK: "What is a universal logic gate?",
		partKBn: "সার্বজনীন লজিক গেট কাকে বলে?",
		partKh: "Why is 2’s complement preferred for binary subtraction in computers?",
		partKhBn: "কম্পিউটারে বিয়োগের ক্ষেত্রে ২-এর পরিপূরক ব্যবহার করা হয় কেন?",
		partG: "Simplify the Boolean expression for $Y$ using De Morgan’s theorem.",
		partGBn: "ডি মরগানের উপপাদ্য ব্যবহার করে $Y$ এর মান সরলীকরণ করো।",
		partGh: "Build the truth table of the simplified circuit and implement it using only NAND gates.",
		partGhBn: "সরলীকৃত সমীকরণের সত্যক সারণি তৈরি করো এবং শুধুমাত্র NAND গেট দিয়ে বাস্তবায়ন ব্যাখ্যা করো।",
		formulaHint: "De Morgan's Law: ¬(A + B) = ¬A · ¬B",
		walkthroughSteps: [{
			label: "Step 1 (Apply De Morgan)",
			labelBn: "ধাপ ১ (ডি মরগানের উপপাদ্য)",
			equation: "Y = \\overline{A}\\cdot\\overline{B} + \\overline{A}\\cdot B",
			note: "Split the NOR term using ¬(A + B) = ¬A · ¬B.",
			noteBn: "¬(A + B) = ¬A · ¬B প্রয়োগ করো।"
		}, {
			label: "Step 2 (Factor & Complement Law)",
			labelBn: "ধাপ ২ (কমন নিয়ে সরলীকরণ)",
			equation: "Y = \\overline{A}(\\overline{B} + B) = \\overline{A}\\cdot 1 = \\overline{A}",
			note: "Since ¬B + B = 1, the output depends only on sensor A (a single NOT gate)!",
			noteBn: "যেহেতু ¬B + B = 1, তাই আউটপুট শুধুমাত্র সেন্সর A-এর বিপরীত (NOT গেট)।"
		}],
		keyAnswerG: "Simplified output Y = ¬A (NOT A).",
		keyAnswerGBn: "সরলীকৃত আউটপুট Y = ¬A।",
		keyAnswerGh: "One 2-input NAND gate with both inputs tied to A gives ¬(A·A) = ¬A.",
		keyAnswerGhBn: "একটি NAND গেটের দুটি ইনপুটেই A যুক্ত করলে আউটপুট ¬(A·A) = ¬A পাওয়া যায়।"
	},
	{
		id: "bq-com-acct-1",
		boardTag: "Sylhet Board Style · 2024",
		boardTagBn: "সিলেট বোর্ড ধাঁচ · ২০২৪",
		subject: "Accounting",
		subjectBn: "হিসাববিজ্ঞান",
		paper: "2nd Paper",
		chapterName: "Ch 4: Ratio Analysis & Break-Even",
		chapterNameBn: "অধ্যায় ৪: অনুপাত বিশ্লেষণ ও সমচ্ছেদ বিন্দু",
		stream: "Commerce",
		title: "Break-Even Analysis for Small Factory",
		titleBn: "ক্ষুদ্র কারখানার সমচ্ছেদ বিন্দু বিশ্লেষণ",
		stem: "Meghna Textiles has Fixed Costs of $৳1,20,000$ per month. Selling price per unit is $৳200$ and variable cost per unit is $৳120$. Current monthly sales are $2,000$ units.",
		stemBn: "মেঘনা টেক্সটাইলের মাসিক স্থায়ী ব্যয় $৳১,২০,০০০$। প্রতি একক বিক্রয়মূল্য $৳২০০$ এবং পরিবর্তনশীল ব্যয় $৳১২০$। বর্তমান মাসিক বিক্রয় $২,০০০$ একক।",
		partK: "What is contribution margin per unit?",
		partKBn: "একক প্রতি অনুদান প্রান্ত কী?",
		partKh: "Why does fixed cost per unit fall as production volume rises?",
		partKhBn: "উৎপাদন বাড়লে একক প্রতি স্থায়ী ব্যয় কমে কেন?",
		partG: "Calculate the Break-Even Point in both units and taka.",
		partGBn: "সমচ্ছেদ বিন্দু (একক ও টাকায়) নির্ণয় করো।",
		partGh: "Find the margin of safety and evaluate the risk level of the factory at current sales.",
		partGhBn: "নিরাপত্তা প্রান্ত নির্ণয় করে বর্তমান বিক্রয় স্তরে প্রতিষ্ঠানটির ঝুঁকি মূল্যায়ন করো।",
		formulaHint: "BEP(units) = FC / (P − VC)",
		walkthroughSteps: [{
			label: "Step 1 (Contribution Margin)",
			labelBn: "ধাপ ১ (একক প্রতি অনুদান প্রান্ত)",
			equation: "CM = P - VC = 200 - 120 = 80\\,\\text{Tk/unit}",
			note: "Each unit contributes ৳80 toward fixed costs and profit.",
			noteBn: "প্রতিটি একক থেকে ৮০ টাকা স্থায়ী ব্যয় ও মুনাফায় অবদান রাখে।"
		}, {
			label: "Step 2 (BEP Units & Taka)",
			labelBn: "ধাপ ২ (সমচ্ছেদ একক ও টাকা)",
			equation: "BEP = \\frac{120000}{80} = 1500\\,\\text{units} = 1500 \\times 200 = ৳3,00,000",
			note: "The factory neither profits nor loses at 1,500 units.",
			noteBn: "১,৫০০ একক বিক্রয়ে লাভ বা ক্ষতি শূন্য হয়।"
		}],
		keyAnswerG: "BEP = 1,500 units (৳3,00,000).",
		keyAnswerGBn: "সমচ্ছেদ বিন্দু ১,৫০০ একক (৳৩,০০,০০০)।",
		keyAnswerGh: "Margin of Safety = 2,000 − 1,500 = 500 units (25% — healthy cushion above break-even).",
		keyAnswerGhBn: "নিরাপত্তা প্রান্ত = ৫০০ একক (২৫% — নিরাপদ অবস্থা)।"
	},
	{
		id: "bq-hum-econ-1",
		boardTag: "Dinajpur Board Style · 2024",
		boardTagBn: "দিনাজপুর বোর্ড ধাঁচ · ২০২৪",
		subject: "Economics",
		subjectBn: "অর্থনীতি",
		paper: "1st Paper",
		chapterName: "Ch 2: Elasticity of Demand",
		chapterNameBn: "অধ্যায় ২: চাহিদার স্থিতিস্থাপকতা",
		stream: "Humanities",
		title: "Price Elasticity of Rice & Policy",
		titleBn: "চালের দাম স্থিতিস্থাপকতা ও নীতি",
		stem: "When the price of a commodity rises from $৳50$ to $৳60$ per kg, the quantity demanded falls from $100\\,\\text{kg}$ to $90\\,\\text{kg}$.",
		stemBn: "একটি পণ্যের দাম কেজি প্রতি $৳৫০$ থেকে বেড়ে $৳৬০$ হওয়ায় চাহিদার পরিমাণ $১০০$ কেজি থেকে কমে $৯০$ কেজি হলো।",
		partK: "Define price elasticity of demand.",
		partKBn: "চাহিদার দাম স্থিতিস্থাপকতার সংজ্ঞা দাও।",
		partKh: "Why is the demand for daily necessities usually inelastic?",
		partKhBn: "নিত্যপ্রয়োজনীয় দ্রব্যের চাহিদা সাধারণত অস্থিতিস্থাপক হয় কেন?",
		partG: "Calculate the price elasticity of demand ($E_p$).",
		partGBn: "চাহিদার দাম স্থিতিস্থাপকতা ($E_p$) নির্ণয় করো।",
		partGh: "Interpret the nature of this commodity and advise how a price rise affects total revenue.",
		partGhBn: "পণ্যটির প্রকৃতি ব্যাখ্যা করো এবং দাম বাড়লে মোট আয়ের ওপর এর প্রভাব বিশ্লেষণ করো।",
		formulaHint: "Eₚ = (ΔQ / ΔP) × (P / Q)",
		walkthroughSteps: [{
			label: "Step 1 (Changes ΔP & ΔQ)",
			labelBn: "ধাপ ১ (পরিবর্তন নির্ণয়)",
			equation: "\\Delta P = 60 - 50 = 10,\\quad \\Delta Q = 90 - 100 = -10",
			note: "Take the absolute value when reporting elasticity magnitude.",
			noteBn: "স্থিতিস্থাপকতার পরম মান বিবেচনা করা হয়।"
		}, {
			label: "Step 2 (Compute Eₚ)",
			labelBn: "ধাপ ২ (Eₚ নির্ণয়)",
			equation: "|E_p| = \\left|\\frac{-10}{10}\\right| \\times \\frac{50}{100} = 0.5 < 1",
			note: "Since |Eₚ| = 0.5 < 1, demand is inelastic (essential good).",
			noteBn: "যেহেতু |Eₚ| = 0.5 < 1, তাই চাহিদা অস্থিতিস্থাপক (নিত্যপ্রয়োজনীয় পণ্য)।"
		}],
		keyAnswerG: "|Eₚ| = 0.5 (Inelastic demand).",
		keyAnswerGBn: "|Eₚ| = 0.5 (অস্থিতিস্থাপক চাহিদা)।",
		keyAnswerGh: "Total revenue rises from ৳5,000 to ৳5,400 because the product is inelastic.",
		keyAnswerGhBn: "মোট আয় ৳৫,০০০ থেকে বেড়ে ৳৫,৪০০ হয় কারণ চাহিদা অস্থিতিস্থাপক।"
	}
];
var COMMERCE_HUMANITIES_MCQ_BANK = [
	{
		id: "chm-acc-1",
		subject: "Accounting",
		subjectBn: "হিসাববিজ্ঞান",
		stream: "Commerce",
		chapter: "Ch 1: Accounting Equation",
		chapterBn: "অধ্যায় ১: হিসাব সমীকরণ",
		question: "If Total Assets = ৳5,00,000 and Owner’s Equity = ৳3,20,000, what are Total Liabilities?",
		questionBn: "মোট সম্পদ ৳৫,০০,০০০ এবং মালিকানা স্বত্ব ৳৩,২০,০০০ হলে মোট দায় কত?",
		options: [
			"৳1,80,000",
			"৳2,00,000",
			"৳8,20,000",
			"৳3,00,000"
		],
		optionsBn: [
			"৳১,৮০,০০০",
			"৳২,০০,০০০",
			"৳৮,২০,০০০",
			"৳৩,০০,০০০"
		],
		correctIndex: 0,
		explanation: "A = L + OE ⇒ L = 5,00,000 − 3,20,000 = ৳1,80,000.",
		explanationBn: "A = L + OE সূত্রানুযায়ী L = ৫,০০,০০০ − ৩,২০,০০০ = ৳১,৮০,০০০।"
	},
	{
		id: "chm-acc-2",
		subject: "Accounting",
		subjectBn: "হিসাববিজ্ঞান",
		stream: "Commerce",
		chapter: "Ch 4: Ratio Analysis",
		chapterBn: "অধ্যায় ৪: অনুপাত বিশ্লেষণ",
		question: "What is the ideal standard for the Current Ratio in HSC accounting?",
		questionBn: "চলতি অনুপাতের আদর্শ মান কত?",
		options: [
			"1 : 1",
			"2 : 1",
			"3 : 1",
			"0.5 : 1"
		],
		optionsBn: [
			"১ : ১",
			"২ : ১",
			"৩ : ১",
			"০.৫ : ১"
		],
		correctIndex: 1,
		explanation: "The benchmark current ratio is 2 : 1 (Quick ratio is 1 : 1).",
		explanationBn: "চলতি অনুপাতের আদর্শ মান ২ : ১ (ত্বরিত অনুপাত ১ : ১)।"
	},
	{
		id: "chm-fin-1",
		subject: "Finance & Banking",
		subjectBn: "ফিন্যান্স ও ব্যাংকিং",
		stream: "Commerce",
		chapter: "Ch 3: Time Value of Money",
		chapterBn: "অধ্যায় ৩: অর্থের সময়মূল্য",
		question: "By the Rule of 72, roughly how many years does money take to double at 12% compound interest?",
		questionBn: "বিধি-৭২ অনুযায়ী ১২% চক্রবৃদ্ধি সুদে কোনো টাকা দ্বিগুণ হতে কত বছর লাগবে?",
		options: [
			"4 years",
			"6 years",
			"8 years",
			"9 years"
		],
		optionsBn: [
			"৪ বছর",
			"৬ বছর",
			"৮ বছর",
			"৯ বছর"
		],
		correctIndex: 1,
		explanation: "Years ≈ 72 / r = 72 / 12 = 6 years.",
		explanationBn: "সময় ≈ ৭২ ÷ ১২ = ৬ বছর।"
	},
	{
		id: "chm-mgt-1",
		subject: "Business Management",
		subjectBn: "ব্যবসায় সংগঠন ও ব্যবস্থাপনা",
		stream: "Commerce",
		chapter: "Ch 1: Principles of Management",
		chapterBn: "অধ্যায় ১: ব্যবস্থাপনার নীতি",
		question: "Who proposed the 14 principles of modern administrative management?",
		questionBn: "ব্যবস্থাপনার ১৪টি নীতি কে প্রণয়ন করেন?",
		options: [
			"F. W. Taylor",
			"Henri Fayol",
			"Max Weber",
			"Peter Drucker"
		],
		optionsBn: [
			"এফ ডব্লিউ টেইলর",
			"হেনরি ফেয়ল",
			"ম্যাক্স ওয়েবার",
			"পিটার ড্রাকার"
		],
		correctIndex: 1,
		explanation: "Henri Fayol is the father of administrative management and gave the 14 principles.",
		explanationBn: "হেনরি ফেয়ল আধুনিক ব্যবস্থাপনার জনক ও ১৪টি নীতির প্রবক্তা।"
	},
	{
		id: "chm-eco-1",
		subject: "Economics",
		subjectBn: "অর্থনীতি",
		stream: "Humanities",
		chapter: "Ch 9: National Income",
		chapterBn: "অধ্যায় ৯: জাতীয় আয়",
		question: "Which formula gives GDP by the expenditure method?",
		questionBn: "ব্যয় পদ্ধতিতে GDP নির্ণয়ের সঠিক সমীকরণ কোনটি?",
		options: [
			"C + I + G + (X − M)",
			"C − I + G + X",
			"Y + S + T",
			"C + S + M"
		],
		optionsBn: [
			"C + I + G + (X − M)",
			"C − I + G + X",
			"Y + S + T",
			"C + S + M"
		],
		correctIndex: 0,
		explanation: "GDP = Consumption (C) + Investment (I) + Government Spending (G) + Net Exports (X − M).",
		explanationBn: "GDP = ভোগ + বিনিয়োগ + সরকারি ব্যয় + নিট রপ্তানি (X − M)।"
	},
	{
		id: "chm-civ-1",
		subject: "Civics & Good Governance",
		subjectBn: "পৌরনীতি ও সুশাসন",
		stream: "Humanities",
		chapter: "Ch 1: Introduction to Civics",
		chapterBn: "অধ্যায় ১: পৌরনীতি পরিচিতি",
		question: "The English word \"Civics\" derives from which Latin words?",
		questionBn: "ইংরেজি Civics শব্দটি কোন দুটি ল্যাটিন শব্দ থেকে এসেছে?",
		options: [
			"Polis & Politeia",
			"Civis & Civitas",
			"Demos & Kratos",
			"Rex & Lex"
		],
		optionsBn: [
			"Polis ও Politeia",
			"Civis ও Civitas",
			"Demos ও Kratos",
			"Rex ও Lex"
		],
		correctIndex: 1,
		explanation: "Civis means citizen and Civitas means city-state in Latin.",
		explanationBn: "ল্যাটিন Civis অর্থ নাগরিক এবং Civitas অর্থ নগররাষ্ট্র।"
	},
	{
		id: "chm-his-1",
		subject: "History",
		subjectBn: "ইতিহাস",
		stream: "Humanities",
		chapter: "Ch 2: Liberation War 1971",
		chapterBn: "অধ্যায় ২: মুক্তিযুদ্ধ ১৯৭১",
		question: "On which date was the Mujibnagar Government sworn in during 1971?",
		questionBn: "১৯৭১ সালে মুজিবনগর সরকার কত তারিখে শপথ গ্রহণ করে?",
		options: [
			"26 March 1971",
			"10 April 1971",
			"17 April 1971",
			"16 December 1971"
		],
		optionsBn: [
			"২৬ মার্চ ১৯৭১",
			"১০ এপ্রিল ১৯৭১",
			"১৭ এপ্রিল ১৯৭১",
			"১৬ ডিসেম্বর ১৯৭১"
		],
		correctIndex: 2,
		explanation: "Formed on 10 April 1971 and officially sworn in on 17 April 1971 at Baidyanathtala.",
		explanationBn: "১০ এপ্রিল ১৯৭১ গঠিত হয় এবং ১৭ এপ্রিল ১৯৭১ বৈদ্যনাথতলায় শপথ গ্রহণ করে।"
	},
	{
		id: "chm-log-1",
		subject: "Logic",
		subjectBn: "যুক্তিবিদ্যা",
		stream: "Humanities",
		chapter: "Ch 1: Nature of Logic",
		chapterBn: "অধ্যায় ১: যুক্তিবিদ্যার পরিচিতি",
		question: "Who is universally recognized as the father of classical logic?",
		questionBn: "যুক্তিবিদ্যার জনক হিসেবে কাকে অভিহিত করা হয়?",
		options: [
			"Socrates",
			"Plato",
			"Aristotle",
			"John Stuart Mill"
		],
		optionsBn: [
			"সক্রেটিস",
			"প্লেটো",
			"অ্যারিস্টটল",
			"জন স্টুয়ার্ট মিল"
		],
		correctIndex: 2,
		explanation: "Aristotle formalized syllogistic reasoning and founded classical logic.",
		explanationBn: "অ্যারিস্টটল প্রথম সহানুমান ও যুক্তিবিদ্যার নিয়মবদ্ধ ভিত্তি স্থাপন করেন।"
	}
];
// src/components/CreativeCqWritingLab.tsx
var CQ_SUBJECTS = [
	{
		id: "Physics",
		label: "Physics",
		labelBn: "পদার্থবিজ্ঞান",
		papers: ["1st Paper", "2nd Paper"]
	},
	{
		id: "Chemistry",
		label: "Chemistry",
		labelBn: "রসায়ন",
		papers: ["1st Paper", "2nd Paper"]
	},
	{
		id: "Higher Math",
		label: "Higher Math",
		labelBn: "উচ্চতর গণিত",
		papers: ["1st Paper", "2nd Paper"]
	},
	{
		id: "Biology",
		label: "Biology",
		labelBn: "জীববিজ্ঞান",
		papers: ["1st Paper", "2nd Paper"]
	},
	{
		id: "ICT",
		label: "ICT",
		labelBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		papers: ["Combined"]
	},
	{
		id: "Accounting",
		label: "Accounting",
		labelBn: "হিসাববিজ্ঞান",
		papers: ["1st Paper", "2nd Paper"]
	},
	{
		id: "Economics",
		label: "Economics",
		labelBn: "অর্থনীতি",
		papers: ["1st Paper", "2nd Paper"]
	},
	{
		id: "Bangla",
		label: "Bangla",
		labelBn: "বাংলা",
		papers: ["1st Paper", "2nd Paper"]
	}
];
var ENGLISH_WRITING_TYPES = [
	"Paragraph",
	"Composition / Essay",
	"Formal Letter / Application",
	"Email",
	"Report Writing",
	"Summary",
	"Dialogue"
];
var BANGLA_WRITING_TYPES = [
	"রচনা (Essay)",
	"প্রতিবেদন (Report)",
	"আবেদনপত্র (Application)",
	"ভাষণ (Speech)",
	"ভাবসম্প্রসারণ",
	"সারাংশ / সারমর্ম",
	"দিনলিপি / সংলাপ"
];
function CreativeCqWritingLab({ appLang, launchRequest }) {
	const bn = appLang === "bn";
	const [activeTab, setActiveTab] = (0, import_react.useState)("cq");
	const [cqSubject, setCqSubject] = (0, import_react.useState)("Physics");
	const [cqPaper, setCqPaper] = (0, import_react.useState)("1st Paper");
	const [cqChapter, setCqChapter] = (0, import_react.useState)("Dynamics & Projectile");
	const [cqDifficulty, setCqDifficulty] = (0, import_react.useState)("board");
	const [activeCq, setActiveCq] = (0, import_react.useState)(() => {
		const first = HSC_BOARD_CQ_ARCHIVE[0];
		return {
			id: first.id,
			subject: first.subject,
			paper: first.paper,
			chapterName: first.chapterName,
			boardTag: bn ? first.boardTagBn : first.boardTag,
			title: bn ? first.titleBn : first.title,
			stem: bn ? first.stemBn : first.stem,
			partK: bn ? first.partKBn : first.partK,
			partKh: bn ? first.partKhBn : first.partKh,
			partG: bn ? first.partGBn : first.partG,
			partGh: bn ? first.partGhBn : first.partGh,
			formulaHint: first.formulaHint,
			keyAnswerG: bn ? first.keyAnswerGBn : first.keyAnswerG,
			keyAnswerGh: bn ? first.keyAnswerGhBn : first.keyAnswerGh
		};
	});
	const [archiveMatchId, setArchiveMatchId] = (0, import_react.useState)(HSC_BOARD_CQ_ARCHIVE[0].id);
	const [showWalkthrough, setShowWalkthrough] = (0, import_react.useState)(false);
	const [ansK, setAnsK] = (0, import_react.useState)("");
	const [ansKh, setAnsKh] = (0, import_react.useState)("");
	const [ansG, setAnsG] = (0, import_react.useState)("");
	const [ansGh, setAnsGh] = (0, import_react.useState)("");
	const [cqGenLoading, setCqGenLoading] = (0, import_react.useState)(false);
	const [cqGradeLoading, setCqGradeLoading] = (0, import_react.useState)(false);
	const [cqError, setCqError] = (0, import_react.useState)("");
	const [cqGrade, setCqGrade] = (0, import_react.useState)(null);
	const cqAbortRef = (0, import_react.useRef)(null);
	const [writingLang, setWritingLang] = (0, import_react.useState)(bn ? "bn" : "en");
	const [writingType, setWritingType] = (0, import_react.useState)(bn ? BANGLA_WRITING_TYPES[0] : ENGLISH_WRITING_TYPES[0]);
	const [writingTopic, setWritingTopic] = (0, import_react.useState)("");
	const [writingDraft, setWritingDraft] = (0, import_react.useState)("");
	const [writingFeedback, setWritingFeedback] = (0, import_react.useState)("");
	const [writingLoading, setWritingLoading] = (0, import_react.useState)(false);
	const [writingError, setWritingError] = (0, import_react.useState)("");
	const writingAbortRef = (0, import_react.useRef)(null);
	const [streamFilter, setStreamFilter] = (0, import_react.useState)("All");
	const [mcqAnswers, setMcqAnswers] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		if (launchRequest?.tab) setActiveTab(launchRequest.tab);
	}, [launchRequest]);
	(0, import_react.useEffect)(() => {
		return () => {
			cqAbortRef.current?.abort();
			writingAbortRef.current?.abort();
		};
	}, []);
	const selectedSubjectMeta = (0, import_react.useMemo)(() => CQ_SUBJECTS.find((s) => s.id === cqSubject) || CQ_SUBJECTS[0], [cqSubject]);
	(0, import_react.useEffect)(() => {
		if (!selectedSubjectMeta.papers.includes(cqPaper)) setCqPaper(selectedSubjectMeta.papers[0]);
	}, [selectedSubjectMeta, cqPaper]);
	const activeArchiveItem = (0, import_react.useMemo)(() => HSC_BOARD_CQ_ARCHIVE.find((x) => x.id === archiveMatchId), [archiveMatchId]);
	const loadArchiveCq = (item) => {
		setArchiveMatchId(item.id);
		setActiveCq({
			id: item.id,
			subject: item.subject,
			paper: item.paper,
			chapterName: item.chapterName,
			boardTag: bn ? item.boardTagBn : item.boardTag,
			title: bn ? item.titleBn : item.title,
			stem: bn ? item.stemBn : item.stem,
			partK: bn ? item.partKBn : item.partK,
			partKh: bn ? item.partKhBn : item.partKh,
			partG: bn ? item.partGBn : item.partG,
			partGh: bn ? item.partGhBn : item.partGh,
			formulaHint: item.formulaHint,
			keyAnswerG: bn ? item.keyAnswerGBn : item.keyAnswerG,
			keyAnswerGh: bn ? item.keyAnswerGhBn : item.keyAnswerGh
		});
		setAnsK("");
		setAnsKh("");
		setAnsG("");
		setAnsGh("");
		setCqGrade(null);
		setCqError("");
		setShowWalkthrough(false);
	};
	const handleGenerateAiCq = async () => {
		const ch = cqChapter.trim() || selectedSubjectMeta.label;
		cqAbortRef.current?.abort();
		const controller = new AbortController();
		cqAbortRef.current = controller;
		setCqGenLoading(true);
		setCqError("");
		setCqGrade(null);
		try {
			const res = await generateCreativeCq({
				subject: selectedSubjectMeta.label,
				paper: cqPaper,
				chapterName: ch,
				language: bn ? "bn" : "en",
				difficulty: cqDifficulty
			}, controller.signal);
			if (cqAbortRef.current !== controller) return;
			setArchiveMatchId(null);
			setActiveCq(res.cq);
			setAnsK("");
			setAnsKh("");
			setAnsG("");
			setAnsGh("");
			setShowWalkthrough(false);
		} catch (err) {
			if (controller.signal.aborted) return;
			setCqError(err instanceof Error ? err.message : bn ? "CQ তৈরি করা যায়নি।" : "Could not generate CQ.");
		} finally {
			if (cqAbortRef.current === controller) {
				cqAbortRef.current = null;
				setCqGenLoading(false);
			}
		}
	};
	const handleGradeCq = async () => {
		if (!ansK.trim() && !ansKh.trim() && !ansG.trim() && !ansGh.trim()) {
			setCqError(bn ? "মূল্যায়নের জন্য অন্তত একটি অংশের (ক, খ, গ বা ঘ) উত্তর লিখুন।" : "Write an answer for at least one part (a, b, c, or d) before grading.");
			return;
		}
		cqAbortRef.current?.abort();
		const controller = new AbortController();
		cqAbortRef.current = controller;
		setCqGradeLoading(true);
		setCqError("");
		try {
			const res = await gradeCreativeCq({
				subject: activeCq.subject,
				stem: activeCq.stem,
				partK: activeCq.partK,
				partKh: activeCq.partKh,
				partG: activeCq.partG,
				partGh: activeCq.partGh,
				ansK,
				ansKh,
				ansG,
				ansGh,
				language: bn ? "bn" : "en"
			}, controller.signal);
			if (cqAbortRef.current !== controller) return;
			setCqGrade(res.grade);
		} catch (err) {
			if (controller.signal.aborted) return;
			setCqError(err instanceof Error ? err.message : bn ? "AI মূল্যায়ন করা যায়নি।" : "Could not grade CQ right now.");
		} finally {
			if (cqAbortRef.current === controller) {
				cqAbortRef.current = null;
				setCqGradeLoading(false);
			}
		}
	};
	const handleCheckWriting = async () => {
		if (writingDraft.trim().length < 15) {
			setWritingError(bn ? "অন্তত ২-৩টি বাক্য লিখুন বা পেস্ট করুন।" : "Please write or paste at least 2–3 sentences first.");
			return;
		}
		writingAbortRef.current?.abort();
		const controller = new AbortController();
		writingAbortRef.current = controller;
		setWritingLoading(true);
		setWritingError("");
		setWritingFeedback("");
		try {
			await streamWritingCheck({
				writingType,
				topic: writingTopic.trim(),
				text: writingDraft.trim(),
				language: writingLang
			}, (delta) => {
				setWritingFeedback((prev) => prev + delta);
			}, controller.signal);
		} catch (err) {
			if (controller.signal.aborted) return;
			setWritingError(err instanceof Error ? err.message : bn ? "লেখা যাচাই করা যায়নি।" : "Could not check your writing right now.");
		} finally {
			if (writingAbortRef.current === controller) {
				writingAbortRef.current = null;
				setWritingLoading(false);
			}
		}
	};
	const filteredCommerceHumanities = (0, import_react.useMemo)(() => streamFilter === "All" ? COMMERCE_HUMANITIES_MCQ_BANK : COMMERCE_HUMANITIES_MCQ_BANK.filter((q) => q.stream === streamFilter), [streamFilter]);
	const chmStats = (0, import_react.useMemo)(() => {
		let answered = 0;
		let correct = 0;
		for (const q of filteredCommerceHumanities) if (typeof mcqAnswers[q.id] === "number") {
			answered += 1;
			if (mcqAnswers[q.id] === q.correctIndex) correct += 1;
		}
		return {
			answered,
			correct,
			total: filteredCommerceHumanities.length
		};
	}, [filteredCommerceHumanities, mcqAnswers]);
	const draftWordCount = (0, import_react.useMemo)(() => writingDraft.trim().split(/\s+/).filter(Boolean).length, [writingDraft]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "hsc-cq-writing-lab",
		className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, { className: "h-5 w-5 text-violet-600 dark:text-violet-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Creative CQ (AI Marking), Board Archive & Writing Lab", "সৃজনশীল CQ (AI মার্কিং), বোর্ড আর্কাইভ ও রাইটিং ল্যাব") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
					children: tLabel(appLang, "Practice 10-mark NCTB CQs with AI examiner grading, Formula-to-CQ walkthroughs, streaming essay checker, and Commerce/Humanities MCQs.", "১০ নম্বরের সৃজনশীল প্রশ্ন লিখুন ও AI মার্কিং পান, বোর্ড প্রশ্নের সূত্র-সমাধান দেখুন এবং লাইভ বাংলা/ইংরেজি রাইটিং চেকার ব্যবহার করুন।")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 self-start",
					children: [
						{
							id: "cq",
							en: "Creative CQ",
							bn: "সৃজনশীল CQ"
						},
						{
							id: "writing",
							en: "Essay Checker",
							bn: "রাইটিং চেকার"
						},
						{
							id: "commerce_humanities",
							en: "Commerce & Arts",
							bn: "ব্যবসায় ও মানবিক"
						}
					].map((tab) => {
						const active = activeTab === tab.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setActiveTab(tab.id),
							className: `rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${active ? "bg-white dark:bg-zinc-950 text-violet-700 dark:text-violet-300 shadow-xs" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"}`,
							children: bn ? tab.bn : tab.en
						}, tab.id);
					})
				})]
			}),
			activeTab === "cq" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-3.5 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[10px] font-semibold text-zinc-500 mb-1",
									children: bn ? "বিষয়" : "Subject"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: cqSubject,
									onChange: (e) => setCqSubject(e.target.value),
									className: "w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs",
									children: CQ_SUBJECTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: s.id,
										children: bn ? s.labelBn : s.label
									}, s.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[10px] font-semibold text-zinc-500 mb-1",
									children: bn ? "পত্র" : "Paper"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: cqPaper,
									onChange: (e) => setCqPaper(e.target.value),
									disabled: selectedSubjectMeta.papers.length === 1,
									className: "w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs disabled:opacity-50",
									children: selectedSubjectMeta.papers.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: p,
										children: p
									}, p))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[10px] font-semibold text-zinc-500 mb-1",
									children: bn ? "অধ্যায় / টপিক" : "Chapter / Topic"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: cqChapter,
									onChange: (e) => setCqChapter(e.target.value),
									placeholder: bn ? "যেমন: ভেক্টর, তাপগতিবিদ্যা" : "e.g. Carnot Engine, Vectors",
									className: "w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[10px] font-semibold text-zinc-500 mb-1",
									children: bn ? "মান" : "Level"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: cqDifficulty,
									onChange: (e) => setCqDifficulty(e.target.value),
									className: "w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "board",
										children: bn ? "বোর্ড স্ট্যান্ডার্ড" : "Board Standard"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "hard",
										children: bn ? "কঠিন / অ্যাডমিশন" : "Hard / Admission"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "md:col-span-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: cqGenLoading,
									onClick: () => void handleGenerateAiCq(),
									className: "w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-3 py-1.5 text-xs font-bold text-white cursor-pointer whitespace-nowrap",
									children: [cqGenLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "নতুন AI CQ" : "New AI CQ" })]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold text-zinc-500 dark:text-zinc-400",
							children: bn ? "বোর্ড আর্কাইভ (ক্লিক করে অনুশীলন ও সূত্র-সমাধান দেখুন):" : "Board CQ Archive (tap to load with Formula-to-CQ walkthrough):"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: HSC_BOARD_CQ_ARCHIVE.map((item) => {
								const isSelected = activeCq.id === item.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => loadArchiveCq(item),
									className: `rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${isSelected ? "border-violet-500 bg-violet-500/10 text-violet-700 dark:text-violet-300" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-violet-400"}`,
									children: [
										bn ? item.subjectBn : item.subject,
										": ",
										bn ? item.titleBn : item.title
									]
								}, item.id);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400",
									children: [
										activeCq.boardTag || activeCq.subject,
										" · ",
										activeCq.paper
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50",
									children: activeCq.title
								})] }), activeCq.formulaHint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-mono text-emerald-700 dark:text-emerald-300",
									children: activeCq.formulaHint
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 text-xs sm:text-sm leading-relaxed text-zinc-800 dark:text-zinc-200",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, { text: activeCq.stem })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-3",
								children: [
									{
										key: "k",
										label: bn ? "ক (১ নম্বর — জ্ঞানমূলক)" : "a (1 mark — Knowledge)",
										q: activeCq.partK,
										val: ansK,
										set: setAnsK,
										rows: 2
									},
									{
										key: "kh",
										label: bn ? "খ (২ নম্বর — অনুধাবন)" : "b (2 marks — Comprehension)",
										q: activeCq.partKh,
										val: ansKh,
										set: setAnsKh,
										rows: 2
									},
									{
										key: "g",
										label: bn ? "গ (৩ নম্বর — প্রয়োগ)" : "c (3 marks — Application)",
										q: activeCq.partG,
										val: ansG,
										set: setAnsG,
										rows: 3
									},
									{
										key: "gh",
										label: bn ? "ঘ (৪ নম্বর — উচ্চতর দক্ষতা)" : "d (4 marks — Higher-Order)",
										q: activeCq.partGh,
										val: ansGh,
										set: setAnsGh,
										rows: 3
									}
								].map((part) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] font-bold text-violet-600 dark:text-violet-400",
											children: part.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-medium text-zinc-900 dark:text-zinc-100",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, { text: part.q })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: part.rows,
											value: part.val,
											onChange: (e) => part.set(e.target.value),
											placeholder: bn ? "এখানে আপনার উত্তর লিখুন..." : "Type your answer here...",
											className: "w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/60 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
										})
									]
								}, part.key))
							}),
							cqError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-rose-600 dark:text-rose-400",
								children: cqError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 pt-1",
								children: [activeArchiveItem && activeArchiveItem.walkthroughSteps.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowWalkthrough((v) => !v),
									className: "inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 cursor-pointer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "Formula-to-CQ সমাধান" : "Formula-to-CQ Walkthrough" }),
										showWalkthrough ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5" })
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-zinc-500",
									children: bn ? "মোট ১০ নম্বর — ক(১) + খ(২) + গ(৩) + ঘ(৪)" : "Total 10 marks — a(1) + b(2) + c(3) + d(4)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: cqGradeLoading,
									onClick: () => void handleGradeCq(),
									className: "btn-press inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 px-4 py-2 text-xs font-bold text-white cursor-pointer",
									children: cqGradeLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "AI খাতা দেখছে..." : "Grading your CQ..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "AI মার্কিং নিন (/১০)" : "Mark My CQ (AI /10)" })] })
								})]
							}),
							showWalkthrough && activeArchiveItem && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "derivation-panel-enter space-y-2 rounded-xl border border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5",
								children: activeArchiveItem.walkthroughSteps.map((step, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `derivation-step-enter step-stagger-${Math.min(idx, 7)} rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-2.5 space-y-1`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-bold text-emerald-700 dark:text-emerald-300",
											children: bn ? step.labelBn : step.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "overflow-x-auto text-xs",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, { text: `$$${step.equation}$$` })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-600 dark:text-zinc-400",
											children: bn ? step.noteBn : step.note
										})
									]
								}, step.label))
							}),
							cqGrade && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "derivation-panel-enter rounded-2xl border border-violet-500/40 bg-white dark:bg-zinc-950 p-4 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-violet-600 dark:text-violet-400",
											children: bn ? "AI পরীক্ষকের মূল্যায়ন" : "AI Examiner Evaluation"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold text-zinc-900 dark:text-zinc-100",
											children: cqGrade.verdict
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-violet-600 text-white px-3.5 py-1.5 text-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-display text-lg font-extrabold",
												children: cqGrade.totalScore
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs opacity-85",
												children: [" / ", cqGrade.maxScore]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-2.5",
										children: cqGrade.parts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-3 space-y-1.5 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between font-bold",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-zinc-900 dark:text-zinc-100",
														children: p.part
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-emerald-600 dark:text-emerald-400",
														children: [
															p.score,
															" / ",
															p.max
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-zinc-700 dark:text-zinc-300",
													children: p.feedback
												}),
												p.missingPoints && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-amber-700 dark:text-amber-300",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: bn ? "বাদ পড়া অংশ:" : "Missing:" }),
														" ",
														p.missingPoints
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 p-2 text-[11px] text-zinc-600 dark:text-zinc-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-zinc-800 dark:text-zinc-200",
														children: bn ? "আদর্শ উত্তর: " : "Model: "
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, { text: p.modelAnswer })]
												})
											]
										}, p.part))
									}),
									cqGrade.overallTip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-violet-700 dark:text-violet-300 font-medium",
										children: ["💡 ", cqGrade.overallTip]
									})
								]
							})
						]
					})
				]
			}),
			activeTab === "writing" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-12 gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[10px] font-semibold text-zinc-500 mb-1",
									children: bn ? "ভাষা" : "Language"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800",
									children: ["en", "bn"].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setWritingLang(l);
											setWritingType(l === "bn" ? BANGLA_WRITING_TYPES[0] : ENGLISH_WRITING_TYPES[0]);
										},
										className: `rounded-md py-1 text-xs font-semibold cursor-pointer ${writingLang === l ? "bg-white dark:bg-zinc-950 text-violet-700 dark:text-violet-300 shadow-xs" : "text-zinc-500"}`,
										children: l === "bn" ? "বাংলা" : "English"
									}, l))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[10px] font-semibold text-zinc-500 mb-1",
									children: bn ? "ধরন" : "Task Type"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: writingType,
									onChange: (e) => setWritingType(e.target.value),
									className: "w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs",
									children: (writingLang === "bn" ? BANGLA_WRITING_TYPES : ENGLISH_WRITING_TYPES).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: t,
										children: t
									}, t))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[10px] font-semibold text-zinc-500 mb-1",
									children: bn ? "বিষয় / শিরোনাম" : "Topic / Title"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: writingTopic,
									onChange: (e) => setWritingTopic(e.target.value),
									placeholder: writingLang === "bn" ? "যেমন: পরিবেশ দূষণ ও প্রতিকার" : "e.g. Deforestation and Climate Change",
									className: "w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-[11px] text-zinc-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "আপনার খসড়া লিখুন বা পেস্ট করুন:" : "Write or paste your draft:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								draftWordCount,
								" ",
								bn ? "শব্দ" : "words"
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 6,
							value: writingDraft,
							onChange: (e) => setWritingDraft(e.target.value),
							placeholder: writingLang === "bn" ? "আপনার রচনা, প্রতিবেদন বা আবেদনপত্র এখানে লিখুন..." : "Write your HSC paragraph, essay, application, or email here...",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-3 text-xs sm:text-sm leading-relaxed text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
						})]
					}),
					writingError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-rose-600 dark:text-rose-400",
						children: writingError
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								if (writingLang === "bn") {
									setWritingTopic("বাংলাদেশে জলবায়ু পরিবর্তন");
									setWritingDraft("জলবায়ু পরিবর্তন বর্তমান বিশ্বের সবচেয়ে বড় সমস্যাগুলোর একটি। আমাদের বাংলাদেশ একটি নদীমাতৃক এবং নিম্নভূমি দেশ হওয়ায় এই সমস্যাটি আমাদের জন্য অত্যন্ত ঝুঁকিপূর্ণ। প্রতি বছর বন্যা, ঘূর্ণিঝড় ও নদীভাঙন বাড়ছে। আমাদের উচিত বেশি করে গাছ লাগানো এবং পরিবেশ দূষণ কমানো।");
								} else {
									setWritingTopic("Importance of Learning English");
									setWritingDraft("English is very important language in modern world. Many student in Bangladesh feel shy to speak english because they fear of making mistake. If we practice regularly with reading and writing, we can communicate easily with people from different country and get better career opportunity.");
								}
							},
							className: "text-[11px] font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer",
							children: bn ? "নমুনা লেখা বসান" : "Try sample draft"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [writingLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									writingAbortRef.current?.abort();
									setWritingLoading(false);
								},
								className: "inline-flex items-center gap-1 rounded-xl border border-rose-400 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3 w-3 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "থামান" : "Stop" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: writingLoading,
								onClick: () => void handleCheckWriting(),
								className: "btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-4 py-2 text-xs font-bold text-white cursor-pointer",
								children: [writingLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenTool, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "লাইভ চেক করুন (AI)" : "Check Writing (Live Stream)" })]
							})]
						})]
					}),
					(writingFeedback || writingLoading) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "derivation-panel-enter rounded-2xl border border-violet-500/35 bg-violet-50/40 dark:bg-violet-950/15 p-4 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between text-[11px] font-semibold text-violet-700 dark:text-violet-300",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: writingLoading ? bn ? "AI পরীক্ষক লাইভ লিখছেন..." : "Streaming examiner feedback..." : bn ? "AI রাইটিং মূল্যায়ন সম্পন্ন" : "AI Writing Evaluation" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs sm:text-sm leading-relaxed text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, { text: writingFeedback }), writingLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block ml-1 h-3.5 w-1.5 bg-violet-500 animate-pulse align-middle" })]
						})]
					})
				]
			}),
			activeTab === "commerce_humanities" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5",
						children: [
							"All",
							"Commerce",
							"Humanities"
						].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStreamFilter(s),
							className: `rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${streamFilter === s ? "bg-violet-600 text-white" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`,
							children: s === "All" ? bn ? "সবগুলো" : "All" : s === "Commerce" ? bn ? "ব্যবসায় শিক্ষা" : "Commerce" : bn ? "মানবিক" : "Humanities"
						}, s))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-semibold text-zinc-600 dark:text-zinc-300",
						children: bn ? `উত্তর: ${chmStats.answered}/${chmStats.total} · সঠিক: ${chmStats.correct}` : `Answered: ${chmStats.answered}/${chmStats.total} · Correct: ${chmStats.correct}`
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-3",
					children: filteredCommerceHumanities.map((q) => {
						const picked = mcqAnswers[q.id];
						const isAnswered = typeof picked === "number";
						const isCorrect = picked === q.correctIndex;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 p-3.5 space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[10px] font-bold text-violet-600 dark:text-violet-400",
									children: bn ? `${q.subjectBn} · ${q.chapterBn}` : `${q.subject} · ${q.chapter}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100",
									children: bn ? q.questionBn : q.question
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-1.5",
									children: (bn ? q.optionsBn : q.options).map((opt, idx) => {
										const active = picked === idx;
										const showRight = isAnswered && idx === q.correctIndex;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setMcqAnswers((prev) => ({
												...prev,
												[q.id]: idx
											})),
											className: `rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition-colors cursor-pointer ${showRight ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200" : active && !isCorrect ? "border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:border-violet-400"}`,
											children: opt
										}, opt);
									})
								}),
								isAnswered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-1.5 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 p-2 text-[11px]",
									children: [isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5 text-rose-500 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-600 dark:text-zinc-300",
										children: bn ? q.explanationBn : q.explanation
									})]
								})
							]
						}, q.id);
					})
				})]
			})
		]
	});
}
// src/data/hscMockTestBank.ts
var MOCK_TEST_SUBJECTS = [
	{
		id: "all_science",
		name: "Combined HSC Science Mock",
		nameBn: "সমন্বিত বিজ্ঞান মক টেস্ট",
		stream: "Science Mixed",
		defaultMinutes: 10
	},
	{
		id: "physics",
		name: "Physics 1st & 2nd Paper",
		nameBn: "পদার্থবিজ্ঞান ১ম ও ২য় পত্র",
		stream: "Science",
		defaultMinutes: 6
	},
	{
		id: "chemistry",
		name: "Chemistry 1st & 2nd Paper",
		nameBn: "রসায়ন ১ম ও ২য় পত্র",
		stream: "Science",
		defaultMinutes: 6
	},
	{
		id: "higher_math",
		name: "Higher Math 1st & 2nd Paper",
		nameBn: "উচ্চতর গণিত ১ম ও ২য় পত্র",
		stream: "Science",
		defaultMinutes: 6
	},
	{
		id: "biology",
		name: "Biology 1st & 2nd Paper",
		nameBn: "জীববিজ্ঞান ১ম ও ২য় পত্র",
		stream: "Science",
		defaultMinutes: 5
	},
	{
		id: "ict",
		name: "HSC ICT (Compulsory)",
		nameBn: "তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
		stream: "Common",
		defaultMinutes: 5
	},
	{
		id: "commerce",
		name: "Accounting, Finance & Business",
		nameBn: "হিসাববিজ্ঞান ও ফিন্যান্স",
		stream: "Business Studies",
		defaultMinutes: 5
	},
	{
		id: "humanities",
		name: "Economics, Civics & Humanities",
		nameBn: "অর্থনীতি ও পৌরনীতি",
		stream: "Humanities",
		defaultMinutes: 5
	},
	{
		id: "english_bangla",
		name: "Bangla & English Compulsory",
		nameBn: "বাংলা ও ইংরেজি আবশ্যিক",
		stream: "Common",
		defaultMinutes: 5
	}
];
var MOCK_QUESTION_BANK = [
	{
		id: "mt-phy-1",
		subjectId: "physics",
		difficulty: "Board Standard",
		question: "If A = 2i + 3j - k and B = i - 2j - 4k, what is the dot product A · B?",
		questionBn: "যদি A = 2i + 3j - k এবং B = i - 2j - 4k হয়, তবে A · B এর মান কত?",
		options: [
			"0",
			"4",
			"-8",
			"12"
		],
		optionsBn: [
			"0",
			"4",
			"-8",
			"12"
		],
		correctIndex: 0,
		explanation: "A · B = (2)(1) + (3)(-2) + (-1)(-4) = 2 - 6 + 4 = 0, so the vectors are orthogonal.",
		explanationBn: "A · B = (2)(1) + (3)(-2) + (-1)(-4) = 2 - 6 + 4 = 0, অর্থাৎ ভেক্টর দুটি পরস্পর লম্ব।"
	},
	{
		id: "mt-phy-2",
		subjectId: "physics",
		difficulty: "Core Concept",
		question: "What is the escape velocity from Earth if its radius is R and surface gravity is g?",
		questionBn: "পৃথিবীর ব্যাসার্ধ R ও অভিকর্ষজ ত্বরণ g হলে মুক্তিবেগের সূত্র কোনটি?",
		options: [
			"sqrt(gR)",
			"sqrt(2gR)",
			"2gR",
			"gR / 2"
		],
		optionsBn: [
			"sqrt(gR)",
			"sqrt(2gR)",
			"2gR",
			"gR / 2"
		],
		correctIndex: 1,
		explanation: "Escape velocity ve = sqrt(2GM/R) = sqrt(2gR), approximately 11.2 km/s on Earth.",
		explanationBn: "মুক্তিবেগ ve = sqrt(2GM/R) = sqrt(2gR), যা পৃথিবী পৃষ্ঠে প্রায় ১১.২ কিমি/সেকেন্ড।"
	},
	{
		id: "mt-phy-3",
		subjectId: "physics",
		difficulty: "Board Standard",
		question: "A simple pendulum completes 30 oscillations in 60 seconds. What is its approximate length (g = 9.8 m/s^2)?",
		questionBn: "একটি সরল দোলক ৬০ সেকেন্ডে ৩০টি দোলন সম্পন্ন করে। এর কার্যকরী দৈর্ঘ্য প্রায় কত (g = 9.8 m/s^2)?",
		options: [
			"0.25 m",
			"0.50 m",
			"0.99 m",
			"1.98 m"
		],
		optionsBn: [
			"০.২৫ মি",
			"০.৫০ মি",
			"০.৯৯ মি",
			"১.৯৮ মি"
		],
		correctIndex: 2,
		explanation: "Time period T = 60/30 = 2 s (seconds pendulum). L = g*T^2 / (4*pi^2) = 9.8 * 4 / 39.48 ~ 0.993 m.",
		explanationBn: "দোলনকাল T = ৬০/৩০ = ২ সেকেন্ড। L = gT^2/(4*pi^2) ~ ০.৯৯৩ মিটার।"
	},
	{
		id: "mt-phy-4",
		subjectId: "physics",
		difficulty: "Board Standard",
		question: "In an adiabatic compression of an ideal gas, which physical quantity increases?",
		questionBn: "আদর্শ গ্যাসের রুদ্ধতাপীয় সংকোচনে কোন ভৌত রাশি বৃদ্ধি পায়?",
		options: [
			"Internal energy & Temperature",
			"Entropy only",
			"Heat exchange dQ",
			"Specific heat ratio gamma"
		],
		optionsBn: [
			"অভ্যন্তরীণ শক্তি ও তাপমাত্রা",
			"শুধুমাত্র এন্ট্রপি",
			"তাপ বিনিময় dQ",
			"আপেক্ষিক তাপের অনুপাত gamma"
		],
		correctIndex: 0,
		explanation: "Since dQ = 0 in an adiabatic process, work done ON the gas (-dW) increases internal energy dU and temperature.",
		explanationBn: "রুদ্ধতাপীয় প্রক্রিয়ায় dQ = 0 হওয়ায় সংকুচিত করলে কাজ অভ্যন্তরীণ শক্তি dU ও তাপমাত্রা বাড়ায়।"
	},
	{
		id: "mt-phy-5",
		subjectId: "physics",
		difficulty: "Admission Level",
		question: "In Young’s double-slit experiment, if slit separation is halved and screen distance is doubled, fringe width becomes:",
		questionBn: "ইয়ং-এর দ্বি-চিড় পরীক্ষায় চিড় দুটির দূরত্ব অর্ধেক ও পর্দার দূরত্ব দ্বিগুণ করলে ডোরা প্রস্থ কতগুণ হবে?",
		options: [
			"Half",
			"Twice",
			"Four times",
			"Unchanged"
		],
		optionsBn: [
			"অর্ধেক",
			"দ্বিগুণ",
			"চারগুণ",
			"অপরিবর্তিত"
		],
		correctIndex: 2,
		explanation: "Fringe width beta proportional to D/d. Doubling D and halving d gives 2 / (1/2) = 4 times.",
		explanationBn: "ডোরা প্রস্থ D/d-এর সমানুপাতিক; তাই ২ / (১/২) = ৪ গুণ হবে।"
	},
	{
		id: "mt-chem-1",
		subjectId: "chemistry",
		difficulty: "Core Concept",
		question: "Which series of hydrogen atomic spectrum falls inside the visible region?",
		questionBn: "হাইড্রোজেন পরমাণুর কোন বর্ণালি সিরিজ দৃশ্যমান অঞ্চলে অবস্থান করে?",
		options: [
			"Lyman series",
			"Balmer series",
			"Paschen series",
			"Brackett series"
		],
		optionsBn: [
			"লাইম্যান সিরিজ",
			"বামার সিরিজ",
			"প্যাশ্চেন সিরিজ",
			"ব্র্যাকেট সিরিজ"
		],
		correctIndex: 1,
		explanation: "Electron transitions ending at n1 = 2 produce the Balmer series (410 nm to 656 nm visible wavelengths).",
		explanationBn: "n1 = ২ শক্তিস্তরে ইলেকট্রনের ধাপান্তরের ফলে সৃষ্ট বামার সিরিজ দৃশ্যমান আলো দেয়।"
	},
	{
		id: "mt-chem-2",
		subjectId: "chemistry",
		difficulty: "Board Standard",
		question: "For the reaction N2(g) + 3H2(g) <=> 2NH3(g), what is the unit of Kp when pressure is in atm?",
		questionBn: "N2(g) + 3H2(g) <=> 2NH3(g) বিক্রিয়ায় চাপ atm এককে হলে Kp-এর একক কী?",
		options: [
			"atm^2",
			"atm^-2",
			"atm^-1",
			"Unitless"
		],
		optionsBn: [
			"atm^2",
			"atm^-2",
			"atm^-1",
			"এককবিহীন"
		],
		correctIndex: 1,
		explanation: "Delta n = 2 - (1 + 3) = -2, so unit of Kp is (atm)^(-2).",
		explanationBn: "Delta n = 2 - 4 = -2 হওয়ায় Kp-এর একক atm^-2।"
	},
	{
		id: "mt-chem-3",
		subjectId: "chemistry",
		difficulty: "Board Standard",
		question: "Which compound gives a positive Iodoform (yellow CHI3 precipitate) test?",
		questionBn: "নিচের কোন যৌগটি আয়োডোফর্ম বিক্রিয়ায় হলুদ অধঃক্ষেপ দেয়?",
		options: [
			"Methanol (CH3OH)",
			"Ethanol (CH3CH2OH)",
			"Methanal (HCHO)",
			"Benzaldehyde (C6H5CHO)"
		],
		optionsBn: [
			"মিথানল (CH3OH)",
			"ইথানল (CH3CH2OH)",
			"মিথান্যাল (HCHO)",
			"বেনজালডিহাইড"
		],
		correctIndex: 1,
		explanation: "Ethanol possesses the CH3-CH(OH)- group required to form yellow triiodomethane crystals with I2/NaOH.",
		explanationBn: "ইথানলে CH3-CH(OH)- মূলক থাকায় এটি I2 ও NaOH-এর সাথে হলুদ CHI3 অধঃক্ষেপ দেয়।"
	},
	{
		id: "mt-chem-4",
		subjectId: "chemistry",
		difficulty: "Board Standard",
		question: "At 25 deg C, a salt AB has solubility S mol/L. What is its solubility product Ksp?",
		questionBn: "২৫°C তাপমাত্রায় AB লবণের দ্রাব্যতা S mol/L হলে এর দ্রাব্যতা গুণফল Ksp কত?",
		options: [
			"S",
			"S^2",
			"4S^3",
			"27S^4"
		],
		optionsBn: [
			"S",
			"S^2",
			"4S^3",
			"27S^4"
		],
		correctIndex: 1,
		explanation: "AB <-> A+ + B- gives [A+] = S and [B-] = S, therefore Ksp = S * S = S^2.",
		explanationBn: "AB <-> A+ + B- বিয়োজনে Ksp = [A+][B-] = S * S = S^2।"
	},
	{
		id: "mt-math-1",
		subjectId: "higher_math",
		difficulty: "Board Standard",
		question: "What is the slope of a line perpendicular to 3x - 4y + 7 = 0?",
		questionBn: "3x - 4y + 7 = 0 সরলরেখার ওপর লম্ব রেখার ঢাল কত?",
		options: [
			"3/4",
			"-3/4",
			"-4/3",
			"4/3"
		],
		optionsBn: [
			"3/4",
			"-3/4",
			"-4/3",
			"4/3"
		],
		correctIndex: 2,
		explanation: "Slope of 3x - 4y + 7 = 0 is m1 = 3/4. Perpendicular slope m2 = -1/m1 = -4/3.",
		explanationBn: "প্রদত্ত রেখার ঢাল ৩/৪; তাই লম্ব রেখার ঢাল m2 = -১/m1 = -৪/৩।"
	},
	{
		id: "mt-math-2",
		subjectId: "higher_math",
		difficulty: "Core Concept",
		question: "What is the principal argument of the complex number z = -1 + i?",
		questionBn: "z = -1 + i জটিল সংখ্যার মুখ্য আর্গুমেন্ট কত?",
		options: [
			"pi/4",
			"3*pi/4",
			"-pi/4",
			"-3*pi/4"
		],
		optionsBn: [
			"pi/4",
			"3*pi/4",
			"-pi/4",
			"-3*pi/4"
		],
		correctIndex: 1,
		explanation: "(-1, 1) lies in the 2nd quadrant, so arg(z) = pi - arctan(1/1) = 3*pi/4.",
		explanationBn: "(-1, 1) বিন্দুটি ২য় চতুর্ভাগে অবস্থিত, তাই মুখ্য আর্গুমেন্ট = pi - pi/4 = 3*pi/4।"
	},
	{
		id: "mt-math-3",
		subjectId: "higher_math",
		difficulty: "Board Standard",
		question: "Evaluate the definite integral from 0 to pi/2 of cos(x) dx:",
		questionBn: "0 থেকে pi/2 সীমায় cos(x) dx-এর নির্দিষ্ট যোগজের মান কত?",
		options: [
			"0",
			"1",
			"-1",
			"pi/2"
		],
		optionsBn: [
			"0",
			"1",
			"-1",
			"pi/2"
		],
		correctIndex: 1,
		explanation: "[sin(x)] from 0 to pi/2 = sin(pi/2) - sin(0) = 1 - 0 = 1.",
		explanationBn: "[sin(x)]_0^(pi/2) = sin(pi/2) - sin(0) = 1 - 0 = 1।"
	},
	{
		id: "mt-math-4",
		subjectId: "higher_math",
		difficulty: "Admission Level",
		question: "What is the eccentricity of the hyperbola x^2/16 - y^2/9 = 1?",
		questionBn: "x^2/16 - y^2/9 = 1 অধিবৃত্তের উৎকেন্দ্রিকতা কত?",
		options: [
			"5/4",
			"4/5",
			"sqrt(7)/4",
			"5/3"
		],
		optionsBn: [
			"5/4",
			"4/5",
			"sqrt(7)/4",
			"5/3"
		],
		correctIndex: 0,
		explanation: "e = sqrt(1 + b^2/a^2) = sqrt(1 + 9/16) = sqrt(25/16) = 5/4.",
		explanationBn: "e = sqrt(1 + 9/16) = sqrt(25/16) = 5/4।"
	},
	{
		id: "mt-bio-1",
		subjectId: "biology",
		difficulty: "Core Concept",
		question: "Which cell organelle contains circular DNA and 70S ribosomes in eukaryotic cells?",
		questionBn: "প্রকৃতকোষের কোন অঙ্গাণুতে বৃত্তাকার DNA ও 70S রাইবোসোম থাকে?",
		options: [
			"Golgi Body",
			"Mitochondria & Chloroplast",
			"Lysosome",
			"Endoplasmic Reticulum"
		],
		optionsBn: [
			"গলজি বডি",
			"মাইটোকন্ড্রিয়া ও ক্লোরোপ্লাস্ট",
			"লাইসোসোম",
			"এন্ডোপ্লাজমিক রেটিকুলাম"
		],
		correctIndex: 1,
		explanation: "Semi-autonomous organelles (Mitochondria & Chloroplasts) retain prokaryotic-like circular DNA and 70S ribosomes.",
		explanationBn: "মাইটোকন্ড্রিয়া ও ক্লোরোপ্লাস্টে নিজস্ব বৃত্তাকার DNA ও 70S রাইবোসোম থাকে।"
	},
	{
		id: "mt-bio-2",
		subjectId: "biology",
		difficulty: "Board Standard",
		question: "Which structure acts as the natural pacemaker of the human heart?",
		questionBn: "মানুষের হৃৎপিণ্ডের প্রাকৃতিক পেসমেকার কোনটি?",
		options: [
			"AV Node",
			"SA Node",
			"Bundle of His",
			"Purkinje Fibers"
		],
		optionsBn: [
			"AV নোড",
			"SA নোড",
			"বান্ডেল অব হিজ",
			"পার্কিনজি তন্তু"
		],
		correctIndex: 1,
		explanation: "The Sinoatrial (SA) node in the upper right atrium initiates rhythmic electrical impulses (70-75/min).",
		explanationBn: "ডান অলিন্দের প্রাচীরে অবস্থিত সাইনো-অ্যাট্রিয়াল (SA) নোড স্বয়ংক্রিয়ভাবে হৃৎস্পন্দন শুরু করে।"
	},
	{
		id: "mt-bio-3",
		subjectId: "biology",
		difficulty: "Board Standard",
		question: "In a monohybrid lethal gene cross (Aa x Aa), what ratio of surviving offspring is observed?",
		questionBn: "মারণ জিন বা লিথাল জিনের ক্ষেত্রে একসংকর ক্রসে (Aa x Aa) জীবিত অপত্যের অনুপাত কত?",
		options: [
			"3 : 1",
			"2 : 1",
			"9 : 3 : 3 : 1",
			"1 : 2 : 1"
		],
		optionsBn: [
			"৩ : ১",
			"২ : ১",
			"৯ : ৩ : ৩ : ১",
			"১ : ২ : ১"
		],
		correctIndex: 1,
		explanation: "Homozygous dominant (AA) individuals fail to survive, leaving 2 Aa : 1 aa (2:1).",
		explanationBn: "হোমোজাইগাস প্রকট (AA) জীব মারা যাওয়ায় বেঁচে থাকা অপত্যের অনুপাত ২ : ১ হয়।"
	},
	{
		id: "mt-ict-1",
		subjectId: "ict",
		difficulty: "Core Concept",
		question: "Which number comes immediately after (77)_8 in the octal number system?",
		questionBn: "অক্টাল সংখ্যা পদ্ধতিতে (77)_8-এর ঠিক পরবর্তী সংখ্যা কোনটি?",
		options: [
			"(78)_8",
			"(80)_8",
			"(100)_8",
			"(101)_8"
		],
		optionsBn: [
			"(78)_8",
			"(80)_8",
			"(100)_8",
			"(101)_8"
		],
		correctIndex: 2,
		explanation: "Octal uses digits 0-7 only. Adding 1 to 77_8 rolls over two columns to (100)_8 (64 in decimal).",
		explanationBn: "অক্টালে ৭-এর পর কোনো অঙ্ক না থাকায় 77_8-এর পরের সংখ্যাটি (100)_8।"
	},
	{
		id: "mt-ict-2",
		subjectId: "ict",
		difficulty: "Board Standard",
		question: "How many inputs and outputs does a Full Adder circuit have?",
		questionBn: "একটি ফুল অ্যাডার সার্কিটে কয়টি ইনপুট ও কয়টি আউটপুট থাকে?",
		options: [
			"2 inputs, 2 outputs",
			"3 inputs, 2 outputs",
			"2 inputs, 3 outputs",
			"4 inputs, 2 outputs"
		],
		optionsBn: [
			"২টি ইনপুট, ২টি আউটপুট",
			"৩টি ইনপুট, ২টি আউটপুট",
			"২টি ইনপুট, ৩টি আউটপুট",
			"৪টি ইনপুট, ২টি আউটপুট"
		],
		correctIndex: 1,
		explanation: "A Full Adder adds three bits (A, B, Carry-in) and produces two outputs (Sum and Carry-out).",
		explanationBn: "ফুল অ্যাডার ৩টি বিট (A, B, Cin) যোগ করে Sum ও Carry-out নামে ২টি আউটপুট দেয়।"
	},
	{
		id: "mt-ict-3",
		subjectId: "ict",
		difficulty: "Board Standard",
		question: "In C programming, what format specifier reads/prints a floating-point number (float)?",
		questionBn: "C প্রোগ্রামিংয়ে float ডেটা টাইপের জন্য কোন ফরম্যাট স্পেসিফায়ার ব্যবহৃত হয়?",
		options: [
			"%d",
			"%c",
			"%f",
			"%s"
		],
		optionsBn: [
			"%d",
			"%c",
			"%f",
			"%s"
		],
		correctIndex: 2,
		explanation: "%d is for int, %c for char, %f for float, and %s for character string.",
		explanationBn: "%d পূর্ণসংখ্যা, %c বর্ণ, %f দশমিক (float) এবং %s স্ট্রিং-এর জন্য ব্যবহৃত হয়।"
	},
	{
		id: "mt-com-1",
		subjectId: "commerce",
		difficulty: "Core Concept",
		question: "Which financial statement summarizes Assets, Liabilities, and Owner’s Equity at a specific date?",
		questionBn: "কোন আর্থিক বিবরণী একটি নির্দিষ্ট তারিখে সম্পদ, দায় ও মালিকানাস্বত্ব প্রকাশ করে?",
		options: [
			"Income Statement",
			"Statement of Financial Position",
			"Bank Reconciliation",
			"Trial Balance"
		],
		optionsBn: [
			"বিশদ আয় বিবরণী",
			"আর্থিক অবস্থার বিবরণী",
			"ব্যাংক সমন্বয় বিবরণী",
			"রেওয়ামিল"
		],
		correctIndex: 1,
		explanation: "The Statement of Financial Position (Balance Sheet) reflects Assets = Liabilities + Equity on a specific reporting date.",
		explanationBn: "আর্থিক অবস্থার বিবরণী নির্দিষ্ট তারিখে প্রতিষ্ঠানের সম্পদ = দায় + মালিকানাস্বত্ব প্রদর্শন করে।"
	},
	{
		id: "mt-com-2",
		subjectId: "commerce",
		difficulty: "Board Standard",
		question: "Using the Rule of 72, approximately how many years will it take for an investment to double at 9% p.a.?",
		questionBn: "বিধি-৭২ অনুযায়ী বার্ষিক ৯% চক্রবৃদ্ধি সুদে কোনো বিনিয়োগ প্রায় কত বছরে দ্বিগুণ হবে?",
		options: [
			"6 years",
			"8 years",
			"9 years",
			"12 years"
		],
		optionsBn: [
			"৬ বছর",
			"৮ বছর",
			"৯ বছর",
			"১২ বছর"
		],
		correctIndex: 1,
		explanation: "72 / 9 = 8 years.",
		explanationBn: "৭২ / ৯ = ৮ বছর।"
	},
	{
		id: "mt-com-3",
		subjectId: "commerce",
		difficulty: "Board Standard",
		question: "Which error does NOT cause a Trial Balance total mismatch?",
		questionBn: "কোন ভুলটির কারণে রেওয়ামিলের দুই পাশের যোগফল অমিল হয় না?",
		options: [
			"Posting wrong amount to one side only",
			"Error of Complete Omission",
			"Wrong balancing of cash book",
			"Double posting to credit"
		],
		optionsBn: [
			"একদিকে ভুল অঙ্ক বসানো",
			"বাদ পড়ার ভুল (সম্পূর্ণ)",
			"নগদান বইয়ের জের ভুল",
			"ক্রেডিটে দুইবার লেখা"
		],
		correctIndex: 1,
		explanation: "If an entire transaction is omitted from both debit and credit, the Trial Balance still agrees.",
		explanationBn: "সম্পূর্ণ বাদ পড়ার ভুলে ডেবিট ও ক্রেডিট উভয় দিকই বাদ থাকে, তাই রেওয়ামিল মিলে যায়।"
	},
	{
		id: "mt-hum-1",
		subjectId: "humanities",
		difficulty: "Core Concept",
		question: "According to the Law of Diminishing Marginal Utility, as additional units of a good are consumed:",
		questionBn: "ক্রমহ্রাসমান প্রান্তিক উপযোগ বিধি অনুযায়ী একটি পণ্যের ভোগ বাড়তে থাকলে প্রান্তিক উপযোগ কী হয়?",
		options: [
			"Increases continuously",
			"Remains constant",
			"Eventually diminishes",
			"Always stays negative from unit 1"
		],
		optionsBn: [
			"ক্রমাগত বাড়ে",
			"স্থির থাকে",
			"ক্রমশ হ্রাস পায়",
			"১ম একক থেকেই ঋণাত্মক হয়"
		],
		correctIndex: 2,
		explanation: "Each successive unit consumed yields less additional satisfaction than the preceding unit, assuming tastes remain constant.",
		explanationBn: "অন্যান্য অবস্থা অপরিবর্তিত থাকলে অতিরিক্ত প্রতিটি একক থেকে প্রাপ্ত প্রান্তিক উপযোগ ক্রমশ কমে যায়।"
	},
	{
		id: "mt-hum-2",
		subjectId: "humanities",
		difficulty: "Board Standard",
		question: "In Economics, when Total Cost (TC) = Fixed Cost + Variable Cost, Marginal Cost (MC) equals:",
		questionBn: "মোট ব্যয় (TC) থেকে প্রান্তিক ব্যয় (MC) নির্ণয়ের সূত্র কোনটি?",
		options: [
			"TC / Q",
			"d(TC) / dQ",
			"TFC / Q",
			"TVC + TFC"
		],
		optionsBn: [
			"TC / Q",
			"d(TC) / dQ",
			"TFC / Q",
			"TVC + TFC"
		],
		correctIndex: 1,
		explanation: "Marginal Cost is the derivative (rate of change) of Total Cost with respect to output quantity Q.",
		explanationBn: "উৎপাদনের পরিমাণ ১ একক বাড়াতে মোট ব্যয়ের পরিবর্তনই প্রান্তিক ব্যয়, অর্থাৎ d(TC)/dQ।"
	},
	{
		id: "mt-hum-3",
		subjectId: "humanities",
		difficulty: "Board Standard",
		question: "Which feature is central to Parliamentary Democracy in Bangladesh Civics & Good Governance?",
		questionBn: "সংসদীয় গণতন্ত্রে শাসন বিভাগ কার নিকট দায়বদ্ধ থাকে?",
		options: [
			"Central Bank",
			"Legislature (Parliament)",
			"Municipal Councils",
			"Private Guilds"
		],
		optionsBn: [
			"কেন্দ্রীয় ব্যাংক",
			"আইনসভা (জাতীয় সংসদ)",
			"পৌরসভা",
			"বেসরকারি সংস্থা"
		],
		correctIndex: 1,
		explanation: "In a parliamentary cabinet system, the executive council of ministers is collectively accountable to the elected Parliament.",
		explanationBn: "সংসদীয় শাসনব্যবস্থায় মন্ত্রিপরিষদ যৌথভাবে নির্বাচিত আইনসভার নিকট দায়বদ্ধ থাকে।"
	},
	{
		id: "mt-eb-1",
		subjectId: "english_bangla",
		difficulty: "Board Standard",
		question: "Complete accurately: \"Walk fast lest you ___ miss the board exam hall entry.\"",
		questionBn: "সঠিক রূপ বেছে নিন: \"Walk fast lest you ___ miss the board exam hall entry.\"",
		options: [
			"will",
			"would",
			"should",
			"can"
		],
		optionsBn: [
			"will",
			"would",
			"should",
			"can"
		],
		correctIndex: 2,
		explanation: "In HSC English 2nd Paper grammar, the conjunction \"lest\" is followed by \"subject + should/might + V1\".",
		explanationBn: "\"lest\"-এর পর সর্বদা subject + should/might + মূল ক্রিয়ার base form (V1) বসে।"
	},
	{
		id: "mt-eb-2",
		subjectId: "english_bangla",
		difficulty: "Core Concept",
		question: "বাংলা ব্যাকরণ অনুযায়ী \"উপকূল\" শব্দটি কোন সমাসের উদাহরণ?",
		questionBn: "বাংলা ব্যাকরণ অনুযায়ী \"উপকূল\" শব্দটি কোন সমাসের উদাহরণ?",
		options: [
			"দ্বন্দ্ব সমাস",
			"অব্যয়ীভাব সমাস",
			"তৎপুরুষ সমাস",
			"বহুব্রীহি সমাস"
		],
		optionsBn: [
			"দ্বন্দ্ব সমাস",
			"অব্যয়ীভাব সমাস",
			"তৎপুরুষ সমাস",
			"বহুব্রীহি সমাস"
		],
		correctIndex: 1,
		explanation: "কূলের সমীপে = উপকূল; সামীপ্য অর্থে উপসর্গ বা অব্যয় পূর্বপদে যুক্ত হওয়ায় এটি অব্যয়ীভাব সমাস।",
		explanationBn: "কূলের সমীপে = উপকূল; সামীপ্য অর্থে পূর্বপদে উপসর্গ থাকায় এটি অব্যয়ীভাব সমাস।"
	},
	{
		id: "mt-eb-3",
		subjectId: "english_bangla",
		difficulty: "Board Standard",
		question: "Identify the correct indirect narration of: He said, \"Let us solve the physics problem together.\"",
		questionBn: "সঠিক পরোক্ষ উক্তি কোনটি: He said, \"Let us solve the physics problem together.\"",
		options: [
			"He proposed that we should solve the physics problem together.",
			"He asked us if we solved the physics problem.",
			"He ordered us to solving the physics problem.",
			"He told that let us solve the physics problem."
		],
		optionsBn: [
			"He proposed that we should solve the physics problem together.",
			"He asked us if we solved the physics problem.",
			"He ordered us to solving the physics problem.",
			"He told that let us solve the physics problem."
		],
		correctIndex: 0,
		explanation: "\"Let us\" proposals report with \"proposed/suggested + that + we/they + should + V1\".",
		explanationBn: "\"Let us\" দ্বারা প্রস্তাব বোঝালে proposed/suggested + that + we/they + should + V1 ব্যবহৃত হয়।"
	}
];
function getAllMockTestQuestions() {
	return [...MOCK_QUESTION_BANK];
}
function getQuestionsForSubject(subjectId) {
	if (subjectId === "all_science") return MOCK_QUESTION_BANK.filter((q) => q.subjectId === "physics" || q.subjectId === "chemistry" || q.subjectId === "higher_math" || q.subjectId === "biology" || q.subjectId === "ict");
	return MOCK_QUESTION_BANK.filter((q) => q.subjectId === subjectId);
}
// src/components/HscProMockTest.tsx
function formatClock$1(totalSeconds) {
	const safe = Math.max(0, Math.floor(totalSeconds));
	return `${Math.floor(safe / 60).toString().padStart(2, "0")}:${(safe % 60).toString().padStart(2, "0")}`;
}
function HscProMockTest({ currentUser, isPro, appLang = "en", onOpenMonetize, streaks: externalStreaks, mockScores: externalMockScores }) {
	const isBn = appLang === "bn";
	const [selectedSubjectId, setSelectedSubjectId] = (0, import_react.useState)("physics");
	const [proBlitzMode, setProBlitzMode] = (0, import_react.useState)(false);
	const [phase, setPhase] = (0, import_react.useState)("setup");
	const [questions, setQuestions] = (0, import_react.useState)([]);
	const [currentIndex, setCurrentIndex] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [secondsLeft, setSecondsLeft] = (0, import_react.useState)(0);
	const [totalBudgetSec, setTotalBudgetSec] = (0, import_react.useState)(0);
	const [timeTakenSec, setTimeTakenSec] = (0, import_react.useState)(0);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [submitMessage, setSubmitMessage] = (0, import_react.useState)("");
	const [submitError, setSubmitError] = (0, import_react.useState)("");
	const [lastEarnedRating, setLastEarnedRating] = (0, import_react.useState)(0);
	const [leaderboardScope, setLeaderboardScope] = (0, import_react.useState)("subject");
	const [internalScores, setInternalScores] = (0, import_react.useState)([]);
	const [internalStreaks, setInternalStreaks] = (0, import_react.useState)([]);
	const [loadingBoard, setLoadingBoard] = (0, import_react.useState)(externalMockScores === void 0);
	const submittedQuizRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (externalMockScores !== void 0) {
			setLoadingBoard(false);
			return;
		}
		setLoadingBoard(true);
		const unsub = subscribeToMockTestScores((list) => {
			setInternalScores(list);
			setLoadingBoard(false);
		}, () => {
			setLoadingBoard(false);
		});
		return () => unsub();
	}, [externalMockScores]);
	(0, import_react.useEffect)(() => {
		if (externalStreaks !== void 0) return;
		const unsub = subscribeToStudyStreaks(setInternalStreaks, () => {});
		return () => unsub();
	}, [externalStreaks]);
	const scores = externalMockScores ?? internalScores;
	const streaks = externalStreaks ?? internalStreaks;
	const milestoneMap = (0, import_react.useMemo)(() => buildMilestoneMap(streaks, scores), [streaks, scores]);
	const subjectConfig = (0, import_react.useMemo)(() => MOCK_TEST_SUBJECTS.find((s) => s.id === selectedSubjectId) || MOCK_TEST_SUBJECTS[0], [selectedSubjectId]);
	const availablePool = (0, import_react.useMemo)(() => getQuestionsForSubject(selectedSubjectId), [selectedSubjectId]);
	const finishQuiz = (0, import_react.useCallback)(async (quizQuestions, quizAnswers, budgetSec, remainingSec, blitzActive) => {
		if (submittedQuizRef.current || quizQuestions.length === 0) return;
		submittedQuizRef.current = true;
		const spent = Math.max(1, budgetSec - Math.max(0, remainingSec));
		const correctCount = quizQuestions.reduce((acc, q) => quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc, 0);
		const accuracyPct = Math.round(correctCount / quizQuestions.length * 100);
		const speedRatio = budgetSec > 0 ? Math.max(0, remainingSec) / budgetSec : 0;
		const speedBonus = Math.round(speedRatio * 120);
		const rawRating = accuracyPct * 10 + (correctCount > 0 ? speedBonus : 0);
		const finalRating = blitzActive && isPro ? Math.round(rawRating * 1.15) : rawRating;
		setTimeTakenSec(spent);
		setLastEarnedRating(finalRating);
		setPhase("results");
		setSubmitting(true);
		setSubmitError("");
		setSubmitMessage("");
		try {
			const res = await submitMockTestScore(currentUser, {
				subject_id: selectedSubjectId,
				subject_name: subjectConfig.name,
				score: correctCount,
				total_questions: quizQuestions.length,
				accuracy_pct: accuracyPct,
				time_taken_sec: spent,
				rating_points: finalRating
			});
			setSubmitMessage(res.isNewPersonalBest ? `New personal best synced to ${subjectConfig.name} leaderboard!` : `Attempt recorded! Your previous higher score stays on top.`);
		} catch (err) {
			setSubmitError(err instanceof Error ? err.message : "Could not save score to leaderboard.");
		} finally {
			setSubmitting(false);
		}
	}, [
		currentUser,
		isPro,
		selectedSubjectId,
		subjectConfig.name
	]);
	(0, import_react.useEffect)(() => {
		if (phase !== "running") return;
		const timer = window.setInterval(() => {
			setSecondsLeft((prev) => {
				if (prev <= 1) {
					window.clearInterval(timer);
					finishQuiz(questions, answers, totalBudgetSec, 0, proBlitzMode);
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [
		phase,
		questions,
		answers,
		totalBudgetSec,
		proBlitzMode,
		finishQuiz
	]);
	const startMockTest = () => {
		const pool = [...availablePool];
		for (let i = pool.length - 1; i > 0; i -= 1) {
			const j = Math.floor(Math.random() * (i + 1));
			[pool[i], pool[j]] = [pool[j], pool[i]];
		}
		const chosen = selectedSubjectId === "all_science" ? pool.slice(0, 10) : pool;
		const baseSec = subjectConfig.defaultMinutes * 60;
		const budget = proBlitzMode && isPro ? Math.max(90, Math.round(baseSec * .6)) : baseSec;
		submittedQuizRef.current = false;
		setQuestions(chosen);
		setAnswers({});
		setCurrentIndex(0);
		setTotalBudgetSec(budget);
		setSecondsLeft(budget);
		setTimeTakenSec(0);
		setSubmitMessage("");
		setSubmitError("");
		setPhase("running");
	};
	const subjectLeaderboard = (0, import_react.useMemo)(() => {
		return scores.filter((s) => s.subject_id === selectedSubjectId).sort((a, b) => b.rating_points - a.rating_points || b.accuracy_pct - a.accuracy_pct || a.time_taken_sec - b.time_taken_sec);
	}, [scores, selectedSubjectId]);
	const overallLeaderboard = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const s of scores) {
			const existing = map.get(s.user_id);
			if (!existing) map.set(s.user_id, {
				user_id: s.user_id,
				student_name: s.student_name,
				student_section: s.student_section,
				student_avatar: s.student_avatar,
				total_rating: s.rating_points,
				subjects_completed: 1,
				avg_accuracy: s.accuracy_pct,
				total_attempts: s.attempts
			});
			else {
				const nextCount = existing.subjects_completed + 1;
				existing.total_rating += s.rating_points;
				existing.avg_accuracy = Math.round((existing.avg_accuracy * existing.subjects_completed + s.accuracy_pct) / nextCount);
				existing.subjects_completed = nextCount;
				existing.total_attempts += s.attempts;
			}
		}
		return Array.from(map.values()).sort((a, b) => b.total_rating - a.total_rating || b.avg_accuracy - a.avg_accuracy);
	}, [scores]);
	const mySubjectRank = (0, import_react.useMemo)(() => {
		const idx = subjectLeaderboard.findIndex((row) => row.user_id === currentUser.id);
		return idx >= 0 ? idx + 1 : null;
	}, [subjectLeaderboard, currentUser.id]);
	const myOverallRank = (0, import_react.useMemo)(() => {
		const idx = overallLeaderboard.findIndex((row) => row.user_id === currentUser.id);
		return idx >= 0 ? idx + 1 : null;
	}, [overallLeaderboard, currentUser.id]);
	const currentQuestion = questions[currentIndex];
	const answeredCount = Object.keys(answers).length;
	const correctTotal = questions.reduce((acc, q) => answers[q.id] === q.correctIndex ? acc + 1 : acc, 0);
	const finalAccuracy = questions.length ? Math.round(correctTotal / questions.length * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-start justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-1.5 rounded-lg bg-violet-500/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "এইচএসসি প্রো মক টেস্ট ও র‍্যাংকিং" : "HSC Pro Mock Test & Leaderboard" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-display text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50",
					children: isBn ? "বিষয়ভিত্তিক টাইমড কুইজ দিন ও লাইভ র‍্যাংক দেখুন" : "Subject-Specific Timed Quizzes & Live Rank"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-zinc-500 max-w-2xl",
					children: isBn ? "টাইমার শেষ হওয়ার আগেই সঠিক উত্তর দিন, বিস্তারিত ব্যাখ্যা দেখুন এবং ব্যাচের লাইভ লিডারবোর্ডে শীর্ষ স্থান দখল করুন।" : "Test your speed and accuracy under exam countdown pressure, inspect answer explanations, and climb the live batch leaderboard."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-2 shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] uppercase tracking-wider text-zinc-500",
						children: leaderboardScope === "subject" ? isBn ? "বিষয়ভিত্তিক র‍্যাংক" : "Subject Rank" : isBn ? "সামগ্রিক র‍্যাংক" : "Overall Rank"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-lg font-bold text-violet-600 dark:text-violet-400 tabular-nums",
						children: leaderboardScope === "subject" ? mySubjectRank ? `#${mySubjectRank}` : isBn ? "তালিকাহীন" : "Unranked" : myOverallRank ? `#${myOverallRank}` : isBn ? "তালিকাহীন" : "Unranked"
					})]
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 xl:grid-cols-[1.15fr_.85fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-4 sm:p-5 space-y-4",
				children: [
					phase === "setup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-bold uppercase tracking-wider text-zinc-500",
								children: isBn ? "১. HSC বিষয় নির্বাচন করুন" : "1. Choose HSC Subject"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-3",
								children: MOCK_TEST_SUBJECTS.map((subj) => {
									const active = subj.id === selectedSubjectId;
									const count = subj.id === "all_science" ? Math.min(10, getQuestionsForSubject(subj.id).length) : getQuestionsForSubject(subj.id).length;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSelectedSubjectId(subj.id),
										className: `rounded-xl border p-3 text-left transition-all ${active ? "border-violet-500 bg-violet-600/10 dark:bg-violet-500/15 ring-1 ring-violet-500/40" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-400"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400",
												children: subj.stream
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono text-[10px] font-semibold text-violet-600 dark:text-violet-400",
												children: [
													count,
													" Qs · ",
													subj.defaultMinutes,
													"m"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs font-bold text-zinc-950 dark:text-zinc-50",
											children: isBn ? subj.nameBn : subj.name
										})]
									}, subj.id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HSC Pro Speed Blitz Mode (+15% Rating Bonus)" }), !isPro && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-700 dark:text-amber-300",
											children: "PRO"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500 mt-0.5",
										children: "40% tighter exam timer for higher speed-bonus points on the leaderboard."
									})]
								})]
							}), isPro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setProBlitzMode((v) => !v),
								className: `rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors shrink-0 ${proBlitzMode ? "bg-amber-500 text-white" : "border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200"}`,
								children: proBlitzMode ? "Blitz Active (1.15x)" : "Enable Pro Blitz"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenMonetize,
								className: "inline-flex items-center gap-1 rounded-xl bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200 hover:bg-amber-500/25 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Unlock Pro Blitz" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-zinc-500 space-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-semibold text-zinc-800 dark:text-zinc-200",
									children: [
										isBn ? "নির্বাচিত বিষয়:" : "Selected:",
										" ",
										isBn ? subjectConfig.nameBn : subjectConfig.name
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									selectedSubjectId === "all_science" ? isBn ? "১০টি বাছাইকৃত প্রশ্ন" : "10 randomized questions" : isBn ? `${availablePool.length}টি বোর্ড-স্ট্যান্ডার্ড প্রশ্ন` : `${availablePool.length} curated board-style questions`,
									" ",
									"·",
									" ",
									proBlitzMode && isPro ? `${formatClock$1(Math.max(90, Math.round(subjectConfig.defaultMinutes * 60 * .6)))} ${isBn ? "ব্লিটজ টাইমার" : "Blitz Timer"}` : `${subjectConfig.defaultMinutes}:00 ${isBn ? "স্ট্যান্ডার্ড টাইমার" : "Standard Timer"}`
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: startMockTest,
								className: "inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-violet-500 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "মক টেস্ট শুরু করুন" : "Start Timed Mock Test" })]
							})]
						})
					] }),
					phase === "running" && currentQuestion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
									children: [
										isBn ? subjectConfig.nameBn : subjectConfig.name,
										" ·",
										" ",
										isBn ? `প্রশ্ন ${currentIndex + 1} / ${questions.length}` : `Question ${currentIndex + 1} / ${questions.length}`
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-medium text-zinc-500",
									children: [
										currentQuestion.difficulty,
										" · ",
										answeredCount,
										"/",
										questions.length,
										" ",
										isBn ? "টি উত্তর দেওয়া হয়েছে" : "answered"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-bold tabular-nums ${secondsLeft <= 30 ? "bg-red-500/15 text-red-600 dark:text-red-400 animate-pulse" : "bg-slate-900 text-cyan-300"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatClock$1(secondsLeft) })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: questions.map((q, idx) => {
									const isAnswered = answers[q.id] !== void 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCurrentIndex(idx),
										className: `h-7 w-7 rounded-lg font-mono text-[11px] font-bold transition-colors ${idx === currentIndex ? "bg-violet-600 text-white" : isAnswered ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40" : "bg-white dark:bg-zinc-950 text-zinc-500 border border-zinc-200 dark:border-zinc-800"}`,
										children: idx + 1
									}, q.id);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm sm:text-base font-semibold leading-6 text-zinc-950 dark:text-zinc-50",
									children: isBn ? currentQuestion.questionBn : currentQuestion.question
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-2",
									children: (isBn ? currentQuestion.optionsBn : currentQuestion.options).map((opt, optIdx) => {
										const chosen = answers[currentQuestion.id] === optIdx;
										const letter = [
											"A",
											"B",
											"C",
											"D"
										][optIdx];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setAnswers((prev) => ({
												...prev,
												[currentQuestion.id]: optIdx
											})),
											className: `flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-xs sm:text-sm transition-colors ${chosen ? "border-violet-500 bg-violet-600/10 text-violet-950 dark:text-violet-100 font-semibold" : "border-zinc-200 dark:border-zinc-800 hover:border-violet-400 text-zinc-700 dark:text-zinc-200"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${chosen ? "bg-violet-600 text-white" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
												children: letter
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt })]
										}, `${currentQuestion.id}_${optIdx}`);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: currentIndex === 0,
									onClick: () => setCurrentIndex((i) => Math.max(0, i - 1)),
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-xs font-medium disabled:opacity-40",
									children: isBn ? "পূর্ববর্তী" : "Previous"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [currentIndex < questions.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1)),
										className: "rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900",
										children: isBn ? "পরবর্তী প্রশ্ন" : "Next Question"
									}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void finishQuiz(questions, answers, totalBudgetSec, secondsLeft, proBlitzMode),
										className: "rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500",
										children: isBn ? `জমা দিন (${answeredCount}/${questions.length})` : `Submit Quiz (${answeredCount}/${questions.length})`
									})]
								})]
							})
						]
					}),
					phase === "results" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-900 to-zinc-950 p-5 text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-bold uppercase tracking-wider text-cyan-300",
											children: isBn ? `${subjectConfig.nameBn} · ফলাফল সারাংশ` : `${subjectConfig.name} · Result Summary`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-1 font-display text-2xl font-extrabold",
											children: isBn ? `${correctTotal} / ${questions.length} সঠিক (${finalAccuracy}%)` : `${correctTotal} / ${questions.length} Correct (${finalAccuracy}%)`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs text-slate-300",
											children: [
												isBn ? "ব্যয়িত সময়:" : "Time taken:",
												" ",
												formatClock$1(timeTakenSec),
												" ·",
												" ",
												isBn ? "অর্জিত রেটিং:" : "Rating Earned:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono font-bold text-amber-300",
													children: [lastEarnedRating, " pts"]
												})
											]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: startMockTest,
											className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "আবার দিন" : "Retake" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setPhase("setup"),
											className: "rounded-xl border border-white/20 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10",
											children: isBn ? "বিষয় বদলান" : "Change Subject"
										})]
									})]
								}),
								submitting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-xs text-cyan-200",
									children: isBn ? "লাইভ লিডারবোর্ডে স্কোর সংরক্ষণ করা হচ্ছে..." : "Saving score to live leaderboard..."
								}),
								submitMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 flex items-center gap-1.5 text-xs text-emerald-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: submitMessage })]
								}),
								submitError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-xs text-red-300",
									children: submitError
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2.5 max-h-[380px] overflow-y-auto pr-1",
							children: questions.map((q, idx) => {
								const chosen = answers[q.id];
								const isCorrect = chosen === q.correctIndex;
								const opts = isBn ? q.optionsBn : q.options;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-2",
											children: [isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-500 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4 text-red-500 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-semibold text-zinc-900 dark:text-zinc-100",
												children: [
													idx + 1,
													". ",
													isBn ? q.questionBn : q.question
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] pl-6 text-zinc-500",
											children: [
												isBn ? "আপনার উত্তর:" : "Your answer:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: isCorrect ? "text-emerald-600 font-semibold" : "text-red-500 font-semibold",
													children: chosen !== void 0 ? opts[chosen] : isBn ? "উত্তর দেওয়া হয়নি" : "Not answered"
												}),
												!isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													" ",
													"· ",
													isBn ? "সঠিক উত্তর:" : "Correct:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-emerald-600 dark:text-emerald-400 font-semibold",
														children: opts[q.correctIndex]
													})
												] })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] pl-6 text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-900 rounded-lg p-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: isBn ? "ব্যাখ্যা:" : "Explanation:" }),
												" ",
												isBn ? q.explanationBn : q.explanation
											]
										})
									]
								}, q.id);
							})
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Live Batch Rankings" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50",
						children: leaderboardScope === "subject" ? `${subjectConfig.name} Top Ranks` : "Overall Mock Champions"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-1 text-[11px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLeaderboardScope("subject"),
							className: `rounded-lg px-2.5 py-1 font-semibold transition-colors ${leaderboardScope === "subject" ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm" : "text-zinc-500"}`,
							children: "By Subject"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLeaderboardScope("overall"),
							className: `rounded-lg px-2.5 py-1 font-semibold transition-colors ${leaderboardScope === "overall" ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm" : "text-zinc-500"}`,
							children: "Overall"
						})]
					})]
				}), loadingBoard ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-8 text-center text-xs text-zinc-500",
					children: "Loading live leaderboard..."
				}) : leaderboardScope === "subject" ? subjectLeaderboard.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-6 w-6 text-violet-500 mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold text-zinc-800 dark:text-zinc-200",
							children: ["No scores yet for ", subjectConfig.name]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: "Be the first student in your batch to set the #1 benchmark!"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2 max-h-[420px] overflow-y-auto pr-1",
					children: subjectLeaderboard.slice(0, 20).map((row, index) => {
						const isMe = row.user_id === currentUser.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 ${isMe ? "border-violet-500 bg-violet-500/10" : "border-zinc-100 dark:border-zinc-800/90 bg-zinc-50/70 dark:bg-zinc-900/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${index === 0 ? "bg-amber-400 text-amber-950" : index === 1 ? "bg-slate-300 text-slate-900" : index === 2 ? "bg-orange-300 text-orange-950" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
									children: index + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate",
											children: [
												row.student_name,
												" ",
												isMe ? "(You)" : ""
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MilestoneBadgePills, {
											badges: milestoneMap.get(row.user_id) || [],
											appLang,
											maxVisible: 2
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-zinc-500 truncate flex items-center gap-1.5 mt-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.student_section }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-2.5 w-2.5" }), formatClock$1(row.time_taken_sec)]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [row.attempts, "x"] })
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-xs font-bold text-violet-600 dark:text-violet-400 tabular-nums",
									children: [row.rating_points, " pts"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-[10px] text-emerald-600 dark:text-emerald-400 tabular-nums",
									children: [
										row.best_score,
										"/",
										row.total_questions,
										" (",
										row.accuracy_pct,
										"%)"
									]
								})]
							})]
						}, row.id);
					})
				}) : overallLeaderboard.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-6 w-6 text-amber-500 mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-zinc-800 dark:text-zinc-200",
							children: "Overall Leaderboard Waiting for Challengers"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: "Complete any subject mock test to earn rating points across the batch."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2 max-h-[420px] overflow-y-auto pr-1",
					children: overallLeaderboard.slice(0, 20).map((row, index) => {
						const isMe = row.user_id === currentUser.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 ${isMe ? "border-violet-500 bg-violet-500/10" : "border-zinc-100 dark:border-zinc-800/90 bg-zinc-50/70 dark:bg-zinc-900/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${index === 0 ? "bg-amber-400 text-amber-950" : index === 1 ? "bg-slate-300 text-slate-900" : index === 2 ? "bg-orange-300 text-orange-950" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
									children: index + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate",
											children: [
												row.student_name,
												" ",
												isMe ? "(You)" : ""
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MilestoneBadgePills, {
											badges: milestoneMap.get(row.user_id) || [],
											appLang,
											maxVisible: 2
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-zinc-500 truncate mt-0.5",
										children: [
											row.student_section,
											" · ",
											row.subjects_completed,
											" ",
											row.subjects_completed === 1 ? "subject" : "subjects",
											" · Avg ",
											row.avg_accuracy,
											"%"
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-xs font-bold text-amber-600 dark:text-amber-400 tabular-nums",
									children: [row.total_rating, " pts"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-zinc-400",
									children: [row.total_attempts, " tests"]
								})]
							})]
						}, row.user_id);
					})
				})]
			})]
		})]
	});
}
// src/components/MilestoneBadgesPanel.tsx
function MilestoneBadgesPanel({ currentUser, streaks, mockScores, appLang = "en" }) {
	const isBn = appLang === "bn";
	const t = (en, bn) => tLabel(appLang, en, bn);
	const summary = (0, import_react.useMemo)(() => computeStudentMilestones(currentUser.id, streaks, mockScores), [
		currentUser.id,
		streaks,
		mockScores
	]);
	const streakBadges = summary.progress.filter((p) => p.badge.category === "streak");
	const mockBadges = summary.progress.filter((p) => p.badge.category === "mock");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Academic Milestone Badges", "একাডেমিক মাইলস্টোন ব্যাজ") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50",
						children: t("Earn Badges for Study Streaks & Mock Tests", "স্টাডি স্ট্রিক ও মক টেস্ট সম্পন্ন করে ব্যাজ অর্জন করুন")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-zinc-500 max-w-2xl",
						children: t("Unlocked milestone badges automatically appear next to your name across the Streak Leaderboard and Mock Test Rankings.", "অর্জিত মাইলস্টোন ব্যাজগুলো স্বয়ংক্রিয়ভাবে স্ট্রিক লিডারবোর্ড ও মক টেস্ট র‍্যাংকিংয়ে আপনার নামের পাশে প্রদর্শিত হবে।")
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-4 py-2.5 space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-bold uppercase tracking-wider text-zinc-500",
						children: t("Your Leaderboard Preview", "লিডারবোর্ডে আপনার নাম")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold text-zinc-950 dark:text-zinc-50",
							children: currentUser.full_name
						}), summary.earned.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MilestoneBadgePills, {
							badges: summary.earned,
							appLang,
							maxVisible: 3
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-zinc-400",
							children: t("No badges yet — start a streak or mock test!", "এখনো ব্যাজ নেই — চেক-ইন বা মক টেস্ট দিন!")
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: t("Badges Unlocked", "অর্জিত ব্যাজ")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-mono text-xl font-bold text-violet-600 dark:text-violet-400 tabular-nums",
							children: [
								summary.earned.length,
								" / ",
								summary.progress.length
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: t("Peak Study Streak", "সর্বোচ্চ স্ট্রিক")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-mono text-xl font-bold text-amber-600 dark:text-amber-400 tabular-nums",
							children: [
								summary.effectiveStreak,
								" ",
								t("days", "দিন")
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: t("Mock Tests Done", "সম্পন্ন মক টেস্ট")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-mono text-xl font-bold text-sky-600 dark:text-sky-400 tabular-nums",
							children: summary.totalMockTests
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: t("Best Mock Accuracy", "সেরা সঠিকতা")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums",
							children: [summary.bestAccuracy, "%"]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 lg:grid-cols-2",
				children: [{
					title: t("Study Streak Milestones", "স্টাডি স্ট্রিক মাইলস্টোন"),
					items: streakBadges
				}, {
					title: t("Mock Test Milestones", "মক টেস্ট মাইলস্টোন"),
					items: mockBadges
				}].map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xs font-bold uppercase tracking-wider text-zinc-500",
						children: group.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-2.5 sm:grid-cols-2",
						children: group.items.map(({ badge, unlocked, current, target, pct }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: `rounded-2xl border p-3.5 space-y-2.5 transition-colors ${unlocked ? badge.cardClass : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${unlocked ? badge.pillClass : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-400"}`,
										children: renderMilestoneIcon(badge.icon, "h-4 w-4")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate",
											children: isBn ? badge.nameBn : badge.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-zinc-500 truncate",
											children: isBn ? badge.descriptionBn : badge.description
										})]
									})]
								}), unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-500 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5 text-zinc-400 shrink-0" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between font-mono text-[10px] tabular-nums text-zinc-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: unlocked ? t("Unlocked", "অর্জিত") : t("Progress", "অগ্রগতি") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										Math.min(current, target),
										"/",
										target,
										" ",
										isBn ? badge.unitLabelBn : badge.unitLabel
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `h-full transition-all ${unlocked ? "bg-emerald-500" : "bg-violet-500"}`,
										style: { width: `${pct}%` }
									})
								})]
							})]
						}, badge.id))
					})]
				}, group.title))
			})
		]
	});
}
// src/components/OfflineQuizPanel.tsx
function mapPublicSlugToSubjectId(slug) {
	switch (slug) {
		case "physics": return "physics";
		case "chemistry": return "chemistry";
		case "higher-math": return "higher_math";
		case "biology": return "biology";
		case "ict": return "ict";
		default: return "physics";
	}
}
function buildBundledOfflineQuestions() {
	const base = getAllMockTestQuestions();
	const seenIds = new Set(base.map((q) => q.id));
	const seenPrompts = new Set(base.map((q) => q.question.trim().toLowerCase()));
	const extra = [];
	for (const set of PUBLIC_MCQ_SETS) {
		const mappedSubject = mapPublicSlugToSubjectId(set.slug);
		for (const q of set.questions) {
			const normalizedPrompt = q.question.trim().toLowerCase();
			if (seenIds.has(q.id) || seenPrompts.has(normalizedPrompt)) continue;
			seenIds.add(q.id);
			seenPrompts.add(normalizedPrompt);
			extra.push({
				id: q.id,
				subjectId: mappedSubject,
				difficulty: "Board Standard",
				question: q.question,
				questionBn: q.questionBn || q.question,
				options: q.options,
				optionsBn: q.optionsBn && q.optionsBn.length === 4 ? q.optionsBn : q.options,
				correctIndex: q.correctIndex,
				explanation: q.explanation,
				explanationBn: q.explanationBn || q.explanation
			});
		}
	}
	return [...base, ...extra];
}
function formatClock(totalSeconds) {
	const safe = Math.max(0, Math.floor(totalSeconds));
	return `${Math.floor(safe / 60).toString().padStart(2, "0")}:${(safe % 60).toString().padStart(2, "0")}`;
}
function shuffleQuestions(list) {
	const copy = [...list];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}
function OfflineQuizPanel({ currentUser, appLang = "en" }) {
	const isBn = appLang === "bn";
	const t = (en, bn) => tLabel(appLang, en, bn);
	const bundledSeed = (0, import_react.useMemo)(() => buildBundledOfflineQuestions(), []);
	const [isOnline, setIsOnline] = (0, import_react.useState)(() => typeof navigator !== "undefined" ? navigator.onLine : true);
	const [storageEngine, setStorageEngine] = (0, import_react.useState)(() => getOfflineDbEngineLabel());
	const [pack, setPack] = (0, import_react.useState)(() => ({
		id: "default_hsc_pack_v1",
		version: 1,
		cachedAt: (/* @__PURE__ */ new Date()).toISOString(),
		questions: bundledSeed
	}));
	const [cacheRefreshing, setCacheRefreshing] = (0, import_react.useState)(false);
	const [cacheNotice, setCacheNotice] = (0, import_react.useState)("");
	const [subjectFilter, setSubjectFilter] = (0, import_react.useState)("all_subjects");
	const [mode, setMode] = (0, import_react.useState)("practice");
	const [questionLimit, setQuestionLimit] = (0, import_react.useState)("10");
	const [shuffleOrder, setShuffleOrder] = (0, import_react.useState)(true);
	const [reviewFilter, setReviewFilter] = (0, import_react.useState)("all");
	const [phase, setPhase] = (0, import_react.useState)("setup");
	const [activeQuestions, setActiveQuestions] = (0, import_react.useState)([]);
	const [currentIndex, setCurrentIndex] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [revealedIds, setRevealedIds] = (0, import_react.useState)({});
	const [secondsLeft, setSecondsLeft] = (0, import_react.useState)(0);
	const [budgetSeconds, setBudgetSeconds] = (0, import_react.useState)(0);
	const [elapsedSeconds, setElapsedSeconds] = (0, import_react.useState)(0);
	const [history, setHistory] = (0, import_react.useState)([]);
	const [syncingQueue, setSyncingQueue] = (0, import_react.useState)(false);
	const [syncNotice, setSyncNotice] = (0, import_react.useState)("");
	const submittedRunRef = (0, import_react.useRef)(false);
	const startedAtMsRef = (0, import_react.useRef)(0);
	const syncingRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const onOnline = () => setIsOnline(true);
		const onOffline = () => setIsOnline(false);
		window.addEventListener("online", onOnline);
		window.addEventListener("offline", onOffline);
		return () => {
			window.removeEventListener("online", onOnline);
			window.removeEventListener("offline", onOffline);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		let active = true;
		loadOrSeedOfflinePack(bundledSeed).then(({ pack: loadedPack, engine }) => {
			if (!active) return;
			setPack(loadedPack);
			setStorageEngine(engine);
		});
		return () => {
			active = false;
		};
	}, [bundledSeed]);
	(0, import_react.useEffect)(() => {
		let active = true;
		loadOfflineAttemptsForUser(currentUser.id).then((attempts) => {
			if (active) setHistory(attempts);
		});
		return () => {
			active = false;
		};
	}, [currentUser.id]);
	const handleRefreshOfflineCache = (0, import_react.useCallback)(async () => {
		setCacheRefreshing(true);
		setCacheNotice("");
		const freshQuestions = buildBundledOfflineQuestions();
		const { pack: updated, engine } = await saveOfflinePackToIndexedDb(freshQuestions);
		setPack(updated);
		setStorageEngine(engine);
		const swOk = await cacheAcademicHubOffline();
		setCacheRefreshing(false);
		setCacheNotice(swOk ? t(`Offline quiz pack updated in ${engine} (${freshQuestions.length} MCQs + app assets cached).`, `${engine}-এ অফলাইন কুইজ প্যাক আপডেট হয়েছে (${freshQuestions.length}টি MCQ ও অ্যাসেট সংরক্ষিত)।`) : t(`Saved ${freshQuestions.length} MCQs in ${engine}.`, `${freshQuestions.length}টি MCQ ${engine}-এ সংরক্ষিত হয়েছে।`));
	}, [appLang]);
	const subjectOptions = (0, import_react.useMemo)(() => {
		const counts = { all_subjects: pack.questions.length };
		for (const s of MOCK_TEST_SUBJECTS) if (s.id === "all_science") counts[s.id] = pack.questions.filter((q) => q.subjectId === "physics" || q.subjectId === "chemistry" || q.subjectId === "higher_math" || q.subjectId === "biology" || q.subjectId === "ict").length;
		else counts[s.id] = pack.questions.filter((q) => q.subjectId === s.id).length;
		return [{
			id: "all_subjects",
			name: "All HSC Subjects Mixed",
			nameBn: "সকল HSC বিষয় মিশ্রিত",
			count: counts.all_subjects
		}, ...MOCK_TEST_SUBJECTS.map((s) => ({
			id: s.id,
			name: s.name,
			nameBn: s.nameBn,
			count: counts[s.id] || 0
		}))];
	}, [pack.questions]);
	const filteredPool = (0, import_react.useMemo)(() => {
		if (subjectFilter === "all_subjects") return pack.questions;
		if (subjectFilter === "all_science") return pack.questions.filter((q) => q.subjectId === "physics" || q.subjectId === "chemistry" || q.subjectId === "higher_math" || q.subjectId === "biology" || q.subjectId === "ict");
		return pack.questions.filter((q) => q.subjectId === subjectFilter);
	}, [pack.questions, subjectFilter]);
	const selectedSubjectMeta = (0, import_react.useMemo)(() => subjectOptions.find((s) => s.id === subjectFilter) || subjectOptions[0], [subjectFilter, subjectOptions]);
	const offlineStats = (0, import_react.useMemo)(() => summarizeOfflineQuizStats(history), [history]);
	const selectedSubjectBest = offlineStats.bestBySubject[subjectFilter];
	const finalizeQuiz = (0, import_react.useCallback)(async (quizQuestions, quizAnswers, quizMode, subj, subjName) => {
		if (submittedRunRef.current || quizQuestions.length === 0) return;
		submittedRunRef.current = true;
		const spent = Math.max(1, Math.round((Date.now() - startedAtMsRef.current) / 1e3));
		const correctCount = quizQuestions.reduce((acc, q) => quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc, 0);
		const accuracyPct = Math.round(correctCount / quizQuestions.length * 100);
		const syncEligible = subj !== "all_subjects";
		const newAttempt = {
			id: `oq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
			userId: currentUser.id,
			subjectId: subj,
			subjectName: subjName,
			mode: quizMode,
			score: correctCount,
			totalQuestions: quizQuestions.length,
			accuracyPct,
			timeTakenSec: spent,
			completedAt: (/* @__PURE__ */ new Date()).toISOString(),
			wasOffline: typeof navigator !== "undefined" ? !navigator.onLine : false,
			syncStatus: syncEligible ? "pending_sync" : "local_only"
		};
		setElapsedSeconds(spent);
		setReviewFilter("all");
		setPhase("results");
		await saveOfflineAttempt(newAttempt);
		setHistory((prev) => [newAttempt, ...prev]);
		if (typeof navigator !== "undefined" && navigator.onLine && syncEligible) try {
			const speedBonus = quizMode === "exam" && budgetSeconds > 0 ? Math.round(Math.max(0, secondsLeft) / budgetSeconds * 120) : 0;
			const rating = accuracyPct * 10 + (correctCount > 0 ? speedBonus : 0);
			await submitMockTestScore(currentUser, {
				subject_id: subj,
				subject_name: subjName,
				score: correctCount,
				total_questions: quizQuestions.length,
				accuracy_pct: accuracyPct,
				time_taken_sec: spent,
				rating_points: rating
			});
			await updateOfflineAttemptSyncStatus(currentUser.id, [newAttempt.id], "synced");
			setHistory((prev) => prev.map((item) => item.id === newAttempt.id ? {
				...item,
				syncStatus: "synced"
			} : item));
		} catch {}
	}, [
		budgetSeconds,
		currentUser,
		secondsLeft
	]);
	(0, import_react.useEffect)(() => {
		if (phase !== "running" || mode !== "exam") return;
		const intervalId = window.setInterval(() => {
			setSecondsLeft((prev) => {
				if (prev <= 1) {
					window.clearInterval(intervalId);
					finalizeQuiz(activeQuestions, answers, mode, subjectFilter, selectedSubjectMeta.name);
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(intervalId);
	}, [
		activeQuestions,
		answers,
		finalizeQuiz,
		mode,
		phase,
		selectedSubjectMeta.name,
		subjectFilter
	]);
	const startOfflineQuiz = () => {
		if (filteredPool.length === 0) return;
		const ordered = shuffleOrder ? shuffleQuestions(filteredPool) : [...filteredPool];
		const cap = questionLimit === "5" ? 5 : questionLimit === "10" ? 10 : ordered.length;
		const chosen = ordered.slice(0, Math.min(cap, ordered.length));
		submittedRunRef.current = false;
		startedAtMsRef.current = Date.now();
		const totalSec = chosen.length * 45;
		setActiveQuestions(chosen);
		setCurrentIndex(0);
		setAnswers({});
		setRevealedIds({});
		setBudgetSeconds(totalSec);
		setSecondsLeft(totalSec);
		setElapsedSeconds(0);
		setSyncNotice("");
		setReviewFilter("all");
		setPhase("running");
	};
	const startWrongOnlyQuiz = () => {
		const wrong = activeQuestions.filter((q) => answers[q.id] !== q.correctIndex);
		if (wrong.length === 0) return;
		submittedRunRef.current = false;
		startedAtMsRef.current = Date.now();
		const totalSec = wrong.length * 45;
		setActiveQuestions(wrong);
		setCurrentIndex(0);
		setAnswers({});
		setRevealedIds({});
		setBudgetSeconds(totalSec);
		setSecondsLeft(totalSec);
		setElapsedSeconds(0);
		setSyncNotice("");
		setReviewFilter("all");
		setPhase("running");
	};
	const handleSelectOption = (questionId, optionIdx) => {
		setAnswers((prev) => ({
			...prev,
			[questionId]: optionIdx
		}));
		if (mode === "practice") setRevealedIds((prev) => ({
			...prev,
			[questionId]: true
		}));
	};
	const pendingSyncCount = (0, import_react.useMemo)(() => history.filter((item) => item.syncStatus === "pending_sync").length, [history]);
	const syncPendingAttempts = (0, import_react.useCallback)(async (silent = false) => {
		if (!isOnline || syncingRef.current || pendingSyncCount === 0) return;
		syncingRef.current = true;
		setSyncingQueue(true);
		if (!silent) setSyncNotice("");
		const syncedIds = [];
		for (const attempt of history) {
			if (attempt.syncStatus !== "pending_sync" || attempt.subjectId === "all_subjects") continue;
			try {
				const rating = attempt.accuracyPct * 10 + (attempt.score > 0 ? 40 : 0);
				await submitMockTestScore(currentUser, {
					subject_id: attempt.subjectId,
					subject_name: attempt.subjectName,
					score: attempt.score,
					total_questions: attempt.totalQuestions,
					accuracy_pct: attempt.accuracyPct,
					time_taken_sec: attempt.timeTakenSec,
					rating_points: rating
				});
				syncedIds.push(attempt.id);
			} catch {}
		}
		if (syncedIds.length > 0) {
			await updateOfflineAttemptSyncStatus(currentUser.id, syncedIds, "synced");
			const idSet = new Set(syncedIds);
			setHistory((prev) => prev.map((item) => idSet.has(item.id) ? {
				...item,
				syncStatus: "synced"
			} : item));
		}
		setSyncingQueue(false);
		syncingRef.current = false;
		if (syncedIds.length > 0) setSyncNotice(t(`Auto-synced ${syncedIds.length} cached score(s) from ${storageEngine}.`, `${storageEngine} থেকে ${syncedIds.length}টি অফলাইন স্কোর স্বয়ংক্রিয়ভাবে সিঙ্ক হয়েছে।`));
		else if (!silent) setSyncNotice(t(`Could not sync right now. Attempts remain safely cached in ${storageEngine}.`, `এখন সিঙ্ক করা যায়নি। আপনার ফলাফল ${storageEngine}-এ সুরক্ষিত আছে।`));
	}, [
		appLang,
		currentUser,
		history,
		isOnline,
		pendingSyncCount,
		storageEngine
	]);
	(0, import_react.useEffect)(() => {
		if (isOnline && pendingSyncCount > 0 && phase === "setup") syncPendingAttempts(true);
	}, [
		isOnline,
		pendingSyncCount,
		phase,
		syncPendingAttempts
	]);
	const activeQuestion = activeQuestions[currentIndex];
	const answeredCount = Object.keys(answers).length;
	const correctTotal = (0, import_react.useMemo)(() => activeQuestions.reduce((acc, q) => answers[q.id] === q.correctIndex ? acc + 1 : acc, 0), [activeQuestions, answers]);
	const reviewQuestions = (0, import_react.useMemo)(() => {
		if (reviewFilter === "wrong") return activeQuestions.filter((q) => answers[q.id] !== q.correctIndex);
		return activeQuestions;
	}, [
		activeQuestions,
		answers,
		reviewFilter
	]);
	const wrongConceptMap = (0, import_react.useMemo)(() => {
		if (phase !== "results") return [];
		const seen = /* @__PURE__ */ new Set();
		const out = [];
		for (const q of activeQuestions) {
			if (answers[q.id] === q.correctIndex) continue;
			const related = findRelatedFormulas({
				subject: q.subjectId,
				question: `${q.question} ${q.questionBn}`,
				explanation: `${q.explanation} ${q.explanationBn}`,
				limit: 2
			});
			for (const f of related) {
				if (seen.has(f.id)) continue;
				seen.add(f.id);
				out.push({
					id: f.id,
					title: f.title,
					banglaTitle: f.banglaTitle,
					subject: f.subject
				});
			}
		}
		return out.slice(0, 6);
	}, [
		activeQuestions,
		answers,
		phase
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-6 space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpenCheck, { className: "h-4 w-4 text-emerald-500" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400",
									children: t("Offline Quiz Vault", "অফলাইন কুইজ ভল্ট")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-400",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `inline-flex items-center gap-1 font-semibold ${isOnline ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}`,
									children: [isOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "h-3.5 w-3.5" }), isOnline ? t(`Online · ${storageEngine} Ready`, `অনলাইন · ${storageEngine} প্রস্তুত`) : t(`Offline Mode · ${storageEngine}`, `অফলাইন মোড · ${storageEngine}`)]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-bold tracking-tight",
							children: t("Pre-Cached HSC MCQs & Practice Tests", "অফলাইন MCQ ও প্র্যাকটিস টেস্ট")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 dark:text-zinc-400",
							children: t(`Practice board MCQs anytime without steady internet. Questions and scores cache locally in ${storageEngine} and auto-sync when online.`, `দুর্বল বা ইন্টারনেটহীন অবস্থায়ও বোর্ড-মানের MCQ অনুশীলন করুন। প্রশ্ন ও স্কোর ${storageEngine}-এ সংরক্ষিত থাকে ও অনলাইন হলে সিঙ্ক হয়।`)
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-1.5 text-[11px] font-medium text-zinc-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-3.5 w-3.5 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: storageEngine })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-xs font-bold tabular-nums text-zinc-900 dark:text-zinc-100 mt-0.5",
							children: [
								pack.questions.length,
								" ",
								t("MCQs Cached", "টি MCQ সংরক্ষিত")
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void handleRefreshOfflineCache(),
						disabled: cacheRefreshing,
						className: "min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3.5 py-2 text-xs font-semibold transition-colors disabled:opacity-60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${cacheRefreshing ? "animate-spin" : ""}` }), cacheRefreshing ? t("Caching...", "সংরক্ষণ হচ্ছে...") : t("Refresh Offline Pack", "অফলাইন প্যাক রিফ্রেশ")]
					})]
				})]
			}),
			cacheNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-700 dark:text-emerald-300",
				children: cacheNotice
			}),
			phase === "setup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 lg:grid-cols-[1.25fr_.75fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1.5 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-zinc-700 dark:text-zinc-300",
									children: t("Subject Pack", "বিষয় নির্বাচন")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: subjectFilter,
									onChange: (e) => setSubjectFilter(e.target.value),
									className: "min-h-[44px] w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-medium focus:border-emerald-500 focus:outline-none",
									children: subjectOptions.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: opt.id,
										children: [
											isBn ? opt.nameBn : opt.name,
											" (",
											opt.count,
											" Qs)"
										]
									}, opt.id))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1.5 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-zinc-700 dark:text-zinc-300",
									children: t("Question Count", "প্রশ্নের সংখ্যা")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: questionLimit,
									onChange: (e) => setQuestionLimit(e.target.value),
									className: "min-h-[44px] w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-medium focus:border-emerald-500 focus:outline-none",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "5",
											children: t("5 Questions (Quick Drill)", "৫টি প্রশ্ন (দ্রুত অনুশীলন)")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "10",
											children: t("10 Questions (Practice Set)", "১০টি প্রশ্ন (প্র্যাকটিস সেট)")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "all",
											children: t(`All Available (${filteredPool.length} Qs)`, `সব প্রশ্ন (${filteredPool.length}টি)`)
										})
									]
								})]
							})]
						}),
						selectedSubjectBest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400",
							children: [
								t("Cached Best for Selection:", "নির্বাচিত বিষয়ে সর্বোচ্চ স্কোর:"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "text-emerald-600 dark:text-emerald-400",
									children: [
										selectedSubjectBest.score,
										"/",
										selectedSubjectBest.totalQuestions,
										" (",
										selectedSubjectBest.accuracyPct,
										"%)"
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-zinc-700 dark:text-zinc-300",
								children: t("Quiz Mode", "কুইজ মোড")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2.5 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setMode("practice"),
									className: `min-h-[44px] rounded-xl border p-3 text-left transition-colors ${mode === "practice" ? "border-emerald-500 bg-emerald-500/10" : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-zinc-900 dark:text-zinc-100",
										children: t("Study Practice (Untimed)", "স্টাডি প্র্যাকটিস (সময়সীমাহীন)")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] text-zinc-500 dark:text-zinc-400",
										children: t("See right/wrong answer and full board explanation right after tapping an option.", "উত্তর দেওয়ার সাথে সাথেই সঠিক উত্তর ও বোর্ড ব্যাখ্যা দেখুন।")
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setMode("exam"),
									className: `min-h-[44px] rounded-xl border p-3 text-left transition-colors ${mode === "exam" ? "border-emerald-500 bg-emerald-500/10" : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-zinc-900 dark:text-zinc-100",
										children: t("Timed Exam Drill", "টাইমড এক্সাম ডিল")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] text-zinc-500 dark:text-zinc-400",
										children: t("45 sec per MCQ with live countdown clock and complete answer review at submission.", "প্রতি প্রশ্নে ৪৫ সেকেন্ড সময়সীমা এবং শেষে পূর্ণাঙ্গ ফলাফল পর্যালোচনা।")
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "min-h-[44px] inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300 cursor-pointer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: shuffleOrder,
										onChange: (e) => setShuffleOrder(e.target.checked),
										className: "h-4 w-4 rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "h-3.5 w-3.5 text-zinc-400" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Shuffle question order", "প্রশ্নের ক্রম পরিবর্তন করুন") })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: filteredPool.length === 0,
								onClick: startOfflineQuiz,
								className: "min-h-[44px] btn-press inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-xs font-bold text-white transition-colors disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), t("Start Offline Quiz", "অফলাইন কুইজ শুরু করুন")]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300",
								children: t("Cached Quiz Scores", "সংরক্ষিত কুইজ স্কোর")
							}), offlineStats.totalAttempts > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-[11px] tabular-nums text-zinc-500 mt-0.5",
								children: [
									offlineStats.totalAttempts,
									" ",
									t("runs", "বার"),
									" · ",
									offlineStats.averageAccuracyPct,
									"% ",
									t("avg", "গড়"),
									" · ",
									offlineStats.bestAccuracyPct,
									"% ",
									t("best", "সেরা")
								]
							})] }), pendingSyncCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: !isOnline || syncingQueue,
								onClick: () => void syncPendingAttempts(false),
								className: "min-h-[36px] inline-flex items-center gap-1 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:bg-zinc-400 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "h-3 w-3" }), syncingQueue ? t("Syncing...", "সিঙ্ক হচ্ছে...") : t(`Sync (${pendingSyncCount})`, `সিঙ্ক (${pendingSyncCount})`)]
							})]
						}),
						syncNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-emerald-600 dark:text-emerald-400",
							children: syncNotice
						}),
						history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 py-6 text-center",
							children: t(`No quiz scores cached in ${storageEngine} yet. Start a drill to track accuracy offline.`, `${storageEngine}-এ এখনো কোনো কুইজ স্কোর সংরক্ষিত নেই। অনুশীলন শুরু করুন।`)
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2 max-h-56 overflow-y-auto pr-1",
							children: history.slice(0, 12).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-xs font-semibold text-zinc-800 dark:text-zinc-100",
										children: item.subjectName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-zinc-500 flex items-center gap-1.5 mt-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.mode === "exam" ? t("Timed", "টাইমড") : t("Practice", "প্র্যাকটিস") }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.syncStatus === "synced" ? t("Synced", "সিঙ্কড") : item.syncStatus === "pending_sync" ? t("Queued", "অপেক্ষমাণ") : t("Local", "লোকাল") }),
											item.wasOffline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudOff, { className: "h-2.5 w-2.5" }), t("Offline", "অফলাইন")]
											})] })
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right shrink-0 font-mono tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-bold text-emerald-600 dark:text-emerald-400",
										children: [
											item.score,
											"/",
											item.totalQuestions
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-zinc-500",
										children: [item.accuracyPct, "%"]
									})]
								})]
							}, item.id))
						})
					]
				})]
			}),
			phase === "running" && activeQuestion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 px-4 py-3 border border-zinc-200 dark:border-zinc-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400",
								children: isBn ? selectedSubjectMeta.nameBn : selectedSubjectMeta.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-mono font-semibold tabular-nums text-zinc-600 dark:text-zinc-300",
								children: [
									t("Question", "প্রশ্ন"),
									" ",
									currentIndex + 1,
									" / ",
									activeQuestions.length,
									" ·",
									" ",
									t("Answered", "উত্তরিত"),
									" ",
									answeredCount,
									"/",
									activeQuestions.length
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [mode === "exam" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-bold tabular-nums ${secondsLeft <= 30 ? "bg-rose-500/15 text-rose-600 dark:text-rose-300" : "bg-zinc-200/70 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-3.5 w-3.5" }), formatClock(secondsLeft)]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void finalizeQuiz(activeQuestions, answers, mode, subjectFilter, selectedSubjectMeta.name),
								className: "min-h-[40px] rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3.5 py-1.5 text-xs font-bold hover:opacity-90",
								children: t("Finish Quiz", "কুইজ শেষ করুন")
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-emerald-500 transition-all",
							style: { width: `${Math.round((currentIndex + 1) / activeQuestions.length * 100)}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-semibold uppercase tracking-wider text-zinc-500",
									children: activeQuestion.difficulty
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-mono text-zinc-400",
									children: ["#", activeQuestion.id]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm sm:text-base font-semibold leading-relaxed text-zinc-900 dark:text-zinc-100",
								children: isBn ? activeQuestion.questionBn : activeQuestion.question
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-2.5 sm:grid-cols-2",
								children: (isBn ? activeQuestion.optionsBn : activeQuestion.options).map((optText, idx) => {
									const selected = answers[activeQuestion.id] === idx;
									const isRevealed = Boolean(revealedIds[activeQuestion.id]);
									const isCorrect = idx === activeQuestion.correctIndex;
									let btnClass = "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-emerald-500/60";
									if (isRevealed) {
										if (isCorrect) btnClass = "border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200";
										else if (selected) btnClass = "border-rose-500 bg-rose-500/10 text-rose-800 dark:text-rose-200";
									} else if (selected) btnClass = "border-violet-500 bg-violet-500/10 text-violet-900 dark:text-violet-100";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleSelectOption(activeQuestion.id, idx),
										className: `min-h-[44px] flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-left text-xs transition-colors ${btnClass}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-[11px] font-bold",
											children: String.fromCharCode(65 + idx)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "leading-relaxed",
											children: optText
										})]
									}, idx);
								})
							}),
							mode === "practice" && revealedIds[activeQuestion.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3.5 text-xs space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5",
										children: answers[activeQuestion.id] === activeQuestion.correctIndex ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), t("Correct!", "সঠিক উত্তর!")] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4 text-rose-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-rose-600 dark:text-rose-300",
											children: t(`Correct answer: Option ${String.fromCharCode(65 + activeQuestion.correctIndex)}`, `সঠিক উত্তর: অপশন ${String.fromCharCode(65 + activeQuestion.correctIndex)}`)
										})] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-zinc-600 dark:text-zinc-300 leading-relaxed",
										children: isBn ? activeQuestion.explanationBn : activeQuestion.explanation
									}),
									answers[activeQuestion.id] !== activeQuestion.correctIndex && (() => {
										const fLinks = findRelatedFormulas({
											subject: activeQuestion.subjectId,
											question: `${activeQuestion.question} ${activeQuestion.questionBn}`,
											explanation: `${activeQuestion.explanation} ${activeQuestion.explanationBn}`,
											limit: 2
										});
										const rLinks = findRelatedResources({
											subject: activeQuestion.subjectId,
											question: `${activeQuestion.question} ${activeQuestion.explanation}`,
											limit: 1
										});
										if (fLinks.length === 0 && rLinks.length === 0) return null;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-emerald-500/20",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400",
													children: t("Revise Next:", "সংশ্লিষ্ট সূত্র ও নোট:")
												}),
												fLinks.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => navigateToFormula(f.title),
													className: "inline-flex items-center gap-1 rounded-lg border border-violet-500/35 bg-violet-500/10 hover:bg-violet-500/20 px-2 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate max-w-[180px]",
														children: isBn && f.banglaTitle ? f.banglaTitle : f.title
													})]
												}, f.id)),
												rLinks.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => navigateToResourceSection(r.kind),
													className: "inline-flex items-center gap-1 rounded-lg border border-sky-500/35 bg-sky-500/10 hover:bg-sky-500/20 px-2 py-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate max-w-[180px]",
														children: r.title
													})]
												}, r.id))
											]
										});
									})()
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: activeQuestions.map((q, idx) => {
								const isAnswered = answers[q.id] !== void 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCurrentIndex(idx),
									className: `h-8 w-8 rounded-lg font-mono text-[11px] font-bold transition-colors ${idx === currentIndex ? "bg-emerald-600 text-white" : isAnswered ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400"}`,
									children: idx + 1
								}, q.id);
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: currentIndex === 0,
								onClick: () => setCurrentIndex((i) => Math.max(0, i - 1)),
								className: "min-h-[44px] rounded-xl border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-semibold disabled:opacity-40",
								children: t("Previous", "পূর্ববর্তী")
							}), currentIndex < activeQuestions.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1)),
								className: "min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white",
								children: t("Next", "পরবর্তী")
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void finalizeQuiz(activeQuestions, answers, mode, subjectFilter, selectedSubjectMeta.name),
								className: "min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-bold text-white",
								children: t("Submit & Review", "জমা দিন ও পর্যালোচনা")
							})]
						})]
					})
				]
			}),
			phase === "results" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500",
									children: t("Score Cached", "সংরক্ষিত স্কোর")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400",
									children: [
										correctTotal,
										" / ",
										activeQuestions.length
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500",
									children: t("Accuracy", "সঠিকতার হার")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 font-mono text-2xl font-bold tabular-nums",
									children: [activeQuestions.length > 0 ? Math.round(correctTotal / activeQuestions.length * 100) : 0, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500",
									children: t("Time Taken", "ব্যয়িত সময়")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-mono text-2xl font-bold tabular-nums",
									children: formatClock(elapsedSeconds)
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-bold",
								children: t("Answer Breakdown & Explanations", "উত্তর বিশ্লেষণ ও ব্যাখ্যা")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex rounded-lg border border-zinc-200 dark:border-zinc-800 p-0.5 text-[11px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setReviewFilter("all"),
									className: `rounded-md px-2.5 py-1 font-semibold transition-colors ${reviewFilter === "all" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "text-zinc-600 dark:text-zinc-400"}`,
									children: [
										t("All", "সব"),
										" (",
										activeQuestions.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setReviewFilter("wrong"),
									className: `rounded-md px-2.5 py-1 font-semibold transition-colors ${reviewFilter === "wrong" ? "bg-rose-600 text-white" : "text-zinc-600 dark:text-zinc-400"}`,
									children: [
										t("Wrong Only", "শুধু ভুল"),
										" (",
										activeQuestions.length - correctTotal,
										")"
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								activeQuestions.length - correctTotal > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: startWrongOnlyQuiz,
									className: "min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), t(`Retry Wrong (${activeQuestions.length - correctTotal})`, `ভুলগুলো আবার দিন (${activeQuestions.length - correctTotal})`)]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: startOfflineQuiz,
									className: "min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), t("Retake Offline Quiz", "পুনরায় দিন")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPhase("setup"),
									className: "min-h-[44px] rounded-xl border border-zinc-200 dark:border-zinc-700 px-3.5 py-2 text-xs font-semibold cursor-pointer",
									children: t("Change Subject", "বিষয় পরিবর্তন")
								})
							]
						})]
					}),
					wrongConceptMap.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-violet-500/30 bg-violet-500/5 p-3.5 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-violet-700 dark:text-violet-300 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Weak Concept Links — Jump Straight to Formulas to Revise", "দুর্বল টপিকের সূত্র — সরাসরি রিভিশন করতে ক্লিক করুন") })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: wrongConceptMap.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => navigateToFormula(f.title),
								className: "inline-flex items-center gap-1.5 rounded-lg border border-violet-500/30 bg-white dark:bg-zinc-950 hover:border-violet-500 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-800 dark:text-zinc-100 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3 w-3 text-violet-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn && f.banglaTitle ? f.banglaTitle : f.title })]
							}, f.id))
						})]
					}),
					reviewQuestions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs font-semibold text-emerald-700 dark:text-emerald-300",
						children: t("Perfect score! Zero wrong answers in this offline quiz.", "শতভাগ সঠিক! এই অফলাইন কুইজে কোনো ভুল উত্তর নেই।")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3 max-h-[420px] overflow-y-auto pr-1",
						children: reviewQuestions.map((q, idx) => {
							const userPick = answers[q.id];
							const isCorrect = userPick === q.correctIndex;
							const opts = isBn ? q.optionsBn : q.options;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-semibold text-zinc-900 dark:text-zinc-100 leading-relaxed",
											children: [
												idx + 1,
												". ",
												isBn ? q.questionBn : q.question
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `shrink-0 font-mono text-[11px] font-bold ${isCorrect ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`,
											children: isCorrect ? t("Correct", "সঠিক") : t("Wrong", "ভুল")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-zinc-600 dark:text-zinc-400",
										children: [
											t("Your pick:", "আপনার উত্তর:"),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold",
												children: userPick !== void 0 ? opts[userPick] : t("Skipped", "উত্তর দেওয়া হয়নি")
											}),
											" ",
											"· ",
											t("Correct:", "সঠিক:"),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-emerald-600 dark:text-emerald-400",
												children: opts[q.correctIndex]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "rounded-lg bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-zinc-600 dark:text-zinc-300 leading-relaxed",
										children: isBn ? q.explanationBn : q.explanation
									}),
									!isCorrect && (() => {
										const fLinks = findRelatedFormulas({
											subject: q.subjectId,
											question: `${q.question} ${q.questionBn}`,
											explanation: `${q.explanation} ${q.explanationBn}`,
											limit: 2
										});
										const rLinks = findRelatedResources({
											subject: q.subjectId,
											question: `${q.question} ${q.explanation}`,
											limit: 1
										});
										if (fLinks.length === 0 && rLinks.length === 0) return null;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-1.5 pt-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400",
													children: t("Linked Study Material:", "সংশ্লিষ্ট সূত্র ও নোট:")
												}),
												fLinks.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => navigateToFormula(f.title),
													className: "inline-flex items-center gap-1 rounded-lg border border-violet-500/35 bg-violet-500/10 hover:bg-violet-500/20 px-2 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate max-w-[180px]",
														children: isBn && f.banglaTitle ? f.banglaTitle : f.title
													})]
												}, f.id)),
												rLinks.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => navigateToResourceSection(r.kind),
													className: "inline-flex items-center gap-1 rounded-lg border border-sky-500/35 bg-sky-500/10 hover:bg-sky-500/20 px-2 py-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate max-w-[180px]",
														children: r.title
													})]
												}, r.id))
											]
										});
									})()
								]
							}, q.id);
						})
					})
				]
			})
		]
	});
}
// src/components/AcademicHubView.tsx
var STREAM_SUBJECTS = {
	Science: [
		"Bangla",
		"English",
		"ICT",
		"Physics",
		"Chemistry",
		"Higher Mathematics",
		"Biology"
	],
	"Arts / Humanities": [
		"Bangla",
		"English",
		"ICT",
		"Civics & Good Governance",
		"Economics",
		"History",
		"Geography"
	],
	"Commerce / Business Studies": [
		"Bangla",
		"English",
		"ICT",
		"Accounting",
		"Business Organization & Management",
		"Finance, Banking & Insurance",
		"Production Management & Marketing"
	]
};
function makeId() {
	return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
function AcademicHubView({ currentUser, appLang = "en", isPro = false, onOpenMonetize = () => {}, onNavigateTab }) {
	const bn = appLang === "bn";
	const normalizedGroup = normalizeAcademicGroup(currentUser.section);
	const track = STREAM_SUBJECTS[normalizedGroup] ? normalizedGroup : "Science";
	const storageKey = `hsc-ultimate-academic-${currentUser.id}`;
	const [chapters, setChapters] = (0, import_react.useState)([]);
	const [tasks, setTasks] = (0, import_react.useState)([]);
	const [workspaceLoaded, setWorkspaceLoaded] = (0, import_react.useState)(false);
	const [backupNotice, setBackupNotice] = (0, import_react.useState)("");
	const [backupError, setBackupError] = (0, import_react.useState)("");
	const backupFileRef = (0, import_react.useRef)(null);
	const [lastActivity] = (0, import_react.useState)(() => {
		const item = readLastStudyActivity();
		return item && item.tab !== "hub" ? item : null;
	});
	const [chapterLaunchRequest, setChapterLaunchRequest] = (0, import_react.useState)(null);
	const [cqLabLaunchRequest, setCqLabLaunchRequest] = (0, import_react.useState)(null);
	const [newSubject, setNewSubject] = (0, import_react.useState)(STREAM_SUBJECTS[track][0]);
	const [newChapter, setNewChapter] = (0, import_react.useState)("");
	const [newTask, setNewTask] = (0, import_react.useState)("");
	const [focusMinutes, setFocusMinutes] = (0, import_react.useState)(25);
	const [focusSeconds, setFocusSeconds] = (0, import_react.useState)(1500);
	const [timerRunning, setTimerRunning] = (0, import_react.useState)(false);
	const [soundMode, setSoundMode] = (0, import_react.useState)("off");
	const soundCtxRef = (0, import_react.useRef)(null);
	const [streaks, setStreaks] = (0, import_react.useState)([]);
	const [mockScores, setMockScores] = (0, import_react.useState)([]);
	const [curriculumModules, setCurriculumModules] = (0, import_react.useState)([]);
	const [curriculumTrackFilter, setCurriculumTrackFilter] = (0, import_react.useState)(track);
	const [curriculumQuery, setCurriculumQuery] = (0, import_react.useState)("");
	const [mcqAnswers, setMcqAnswers] = (0, import_react.useState)({});
	const [mcqTotalCount, setMcqTotalCount] = (0, import_react.useState)(25);
	const [secPerMcq, setSecPerMcq] = (0, import_react.useState)(45);
	const [mcqSecondsLeft, setMcqSecondsLeft] = (0, import_react.useState)(1125);
	const [mcqTotalDurationSec, setMcqTotalDurationSec] = (0, import_react.useState)(1125);
	const [mcqTimerRunning, setMcqTimerRunning] = (0, import_react.useState)(false);
	const [mcqSolvedCount, setMcqSolvedCount] = (0, import_react.useState)(0);
	const [mcqChimeEnabled, setMcqChimeEnabled] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if (soundMode === "off") {
			if (soundCtxRef.current) {
				soundCtxRef.current.close().catch(() => {});
				soundCtxRef.current = null;
			}
			return;
		}
		const Ctx = typeof window !== "undefined" ? window.AudioContext || window.webkitAudioContext : void 0;
		if (!Ctx) return;
		const ctx = new Ctx();
		soundCtxRef.current = ctx;
		const bufferSize = ctx.sampleRate * 2;
		const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
		const data = buffer.getChannelData(0);
		let lastOut = 0;
		for (let i = 0; i < bufferSize; i++) {
			const white = Math.random() * 2 - 1;
			if (soundMode === "brown") {
				lastOut = (lastOut + .02 * white) / 1.02;
				data[i] = lastOut * 2.4;
			} else data[i] = white * .45;
		}
		const source = ctx.createBufferSource();
		source.buffer = buffer;
		source.loop = true;
		const filter = ctx.createBiquadFilter();
		filter.type = soundMode === "rain" ? "bandpass" : "lowpass";
		filter.frequency.value = soundMode === "rain" ? 1100 : 340;
		filter.Q.value = soundMode === "rain" ? .65 : .7;
		const gain = ctx.createGain();
		gain.gain.value = soundMode === "rain" ? .06 : .12;
		source.connect(filter);
		filter.connect(gain);
		gain.connect(ctx.destination);
		source.start();
		return () => {
			try {
				source.stop();
				source.disconnect();
			} catch {}
			ctx.close().catch(() => {});
			if (soundCtxRef.current === ctx) soundCtxRef.current = null;
		};
	}, [soundMode]);
	(0, import_react.useEffect)(() => {
		cacheAcademicHubOffline();
	}, []);
	(0, import_react.useEffect)(() => {
		const unsubStreaks = subscribeToStudyStreaks(setStreaks, () => {});
		const unsubMocks = subscribeToMockTestScores(setMockScores, () => {});
		const unsubCur = subscribeToCurriculumModules(setCurriculumModules, () => {});
		return () => {
			unsubStreaks();
			unsubMocks();
			unsubCur();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		setNewSubject(STREAM_SUBJECTS[track][0]);
		setCurriculumTrackFilter(track);
	}, [track]);
	const myWeakTopics = (0, import_react.useMemo)(() => {
		const mine = mockScores.filter((s) => s.user_id === currentUser.id).sort((a, b) => a.accuracy_pct - b.accuracy_pct);
		return {
			mine,
			weakest: mine[0] || null,
			strongest: mine.length > 0 ? mine[mine.length - 1] : null,
			avgAccuracy: mine.length > 0 ? Math.round(mine.reduce((acc, row) => acc + row.accuracy_pct, 0) / mine.length) : null
		};
	}, [mockScores, currentUser.id]);
	const visibleCurriculum = (0, import_react.useMemo)(() => {
		const byTrack = curriculumTrackFilter === "All" ? curriculumModules : curriculumModules.filter((m) => m.stream === curriculumTrackFilter || m.stream === "Common");
		const q = curriculumQuery.trim().toLowerCase();
		if (!q) return byTrack;
		return byTrack.filter((m) => {
			return [
				m.title,
				m.content,
				m.subject,
				m.stream,
				m.source_label,
				m.mcq_question || "",
				...m.mcq_options || []
			].join(" ").toLowerCase().includes(q);
		});
	}, [
		curriculumModules,
		curriculumTrackFilter,
		curriculumQuery
	]);
	(0, import_react.useEffect)(() => {
		setWorkspaceLoaded(false);
		try {
			const saved = localStorage.getItem(storageKey);
			if (saved) {
				const parsed = JSON.parse(saved);
				setChapters(Array.isArray(parsed.chapters) ? parsed.chapters : []);
				setTasks(Array.isArray(parsed.tasks) ? parsed.tasks : []);
			} else {
				setChapters([]);
				setTasks([]);
			}
		} catch {
			setChapters([]);
			setTasks([]);
		} finally {
			setWorkspaceLoaded(true);
		}
	}, [storageKey]);
	(0, import_react.useEffect)(() => {
		if (!workspaceLoaded) return;
		try {
			localStorage.setItem(storageKey, JSON.stringify({
				chapters,
				tasks
			}));
		} catch {}
		if (typeof window !== "undefined") {
			const done = tasks.filter((task) => task.done).length;
			window.dispatchEvent(new CustomEvent("hsc-study-tasks-updated", { detail: {
				userId: currentUser.id,
				done,
				total: tasks.length
			} }));
		}
	}, [
		storageKey,
		chapters,
		tasks,
		workspaceLoaded,
		currentUser.id
	]);
	const playGentleFinishChime = (0, import_react.useCallback)(() => {
		if (!mcqChimeEnabled || typeof window === "undefined") return;
		const Ctx = window.AudioContext || window.webkitAudioContext;
		if (!Ctx) return;
		try {
			const ctx = new Ctx();
			const now = ctx.currentTime;
			[523.25, 659.25].forEach((freq, idx) => {
				const osc = ctx.createOscillator();
				const gain = ctx.createGain();
				osc.type = "sine";
				osc.frequency.setValueAtTime(freq, now + idx * .14);
				gain.gain.setValueAtTime(.001, now + idx * .14);
				gain.gain.exponentialRampToValueAtTime(.08, now + idx * .14 + .03);
				gain.gain.exponentialRampToValueAtTime(1e-4, now + idx * .14 + .45);
				osc.connect(gain);
				gain.connect(ctx.destination);
				osc.start(now + idx * .14);
				osc.stop(now + idx * .14 + .5);
			});
			window.setTimeout(() => void ctx.close().catch(() => {}), 900);
		} catch {}
	}, [mcqChimeEnabled]);
	(0, import_react.useEffect)(() => {
		if (!mcqTimerRunning) return;
		const id = window.setInterval(() => {
			setMcqSecondsLeft((prev) => {
				if (prev <= 1) {
					window.clearInterval(id);
					setMcqTimerRunning(false);
					playGentleFinishChime();
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(id);
	}, [mcqTimerRunning, playGentleFinishChime]);
	(0, import_react.useEffect)(() => {
		if (!timerRunning) return;
		const timer = window.setInterval(() => {
			setFocusSeconds((value) => {
				if (value <= 1) {
					window.clearInterval(timer);
					setTimerRunning(false);
					return 0;
				}
				return value - 1;
			});
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [timerRunning]);
	const doneCount = chapters.filter((chapter) => chapter.done).length;
	const progress = chapters.length ? Math.round(doneCount / chapters.length * 100) : 0;
	const tasksDone = tasks.filter((task) => task.done).length;
	const sortedTasks = (0, import_react.useMemo)(() => [...tasks].sort((a, b) => a.done === b.done ? b.createdAt - a.createdAt : Number(a.done) - Number(b.done)), [tasks]);
	const addChapter = (event) => {
		event.preventDefault();
		if (!newChapter.trim()) return;
		setChapters((current) => [...current, {
			id: makeId(),
			subject: newSubject,
			title: newChapter.trim(),
			done: false
		}]);
		setNewChapter("");
	};
	const addTask = (event) => {
		event.preventDefault();
		if (!newTask.trim()) return;
		setTasks((current) => [...current, {
			id: makeId(),
			title: newTask.trim(),
			done: false,
			createdAt: Date.now()
		}]);
		setNewTask("");
	};
	const resetTimer = () => {
		setTimerRunning(false);
		setFocusSeconds(focusMinutes * 60);
	};
	const applyMcqPreset = (count, perSec) => {
		const safeCount = Math.max(1, Math.min(200, Math.round(count) || 25));
		const safeSec = Math.max(5, Math.min(300, Math.round(perSec) || 45));
		const total = safeCount * safeSec;
		setMcqTimerRunning(false);
		setMcqTotalCount(safeCount);
		setSecPerMcq(safeSec);
		setMcqTotalDurationSec(total);
		setMcqSecondsLeft(total);
		setMcqSolvedCount(0);
	};
	const adjustMcqTime = (deltaSeconds) => {
		setMcqSecondsLeft((prev) => {
			const next = Math.max(0, prev + deltaSeconds);
			setMcqTotalDurationSec((currTotal) => Math.max(next, currTotal));
			return next;
		});
	};
	const mcqElapsedSec = Math.max(0, mcqTotalDurationSec - mcqSecondsLeft);
	const targetQuestionNum = Math.min(mcqTotalCount, Math.floor(mcqElapsedSec / Math.max(1, secPerMcq)) + 1);
	const currentQuestionElapsed = mcqElapsedSec % Math.max(1, secPerMcq);
	const currentQuestionRemaining = Math.max(0, secPerMcq - currentQuestionElapsed);
	const mcqRemainingPct = mcqTotalDurationSec > 0 ? Math.round(mcqSecondsLeft / mcqTotalDurationSec * 100) : 0;
	const mcqMinsStr = Math.floor(mcqSecondsLeft / 60).toString().padStart(2, "0");
	const mcqSecsStr = (mcqSecondsLeft % 60).toString().padStart(2, "0");
	const minutes = Math.floor(focusSeconds / 60).toString().padStart(2, "0");
	const seconds = (focusSeconds % 60).toString().padStart(2, "0");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 p-4 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-indigo-950 via-slate-900 to-zinc-950 p-6 sm:p-9 text-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -right-10 -top-16 h-64 w-64 rounded-full border-[30px] border-white/5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold uppercase tracking-[0.22em] text-cyan-300",
							children: "Bangladesh HSC student workspace"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight",
							children: "Make every study session count."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 max-w-xl text-sm leading-6 text-slate-300",
							children: [
								"Welcome, ",
								currentUser.nickname || currentUser.full_name.split(" ")[0],
								". Organize your chapters, manage daily study tasks, and run distraction-free focus sprints."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-slate-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: track })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-violet-500/25 bg-violet-50/40 dark:bg-violet-950/15 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
								children: bn ? "দ্রুত ফিরে যান · স্মার্ট ড্যাশবোর্ড" : "Quick Resume · Personal Dashboard"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-zinc-950 dark:text-zinc-50 truncate mt-0.5",
								children: lastActivity ? bn ? `সর্বশেষ কাজ: ${lastActivity.labelBn}` : `Last visited: ${lastActivity.labelEn}` : chapters.some((c) => !c.done) ? bn ? `পরবর্তী অধ্যায়: ${chapters.find((c) => !c.done)?.title}` : `Next chapter: ${chapters.find((c) => !c.done)?.title}` : tasks.some((t) => !t.done) ? bn ? `বাকি কাজ: ${tasks.find((t) => !t.done)?.title}` : `Pending task: ${tasks.find((t) => !t.done)?.title}` : bn ? "আজকের HSC প্রস্তুতি শুরু করুন" : "Jump straight into your HSC study flow"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5",
								children: bn ? `${chapters.filter((c) => !c.done).length}টি অধ্যায় বাকি · ${tasks.filter((t) => !t.done).length}টি দৈনিক কাজ বাকি` : `${chapters.filter((c) => !c.done).length} chapter(s) pending · ${tasks.filter((t) => !t.done).length} daily task(s) left`
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 shrink-0",
					children: [lastActivity && onNavigateTab && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onNavigateTab(lastActivity.tab),
						className: "btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "চালিয়ে যান" : "Resume" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
					}), onNavigateTab && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigateTab("formulas"),
							className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-400 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3.5 w-3.5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "সূত্র ভাণ্ডার" : "Formulas" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigateTab("resources"),
							className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-sky-400 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5 text-sky-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "নোটস ও PDF" : "Notes & PDF" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigateTab("ai-studio"),
							className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-emerald-400 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "AI স্টুডিও" : "AI Studio" })]
						})
					] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-500",
								children: "Chapter progress"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 font-mono text-2xl font-bold tabular-nums",
								children: [progress, "%"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 h-2 rounded-full bg-zinc-100 dark:bg-zinc-800",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 rounded-full bg-violet-500 transition-all",
									style: { width: `${progress}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1.5 text-[11px] text-zinc-500",
								children: [
									doneCount,
									" of ",
									chapters.length,
									" added chapters completed"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-500",
								children: "Study tasks"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 font-mono text-2xl font-bold tabular-nums",
								children: [
									tasksDone,
									"/",
									tasks.length
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-[11px] text-zinc-500",
								children: "Completed in your personal task list"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-between gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-500",
								children: bn ? "দ্রুত লোকাল স্টোরেজ ও ব্যাকআপ" : "Local Storage & Backup"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
								children: bn ? "ডিভাইসে সংরক্ষিত (দ্রুত গতি)" : "Fast on-device storage"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: backupFileRef,
								type: "file",
								accept: "application/json,.json",
								className: "hidden",
								onChange: (e) => {
									const file = e.target.files?.[0];
									e.target.value = "";
									if (!file) return;
									const reader = new FileReader();
									reader.onload = () => {
										try {
											const parsed = parseAcademicBackupJson(String(reader.result || ""));
											setChapters((prev) => {
												const seen = new Set(prev.map((c) => `${c.subject}|${c.title.toLowerCase()}`));
												return [...parsed.chapters.filter((c) => !seen.has(`${c.subject}|${c.title.toLowerCase()}`)), ...prev];
											});
											setTasks((prev) => {
												const seen = new Set(prev.map((t) => t.title.toLowerCase()));
												return [...parsed.tasks.filter((t) => !seen.has(t.title.toLowerCase())), ...prev];
											});
											setBackupError("");
											setBackupNotice(bn ? `ব্যাকআপ যুক্ত হয়েছে: ${parsed.chapters.length}টি অধ্যায় ও ${parsed.tasks.length}টি কাজ।` : `Imported backup: ${parsed.chapters.length} chapter(s) & ${parsed.tasks.length} task(s) merged.`);
										} catch (err) {
											setBackupNotice("");
											setBackupError(err instanceof Error ? err.message : bn ? "সঠিক JSON ব্যাকআপ ফাইল নির্বাচন করুন।" : "Please select a valid HSC OS backup JSON file.");
										}
									};
									reader.readAsText(file);
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setBackupError("");
										triggerAcademicBackupDownload({
											schema: "hsc_os_academic_backup_v1",
											exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
											userId: currentUser.id,
											chapters,
											tasks
										});
										setBackupNotice(bn ? "আপনার অধ্যায় ও কাজের ব্যাকআপ ফাইল ডাউনলোড হয়েছে!" : "Backup file downloaded (.json). Import it anytime on web or Android APK.");
									},
									className: "inline-flex items-center gap-1 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-2.5 py-1.5 text-[11px] font-semibold hover:opacity-90 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "ব্যাকআপ" : "Export JSON" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => backupFileRef.current?.click(),
									className: "inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-400 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "রিস্টোর" : "Import" })]
								})]
							}),
							(backupNotice || backupError) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-[10px] leading-snug ${backupError ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400"}`,
								children: backupError || backupNotice
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DailyCountdownStudyPlanCard, {
				currentUser,
				appLang,
				streaks,
				onLaunchAction: (action) => {
					if (action === "mcq") {
						setChapterLaunchRequest({
							mode: "focus_tab",
							tab: "practice",
							tick: Date.now()
						});
						document.getElementById("hsc-chapter-practice")?.scrollIntoView({
							behavior: "smooth",
							block: "start"
						});
					} else if (action === "cq" || action === "writing") {
						setCqLabLaunchRequest({
							tab: action,
							tick: Date.now()
						});
						document.getElementById("hsc-cq-writing-lab")?.scrollIntoView({
							behavior: "smooth",
							block: "start"
						});
					} else if (action === "formulas") onNavigateTab?.("formulas");
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DailyReviewQueueCard, {
				currentUser,
				appLang,
				onStartMistakeReview: (questionIds) => setChapterLaunchRequest({
					mode: "mistakes",
					questionIds,
					tick: Date.now()
				}),
				onOpenChapterPractice: () => setChapterLaunchRequest({
					mode: "focus_tab",
					tab: "practice",
					tick: Date.now()
				}),
				onOpenFormulas: onNavigateTab ? () => onNavigateTab("formulas") : void 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterMasteryHeatmap, {
				currentUser,
				appLang,
				onPracticeChapter: (chapterId) => {
					setChapterLaunchRequest({
						mode: "chapter",
						chapterId,
						tick: Date.now()
					});
					document.getElementById("hsc-chapter-practice")?.scrollIntoView({
						behavior: "smooth",
						block: "start"
					});
				},
				onOpenFormulas: onNavigateTab ? () => onNavigateTab("formulas") : void 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				id: "hsc-chapter-practice",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterPracticeCenter, {
					currentUser,
					appLang,
					launchRequest: chapterLaunchRequest
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdmissionMockLab, {
				currentUser,
				appLang
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreativeCqWritingLab, {
				appLang,
				launchRequest: cqLabLaunchRequest
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoardCountdownStreakWidget, {
				currentUser,
				appLang,
				externalStreaks: streaks,
				mockScores,
				taskStats: {
					done: tasksDone,
					total: tasks.length
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MilestoneBadgesPanel, {
				currentUser,
				streaks,
				mockScores,
				appLang
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineQuizPanel, {
				currentUser,
				appLang
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HscProMockTest, {
				currentUser,
				isPro,
				appLang,
				onOpenMonetize,
				streaks,
				mockScores
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-4 lg:grid-cols-[1.2fr_.8fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-widest text-violet-500",
								children: "Personal syllabus tracker"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 font-display text-lg font-bold",
								children: "Track your chapters"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-zinc-500",
								children: "Add your own chapter names from your official NCTB syllabus and track completion locally."
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: addChapter,
							className: "grid gap-2 sm:grid-cols-[.8fr_1.2fr_auto]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: newSubject,
									onChange: (e) => setNewSubject(e.target.value),
									className: "rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
									children: STREAM_SUBJECTS[track].map((subject) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: subject,
										children: subject
									}, subject))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: newChapter,
									onChange: (e) => setNewChapter(e.target.value),
									placeholder: "e.g. Vector / Organic Chemistry",
									className: "min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "inline-flex items-center justify-center gap-1 rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), " Add"]
								})
							]
						}),
						chapters.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-xl bg-zinc-50 dark:bg-zinc-900 p-5 text-center text-xs text-zinc-500",
							children: "No chapters added yet. Add your first subject chapter above."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: chapters.map((chapter) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-xl border border-zinc-100 dark:border-zinc-800 px-3 py-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setChapters((list) => list.map((item) => item.id === chapter.id ? {
											...item,
											done: !item.done
										} : item)),
										className: "text-violet-500",
										"aria-label": chapter.done ? "Mark incomplete" : "Mark complete",
										children: chapter.done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-5 w-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `text-xs font-semibold ${chapter.done ? "line-through text-zinc-400" : ""}`,
											children: chapter.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-zinc-500",
											children: chapter.subject
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setChapters((list) => list.filter((item) => item.id !== chapter.id)),
										"aria-label": "Delete chapter",
										className: "text-zinc-400 hover:text-red-500",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
									})
								]
							}, chapter.id))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400",
								children: tLabel(appLang, "Focus session", "ফোকাস সেশন")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 font-display text-lg font-bold",
								children: tLabel(appLang, "Pomodoro timer", "পোমোডোরো টাইমার")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-zinc-500",
								children: tLabel(appLang, "Stay locked into a single topic with ambient study audio.", "একটি নির্দিষ্ট টপিকে মনোযোগ ধরে রাখুন।")
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-slate-950 p-5 text-center text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "mx-auto h-5 w-5 text-cyan-300" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 font-mono text-5xl font-bold tabular-nums",
									children: [
										minutes,
										":",
										seconds
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex justify-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTimerRunning((running) => !running),
										className: "rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold hover:bg-violet-500",
										children: timerRunning ? tLabel(appLang, "Pause", "বিরতি") : tLabel(appLang, "Start focus", "শুরু করুন")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: resetTimer,
										className: "rounded-xl border border-white/20 px-3 py-2 text-xs hover:bg-white/10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "inline h-3 w-3 mr-1" }), tLabel(appLang, "Reset", "রিসেট")]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "h-3.5 w-3.5 text-cyan-500" }), tLabel(appLang, "Focus Soundscape", "ফোকাস সাউন্ড")]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "inline-flex rounded-lg bg-zinc-100 dark:bg-zinc-900 p-0.5 text-[11px] font-semibold",
								children: [
									{
										id: "off",
										en: "Off",
										bn: "বন্ধ"
									},
									{
										id: "rain",
										en: "Soft Rain",
										bn: "বৃষ্টি"
									},
									{
										id: "brown",
										en: "Deep Brown",
										bn: "ফোকাস"
									}
								].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSoundMode(opt.id),
									className: `rounded-md px-2 py-0.5 transition-colors ${soundMode === opt.id ? "bg-cyan-600 text-white" : "text-zinc-600 dark:text-zinc-400"}`,
									children: tLabel(appLang, opt.en, opt.bn)
								}, opt.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs text-zinc-500",
								children: tLabel(appLang, "Session length", "সেশনের সময়")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: focusMinutes,
								onChange: (e) => {
									const nextMins = Number(e.target.value);
									setFocusMinutes(nextMins);
									setTimerRunning(false);
									setFocusSeconds(nextMins * 60);
								},
								className: "rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-2 py-1.5 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 15,
										children: "15 minutes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 25,
										children: "25 minutes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 45,
										children: "45 minutes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 60,
										children: "60 minutes"
									})
								]
							})]
						}),
						focusSeconds === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-lg bg-emerald-500/10 p-2 text-center text-xs text-emerald-600 dark:text-emerald-400",
							children: tLabel(appLang, "Focus session complete. Take a short 5-minute break.", "ফোকাস সেশন সম্পন্ন! ৫ মিনিট বিশ্রাম নিন।")
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-4 lg:grid-cols-2 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-widest text-violet-500",
								children: tLabel(appLang, "Daily planning", "দৈনিক পরিকল্পনা")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 font-display text-lg font-bold",
								children: tLabel(appLang, "My study tasks", "আমার স্টাডি টাস্ক")
							})] }), tasks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400 tabular-nums",
								children: [
									tasksDone,
									"/",
									tasks.length,
									" (",
									Math.round(tasksDone / tasks.length * 100),
									"%)"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: addTask,
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: newTask,
								onChange: (e) => setNewTask(e.target.value),
								placeholder: tLabel(appLang, "Add a task, e.g. Solve Physics CQ set", "একটি টাস্ক যোগ করুন, যেমন: পদার্থবিজ্ঞান CQ সমাধান"),
								className: "min-w-0 flex-1 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2.5 text-xs focus:border-violet-500 focus:outline-none"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								"aria-label": "Add study task",
								className: "rounded-xl bg-violet-600 px-3 py-2 text-white hover:bg-violet-500",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
							})]
						}),
						sortedTasks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-xs text-zinc-500 py-4",
							children: tLabel(appLang, "No tasks planned yet. Complete tasks to fill your daily streak progress ring!", "এখনো কোনো টাস্ক নেই। টাস্ক সম্পন্ন করলে স্ট্রিক প্রগ্রেস রিং পূরণ হবে!")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2 max-h-72 overflow-y-auto pr-1",
							children: sortedTasks.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 px-3 py-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTasks((list) => list.map((item) => item.id === task.id ? {
											...item,
											done: !item.done
										} : item)),
										className: "text-violet-500",
										"aria-label": task.done ? "Reopen task" : "Complete task",
										children: task.done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-4 w-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `flex-1 text-xs ${task.done ? "line-through text-zinc-400" : ""}`,
										children: task.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTasks((list) => list.filter((item) => item.id !== task.id)),
										className: "text-zinc-400 hover:text-red-500",
										"aria-label": "Delete task",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
									})
								]
							}, task.id))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "MCQ Practice Pacer", "MCQ অনুশীলন পেসার") })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 font-display text-lg font-bold",
								children: tLabel(appLang, "Customizable MCQ Countdown", "কাস্টম MCQ কাউন্টডাউন টাইমার")
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setMcqChimeEnabled((v) => !v),
								title: tLabel(appLang, "Toggle completion chime", "সমাপ্তি শব্দ চালু/বন্ধ"),
								className: `inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${mcqChimeEnabled ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-500"}`,
								children: [mcqChimeEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, mcqChimeEnabled ? "Chime On" : "Muted", mcqChimeEnabled ? "শব্দ চালু" : "মিউট") })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: [
								{
									q: 10,
									s: 45,
									labelEn: "10Q · 7.5m",
									labelBn: "১০টি · ৭.৫মি"
								},
								{
									q: 25,
									s: 45,
									labelEn: "25Q · 18m 45s",
									labelBn: "২৫টি · ১৮মি ৪৫সে"
								},
								{
									q: 25,
									s: 60,
									labelEn: "25Q · 25m (Board)",
									labelBn: "২৫টি · ২৫মি (বোর্ড)"
								},
								{
									q: 30,
									s: 60,
									labelEn: "30Q · 30m",
									labelBn: "৩০টি · ৩০মি"
								}
							].map((preset) => {
								const active = mcqTotalCount === preset.q && secPerMcq === preset.s;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => applyMcqPreset(preset.q, preset.s),
									className: `rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${active ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-emerald-400"}`,
									children: tLabel(appLang, preset.labelEn, preset.labelBn)
								}, `${preset.q}_${preset.s}`);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-zinc-500",
									children: tLabel(appLang, "Number of MCQs", "MCQ সংখ্যা")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									max: 200,
									value: mcqTotalCount,
									onChange: (e) => applyMcqPreset(Number(e.target.value), secPerMcq),
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono text-xs tabular-nums"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-zinc-500",
									children: tLabel(appLang, "Seconds per MCQ", "প্রতি MCQ সময় (সেকেন্ড)")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 5,
									max: 300,
									value: secPerMcq,
									onChange: (e) => applyMcqPreset(mcqTotalCount, Number(e.target.value)),
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono text-xs tabular-nums"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-zinc-950 text-white p-4 space-y-3 border border-zinc-800",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-4xl font-extrabold tabular-nums tracking-tight",
										children: [
											mcqMinsStr,
											":",
											mcqSecsStr
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-400 font-mono tabular-nums mt-0.5",
										children: tLabel(appLang, `Target Pace: Q${targetQuestionNum}/${mcqTotalCount} · ${currentQuestionRemaining}s left on Q${targetQuestionNum}`, `টার্গেট পেস: প্রশ্ন ${targetQuestionNum}/${mcqTotalCount} · এই প্রশ্নে ${currentQuestionRemaining}s বাকি`)
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right font-mono tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[10px] uppercase text-zinc-400",
											children: tLabel(appLang, "Solved", "সমাধান")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-lg font-bold text-emerald-400",
											children: [
												mcqSolvedCount,
												"/",
												mcqTotalCount
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 w-full rounded-full bg-zinc-800 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `h-full rounded-full transition-all duration-500 ${mcqRemainingPct <= 15 ? "bg-rose-500" : mcqRemainingPct <= 35 ? "bg-amber-400" : "bg-emerald-500"}`,
										style: { width: `${mcqRemainingPct}%` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												if (mcqSecondsLeft === 0) {
													setMcqSecondsLeft(mcqTotalDurationSec);
													setMcqSolvedCount(0);
												}
												setMcqTimerRunning((r) => !r);
											},
											className: "btn-press rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-white",
											children: mcqTimerRunning ? tLabel(appLang, "Pause", "বিরতি") : mcqSecondsLeft === 0 ? tLabel(appLang, "Restart", "আবার শুরু") : tLabel(appLang, "Start MCQ Timer", "টাইমার শুরু")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => applyMcqPreset(mcqTotalCount, secPerMcq),
											className: "rounded-xl border border-white/15 px-3 py-1.5 text-xs hover:bg-white/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "inline h-3 w-3 mr-1" }), tLabel(appLang, "Reset", "রিসেট")]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 font-mono text-[11px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => adjustMcqTime(60),
											className: "rounded-lg border border-white/15 px-2 py-1 hover:bg-white/10",
											children: "+1m"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setMcqSolvedCount((c) => Math.min(mcqTotalCount, c + 1)),
											className: "rounded-lg bg-violet-600/80 hover:bg-violet-500 px-2.5 py-1 font-sans font-semibold text-white",
											children: ["+1 ", tLabel(appLang, "Done", "শেষ")]
										})]
									})]
								})
							]
						}),
						mcqSecondsLeft === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-xl bg-emerald-500/10 p-2.5 text-center text-xs font-medium text-emerald-700 dark:text-emerald-300",
							children: tLabel(appLang, `Time up! You marked ${mcqSolvedCount} of ${mcqTotalCount} MCQs complete.`, `সময় শেষ! আপনি ${mcqTotalCount}টি MCQ-এর মধ্যে ${mcqSolvedCount}টি সমাধান করেছেন।`)
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-bold uppercase tracking-widest text-violet-500 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Weak-Topic Analytics", "দুর্বল বিষয় বিশ্লেষণ") })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-lg font-bold",
						children: tLabel(appLang, "Subject Readiness & Focus Diagnostics", "বিষয়ভিত্তিক প্রস্তুতি ও ফোকাস")
					})] }), myWeakTopics.avgAccuracy !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-xl border border-violet-300/60 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/30 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 tabular-nums",
						children: tLabel(appLang, `Avg Mock Accuracy: ${myWeakTopics.avgAccuracy}%`, `গড় মক নির্ভুলতা: ${myWeakTopics.avgAccuracy}%`)
					})]
				}), myWeakTopics.mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-4",
					children: tLabel(appLang, "Complete a Mock Test above to automatically identify your lowest-scoring subject and focus priorities.", "আপনার দুর্বল বিষয় ও ফোকাস অগ্রাধিকার শনাক্ত করতে উপরের মক টেস্টে অংশ নিন।")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2.5 sm:grid-cols-2",
						children: [myWeakTopics.weakest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-amber-300/70 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/20 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-semibold text-amber-800 dark:text-amber-300",
								children: tLabel(appLang, "Priority Focus Area", "অগ্রাধিকার ফোকাস")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 mt-0.5",
								children: [
									myWeakTopics.weakest.subject_name,
									" (",
									myWeakTopics.weakest.accuracy_pct,
									"%)"
								]
							})]
						}), myWeakTopics.strongest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-emerald-300/70 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/20 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-semibold text-emerald-800 dark:text-emerald-300",
								children: tLabel(appLang, "Strongest Subject", "সবচেয়ে শক্তিশালী বিষয়")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 mt-0.5",
								children: [
									myWeakTopics.strongest.subject_name,
									" (",
									myWeakTopics.strongest.accuracy_pct,
									"%)"
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: myWeakTopics.mine.slice(0, 6).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-zinc-800 dark:text-zinc-200",
									children: item.subject_name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono tabular-nums text-zinc-500",
									children: [
										item.accuracy_pct,
										"% · ",
										item.attempts,
										" ",
										item.attempts === 1 ? "attempt" : "attempts"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `h-full rounded-full ${item.accuracy_pct < 60 ? "bg-amber-500" : item.accuracy_pct >= 80 ? "bg-emerald-500" : "bg-violet-500"}`,
									style: { width: `${Math.min(100, Math.max(4, item.accuracy_pct))}%` }
								})
							})]
						}, item.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold uppercase tracking-widest text-violet-500 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tLabel(appLang, "Admin Curated Study Library", "অ্যাডমিন কিউরেটেড স্টাডি লাইব্রেরি") })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 font-display text-lg font-bold",
							children: tLabel(appLang, "Track Study Notes & Practice MCQs", "বিভাগভিত্তিক নোটস ও অনুশীলন MCQ")
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								"All",
								"Science",
								"Arts / Humanities",
								"Commerce / Business Studies"
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCurriculumTrackFilter(item),
								className: `rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${curriculumTrackFilter === item ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
								children: item
							}, item))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative max-w-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: curriculumQuery,
								onChange: (e) => setCurriculumQuery(e.target.value),
								placeholder: tLabel(appLang, "Search study notes or MCQs by voice or text...", "মাইকে বলে বা লিখে নোটস ও MCQ খুঁজুন..."),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 pl-9 pr-24 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1",
								children: [curriculumQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCurriculumQuery(""),
									"aria-label": tLabel(appLang, "Clear notes search", "সার্চ মুছুন"),
									className: "flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceSearchButton, {
									appLang,
									showLangChip: true,
									onTranscript: (txt) => setCurriculumQuery(txt)
								})]
							})
						]
					}),
					visibleCurriculum.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 dark:text-zinc-400 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-4",
						children: curriculumQuery.trim() ? tLabel(appLang, `No study notes or MCQs match "${curriculumQuery.trim()}". Try clearing the search.`, `"${curriculumQuery.trim()}" দিয়ে কোনো নোটস বা MCQ পাওয়া যায়নি। সার্চ মুছে আবার দেখুন।`) : tLabel(appLang, "No Admin curated notes or practice MCQs published for this track yet.", "এই বিভাগের জন্য এখনো কোনো অ্যাডমিন কিউরেটেড নোটস বা MCQ প্রকাশ করা হয়নি।")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 md:grid-cols-2",
						children: visibleCurriculum.map((mod) => {
							const selectedOpt = mcqAnswers[mod.id];
							const isAnswered = typeof selectedOpt === "number";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-md bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:text-violet-300",
											children: mod.source_label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] text-zinc-500",
											children: [
												mod.stream,
												" · ",
												mod.subject
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
										children: mod.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap leading-relaxed",
										children: mod.content
									}),
									mod.module_type === "mcq_practice" && mod.mcq_question && mod.mcq_options && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-zinc-900 dark:text-zinc-100",
												children: mod.mcq_question
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-1.5",
												children: mod.mcq_options.map((opt, idx) => {
													const isCorrect = idx === mod.mcq_correct_index;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setMcqAnswers((prev) => ({
															...prev,
															[mod.id]: idx
														})),
														className: `w-full text-left rounded-lg border px-3 py-1.5 text-xs transition-colors cursor-pointer ${!isAnswered ? "border-zinc-200 dark:border-zinc-800 hover:border-violet-400" : isCorrect ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 font-semibold" : selectedOpt === idx ? "border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300" : "border-zinc-200 dark:border-zinc-800 opacity-70"}`,
														children: [
															String.fromCharCode(65 + idx),
															". ",
															opt
														]
													}, `${mod.id}_opt_${idx}`);
												})
											}),
											isAnswered && mod.mcq_explanation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-zinc-600 dark:text-zinc-400 pt-1",
												children: mod.mcq_explanation
											})
										]
									})
								]
							}, mod.id);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl bg-amber-500/10 p-3 text-xs leading-5 text-amber-800 dark:text-amber-200",
				children: "Important note: subject dropdown options and Admin Curated Study Notes/Practice MCQs are educational practice aids and not official NCTB board exam papers. Always verify exact chapter titles and combinations with your education board or college. Chapter tracker and study task data are stored locally on this device for maximum speed — use Export JSON / Import above to back up or move them across devices."
			})
		]
	});
}
export { AcademicHubView };
