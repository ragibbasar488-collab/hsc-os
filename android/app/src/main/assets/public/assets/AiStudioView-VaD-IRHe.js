const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/esm-BNrT0xOB.js","assets/dist-DDUhNgTv.js","assets/preload-helper-BhofnfyO.js"])))=>i.map(i=>d[i]);
import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { Cn as CircleCheck, Ct as LoaderCircle, F as ShieldCheck, Hn as BookMarked, It as Headphones, J as Plus, Nt as History, O as Square, Ot as Layers, S as Trash2, T as Tag, Ut as Folder, V as Scale, Vt as Gauge, Xt as FileSpreadsheet, Y as Play, Yt as FileText, an as Download, c as VolumeX, dt as MicOff, ft as MessageSquare, gn as Clock, in as Eraser, jt as ImagePlus, k as Sparkles, kn as Check, kt as Languages, l as Volume2, nr as require_react, o as Waves, q as Printer, r as X, rn as ExternalLink, t as Zap, tt as PenTool, un as Copy, ut as Mic, v as Upload, z as Send } from "./vendor-icons-CWXogtao.js";
import { E as streamPersonalAiChat, T as streamAnalyzeDocument, b as getFreshIdToken, c as translateSubjectLabel, f as evaluateWithDecisionApi, h as generateAiTts, k as translateAiContentSql, m as generateAiDiagram, n as tLabel, p as fetchStudySummary, r as translateAiResponse, t as containsBanglaScript, u as addStudyLogSql, w as solveAiStream } from "./i18n-DEWcNuYc.js";
import { t as require_jsx_runtime } from "./vendor-react-z6YE1BKX.js";
import { n as stripLatexToPlainText, t as RichMathText } from "./RichMathText-BKatLBFZ.js";
import { i as isNativeCapacitor, o as resolveWsUrl } from "./runtimeOrigin-CH949Rt2.js";
import { n as useVoiceSearch, t as VoiceSearchButton } from "./VoiceSearchButton-dvohhKQV.js";
import { t as printStudySheet } from "./printSheet-BU3u6MCo.js";
import { createFlashcardDeck } from "./store-BKbQSNTh.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
// src/components/DecisionGraderPanel.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PRESET_SAMPLES = [
	{
		task: "grade_answer",
		labelEn: "Grade Physics CQ Answer",
		labelBn: "পদার্থবিজ্ঞান উত্তর মূল্যায়ন",
		subject: "Physics 1st Paper",
		referencePrompt: "State Newton’s Second Law and derive F = ma clearly with SI units.",
		text: "Rate of change of momentum is directly proportional to applied force: F = dp/dt = d(mv)/dt = m dv/dt = ma (for constant mass). Unit of force is Newton (1 N = 1 kg·m/s²)."
	},
	{
		task: "categorize_question",
		labelEn: "Auto-Classify HSC Question",
		labelBn: "HSC প্রশ্ন বিষয় শ্রেণিবিন্যাস",
		subject: "HSC Mixed",
		text: "Find the hybridization state of carbon in ethyne (C2H2) and calculate the bond angle between the sigma bonds."
	},
	{
		task: "verify_claim",
		labelEn: "Verify Biology Claim",
		labelBn: "জীববিজ্ঞান তথ্য যাচাই",
		subject: "Biology",
		text: "During the light-independent (Calvin cycle) stage of C3 photosynthesis, RuBisCO fixes CO2 directly into oxaloacetate inside bundle sheath cells."
	}
];
function DecisionGraderPanel({ lang }) {
	const t = (en, bnText) => tLabel(lang, en, bnText);
	const [task, setTask] = (0, import_react.useState)("grade_answer");
	const [subject, setSubject] = (0, import_react.useState)("Physics 1st Paper");
	const [referencePrompt, setReferencePrompt] = (0, import_react.useState)("");
	const [inputText, setInputText] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [answers, setAnswers] = (0, import_react.useState)(null);
	const applyPreset = (preset) => {
		setTask(preset.task);
		setSubject(preset.subject);
		setReferencePrompt(preset.referencePrompt || "");
		setInputText(preset.text);
		setError("");
		setAnswers(null);
	};
	const handleEvaluate = async () => {
		if (!inputText.trim()) {
			setError(t("Enter an answer, question, or claim to score.", "মূল্যায়নের জন্য উত্তর, প্রশ্ন বা বক্তব্য লিখুন।"));
			return;
		}
		setLoading(true);
		setError("");
		try {
			const res = await evaluateWithDecisionApi({
				task,
				text: inputText.trim(),
				subject,
				referencePrompt: referencePrompt.trim() || void 0
			});
			setAnswers(res.answers);
		} catch (err) {
			setError(err instanceof Error ? err.message : t("Calibrated evaluation failed.", "ক্যালিব্রেটেড মূল্যায়ন ব্যর্থ হয়েছে।"));
			setAnswers(null);
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4 bg-zinc-50/70 dark:bg-zinc-900/40",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "h-4 w-4 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold",
						children: t("Sort, Score & Decide Lab", "ক্যালিব্রেটেড মূল্যায়ন ও শ্রেণিবিন্যাস")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400",
					children: t("Get calibrated probability scores, rubric marks (1–5), subject stream classification, and factual claim confidence without guesswork.", "বোর্ড পরীক্ষার উত্তর ১–৫ রুব্রিকে নম্বর দিন, প্রশ্ন কোন বিষয়ের তা নির্ণয় করুন বা কোনো বৈজ্ঞানিক তথ্য সঠিক কিনা যাচাই করুন।")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-1.5",
					children: [
						{
							id: "grade_answer",
							en: "Grade Answer",
							bn: "উত্তর নম্বর",
							icon: Gauge
						},
						{
							id: "categorize_question",
							en: "Sort Subject",
							bn: "বিষয় বাছাই",
							icon: Tag
						},
						{
							id: "verify_claim",
							en: "Check Claim",
							bn: "তথ্য যাচাই",
							icon: CircleCheck
						}
					].map((item) => {
						const Icon = item.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setTask(item.id);
								setAnswers(null);
								setError("");
							},
							className: `inline-flex items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-semibold transition-colors ${task === item.id ? "border-emerald-600 bg-emerald-600 text-white" : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: lang === "bn" ? item.bn : item.en
							})]
						}, item.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1.5",
					children: PRESET_SAMPLES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => applyPreset(p),
						className: "rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1 text-[11px] font-medium hover:border-emerald-500 transition-colors",
						children: lang === "bn" ? p.labelBn : p.labelEn
					}, p.task))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block space-y-1 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: t("Subject Context", "বিষয়")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: subject,
						onChange: (e) => setSubject(e.target.value),
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs"
					})]
				}),
				task === "grade_answer" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block space-y-1 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: t("Question Being Answered (Optional)", "মূল প্রশ্ন (ঐচ্ছিক)")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: referencePrompt,
						onChange: (e) => setReferencePrompt(e.target.value),
						placeholder: t("e.g. Derive escape velocity from Earth...", "যেমন: মুক্তিবেগের রাশিমালা প্রতিপাদন করো..."),
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block space-y-1 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: task === "grade_answer" ? t("Student Answer Text", "শিক্ষার্থীর লেখা উত্তর") : task === "categorize_question" ? t("Question / Syllabus Snippet", "প্রশ্ন বা অধ্যায়ের অংশ") : t("Statement / Concept Claim", "যাচাইযোগ্য বৈজ্ঞানিক বক্তব্য")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 5,
						value: inputText,
						onChange: (e) => setInputText(e.target.value),
						placeholder: t("Paste your written HSC answer, exam question, or textbook statement here...", "এখানে আপনার HSC উত্তর, প্রশ্ন বা পাঠ্যবইয়ের বক্তব্য লিখুন..."),
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 text-xs resize-none"
					})]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: loading,
					onClick: () => void handleEvaluate(),
					className: "w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 px-4 py-2.5 text-xs font-semibold text-white transition-colors",
					children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "h-4 w-4" }), loading ? t("Computing Calibrated Scores...", "ক্যালিব্রেটেড ফলাফল গণনা হচ্ছে...") : t("Run Calibrated Evaluation", "ক্যালিব্রেটেড মূল্যায়ন চালান")]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4 min-h-[380px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "font-display text-sm font-bold",
					children: t("Calibrated Decision Breakdown", "ক্যালিব্রেটেড ফলাফল ও সম্ভাবনা")
				}), answers && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[11px] font-mono text-emerald-600 dark:text-emerald-400",
					children: [
						answers.length,
						" ",
						t("metrics evaluated", "টি সূচক")
					]
				})]
			}), !answers ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-[260px] flex items-center justify-center text-center text-xs text-zinc-500 max-w-sm mx-auto",
				children: t("Select a task preset or enter text on the left to inspect calibrated probabilities, rubric marks, and confidence.", "বাম পাশ থেকে একটি নমুনা বা আপনার নিজের লেখা দিয়ে ক্যালিব্রেটেড নম্বর ও সম্ভাবনা দেখুন।")
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: answers.map((ans, idx) => {
					const heading = {
						rubric_score: t("Answer Rubric Score (0–4)", "উত্তরের রুব্রিক স্কোর (০–৪)"),
						accurate_logic: t("Scientific Accuracy Probability", "তথ্যের সঠিকতার সম্ভাবনা"),
						focus_area: t("Primary Improvement Area", "উন্নতির প্রধান ক্ষেত্র"),
						stream_subject: t("Detected HSC Subject Stream", "শনাক্তকৃত HSC বিষয়"),
						difficulty: t("Exam Cognitive Difficulty (0–3)", "বোর্ড পরীক্ষার কঠিনতার স্তর (০–৩)"),
						needs_math: t("Requires Calculation / Derivation", "গাণিতিক হিসাব প্রয়োজন কিনা"),
						is_true: t("Factual Truth Probability", "তথ্যটি সত্য হওয়ার সম্ভাবনা"),
						rigor_score: t("Precision & Rigor Score (0–3)", "তথ্যের নির্ভুলতা স্কোর (০–৩)"),
						exam_verdict: t("HSC Board Exam Recommendation", "বোর্ড পরীক্ষার জন্য পরামর্শ")
					}[ans.questionId || ""] || `Metric ${idx + 1}`;
					const confidencePct = typeof ans.confidence === "number" ? Math.round(ans.confidence * 100) : null;
					const probEntries = ans.probabilities ? Object.entries(ans.probabilities) : [];
					const maxScoreLevel = Math.max(1, probEntries.length - 1);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2.5 bg-zinc-50/50 dark:bg-zinc-900/30",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-zinc-900 dark:text-zinc-100",
									children: heading
								}), confidencePct !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-mono text-zinc-500",
									children: [
										t("Confidence:", "আত্মবিশ্বাস:"),
										" ",
										confidencePct,
										"%"
									]
								})]
							}),
							typeof ans.score === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-2xl font-extrabold text-emerald-600 dark:text-emerald-400",
									children: ans.score.toFixed(2)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-zinc-500",
									children: ["/ ", maxScoreLevel]
								})]
							}),
							typeof ans.noul === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs font-mono",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Calibrated Yes Likelihood", "সত্য / হ্যাঁ হওয়ার সম্ভাবনা") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-violet-600 dark:text-violet-400",
										children: [Math.round(ans.noul * 100), "%"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-violet-600 rounded-full",
										style: { width: `${Math.round(ans.noul * 100)}%` }
									})
								})]
							}),
							ans.choice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-bold text-violet-600 dark:text-violet-400",
								children: [
									t("Selected:", "নির্বাচিত:"),
									" ",
									ans.choice,
									ans.legend?.[ans.choice] ? ` — ${ans.legend[ans.choice]}` : ""
								]
							}),
							probEntries.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-1.5 pt-1",
								children: probEntries.map(([key, val]) => {
									const pct = Math.round(Number(val) * 100);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 text-[11px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "truncate text-zinc-700 dark:text-zinc-300",
												children: [key, ans.legend?.[key] ? ` · ${ans.legend[key]}` : ""]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono shrink-0 text-zinc-500",
												children: [pct, "%"]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full bg-emerald-500 rounded-full",
												style: { width: `${Math.max(2, pct)}%` }
											})
										})]
									}, key);
								})
							})
						]
					}, `${ans.questionId || idx}`);
				})
			})]
		})]
	});
}
// src/components/DocumentAnalyzerPanel.tsx
var ACCEPTED_DOC_ATTR = ".pdf,.docx,.xlsx,.pptx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.openxmlformats-officedocument.presentationml.presentation";
function DocumentAnalyzerPanel({ lang }) {
	const t = (en, bnText) => tLabel(lang, en, bnText);
	const inputRef = (0, import_react.useRef)(null);
	const abortRef = (0, import_react.useRef)(null);
	const [selectedFile, setSelectedFile] = (0, import_react.useState)(null);
	const [mode, setMode] = (0, import_react.useState)("summary");
	const [question, setQuestion] = (0, import_react.useState)("");
	const [analyzing, setAnalyzing] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [result, setResult] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		return () => {
			abortRef.current?.abort();
		};
	}, []);
	const handleFilePicked = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		const ext = file.name.split(".").pop()?.toLowerCase() || "";
		if (![
			"pdf",
			"docx",
			"xlsx",
			"pptx"
		].includes(ext)) {
			setError(t("Unsupported format. Choose a .pdf, .docx, .xlsx, or .pptx file.", "অসমর্থিত ফরম্যাট। অনুগ্রহ করে .pdf, .docx, .xlsx অথবা .pptx ফাইল দিন।"));
			return;
		}
		if (file.size > 20971520) {
			setError(t("File size must be 20 MB or smaller.", "ফাইলের আকার ২০ মেগাবাইটের কম হতে হবে।"));
			return;
		}
		setError("");
		setSelectedFile(file);
	};
	const handleStopAnalysis = () => {
		abortRef.current?.abort();
		abortRef.current = null;
		setAnalyzing(false);
	};
	const handleRunAnalysis = async () => {
		if (!selectedFile) {
			setError(t("Please select a PDF, Word (.docx), Excel (.xlsx), or PowerPoint (.pptx) file first.", "প্রথমে একটি PDF, Word (.docx), Excel (.xlsx) বা PowerPoint (.pptx) ফাইল নির্বাচন করুন।"));
			return;
		}
		if (mode === "qa" && !question.trim()) {
			setError(t("Enter a question to ask about your document.", "আপনার ডকুমেন্ট সম্পর্কে প্রশ্ন লিখুন।"));
			return;
		}
		abortRef.current?.abort();
		const controller = new AbortController();
		abortRef.current = controller;
		setAnalyzing(true);
		setError("");
		setResult({
			answer: "",
			fileName: selectedFile.name,
			sizeBytes: selectedFile.size
		});
		let accumulated = "";
		try {
			const meta = await streamAnalyzeDocument({
				file: selectedFile,
				mode,
				language: lang,
				question: question.trim() || void 0
			}, (delta) => {
				accumulated += delta;
				setResult({
					answer: accumulated,
					fileName: selectedFile.name,
					sizeBytes: selectedFile.size
				});
			}, controller.signal);
			if (meta.fileName || typeof meta.sizeBytes === "number") setResult((prev) => prev ? {
				...prev,
				fileName: meta.fileName || prev.fileName,
				sizeBytes: typeof meta.sizeBytes === "number" ? meta.sizeBytes : prev.sizeBytes
			} : prev);
		} catch (err) {
			if (controller.signal.aborted) return;
			if (!accumulated.trim()) setResult(null);
			setError(err instanceof Error ? err.message : t("Document analysis failed.", "ডকুমেন্ট বিশ্লেষণ ব্যর্থ হয়েছে।"));
		} finally {
			if (abortRef.current === controller) abortRef.current = null;
			setAnalyzing(false);
		}
	};
	const formatBytes = (bytes) => {
		if (bytes < 1048576) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
		return `${(bytes / 1048576).toFixed(2)} MB`;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4 bg-zinc-50/70 dark:bg-zinc-900/40",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold",
						children: t("Analyze Docs & Lecture Files", "ডকুমেন্ট ও লেকচার ফাইল বিশ্লেষক")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400",
					children: t("Upload HSC lecture PDFs, Word notes (.docx), lab Excel sheets (.xlsx), or class slides (.pptx) up to 20 MB to summarize key points, extract formulas/tables, or ask grounded Q&A.", "সর্বোচ্চ ২০ MB পর্যন্ত PDF, Word (.docx), Excel (.xlsx) বা PowerPoint (.pptx) আপলোড করে মূল সারসংক্ষেপ, সূত্র/সারণি বের করুন বা প্রশ্নোত্তর পান।")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: inputRef,
					type: "file",
					accept: ACCEPTED_DOC_ATTR,
					onChange: handleFilePicked,
					className: "hidden"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => inputRef.current?.click(),
					className: "w-full rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 hover:border-violet-500 p-4 text-center space-y-1.5 bg-white/70 dark:bg-zinc-950/60 transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-5 w-5 text-violet-500 mx-auto" }), selectedFile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate",
						children: selectedFile.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] font-mono text-zinc-500",
						children: [
							formatBytes(selectedFile.size),
							" · ",
							t("Click to swap file", "অন্য ফাইল বেছে নিন")
						]
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-zinc-800 dark:text-zinc-200",
						children: t("Choose PDF, DOCX, XLSX, or PPTX", "PDF, DOCX, XLSX বা PPTX বেছে নিন")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-zinc-500",
						children: t("Max 20 MB · Lecture sheets, slides, lab data", "সর্বোচ্চ ২০ MB")
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium block",
						children: t("Analysis Task", "বিশ্লেষণের ধরন")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-1.5",
						children: [
							{
								id: "summary",
								en: "Summarize",
								bn: "সারসংক্ষেপ"
							},
							{
								id: "extract",
								en: "Extract Data",
								bn: "তথ্য/সূত্র"
							},
							{
								id: "qa",
								en: "Ask File Q&A",
								bn: "প্রশ্ন করুন"
							}
						].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setMode(opt.id),
							className: `rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${mode === opt.id ? "border-violet-600 bg-violet-600 text-white" : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"}`,
							children: lang === "bn" ? opt.bn : opt.en
						}, opt.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block space-y-1 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: mode === "qa" ? t("Your Question (Required)", "আপনার প্রশ্ন (আবশ্যক)") : t("Optional Focus Question", "ঐচ্ছিক নির্দিষ্ট নির্দেশনা")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 3,
						value: question,
						onChange: (e) => setQuestion(e.target.value),
						placeholder: mode === "qa" ? t("e.g. Which formulas appear on page 3 and how are they derived?", "যেমন: এই ফাইলের মূল সূত্রগুলো ও ব্যবহারের শর্ত কী কী?") : t("Optional: focus on Board CQ topics, lab calculations, or definitions...", "ঐচ্ছিক: বোর্ড সৃজনশীল অংশ বা নির্দিষ্ট অধ্যায়ের ওপর জোর দিন..."),
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 text-xs resize-none"
					})]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: analyzing || !selectedFile,
						onClick: () => void handleRunAnalysis(),
						className: "flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-4 py-2.5 text-xs font-semibold text-white transition-colors",
						children: [analyzing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), analyzing ? result?.answer ? t("Streaming Insights...", "ফলাফল লাইভ আসছে...") : t("Reading Document...", "ফাইল পড়া হচ্ছে...") : t("Analyze Uploaded File", "ফাইল বিশ্লেষণ করুন")]
					}), analyzing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleStopAnalysis,
						className: "inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3.5 w-3.5 fill-current" }), t("Stop", "থামান")]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 min-h-[380px] flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4 text-violet-500 shrink-0" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display text-sm font-bold truncate",
							children: result ? result.fileName : t("Document Insights Output", "ফাইল বিশ্লেষণের ফলাফল")
						}),
						analyzing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 text-[11px] font-medium text-violet-600 dark:text-violet-400 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-violet-500 animate-pulse" }), t("Live", "লাইভ")]
						})
					]
				}), result && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] font-mono text-zinc-500 shrink-0",
					children: formatBytes(result.sizeBytes)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pt-4 flex-1 text-sm leading-relaxed",
				children: !result ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full min-h-[260px] flex items-center justify-center text-center text-xs text-zinc-500 max-w-sm mx-auto",
					children: t("Upload any study PDF, DOCX, XLSX, or PPTX file and run summarization, structured extraction, or file-grounded Q&A here.", "যেকোনো PDF, DOCX, XLSX বা PPTX ফাইল আপলোড করে সারসংক্ষেপ, ডেটা ও সূত্র বা প্রশ্নোত্তর দেখুন।")
				}) : result.answer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, { text: result.answer }), analyzing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "inline-block ml-1 h-4 w-1.5 align-middle rounded-sm bg-violet-500 animate-pulse"
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 py-6 text-xs text-zinc-500 dark:text-zinc-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-violet-500 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Scanning uploaded file…", "ফাইল স্ক্যান করা হচ্ছে…") })]
				})
			})]
		})]
	});
}
// src/lib/pcmAudio.ts
function createAudioContextSafe$1(preferredRate) {
	try {
		return new AudioContext({ sampleRate: preferredRate });
	} catch {
		return new AudioContext();
	}
}
function downsampleBuffer$1(buffer, sampleRate, outSampleRate = 16e3) {
	if (sampleRate === outSampleRate || sampleRate <= 0) return buffer;
	const ratio = sampleRate / outSampleRate;
	const newLength = Math.max(1, Math.round(buffer.length / ratio));
	const result = new Float32Array(newLength);
	for (let i = 0; i < newLength; i++) {
		const pos = i * ratio;
		const idx = Math.floor(pos);
		const frac = pos - idx;
		const s0 = buffer[idx] ?? 0;
		const s1 = buffer[Math.min(idx + 1, buffer.length - 1)] ?? s0;
		result[i] = s0 + (s1 - s0) * frac;
	}
	return result;
}
function floatTo16BitPcmBase64$1(float32) {
	const bytes = new Uint8Array(float32.length * 2);
	const view = new DataView(bytes.buffer);
	for (let i = 0; i < float32.length; i++) {
		const s = Math.max(-1, Math.min(1, float32[i]));
		view.setInt16(i * 2, s < 0 ? s * 32768 : s * 32767, true);
	}
	let binary = "";
	const chunkSize = 32768;
	for (let i = 0; i < bytes.length; i += chunkSize) binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
	return btoa(binary);
}
function base64Pcm24kToFloat32$1(base64) {
	const normalized = base64.replace(/-/g, "+").replace(/_/g, "/");
	const padLen = (4 - normalized.length % 4) % 4;
	const binary = atob(normalized + "=".repeat(padLen));
	const len = binary.length;
	const bytes = new Uint8Array(len);
	for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
	const view = new DataView(bytes.buffer);
	const sampleCount = Math.floor(len / 2);
	const float32 = new Float32Array(sampleCount);
	for (let i = 0; i < sampleCount; i++) float32[i] = view.getInt16(i * 2, true) / 32768;
	return float32;
}
// src/components/LiveTranslatePanel.tsx
var TARGET_LANGUAGES = [
	{
		code: "bn",
		en: "Bangla (বাংলা)",
		bn: "বাংলা (Bangla)"
	},
	{
		code: "en",
		en: "English",
		bn: "ইংরেজি (English)"
	},
	{
		code: "ar",
		en: "Arabic (العربية)",
		bn: "আরবি (Arabic)"
	},
	{
		code: "hi",
		en: "Hindi (हिन्दी)",
		bn: "হিন্দি (Hindi)"
	},
	{
		code: "ur",
		en: "Urdu (اردو)",
		bn: "উর্দু (Urdu)"
	},
	{
		code: "ja",
		en: "Japanese (日本語)",
		bn: "জাপানি (Japanese)"
	},
	{
		code: "ko",
		en: "Korean (한국어)",
		bn: "কোরিয়ান (Korean)"
	},
	{
		code: "zh",
		en: "Chinese (中文)",
		bn: "চাইনিজ (Chinese)"
	},
	{
		code: "es",
		en: "Spanish (Español)",
		bn: "স্প্যানিশ (Spanish)"
	},
	{
		code: "fr",
		en: "French (Français)",
		bn: "ফরাসি (French)"
	},
	{
		code: "de",
		en: "German (Deutsch)",
		bn: "জার্মান (German)"
	}
];
function LiveTranslatePanel({ lang }) {
	const t = (en, bnText) => tLabel(lang, en, bnText);
	const [targetLang, setTargetLang] = (0, import_react.useState)(() => lang === "bn" ? "en" : "bn");
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [error, setError] = (0, import_react.useState)("");
	const [muted, setMuted] = (0, import_react.useState)(false);
	const [micLevel, setMicLevel] = (0, import_react.useState)(0);
	const [duplexMode, setDuplexMode] = (0, import_react.useState)("speaker");
	const [aiSpeaking, setAiSpeaking] = (0, import_react.useState)(false);
	const [entries, setEntries] = (0, import_react.useState)([]);
	const [quickText, setQuickText] = (0, import_react.useState)("");
	const [quickSending, setQuickSending] = (0, import_react.useState)(false);
	const [speakingEntryId, setSpeakingEntryId] = (0, import_react.useState)(null);
	const wsRef = (0, import_react.useRef)(null);
	const inputCtxRef = (0, import_react.useRef)(null);
	const outputCtxRef = (0, import_react.useRef)(null);
	const outputSinkRef = (0, import_react.useRef)(null);
	const micStreamRef = (0, import_react.useRef)(null);
	const processorRef = (0, import_react.useRef)(null);
	const zeroGainRef = (0, import_react.useRef)(null);
	const nextStartTimeRef = (0, import_react.useRef)(0);
	const activeSourcesRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const activeRef = (0, import_react.useRef)(false);
	const mutedRef = (0, import_react.useRef)(false);
	const duplexModeRef = (0, import_react.useRef)("speaker");
	const explicitErrRef = (0, import_react.useRef)(false);
	const aiSpeakingUntilRef = (0, import_react.useRef)(0);
	const lastMicSpeechAtRef = (0, import_react.useRef)(0);
	const wasSendingRef = (0, import_react.useRef)(false);
	const preRollQueueRef = (0, import_react.useRef)([]);
	const playbackResetTimerRef = (0, import_react.useRef)(null);
	const ttsAudioRef = (0, import_react.useRef)(null);
	const listEndRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		mutedRef.current = muted;
	}, [muted]);
	(0, import_react.useEffect)(() => {
		duplexModeRef.current = duplexMode;
	}, [duplexMode]);
	(0, import_react.useEffect)(() => {
		listEndRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "end"
		});
	}, [entries]);
	const appendMergedTranscript = (0, import_react.useCallback)((role, chunk) => {
		const clean = chunk;
		if (!clean) return;
		setEntries((prev) => {
			const nextList = role === "translated" ? prev.map((item) => item.role === "source" && !item.closed ? {
				...item,
				closed: true
			} : item) : [...prev];
			let targetIdx = -1;
			for (let i = nextList.length - 1; i >= 0; i--) {
				if (nextList[i].role === role && !nextList[i].closed) {
					targetIdx = i;
					break;
				}
				if (nextList[i].role !== role && !nextList[i].closed && role === "source") break;
			}
			if (targetIdx !== -1) {
				const current = nextList[targetIdx];
				const needsSpace = current.text.length > 0 && !/[\s\n]$/.test(current.text) && !/^[\s.,!?;:\n]/.test(clean);
				const merged = {
					...current,
					text: `${current.text}${needsSpace ? " " : ""}${clean.trimStart()}`
				};
				const updated = [...nextList];
				updated[targetIdx] = merged;
				return updated;
			}
			return [...nextList.slice(-30), {
				id: `${role}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
				role,
				text: clean.trimStart(),
				closed: false
			}];
		});
	}, []);
	const stopSession = (0, import_react.useCallback)(() => {
		activeRef.current = false;
		wasSendingRef.current = false;
		preRollQueueRef.current = [];
		setStatus("idle");
		setMicLevel(0);
		setAiSpeaking(false);
		aiSpeakingUntilRef.current = 0;
		lastMicSpeechAtRef.current = 0;
		if (playbackResetTimerRef.current !== null) {
			window.clearTimeout(playbackResetTimerRef.current);
			playbackResetTimerRef.current = null;
		}
		activeSourcesRef.current.forEach((src) => {
			try {
				src.stop();
			} catch {}
		});
		activeSourcesRef.current.clear();
		nextStartTimeRef.current = 0;
		try {
			processorRef.current?.disconnect();
		} catch {}
		processorRef.current = null;
		try {
			zeroGainRef.current?.disconnect();
		} catch {}
		zeroGainRef.current = null;
		if (micStreamRef.current) {
			micStreamRef.current.getTracks().forEach((tr) => tr.stop());
			micStreamRef.current = null;
		}
		if (wsRef.current) {
			try {
				wsRef.current.close();
			} catch {}
			wsRef.current = null;
		}
		inputCtxRef.current?.close().catch(() => {});
		inputCtxRef.current = null;
		outputSinkRef.current = null;
		outputCtxRef.current?.close().catch(() => {});
		outputCtxRef.current = null;
	}, []);
	(0, import_react.useEffect)(() => {
		return () => {
			stopSession();
			if (ttsAudioRef.current) {
				ttsAudioRef.current.pause();
				ttsAudioRef.current = null;
			}
		};
	}, [stopSession]);
	const schedulePlayback = (0, import_react.useCallback)((base64Pcm, sampleRate = 24e3) => {
		const ctx = outputCtxRef.current;
		if (!ctx) return;
		if (ctx.state === "suspended") ctx.resume().catch(() => {});
		const samples = base64Pcm24kToFloat32$1(base64Pcm);
		if (samples.length === 0) return;
		const now = ctx.currentTime;
		const isFreshBurst = nextStartTimeRef.current <= now + .004;
		if (isFreshBurst && samples.length > 48) {
			const rampSamples = Math.min(48, samples.length);
			for (let i = 0; i < rampSamples; i++) samples[i] *= i / rampSamples;
		}
		const safeRate = Number.isFinite(sampleRate) && sampleRate >= 8e3 ? sampleRate : 24e3;
		const buffer = ctx.createBuffer(1, samples.length, safeRate);
		buffer.getChannelData(0).set(samples);
		const src = ctx.createBufferSource();
		src.buffer = buffer;
		src.connect(outputSinkRef.current ?? ctx.destination);
		const startAt = isFreshBurst ? now + .05 : nextStartTimeRef.current;
		src.start(startAt);
		nextStartTimeRef.current = startAt + buffer.duration;
		const remainingPlaybackMs = Math.min(8e3, Math.max(0, nextStartTimeRef.current - ctx.currentTime) * 1e3);
		aiSpeakingUntilRef.current = Math.max(aiSpeakingUntilRef.current, Date.now() + remainingPlaybackMs);
		setAiSpeaking(true);
		activeSourcesRef.current.add(src);
		if (playbackResetTimerRef.current !== null) window.clearTimeout(playbackResetTimerRef.current);
		playbackResetTimerRef.current = window.setTimeout(() => {
			if (Date.now() >= aiSpeakingUntilRef.current && activeSourcesRef.current.size === 0) setAiSpeaking(false);
		}, remainingPlaybackMs + 350);
		src.onended = () => {
			activeSourcesRef.current.delete(src);
			if (activeSourcesRef.current.size === 0 && Date.now() >= aiSpeakingUntilRef.current - 50) setAiSpeaking(false);
		};
	}, []);
	const interruptPlayback = (0, import_react.useCallback)(() => {
		activeSourcesRef.current.forEach((src) => {
			try {
				src.stop();
			} catch {}
		});
		activeSourcesRef.current.clear();
		nextStartTimeRef.current = 0;
		aiSpeakingUntilRef.current = 0;
		lastMicSpeechAtRef.current = Date.now();
		setAiSpeaking(false);
	}, []);
	const startSession = async () => {
		stopSession();
		explicitErrRef.current = false;
		setError("");
		setMuted(false);
		mutedRef.current = false;
		setStatus("connecting");
		try {
			if (!navigator.mediaDevices?.getUserMedia) throw new Error(t("Microphone access is not supported here. You can still use quick text translation below.", "এখানে মাইক্রোফোন সমর্থিত নয়। নিচের টেক্সট অনুবাদ বক্স ব্যবহার করতে পারেন।"));
			const inputCtx = createAudioContextSafe$1(16e3);
			const outputCtx = new AudioContext();
			inputCtx.resume().catch(() => {});
			outputCtx.resume().catch(() => {});
			const outGain = outputCtx.createGain();
			outGain.gain.value = 1.12;
			const compressor = outputCtx.createDynamicsCompressor();
			compressor.threshold.value = -18;
			compressor.knee.value = 18;
			compressor.ratio.value = 3;
			compressor.attack.value = .005;
			compressor.release.value = .15;
			outGain.connect(compressor);
			compressor.connect(outputCtx.destination);
			inputCtxRef.current = inputCtx;
			outputCtxRef.current = outputCtx;
			outputSinkRef.current = outGain;
			const token = await getFreshIdToken();
			const stream = await navigator.mediaDevices.getUserMedia({ audio: {
				channelCount: 1,
				echoCancellation: true,
				noiseSuppression: true,
				autoGainControl: true
			} });
			micStreamRef.current = stream;
			const wsUrl = resolveWsUrl(`/ws/translate?token=${encodeURIComponent(token)}&targetLang=${encodeURIComponent(targetLang)}`);
			const ws = new WebSocket(wsUrl);
			wsRef.current = ws;
			let readyReceived = false;
			ws.onmessage = (event) => {
				try {
					const data = JSON.parse(event.data);
					if (data.error) {
						explicitErrRef.current = true;
						setError(data.error);
						stopSession();
						return;
					}
					if (data.ready) {
						readyReceived = true;
						activeRef.current = true;
						setStatus("live");
						const sourceNode = inputCtx.createMediaStreamSource(stream);
						const processor = inputCtx.createScriptProcessor(4096, 1, 1);
						const zeroGain = inputCtx.createGain();
						zeroGain.gain.value = 0;
						processor.onaudioprocess = (audioEvt) => {
							if (!activeRef.current || ws.readyState !== WebSocket.OPEN) return;
							if (mutedRef.current) {
								setMicLevel(0);
								if (wasSendingRef.current) {
									wasSendingRef.current = false;
									ws.send(JSON.stringify({ audioStreamEnd: true }));
								}
								lastMicSpeechAtRef.current = 0;
								preRollQueueRef.current = [];
								return;
							}
							const nowMs = Date.now();
							if (duplexModeRef.current === "speaker" && (activeSourcesRef.current.size > 0 || nowMs < aiSpeakingUntilRef.current + 450)) {
								setMicLevel(0);
								lastMicSpeechAtRef.current = 0;
								preRollQueueRef.current = [];
								return;
							}
							const raw = audioEvt.inputBuffer.getChannelData(0);
							let sumSq = 0;
							for (let i = 0; i < raw.length; i += 8) sumSq += raw[i] * raw[i];
							const rms = Math.sqrt(sumSq / Math.max(1, raw.length / 8));
							setMicLevel(Math.min(100, Math.round(rms * 420)));
							const b64 = floatTo16BitPcmBase64$1(downsampleBuffer$1(raw, inputCtx.sampleRate, 16e3));
							if (rms > (activeSourcesRef.current.size > 0 ? .012 : .0016)) lastMicSpeechAtRef.current = nowMs;
							if (lastMicSpeechAtRef.current > 0 && nowMs - lastMicSpeechAtRef.current <= 1400) {
								if (!wasSendingRef.current && preRollQueueRef.current.length > 0) {
									for (const preFrame of preRollQueueRef.current) ws.send(JSON.stringify({ audio: preFrame }));
									preRollQueueRef.current = [];
								}
								wasSendingRef.current = true;
								ws.send(JSON.stringify({ audio: b64 }));
							} else {
								if (wasSendingRef.current) {
									wasSendingRef.current = false;
									ws.send(JSON.stringify({ audioStreamEnd: true }));
								}
								preRollQueueRef.current.push(b64);
								if (preRollQueueRef.current.length > 3) preRollQueueRef.current.shift();
							}
						};
						sourceNode.connect(processor);
						processor.connect(zeroGain);
						zeroGain.connect(inputCtx.destination);
						processorRef.current = processor;
						zeroGainRef.current = zeroGain;
						return;
					}
					if (data.interrupted) {
						activeSourcesRef.current.forEach((src) => {
							try {
								src.stop();
							} catch {}
						});
						activeSourcesRef.current.clear();
						nextStartTimeRef.current = 0;
						aiSpeakingUntilRef.current = 0;
						setAiSpeaking(false);
					}
					if (data.audio) schedulePlayback(data.audio, data.sampleRate || 24e3);
					if (data.inputTranscript) appendMergedTranscript("source", data.inputTranscript);
					if (data.outputTranscript) appendMergedTranscript("translated", data.outputTranscript);
					if (data.turnComplete) setEntries((prev) => prev.map((item) => !item.closed ? {
						...item,
						closed: true
					} : item));
				} catch {}
			};
			ws.onerror = () => {
				if (!explicitErrRef.current) setError(t("Live speech translation connection failed. Please try again or use quick text translation below.", "লাইভ স্পিচ অনুবাদ সংযোগ ব্যর্থ হয়েছে। আবার চেষ্টা করুন অথবা নিচের টেক্সট অনুবাদ ব্যবহার করুন।"));
				stopSession();
			};
			ws.onclose = () => {
				if (!readyReceived && !explicitErrRef.current) setError(t("Live translation session closed before starting. Check your network and try again.", "শুরু হওয়ার আগেই লাইভ অনুবাদ সংযোগ বিচ্ছিন্ন হয়েছে। ইন্টারনেট যাচাই করে আবার চেষ্টা করুন।"));
				if (activeRef.current) stopSession();
				else setStatus("idle");
			};
		} catch (err) {
			setError(err instanceof Error ? err.message : "Unable to start microphone translation.");
			stopSession();
		}
	};
	const handleQuickTextTranslate = async (e) => {
		e.preventDefault();
		const cleaned = quickText.trim();
		if (!cleaned || quickSending) return;
		setQuickSending(true);
		setError("");
		const targetMode = targetLang === "bn" ? "bn" : "en";
		const srcId = `${Date.now()}_qsrc`;
		const trId = `${Date.now()}_qtr`;
		setEntries((prev) => [...prev.slice(-28), {
			id: srcId,
			role: "source",
			text: cleaned,
			closed: true
		}]);
		setQuickText("");
		try {
			const res = await translateAiContentSql({
				text: cleaned,
				targetLang: targetMode
			});
			setEntries((prev) => [...prev.slice(-28), {
				id: trId,
				role: "translated",
				text: res.translatedText,
				closed: true
			}]);
		} catch (err) {
			setError(err instanceof Error ? err.message : t("Text translation could not finish right now.", "এই মুহূর্তে অনুবাদ সম্পন্ন করা যায়নি।"));
		} finally {
			setQuickSending(false);
		}
	};
	const handleReadTranslatedAloud = async (entry) => {
		if (speakingEntryId === entry.id) {
			if (ttsAudioRef.current) {
				ttsAudioRef.current.pause();
				ttsAudioRef.current = null;
			}
			setSpeakingEntryId(null);
			return;
		}
		setSpeakingEntryId(entry.id);
		try {
			const res = await generateAiTts({
				text: entry.text.slice(0, 1200),
				voiceName: "Kore"
			});
			if (ttsAudioRef.current) ttsAudioRef.current.pause();
			const audio = new Audio(res.audioDataUrl);
			ttsAudioRef.current = audio;
			audio.onended = () => setSpeakingEntryId(null);
			audio.onerror = () => setSpeakingEntryId(null);
			await audio.play();
		} catch {
			setSpeakingEntryId(null);
		}
	};
	const targetMeta = TARGET_LANGUAGES.find((item) => item.code === targetLang);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4 bg-zinc-50/70 dark:bg-zinc-900/40",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "h-4 w-4 text-cyan-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold",
						children: t("Live Speech-to-Speech Translator", "লাইভ ভয়েস-টু-ভয়েস অনুবাদক")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400",
					children: t("Speak naturally into your mic in any language and hear instant spoken translation with live dual captions — ideal for bilingual HSC study lectures and pronunciation.", "মাইক্রোফোনে যেকোনো ভাষায় বলুন এবং সাথে সাথে নির্বাচিত ভাষায় কণ্ঠ ও লিখিত অনুবাদ শুনুন ও দেখুন।")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block space-y-1 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: t("Translate Speech Into", "অনুবাদের লক্ষ্য ভাষা")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: targetLang,
						disabled: status !== "idle",
						onChange: (e) => setTargetLang(e.target.value),
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs",
						children: TARGET_LANGUAGES.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: l.code,
							children: lang === "bn" ? l.bn : l.en
						}, l.code))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium block",
						children: t("Audio Environment (Echo Guard)", "অডিও পরিবেশ (ইকো গার্ড)")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setDuplexMode("speaker"),
							className: `inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition-colors ${duplexMode === "speaker" ? "border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" }), t("Speaker Safe", "স্পিকার সেফ")]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setDuplexMode("headphones"),
							className: `inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition-colors ${duplexMode === "headphones" ? "border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "h-3.5 w-3.5" }), t("Earphones (Duplex)", "হেডফোন")]
						})]
					})]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: status === "idle" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void startSession(),
						className: "flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 py-2.5 text-xs font-semibold text-white transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-4 w-4" }), t("Start Live Translator", "লাইভ অনুবাদ শুরু করুন")]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: status !== "live",
							onClick: () => setMuted((m) => !m),
							className: `inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${muted ? "border-amber-500/50 bg-amber-500/10 text-amber-600 dark:text-amber-300" : "border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200"}`,
							children: [muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-4 w-4 text-emerald-500" }), muted ? t("Unmute", "আনমিউট") : t("Mute", "মিউট")]
						}),
						aiSpeaking && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: interruptPlayback,
							className: "inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-500/50 bg-cyan-500/10 px-3 py-2.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3.5 w-3.5" }), t("Interrupt & Speak", "থামিয়ে বলুন")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: stopSession,
							className: "flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-500 px-4 py-2.5 text-xs font-semibold text-white transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3.5 w-3.5" }), status === "connecting" ? t("Connecting...", "সংযোগ হচ্ছে...") : t("Stop Translator", "অনুবাদ থামান")]
						})
					] })
				}),
				status === "live" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-[11px] font-mono text-zinc-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Mic Level", "মাইক ইনপুট") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: muted ? t("MUTED", "মিউট") : aiSpeaking && duplexMode === "speaker" ? t("AI SPEAKING · ECHO GUARD", "AI বলছে · ইকো গার্ড") : `${micLevel}%` })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-cyan-500 transition-transform duration-75 origin-left",
							style: { transform: `scaleX(${micLevel / 100})` }
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-[11px] font-mono text-zinc-500 flex items-center justify-between pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5 text-cyan-500" }), targetMeta ? lang === "bn" ? targetMeta.bn : targetMeta.en : targetLang]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "16kHz In / 24kHz Out" })]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col h-[460px]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xs font-bold uppercase tracking-wide text-zinc-500",
						children: t("Live Translation Transcript", "তাৎক্ষণিক অনুবাদ ও মূল কথা")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setEntries([]),
						className: "inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), t("Clear", "মুছুন")]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto p-4 space-y-3 text-sm",
					children: [entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full flex items-center justify-center text-center text-xs text-zinc-500 max-w-sm mx-auto",
						children: t("Press \"Start Live Translator\" and speak clearly, or type any sentence below to translate silently.", "\"লাইভ অনুবাদ শুরু করুন\" বাটনে ক্লিক করে কথা বলুন, অথবা নিচে লিখে সাথে সাথে অনুবাদ করুন।")
					}) : entries.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${item.role === "source" ? "bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 ml-8 border border-zinc-200 dark:border-zinc-800" : "bg-cyan-50 dark:bg-cyan-950/35 text-zinc-900 dark:text-zinc-100 mr-8 border border-cyan-200 dark:border-cyan-800/50"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 mb-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-bold uppercase tracking-wider opacity-60",
								children: item.role === "source" ? t("Spoken / Input", "মূল বক্তব্য") : t("Translated Output", "অনূদিত ফলাফল")
							}), item.role === "translated" && item.text.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleReadTranslatedAloud(item),
								title: t("Listen", "শুনুন"),
								className: "inline-flex items-center gap-1 text-[10px] font-semibold text-cyan-700 dark:text-cyan-300 hover:underline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3 w-3" }), speakingEntryId === item.id ? t("Stop", "থামান") : t("Listen", "শুনুন")]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "whitespace-pre-wrap",
							children: item.text
						})]
					}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: listEndRef })]
				}),
				(targetLang === "en" || targetLang === "bn") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleQuickTextTranslate,
					className: "border-t border-zinc-200 dark:border-zinc-800 p-2.5 flex items-center gap-2 bg-zinc-50/70 dark:bg-zinc-900/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: quickText,
						onChange: (e) => setQuickText(e.target.value),
						placeholder: t("Quick silent text translate (e.g. HSC term or sentence)...", "লিখে অনুবাদ করুন (নীরব পরিবেশের জন্য)..."),
						className: "flex-1 min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: !quickText.trim() || quickSending,
						className: "inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 px-3 py-2 text-xs font-semibold text-white",
						children: [quickSending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Translate", "অনুবাদ") })]
					})]
				})
			]
		})]
	});
}
// src/components/PersonalAiTutorChat.tsx
var MAX_THREADS = 25;
var GEMINI_WEB_URL = "https://gemini.google.com/app";
var CHATGPT_WEB_URL = "https://chatgpt.com";
var CHAT_SUBJECTS = [
	{
		id: "Auto / General HSC",
		en: "Auto / General",
		bn: "অটো / সাধারণ"
	},
	{
		id: "Physics",
		en: "Physics",
		bn: "পদার্থবিজ্ঞান"
	},
	{
		id: "Chemistry",
		en: "Chemistry",
		bn: "রসায়ন"
	},
	{
		id: "Higher Math",
		en: "Higher Math",
		bn: "উচ্চতর গণিত"
	},
	{
		id: "Biology",
		en: "Biology",
		bn: "জীববিজ্ঞান"
	},
	{
		id: "ICT",
		en: "ICT",
		bn: "আইসিটি"
	},
	{
		id: "Bangla",
		en: "Bangla",
		bn: "বাংলা"
	},
	{
		id: "English",
		en: "English",
		bn: "ইংরেজি"
	},
	{
		id: "Accounting",
		en: "Accounting",
		bn: "হিসাববিজ্ঞান"
	},
	{
		id: "Economics",
		en: "Economics",
		bn: "অর্থনীতি"
	}
];
var STARTER_PROMPTS = [
	{
		subject: "Physics",
		labelEn: "Explain Projectile Motion",
		labelBn: "প্রাসের গতি সহজ ব্যাখ্যা",
		promptEn: "Explain Projectile Motion formulas (T, H, R) with one quick HSC board example.",
		promptBn: "প্রাসের গতির সূত্রগুলো (T, H, R) একটি সহজ HSC বোর্ড উদাহরণসহ বুঝিয়ে দাও।"
	},
	{
		subject: "Chemistry",
		labelEn: "Buffer pH Shortcut",
		labelBn: "বাফার দ্রবণের pH শর্টকাট",
		promptEn: "Teach me the Henderson-Hasselbalch shortcut for acidic buffer pH with a numerical.",
		promptBn: "অম্লীয় বাফার দ্রবণের pH বের করার হেন্ডারসন-হ্যাসেলবাল্ক শর্টকাট একটি অঙ্কসহ শেখাও।"
	},
	{
		subject: "ICT",
		labelEn: "Logic Gate Truth Table",
		labelBn: "লজিক গেট সত্যক সারণি",
		promptEn: "Compare NAND and NOR universal gates with Boolean expressions and truth tables.",
		promptBn: "NAND এবং NOR সর্বজনীন গেটের বুলিয়ান সমীকরণ ও সত্যক সারণি সহজভাবে তুলনা করে দাও।"
	},
	{
		subject: "English",
		labelEn: "Completing Sentence Rules",
		labelBn: "Completing Sentence নিয়ম",
		promptEn: "Give me the 5 most repeated HSC Completing Sentence rules with examples.",
		promptBn: "HSC পরীক্ষায় সবচেয়ে বেশি আসা ৫টি Completing Sentence নিয়ম উদাহরণসহ দাও।"
	}
];
function storageKeyForUser(userId) {
	return `hsc_os_personal_ai_chats_v1_${userId}`;
}
function makeThreadId() {
	return `chat_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}
function makeMsgId(prefix) {
	return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
}
function loadUserThreads(userId) {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(storageKeyForUser(userId));
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((item) => {
			if (!item || typeof item !== "object") return false;
			const rec = item;
			return typeof rec.id === "string" && typeof rec.title === "string" && Array.isArray(rec.messages);
		}).slice(0, MAX_THREADS);
	} catch {
		return [];
	}
}
function saveUserThreads(userId, threads) {
	if (typeof window === "undefined") return;
	try {
		const safeThreads = threads.slice(0, MAX_THREADS).map((th) => ({
			...th,
			messages: th.messages.map((m) => ({
				...m,
				imagePreview: m.imagePreview && m.imagePreview.length < 22e4 ? m.imagePreview : void 0
			}))
		}));
		window.localStorage.setItem(storageKeyForUser(userId), JSON.stringify(safeThreads));
	} catch {
		try {
			const stripped = threads.slice(0, MAX_THREADS).map((th) => ({
				...th,
				messages: th.messages.map(({ imagePreview: _ignored, ...rest }) => rest)
			}));
			window.localStorage.setItem(storageKeyForUser(userId), JSON.stringify(stripped));
		} catch {}
	}
}
function deriveThreadTitle(text) {
	const clean = text.replace(/\s+/g, " ").trim();
	if (!clean) return "Photo Question";
	return clean.length > 46 ? `${clean.slice(0, 44)}…` : clean;
}
function PersonalAiTutorChat({ currentUser, lang }) {
	const t = (0, import_react.useCallback)((en, bn) => tLabel(lang, en, bn), [lang]);
	const isNative = (0, import_react.useMemo)(() => isNativeCapacitor(), []);
	const [threads, setThreads] = (0, import_react.useState)(() => loadUserThreads(currentUser.id));
	const [activeThreadId, setActiveThreadId] = (0, import_react.useState)(() => {
		return loadUserThreads(currentUser.id)[0]?.id ?? null;
	});
	const [folderFilter, setFolderFilter] = (0, import_react.useState)("ALL");
	const [subject, setSubject] = (0, import_react.useState)(CHAT_SUBJECTS[0].id);
	const [replyLang, setReplyLang] = (0, import_react.useState)(() => lang === "bn" ? "bn" : "en");
	const [draft, setDraft] = (0, import_react.useState)("");
	const [attachedImage, setAttachedImage] = (0, import_react.useState)(null);
	const [streaming, setStreaming] = (0, import_react.useState)(false);
	const [streamingMsgId, setStreamingMsgId] = (0, import_react.useState)(null);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)("");
	const [copiedId, setCopiedId] = (0, import_react.useState)(null);
	const [savedCardMsgId, setSavedCardMsgId] = (0, import_react.useState)(null);
	const [savingCardMsgId, setSavingCardMsgId] = (0, import_react.useState)(null);
	const [speakingMsgId, setSpeakingMsgId] = (0, import_react.useState)(null);
	const [handsFreeMode, setHandsFreeMode] = (0, import_react.useState)(false);
	const [voiceEngine, setVoiceEngine] = (0, import_react.useState)("instant");
	const [voicePhase, setVoicePhase] = (0, import_react.useState)("idle");
	const [handoffNotice, setHandoffNotice] = (0, import_react.useState)("");
	const [showMobileHistory, setShowMobileHistory] = (0, import_react.useState)(false);
	const [confirmClearAll, setConfirmClearAll] = (0, import_react.useState)(false);
	const abortRef = (0, import_react.useRef)(null);
	const scrollEndRef = (0, import_react.useRef)(null);
	const noticeTimerRef = (0, import_react.useRef)(null);
	const autoListenTimerRef = (0, import_react.useRef)(null);
	const textareaRef = (0, import_react.useRef)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const voiceBaseDraftRef = (0, import_react.useRef)("");
	const audioElRef = (0, import_react.useRef)(null);
	const handsFreeRef = (0, import_react.useRef)(false);
	const streamingRef = (0, import_react.useRef)(false);
	const spokenCursorRef = (0, import_react.useRef)(0);
	const speechQueueRef = (0, import_react.useRef)([]);
	const speechPumpActiveRef = (0, import_react.useRef)(false);
	const sendMessageRef = (0, import_react.useRef)(async () => {});
	const restartListeningRef = (0, import_react.useRef)(() => {});
	(0, import_react.useEffect)(() => {
		handsFreeRef.current = handsFreeMode;
	}, [handsFreeMode]);
	(0, import_react.useEffect)(() => {
		streamingRef.current = streaming;
	}, [streaming]);
	const stopSpeech = (0, import_react.useCallback)(() => {
		if (autoListenTimerRef.current) {
			window.clearTimeout(autoListenTimerRef.current);
			autoListenTimerRef.current = null;
		}
		speechQueueRef.current = [];
		speechPumpActiveRef.current = false;
		if (audioElRef.current) {
			try {
				audioElRef.current.pause();
				audioElRef.current.src = "";
			} catch {}
			audioElRef.current = null;
		}
		if (typeof window !== "undefined" && "speechSynthesis" in window) try {
			window.speechSynthesis.cancel();
		} catch {}
		setSpeakingMsgId(null);
		setVoicePhase((prev) => prev === "speaking" ? "idle" : prev);
	}, []);
	const scheduleAutoListen = (0, import_react.useCallback)(() => {
		if (!handsFreeRef.current) return;
		if (autoListenTimerRef.current) window.clearTimeout(autoListenTimerRef.current);
		autoListenTimerRef.current = window.setTimeout(() => {
			autoListenTimerRef.current = null;
			if (handsFreeRef.current && !streamingRef.current) restartListeningRef.current();
		}, 480);
	}, []);
	const pumpSpeechQueue = (0, import_react.useCallback)((msgId, onAllDone) => {
		if (speechPumpActiveRef.current) return;
		const next = speechQueueRef.current.shift();
		if (!next) {
			if (!streamingRef.current) {
				setSpeakingMsgId(null);
				setVoicePhase((prev) => prev === "speaking" ? "idle" : prev);
				onAllDone?.();
			}
			return;
		}
		if (typeof window === "undefined" || !("speechSynthesis" in window)) {
			speechQueueRef.current = [];
			return;
		}
		const clean = stripLatexToPlainText(next).trim();
		if (!clean) {
			pumpSpeechQueue(msgId, onAllDone);
			return;
		}
		speechPumpActiveRef.current = true;
		setSpeakingMsgId(msgId);
		setVoicePhase("speaking");
		const utter = new SpeechSynthesisUtterance(clean);
		utter.lang = containsBanglaScript(clean) ? "bn-BD" : "en-US";
		utter.rate = 1.03;
		const finishOne = () => {
			speechPumpActiveRef.current = false;
			if (speechQueueRef.current.length > 0) pumpSpeechQueue(msgId, onAllDone);
			else if (!streamingRef.current) {
				setSpeakingMsgId(null);
				setVoicePhase((prev) => prev === "speaking" ? "idle" : prev);
				onAllDone?.();
			}
		};
		utter.onend = finishOne;
		utter.onerror = finishOne;
		window.speechSynthesis.speak(utter);
	}, []);
	const enqueueCompleteSentences = (0, import_react.useCallback)((msgId, fullText, flushRemaining = false) => {
		const unread = fullText.slice(spokenCursorRef.current);
		if (!unread) {
			if (flushRemaining && !speechPumpActiveRef.current && speechQueueRef.current.length === 0) {
				setSpeakingMsgId(null);
				setVoicePhase((prev) => prev === "speaking" ? "idle" : prev);
				scheduleAutoListen();
			}
			return;
		}
		if (flushRemaining) {
			const tail = unread.trim();
			spokenCursorRef.current = fullText.length;
			if (tail) {
				speechQueueRef.current.push(tail);
				pumpSpeechQueue(msgId, scheduleAutoListen);
			} else if (!speechPumpActiveRef.current && speechQueueRef.current.length === 0) {
				setSpeakingMsgId(null);
				setVoicePhase((prev) => prev === "speaking" ? "idle" : prev);
				scheduleAutoListen();
			}
			return;
		}
		const boundaryRegex = /[।.!?]+(?:\s+|$)|\n+/g;
		let lastEnd = 0;
		let match;
		while ((match = boundaryRegex.exec(unread)) !== null) {
			const end = match.index + match[0].length;
			const segment = unread.slice(lastEnd, end).trim();
			if (segment.length >= 10) {
				speechQueueRef.current.push(segment);
				lastEnd = end;
			}
		}
		if (lastEnd > 0) {
			spokenCursorRef.current += lastEnd;
			pumpSpeechQueue(msgId, scheduleAutoListen);
		}
	}, [pumpSpeechQueue, scheduleAutoListen]);
	const handsFreeVoice = useVoiceSearch({
		appLang: replyLang === "bn" ? "bn" : "en",
		onTranscript: (spoken) => {
			if (handsFreeRef.current) setDraft(spoken);
		},
		onFinalTranscript: (finalText) => {
			if (!handsFreeRef.current) return;
			const clean = finalText.trim();
			if (!clean) return;
			sendMessageRef.current(clean);
		}
	});
	(0, import_react.useEffect)(() => {
		restartListeningRef.current = () => {
			if (!handsFreeRef.current || streamingRef.current) return;
			setVoicePhase("listening");
			handsFreeVoice.start();
		};
	}, [handsFreeVoice]);
	(0, import_react.useEffect)(() => {
		if (!handsFreeMode) return;
		if (handsFreeVoice.isListening) setVoicePhase("listening");
		else if (!streaming && !speakingMsgId && voicePhase === "listening") setVoicePhase("idle");
	}, [
		handsFreeMode,
		handsFreeVoice.isListening,
		streaming,
		speakingMsgId,
		voicePhase
	]);
	const stopHandsFreeSession = (0, import_react.useCallback)(() => {
		handsFreeRef.current = false;
		setHandsFreeMode(false);
		handsFreeVoice.stop();
		stopSpeech();
		setVoicePhase("idle");
	}, [handsFreeVoice, stopSpeech]);
	const toggleHandsFreeMode = (0, import_react.useCallback)(() => {
		if (handsFreeMode) {
			stopHandsFreeSession();
			return;
		}
		if (!handsFreeVoice.isSupported) {
			setErrorMsg(t("Hands-free voice input is not supported in this browser. Try Chrome or the Android app.", "এই ব্রাউজারে হ্যান্ডস-ফ্রি ভয়েস ইনপুট সাপোর্ট নেই। Chrome বা Android অ্যাপ ব্যবহার করুন।"));
			return;
		}
		stopSpeech();
		handsFreeRef.current = true;
		setHandsFreeMode(true);
		setErrorMsg("");
		setVoicePhase("listening");
		handsFreeVoice.start();
	}, [
		handsFreeMode,
		handsFreeVoice,
		stopHandsFreeSession,
		stopSpeech,
		t
	]);
	(0, import_react.useEffect)(() => {
		abortRef.current?.abort();
		stopHandsFreeSession();
		const loaded = loadUserThreads(currentUser.id);
		setThreads(loaded);
		setActiveThreadId(loaded[0]?.id ?? null);
		setFolderFilter("ALL");
		setStreaming(false);
		setStreamingMsgId(null);
		setErrorMsg("");
		setConfirmClearAll(false);
		setAttachedImage(null);
	}, [currentUser.id, stopHandsFreeSession]);
	(0, import_react.useEffect)(() => {
		saveUserThreads(currentUser.id, threads);
	}, [currentUser.id, threads]);
	(0, import_react.useEffect)(() => {
		return () => {
			abortRef.current?.abort();
			handsFreeRef.current = false;
			stopSpeech();
			if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
		};
	}, [stopSpeech]);
	const activeThread = (0, import_react.useMemo)(() => threads.find((th) => th.id === activeThreadId) ?? null, [threads, activeThreadId]);
	const folderCounts = (0, import_react.useMemo)(() => {
		const counts = /* @__PURE__ */ new Map();
		for (const th of threads) {
			const key = th.subject || "Auto / General HSC";
			counts.set(key, (counts.get(key) || 0) + 1);
		}
		return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
	}, [threads]);
	const visibleThreads = (0, import_react.useMemo)(() => {
		if (folderFilter === "ALL") return threads;
		return threads.filter((th) => (th.subject || "Auto / General HSC") === folderFilter);
	}, [threads, folderFilter]);
	(0, import_react.useEffect)(() => {
		if (activeThread?.subject) setSubject(activeThread.subject);
	}, [activeThread?.id, activeThread?.subject]);
	(0, import_react.useEffect)(() => {
		if (activeThread?.messages.length || streaming) scrollEndRef.current?.scrollIntoView({
			behavior: streaming ? "auto" : "smooth",
			block: "end"
		});
	}, [
		activeThread?.messages.length,
		streaming,
		activeThread?.messages[activeThread.messages.length - 1]?.text.length
	]);
	const showNotice = (0, import_react.useCallback)((msg) => {
		setHandoffNotice(msg);
		if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
		noticeTimerRef.current = window.setTimeout(() => {
			setHandoffNotice("");
		}, 3400);
	}, []);
	const copyTextSafe = (0, import_react.useCallback)(async (text) => {
		const clean = text.trim();
		if (!clean) return false;
		try {
			await navigator.clipboard.writeText(clean);
			return true;
		} catch {
			return false;
		}
	}, []);
	const getActiveHandoffPrompt = (0, import_react.useCallback)(() => {
		const fromDraft = draft.trim();
		if (fromDraft) return fromDraft;
		const msgs = activeThread?.messages ?? [];
		for (let i = msgs.length - 1; i >= 0; i--) if (msgs[i].role === "user" && msgs[i].text.trim()) return msgs[i].text.trim();
		return "";
	}, [draft, activeThread]);
	const handleExternalHandoff = (0, import_react.useCallback)(async (provider, explicitPrompt) => {
		const url = provider === "gemini" ? GEMINI_WEB_URL : CHATGPT_WEB_URL;
		const label = provider === "gemini" ? "Gemini" : "ChatGPT";
		const promptToCopy = (explicitPrompt ?? getActiveHandoffPrompt()).trim();
		if (promptToCopy) {
			if (await copyTextSafe(promptToCopy)) showNotice(t(`Prompt copied! Paste it in ${label} (your own account).`, `প্রশ্ন কপি হয়েছে! ${label}-এ পেস্ট করুন (আপনার নিজের অ্যাকাউন্ট)।`));
			else showNotice(t(`Opening ${label}…`, `${label} খোলা হচ্ছে…`));
		} else showNotice(t(`Opening ${label} with your own account…`, `আপনার নিজের অ্যাকাউন্টে ${label} খোলা হচ্ছে…`));
		if (isNative) try {
			const { Browser } = await __vitePreload(async () => {
				const { Browser } = await import("./esm-BNrT0xOB.js");
				return { Browser };
			}, __vite__mapDeps([0,1,2]));
			await Browser.open({ url });
		} catch {
			showNotice(t(`Could not open ${label} right now.`, `এখন ${label} খোলা যায়নি।`));
		}
	}, [
		copyTextSafe,
		getActiveHandoffPrompt,
		isNative,
		showNotice,
		t
	]);
	const handleSelectPhoto = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		if (![
			"image/jpeg",
			"image/png",
			"image/webp"
		].includes(file.type)) {
			setErrorMsg(t("Select a JPEG, PNG, or WebP photo.", "JPEG, PNG অথবা WebP ছবি দিন।"));
			return;
		}
		if (file.size > 25e5) {
			setErrorMsg(t("Photo must be smaller than 2.5 MB.", "ছবির সাইজ ২.৫ MB-এর কম হতে হবে।"));
			return;
		}
		const reader = new FileReader();
		reader.onload = () => {
			const result = String(reader.result || "");
			const base64 = result.split(",")[1] || "";
			setAttachedImage({
				base64,
				mimeType: file.type,
				preview: result
			});
			setErrorMsg("");
		};
		reader.readAsDataURL(file);
	};
	const handleCopyMessage = async (msg) => {
		if (await copyTextSafe(msg.role === "assistant" ? stripLatexToPlainText(msg.text) : msg.text)) {
			setCopiedId(msg.id);
			window.setTimeout(() => setCopiedId((prev) => prev === msg.id ? null : prev), 1800);
		}
	};
	const playStudioOrFallbackSpeech = (0, import_react.useCallback)(async (msgId, rawText, onDone) => {
		const clean = stripLatexToPlainText(rawText).slice(0, 1800).trim();
		if (!clean) {
			onDone?.();
			return;
		}
		setSpeakingMsgId(msgId);
		setVoicePhase("speaking");
		try {
			const res = await generateAiTts({
				text: clean,
				voiceName: "Kore"
			});
			if (!handsFreeRef.current && onDone) {}
			const audio = new Audio(res.audioDataUrl);
			audioElRef.current = audio;
			audio.onended = () => {
				audioElRef.current = null;
				setSpeakingMsgId(null);
				setVoicePhase((prev) => prev === "speaking" ? "idle" : prev);
				onDone?.();
			};
			audio.onerror = () => {
				audioElRef.current = null;
				spokenCursorRef.current = 0;
				speechQueueRef.current = [clean];
				pumpSpeechQueue(msgId, onDone);
			};
			await audio.play();
		} catch {
			speechQueueRef.current = [clean];
			pumpSpeechQueue(msgId, onDone);
		}
	}, [pumpSpeechQueue]);
	const handleToggleSpeak = (msg) => {
		if (speakingMsgId === msg.id) {
			stopSpeech();
			return;
		}
		stopSpeech();
		if (voiceEngine === "studio") {
			playStudioOrFallbackSpeech(msg.id, msg.text);
			return;
		}
		if (typeof window === "undefined" || !("speechSynthesis" in window)) {
			showNotice(t("Voice playback is unavailable on this device.", "এই ডিভাইসে ভয়েস প্লেব্যাক নেই।"));
			return;
		}
		const clean = stripLatexToPlainText(msg.text).slice(0, 1800).trim();
		if (!clean) return;
		speechQueueRef.current = [clean];
		pumpSpeechQueue(msg.id);
	};
	const handleSaveReplyToFlashcard = async (msg, questionPrompt) => {
		if (savingCardMsgId === msg.id) return;
		setSavingCardMsgId(msg.id);
		try {
			const now = (/* @__PURE__ */ new Date()).toISOString();
			const cardFront = (questionPrompt || `${activeThread?.subject || subject} question`).slice(0, 260);
			const cardBack = stripLatexToPlainText(msg.text).slice(0, 1150);
			const cards = [{
				id: `fc_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
				front: cardFront,
				back: cardBack,
				hint: `Subject: ${activeThread?.subject || subject}`,
				repetitions: 0,
				intervalDays: 0,
				easeFactor: 2.5,
				lapses: 0,
				dueAt: now,
				lastReviewedAt: "",
				createdAt: now
			}];
			await createFlashcardDeck(currentUser.id, {
				title: `AI Chat: ${cardFront}`.slice(0, 110),
				subject: activeThread?.subject || subject,
				description: "Saved directly from Personal AI Chat for spaced-repetition revision.",
				cards
			});
			setSavedCardMsgId(msg.id);
			showNotice(t("Saved to Flashcards in Resource Library!", "রিসোর্স লাইব্রেরির ফ্ল্যাশকার্ডসে সেভ হয়েছে!"));
			window.setTimeout(() => setSavedCardMsgId((prev) => prev === msg.id ? null : prev), 2800);
		} catch {
			setErrorMsg(t("Could not save flashcard right now.", "ফ্ল্যাশকার্ড সেভ করা যায়নি।"));
		} finally {
			setSavingCardMsgId(null);
		}
	};
	const handlePrintReply = (msg, questionPrompt) => {
		const cleanQ = questionPrompt.trim() || `${activeThread?.subject || subject} Study Question`;
		const cleanA = stripLatexToPlainText(msg.text);
		if (!printStudySheet({
			title: activeThread?.title || `${activeThread?.subject || subject} Study Note`,
			subtitle: `${currentUser.full_name} · ${activeThread?.subject || subject} · ${(/* @__PURE__ */ new Date()).toLocaleDateString()}`,
			sections: [{
				heading: t("Question", "প্রশ্ন"),
				body: cleanQ
			}, {
				heading: t("AI Tutor Explanation", "AI টিউটরের ব্যাখ্যা"),
				body: cleanA
			}],
			footer: "HSC Ultimate OS — Personal Study Note Sheet"
		})) showNotice(t("Print preview is unavailable here.", "এখানে প্রিন্ট প্রিভিউ পাওয়া যাচ্ছে না।"));
	};
	const handleNewChat = () => {
		if (streaming) {
			abortRef.current?.abort();
			setStreaming(false);
			setStreamingMsgId(null);
		}
		stopSpeech();
		setActiveThreadId(null);
		setErrorMsg("");
		setDraft("");
		setAttachedImage(null);
		setShowMobileHistory(false);
		textareaRef.current?.focus();
	};
	const handleDeleteThread = (threadId) => {
		setThreads((prev) => {
			const next = prev.filter((th) => th.id !== threadId);
			if (activeThreadId === threadId) setActiveThreadId(next[0]?.id ?? null);
			return next;
		});
	};
	const handleClearAllThreads = () => {
		if (streaming) {
			abortRef.current?.abort();
			setStreaming(false);
			setStreamingMsgId(null);
		}
		stopSpeech();
		setThreads([]);
		setActiveThreadId(null);
		setFolderFilter("ALL");
		setConfirmClearAll(false);
		setErrorMsg("");
	};
	const handleStopStream = () => {
		abortRef.current?.abort();
		setStreaming(false);
		setStreamingMsgId(null);
	};
	const sendMessage = async (overrideText, overrideSubject) => {
		const text = (overrideText ?? draft).trim();
		const imgToSend = overrideText ? null : attachedImage;
		if (!text && !imgToSend || streaming) return;
		const chosenSubject = overrideSubject ?? subject;
		if (overrideSubject) setSubject(overrideSubject);
		stopSpeech();
		spokenCursorRef.current = 0;
		handsFreeVoice.stop();
		setErrorMsg("");
		setDraft("");
		setAttachedImage(null);
		voiceBaseDraftRef.current = "";
		if (handsFreeRef.current) setVoicePhase("thinking");
		const displayUserText = text || t("[Photo Question]", "[ছবি প্রশ্ন]");
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const userMsg = {
			id: makeMsgId("u"),
			role: "user",
			text: displayUserText,
			createdAt: now,
			imagePreview: imgToSend?.preview
		};
		const assistantMsgId = makeMsgId("a");
		const assistantPlaceholder = {
			id: assistantMsgId,
			role: "assistant",
			text: "",
			createdAt: now
		};
		const existingThread = threads.find((th) => th.id === activeThreadId) ?? null;
		const targetThreadId = existingThread?.id ?? makeThreadId();
		const priorHistory = (existingThread?.messages ?? []).filter((m) => m.text.trim().length > 0).slice(-10).map((m) => ({
			role: m.role,
			text: m.text
		}));
		setThreads((prev) => {
			if (existingThread) {
				const updated = prev.map((th) => th.id === targetThreadId ? {
					...th,
					subject: chosenSubject,
					updatedAt: now,
					messages: [
						...th.messages,
						userMsg,
						assistantPlaceholder
					]
				} : th);
				const target = updated.find((th) => th.id === targetThreadId);
				return target ? [target, ...updated.filter((th) => th.id !== targetThreadId)] : updated;
			}
			return [{
				id: targetThreadId,
				title: deriveThreadTitle(text),
				subject: chosenSubject,
				updatedAt: now,
				messages: [userMsg, assistantPlaceholder]
			}, ...prev].slice(0, MAX_THREADS);
		});
		setActiveThreadId(targetThreadId);
		const controller = new AbortController();
		abortRef.current = controller;
		setStreaming(true);
		streamingRef.current = true;
		setStreamingMsgId(assistantMsgId);
		let fullReply = "";
		try {
			const result = await streamPersonalAiChat({
				message: text,
				history: priorHistory,
				subject: chosenSubject,
				language: replyLang,
				imageBase64: imgToSend?.base64,
				imageMimeType: imgToSend?.mimeType
			}, (delta) => {
				fullReply += delta;
				setThreads((prev) => prev.map((th) => th.id === targetThreadId ? {
					...th,
					updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
					messages: th.messages.map((m) => m.id === assistantMsgId ? {
						...m,
						text: m.text + delta
					} : m)
				} : th));
				if (handsFreeRef.current && voiceEngine === "instant") enqueueCompleteSentences(assistantMsgId, fullReply, false);
			}, controller.signal);
			if (result.modelUsed) setThreads((prev) => prev.map((th) => th.id === targetThreadId ? {
				...th,
				messages: th.messages.map((m) => m.id === assistantMsgId ? {
					...m,
					modelUsed: result.modelUsed
				} : m)
			} : th));
			streamingRef.current = false;
			if (handsFreeRef.current && fullReply.trim()) {
				if (voiceEngine === "studio") playStudioOrFallbackSpeech(assistantMsgId, fullReply, scheduleAutoListen);
				else enqueueCompleteSentences(assistantMsgId, fullReply, true);
			} else if (handsFreeRef.current) scheduleAutoListen();
		} catch (err) {
			streamingRef.current = false;
			if (controller.signal.aborted) return;
			const msg = err instanceof Error ? err.message : t("Could not reach the tutor right now. Please try again.", "এখন টিউটরের সাথে সংযোগ করা যায়নি। আবার চেষ্টা করুন।");
			setErrorMsg(msg);
			if (handsFreeRef.current) setVoicePhase("idle");
			setThreads((prev) => prev.map((th) => th.id === targetThreadId ? {
				...th,
				messages: th.messages.filter((m) => !(m.id === assistantMsgId && !m.text.trim()))
			} : th));
		} finally {
			if (abortRef.current === controller) abortRef.current = null;
			setStreaming(false);
			streamingRef.current = false;
			setStreamingMsgId(null);
		}
	};
	sendMessageRef.current = sendMessage;
	const renderExternalButton = (provider, options) => {
		const isGemini = provider === "gemini";
		const url = isGemini ? GEMINI_WEB_URL : CHATGPT_WEB_URL;
		const label = options?.labelOverride ?? (isGemini ? "Gemini" : "ChatGPT");
		const compact = Boolean(options?.compact);
		const baseClasses = compact ? "inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium border border-zinc-200 dark:border-zinc-700/80 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap" : isGemini ? "inline-flex items-center gap-1.5 rounded-xl border border-violet-300/80 dark:border-violet-700/70 bg-violet-50/70 dark:bg-violet-950/40 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-200 hover:bg-violet-100 dark:hover:bg-violet-900/60 transition-colors cursor-pointer whitespace-nowrap" : "inline-flex items-center gap-1.5 rounded-xl border border-emerald-300/80 dark:border-emerald-700/70 bg-emerald-50/70 dark:bg-emerald-950/40 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors cursor-pointer whitespace-nowrap";
		const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: compact ? label : t(`Open in ${label}`, `${label}-এ খুলুন`) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: compact ? "h-3 w-3 opacity-70" : "h-3.5 w-3.5 opacity-80" })] });
		if (isNative) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => void handleExternalHandoff(provider, options?.promptText),
			className: baseClasses,
			title: t(`Copy question & open your own ${label} app/browser`, `প্রশ্ন কপি করে আপনার নিজের ${label}-এ খুলুন`),
			children: content
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: url,
			target: "_blank",
			rel: "noopener noreferrer",
			onClick: () => void handleExternalHandoff(provider, options?.promptText),
			className: baseClasses,
			title: t(`Copy question & open ${label} in a new tab`, `প্রশ্ন কপি করে নতুন ট্যাবে ${label} খুলুন`),
			children: content
		});
	};
	const renderThreadList = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col h-full",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handleNewChat,
					className: "flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), t("New Chat", "নতুন চ্যাট")]
				}), showMobileHistory && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowMobileHistory(false),
					className: "lg:hidden rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800",
					"aria-label": t("Close history", "ইতিহাস বন্ধ করুন"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				})]
			}),
			folderCounts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Subject Folders", "বিষয় ফোল্ডার") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setFolderFilter("ALL"),
						className: `rounded-lg px-2 py-1 text-[10px] font-semibold transition-colors cursor-pointer ${folderFilter === "ALL" ? "bg-violet-600 text-white" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"}`,
						children: [
							t("All", "সব"),
							" (",
							threads.length,
							")"
						]
					}), folderCounts.map(([folderName, count]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setFolderFilter(folderName),
						className: `rounded-lg px-2 py-1 text-[10px] font-semibold transition-colors cursor-pointer truncate max-w-[140px] ${folderFilter === folderName ? "bg-violet-600 text-white" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"}`,
						children: [
							folderName,
							" (",
							count,
							")"
						]
					}, folderName))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex-1 overflow-y-auto space-y-1 pr-1 min-h-[120px] max-h-[380px]",
				children: visibleThreads.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-2 py-6 text-center text-xs text-zinc-500 dark:text-zinc-400",
					children: t("Your private chats appear here.", "আপনার ব্যক্তিগত চ্যাট এখানে দেখা যাবে।")
				}) : visibleThreads.map((th) => {
					const active = th.id === activeThreadId;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `group flex items-center gap-1.5 rounded-xl px-2.5 py-2 transition-colors ${active ? "bg-violet-600/12 dark:bg-violet-500/20 text-violet-900 dark:text-violet-100 border border-violet-300/60 dark:border-violet-700/60" : "hover:bg-zinc-100 dark:hover:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-transparent"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setActiveThreadId(th.id);
								setErrorMsg("");
								setShowMobileHistory(false);
							},
							className: "flex-1 min-w-0 text-left cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "truncate text-xs font-semibold",
								children: th.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "truncate text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5",
								children: [
									th.subject,
									" · ",
									th.messages.length,
									" ",
									t("msgs", "টি মেসেজ")
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => handleDeleteThread(th.id),
							"aria-label": t("Delete chat", "চ্যাট মুছুন"),
							className: "rounded-lg p-1 text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
						})]
					}, th.id);
				})
			}),
			threads.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pt-3 mt-2 border-t border-zinc-200 dark:border-zinc-800",
				children: confirmClearAll ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 text-[11px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-rose-600 dark:text-rose-400 font-medium",
						children: t("Delete all?", "সব মুছবেন?")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirmClearAll(false),
							className: "rounded-lg px-2 py-1 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer",
							children: t("No", "না")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleClearAllThreads,
							className: "rounded-lg bg-rose-600 px-2 py-1 font-semibold text-white hover:bg-rose-500 cursor-pointer",
							children: t("Yes", "হ্যাঁ")
						})]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setConfirmClearAll(true),
					className: "w-full inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium text-zinc-500 hover:text-rose-600 hover:bg-rose-500/10 transition-colors cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" }), t("Clear My History", "আমার চ্যাট হিস্ট্রি মুছুন")]
				})
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600/12 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4.5 w-4.5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-bold text-zinc-900 dark:text-zinc-100",
								children: t("Personal Fast AI Chat", "পার্সোনাল ফাস্ট AI চ্যাট")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate text-[11px] font-mono text-zinc-500 dark:text-zinc-400",
								children: currentUser.email
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-600 dark:text-zinc-400 mt-0.5",
							children: t("Private streaming chat with photo upload, voice playback, PDF note export, and one-tap flashcards. Or hand off any question to your own Gemini / ChatGPT.", "ছবি আপলোড, ভয়েসে শোনা, PDF নোট এক্সপোর্ট ও এক-ট্যাপ ফ্ল্যাশকার্ডসহ প্রাইভেট লাইভ চ্যাট। অথবা যেকোনো প্রশ্ন নিজের Gemini / ChatGPT-এ খুলুন।")
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 shrink-0",
					children: [renderExternalButton("gemini"), renderExternalButton("chatgpt")]
				})]
			}),
			handoffNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				"aria-live": "polite",
				className: "rounded-xl border border-emerald-300/70 dark:border-emerald-700/70 bg-emerald-50/90 dark:bg-emerald-950/60 px-3.5 py-2 text-xs font-medium text-emerald-800 dark:text-emerald-200 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: handoffNotice })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
						className: "hidden lg:flex lg:col-span-3 flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60 p-3.5 min-h-[540px]",
						children: renderThreadList()
					}),
					showMobileHistory && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "fixed inset-0 z-50 lg:hidden flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "fixed inset-0 bg-black/50 backdrop-blur-xs",
							onClick: () => setShowMobileHistory(false)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative z-10 w-72 max-w-[82vw] h-full bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 p-4 shadow-2xl",
							children: renderThreadList()
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "lg:col-span-9 flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60 overflow-hidden min-h-[540px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2.5 border-b border-zinc-200 dark:border-zinc-800 px-3.5 sm:px-4 py-2.5 bg-zinc-50/70 dark:bg-zinc-900/40",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setShowMobileHistory(true),
											className: "lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-3.5 w-3.5" }),
												t("Chats", "চ্যাট"),
												threads.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[10px] font-mono text-zinc-500",
													children: [
														"(",
														threads.length,
														")"
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleNewChat,
											className: "lg:hidden inline-flex items-center gap-1 rounded-xl bg-violet-600 px-2.5 py-1.5 text-xs font-semibold text-white cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), t("New", "নতুন")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "sr-only",
											htmlFor: "personal-chat-subject",
											children: t("Subject focus", "বিষয় নির্বাচন")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											id: "personal-chat-subject",
											value: subject,
											onChange: (e) => setSubject(e.target.value),
											className: "rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500",
											children: CHAT_SUBJECTS.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: sub.id,
												children: lang === "bn" ? sub.bn : sub.en
											}, sub.id))
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										role: "group",
										"aria-label": t("Reply language", "উত্তরের ভাষা"),
										className: "inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5 text-[11px] font-semibold",
										children: [
											{
												id: "en",
												label: "EN"
											},
											{
												id: "bn",
												label: "বাংলা"
											},
											{
												id: "bi",
												label: "Bi"
											}
										].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setReplyLang(opt.id),
											className: `rounded-lg px-2.5 py-1 transition-colors cursor-pointer ${replyLang === opt.id ? "bg-violet-600 text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
											children: opt.label
										}, opt.id))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: toggleHandsFreeMode,
										className: `inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${handsFreeMode ? "bg-rose-600 text-white hover:bg-rose-500" : "border border-violet-300/80 dark:border-violet-700/70 bg-violet-50/80 dark:bg-violet-950/40 text-violet-700 dark:text-violet-200 hover:bg-violet-100 dark:hover:bg-violet-900/60"}`,
										children: handsFreeMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("End Voice Mode", "ভয়েস মোড বন্ধ") })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Hands-Free Voice", "হ্যান্ডস-ফ্রি ভয়েস") })] })
									})]
								})]
							}),
							handsFreeMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-b border-violet-200/80 dark:border-violet-800/70 bg-violet-50/80 dark:bg-violet-950/35 px-3.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 text-xs font-semibold text-violet-900 dark:text-violet-100",
									children: [voicePhase === "listening" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-4 w-4 text-rose-500 animate-pulse shrink-0" }) : voicePhase === "thinking" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 text-violet-600 animate-spin shrink-0" }) : voicePhase === "speaking" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4 text-emerald-500 animate-pulse shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "h-4 w-4 text-violet-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: voicePhase === "listening" ? handsFreeVoice.interimText ? `“${handsFreeVoice.interimText}”` : t("Listening — speak your question…", "শুনছি — আপনার প্রশ্ন বলুন…") : voicePhase === "thinking" ? t("Preparing instant audio reply…", "তাৎক্ষণিক অডিও উত্তর তৈরি হচ্ছে…") : voicePhase === "speaking" ? t("Speaking reply — auto-listening next…", "উত্তর শোনানো হচ্ছে — এরপর নিজেই শুনবে…") : t("Ready — tap Speak to continue", "প্রস্তুত — কথা বলতে ট্যাপ করুন") })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: voiceEngine,
										onChange: (e) => setVoiceEngine(e.target.value),
										"aria-label": t("Voice reply engine", "ভয়েস ইঞ্জিন"),
										className: "rounded-lg border border-violet-300/70 dark:border-violet-700 bg-white dark:bg-zinc-950 px-2 py-1 text-[11px] font-medium text-zinc-800 dark:text-zinc-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "instant",
											children: t("Instant Voice", "ইনস্ট্যান্ট ভয়েস")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "studio",
											children: t("Natural AI Voice", "ন্যাচারাল AI ভয়েস")
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											stopSpeech();
											setVoicePhase("listening");
											handsFreeVoice.start();
										},
										className: "inline-flex items-center gap-1 rounded-lg bg-violet-600 hover:bg-violet-500 px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-3 w-3" }), voicePhase === "speaking" ? t("Interrupt & Speak", "থামিয়ে বলুন") : t("Speak Now", "এখন বলুন")]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 overflow-y-auto px-3.5 sm:px-5 py-4 space-y-4 max-h-[460px]",
								children: [!activeThread || activeThread.messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "h-full flex flex-col items-center justify-center text-center py-6 space-y-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600/12 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-6 w-6" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1 max-w-md",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "font-display text-base font-bold text-zinc-900 dark:text-zinc-100",
												children: t(`Hi ${currentUser.nickname || currentUser.full_name.split(" ")[0]}, ask anything HSC`, `হ্যালো ${currentUser.nickname || currentUser.full_name.split(" ")[0]}, HSC নিয়ে যা খুশি জিজ্ঞাসা করো`)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-zinc-500 dark:text-zinc-400",
												children: t("Type, speak, or attach a question photo. Replies stream live and can be saved as flashcards or printed as PDF notes.", "লিখুন, বলুন বা প্রশ্নের ছবি যুক্ত করুন। উত্তর লাইভ স্ট্রিম হবে—ফ্ল্যাশকার্ড হিসেবে সেভ বা PDF প্রিন্ট করা যাবে।")
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-xl text-left",
											children: STARTER_PROMPTS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void sendMessage(lang === "bn" ? item.promptBn : item.promptEn, item.subject),
												className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 px-3.5 py-2.5 hover:border-violet-400 dark:hover:border-violet-600 hover:bg-violet-50/40 dark:hover:bg-violet-950/25 transition-colors cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-violet-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate",
														children: lang === "bn" ? item.labelBn : item.labelEn
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2",
													children: lang === "bn" ? item.promptBn : item.promptEn
												})]
											}, item.labelEn))
										})
									]
								}) : activeThread.messages.map((msg, idx) => {
									const isUser = msg.role === "user";
									const isCurrentlyStreaming = streaming && msg.id === streamingMsgId;
									const previousUserPrompt = !isUser ? [...activeThread.messages.slice(0, idx)].reverse().find((m) => m.role === "user")?.text ?? "" : msg.text;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex flex-col ${isUser ? "items-end" : "items-start"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `max-w-[92%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-2 ${isUser ? "bg-violet-600 text-white rounded-br-sm" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/70 text-zinc-900 dark:text-zinc-100 rounded-bl-sm"}`,
											children: [isUser && msg.imagePreview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: msg.imagePreview,
												alt: t("Attached question", "যুক্ত করা প্রশ্নের ছবি"),
												className: "max-h-48 rounded-xl border border-white/20 object-contain"
											}), isUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "whitespace-pre-wrap break-words",
												children: msg.text
											}) : msg.text ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, { text: msg.text }), isCurrentlyStreaming && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												className: "inline-block ml-1 h-4 w-1.5 align-middle rounded-sm bg-violet-500 animate-pulse"
											})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-violet-500 animate-pulse" }), t("Thinking…", "চিন্তা করছি…")]
											})]
										}), !isCurrentlyStreaming && msg.text.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `mt-1.5 flex flex-wrap items-center gap-1.5 ${isUser ? "justify-end" : "justify-start"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void handleCopyMessage(msg),
												className: "inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer",
												children: copiedId === msg.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-emerald-600 dark:text-emerald-400",
													children: t("Copied", "কপি হয়েছে")
												})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Copy", "কপি") })] })
											}), !isUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => handleToggleSpeak(msg),
													className: `inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${speakingMsgId === msg.id ? "bg-rose-500/15 text-rose-600 dark:text-rose-300" : "text-zinc-500 hover:text-violet-600 hover:bg-violet-500/10"}`,
													children: speakingMsgId === msg.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Stop", "থামান") })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Listen", "শুনুন") })] })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: savingCardMsgId === msg.id,
													onClick: () => void handleSaveReplyToFlashcard(msg, previousUserPrompt),
													className: "inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-zinc-500 hover:text-emerald-600 hover:bg-emerald-500/10 transition-colors cursor-pointer disabled:opacity-50",
													children: savedCardMsgId === msg.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-emerald-600 dark:text-emerald-400",
														children: t("Saved", "সেভড")
													})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Flashcard", "ফ্ল্যাশকার্ড") })] })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handlePrintReply(msg, previousUserPrompt),
													className: "inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("PDF", "PDF") })]
												}),
												previousUserPrompt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [renderExternalButton("gemini", {
													compact: true,
													promptText: previousUserPrompt,
													labelOverride: "Gemini"
												}), renderExternalButton("chatgpt", {
													compact: true,
													promptText: previousUserPrompt,
													labelOverride: "ChatGPT"
												})] })
											] })]
										})]
									}, msg.id);
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: scrollEndRef })]
							}),
							errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mx-3.5 sm:mx-5 mb-2 rounded-xl border border-rose-300/70 dark:border-rose-800/70 bg-rose-50/90 dark:bg-rose-950/50 px-3.5 py-2 text-xs text-rose-700 dark:text-rose-200 flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setErrorMsg(""),
									className: "text-rose-500 hover:text-rose-700 cursor-pointer",
									"aria-label": t("Dismiss error", "বন্ধ করুন"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: (e) => {
									e.preventDefault();
									sendMessage();
								},
								className: "border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-3 sm:p-4 space-y-2.5",
								children: [
									attachedImage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-2 rounded-xl border border-violet-300/70 dark:border-violet-700/70 bg-white dark:bg-zinc-950 p-1.5 pr-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: attachedImage.preview,
												alt: t("Question preview", "প্রশ্নের প্রিভিউ"),
												className: "h-11 w-11 rounded-lg object-cover"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-medium text-zinc-700 dark:text-zinc-200",
												children: t("Photo ready to solve", "ছবি পাঠানোর জন্য প্রস্তুত")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setAttachedImage(null),
												className: "rounded-lg p-1 text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer",
												"aria-label": t("Remove photo", "ছবি সরান"),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-end gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												ref: fileInputRef,
												type: "file",
												accept: "image/jpeg,image/png,image/webp",
												onChange: handleSelectPhoto,
												className: "hidden"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => fileInputRef.current?.click(),
												title: t("Attach question photo", "প্রশ্নের ছবি যুক্ত করুন"),
												"aria-label": t("Attach question photo", "প্রশ্নের ছবি যুক্ত করুন"),
												className: "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 hover:border-violet-400 hover:text-violet-600 transition-colors cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-4 w-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative flex-1 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													ref: textareaRef,
													rows: 2,
													value: draft,
													onChange: (e) => {
														setDraft(e.target.value);
														voiceBaseDraftRef.current = e.target.value;
													},
													onKeyDown: (e) => {
														if (e.key === "Enter" && !e.shiftKey) {
															e.preventDefault();
															sendMessage();
														}
													},
													placeholder: t("Ask any HSC question, attach a photo, or dictate by voice…", "HSC-এর যেকোনো প্রশ্ন লিখুন, ছবি যুক্ত করুন বা ভয়েসে বলুন…"),
													className: "w-full resize-none rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 pl-3.5 pr-20 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "absolute right-2 bottom-2 flex items-center gap-1",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceSearchButton, {
														appLang: replyLang === "bn" ? "bn" : "en",
														showLangChip: true,
														size: "sm",
														onTranscript: (spoken, isFinal) => {
															const base = voiceBaseDraftRef.current.trim();
															const combined = base ? `${base} ${spoken}` : spoken;
															setDraft(combined);
															if (isFinal) voiceBaseDraftRef.current = combined;
														}
													})
												})]
											}),
											streaming ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: handleStopStream,
												className: "inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-4 text-xs font-semibold text-white hover:bg-rose-500 transition-colors cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3.5 w-3.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "hidden sm:inline",
													children: t("Stop", "থামান")
												})]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "submit",
												disabled: !draft.trim() && !attachedImage,
												className: "inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-4 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "hidden sm:inline",
													children: t("Send", "পাঠান")
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Enter to send · Shift+Enter for new line", "পাঠাতে Enter · নতুন লাইনের জন্য Shift+Enter") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [
												t("Ask in your own account:", "নিজের অ্যাকাউন্টে:"),
												renderExternalButton("gemini", {
													compact: true,
													labelOverride: "Gemini"
												}),
												renderExternalButton("chatgpt", {
													compact: true,
													labelOverride: "ChatGPT"
												})
											]
										})]
									})
								]
							})
						]
					})
				]
			})
		]
	});
}
// src/components/AiStudioView.tsx
var HSC_SUBJECTS = [
	"Physics 1st & 2nd Paper",
	"Chemistry 1st & 2nd Paper",
	"Higher Math 1st & 2nd Paper",
	"Biology 1st & 2nd Paper",
	"ICT (Digital Logic, HTML, C, SQL)",
	"Accounting & Finance",
	"Economics, Civics & Humanities",
	"Bangla & English Grammar"
];
var SOLVER_MODES = [
	{
		id: "cq",
		labelEn: "Step-by-Step CQ",
		labelBn: "ধাপে ধাপে সৃজনশীল",
		hintEn: "Full board derivation",
		hintBn: "পূর্ণাঙ্গ বোর্ড সমাধান"
	},
	{
		id: "mcq",
		labelEn: "MCQ Shortcut",
		labelBn: "MCQ শর্টকাট",
		hintEn: "Fast admission trick",
		hintBn: "দ্রুত ভর্তি পরীক্ষার কৌশল"
	},
	{
		id: "similar",
		labelEn: "Practice Set",
		labelBn: "অনুশীলন সেট",
		hintEn: "Generate 2 new board Qs",
		hintBn: "নতুন ২টি বোর্ড প্রশ্ন"
	},
	{
		id: "essay",
		labelEn: "Writing Coach",
		labelBn: "রাইটিং কোচ",
		hintEn: "Grammar & paragraph polish",
		hintBn: "ব্যাকরণ ও অনুচ্ছেদ উন্নয়ন"
	}
];
var QUICK_SAMPLE_PROBLEMS = [
	{
		labelEn: "Calculus Tangent (DB)",
		labelBn: "স্পর্শক ও অন্তরীকরণ (ঢা.বো)",
		subject: "Higher Math 1st & 2nd Paper",
		prompt: "c এর মান কত হলে, y = cx(1 - x) বক্ররেখা এবং x-অক্ষের ছেদবিন্দুতে অঙ্কিত বক্ররেখার স্পর্শক x-অক্ষের সাথে 30° কোণ উৎপন্ন করবে?"
	},
	{
		labelEn: "Projectile Motion",
		labelBn: "প্রাসের গতি অঙ্ক",
		subject: "Physics 1st & 2nd Paper",
		prompt: "A cricket ball is thrown at 30 m/s at an angle of 35° with horizontal. Find Time of Flight T, Maximum Height H, and Horizontal Range R."
	},
	{
		labelEn: "Buffer pH Mix",
		labelBn: "বাফার দ্রবণের pH",
		subject: "Chemistry 1st & 2nd Paper",
		prompt: "50 mL 0.1 M CH3COOH (Ka = 1.8 x 10^-5) is mixed with 20 mL 0.1 M NaOH. Calculate the resulting pH of the buffer mixture."
	},
	{
		labelEn: "Quick Ratio Check",
		labelBn: "তারল্য অনুপাত হিসাব",
		subject: "Accounting & Finance",
		prompt: "Current Assets = 2,40,000 BDT, Closing Inventory = 60,000 BDT, Prepaid Expense = 20,000 BDT, Current Liabilities = 1,00,000 BDT. Find Current Ratio & Quick Ratio."
	}
];
var DIAGRAM_PRESETS = [
	{
		labelEn: "Projectile Trajectory",
		labelBn: "প্রাসের গতিপথ",
		subject: "Physics Optics / Mechanics",
		topic: "Projectile Motion Trajectory with vx, vy, angle theta and Maximum Height H"
	},
	{
		labelEn: "Wheatstone Bridge",
		labelBn: "হুইটস্টোন ব্রিজ",
		subject: "Physics Current Electricity",
		topic: "Balanced Wheatstone Bridge Circuit with P, Q, R, S resistors and Galvanometer G"
	},
	{
		labelEn: "Convex Lens Ray",
		labelBn: "উত্তল লেন্স রশ্মিচিত্র",
		subject: "Physics Optics",
		topic: "Convex Lens Ray Diagram for object beyond 2F forming inverted real image"
	},
	{
		labelEn: "Bohr Hydrogen Orbits",
		labelBn: "বোর হাইড্রোজেন পরমাণু",
		subject: "Chemistry Qualitative",
		topic: "Bohr Atomic Model n=1,2,3 energy shells with Lyman and Balmer electron transitions"
	},
	{
		labelEn: "Supply & Demand",
		labelBn: "চাহিদা ও জোগান লেখচিত্র",
		subject: "Economics",
		topic: "Market Equilibrium Curve showing Demand D, Supply S, and Equilibrium Point E(P*, Q*)"
	}
];
function createAudioContextSafe(preferredRate) {
	try {
		return new AudioContext({ sampleRate: preferredRate });
	} catch {
		return new AudioContext();
	}
}
function downsampleBuffer(buffer, sampleRate, outSampleRate = 16e3) {
	if (sampleRate === outSampleRate || sampleRate <= 0) return buffer;
	const ratio = sampleRate / outSampleRate;
	const newLength = Math.max(1, Math.round(buffer.length / ratio));
	const result = new Float32Array(newLength);
	for (let i = 0; i < newLength; i++) {
		const pos = i * ratio;
		const idx = Math.floor(pos);
		const frac = pos - idx;
		const s0 = buffer[idx] ?? 0;
		const s1 = buffer[Math.min(idx + 1, buffer.length - 1)] ?? s0;
		result[i] = s0 + (s1 - s0) * frac;
	}
	return result;
}
function floatTo16BitPcmBase64(float32) {
	const bytes = new Uint8Array(float32.length * 2);
	const view = new DataView(bytes.buffer);
	for (let i = 0; i < float32.length; i++) {
		const s = Math.max(-1, Math.min(1, float32[i]));
		view.setInt16(i * 2, s < 0 ? s * 32768 : s * 32767, true);
	}
	let binary = "";
	const chunkSize = 32768;
	for (let i = 0; i < bytes.length; i += chunkSize) binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
	return btoa(binary);
}
function base64Pcm24kToFloat32(base64) {
	const normalized = base64.replace(/-/g, "+").replace(/_/g, "/");
	const padLen = (4 - normalized.length % 4) % 4;
	const binary = atob(normalized + "=".repeat(padLen));
	const len = binary.length;
	const bytes = new Uint8Array(len);
	for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
	const view = new DataView(bytes.buffer);
	const sampleCount = Math.floor(len / 2);
	const float32 = new Float32Array(sampleCount);
	for (let i = 0; i < sampleCount; i++) float32[i] = view.getInt16(i * 2, true) / 32768;
	return float32;
}
function AiStudioView({ currentUser, appLang, onChangeLang }) {
	const [localLang, setLocalLang] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return "en";
		return window.localStorage.getItem("hsc_os_lang") === "bn" ? "bn" : "en";
	});
	const lang = appLang ?? localLang;
	const t = (en, bnText) => tLabel(lang, en, bnText);
	const setLanguage = (next) => {
		setLocalLang(next);
		try {
			window.localStorage.setItem("hsc_os_lang", next);
		} catch {}
		onChangeLang?.(next);
	};
	const [activeTab, setActiveTab] = (0, import_react.useState)("chat");
	const [aiNotes, setAiNotes] = (0, import_react.useState)([]);
	const [studyLogs, setStudyLogs] = (0, import_react.useState)([]);
	const [sqlConfigured, setSqlConfigured] = (0, import_react.useState)(true);
	const [liveSubject, setLiveSubject] = (0, import_react.useState)(HSC_SUBJECTS[0]);
	const [liveVoice, setLiveVoice] = (0, import_react.useState)("Zephyr");
	const [liveStatus, setLiveStatus] = (0, import_react.useState)("idle");
	const [liveError, setLiveError] = (0, import_react.useState)("");
	const [liveTextInput, setLiveTextInput] = (0, import_react.useState)("");
	const [micMuted, setMicMuted] = (0, import_react.useState)(false);
	const [micLevel, setMicLevel] = (0, import_react.useState)(0);
	const [liveDuplexMode, setLiveDuplexMode] = (0, import_react.useState)("speaker");
	const [aiCurrentlySpeaking, setAiCurrentlySpeaking] = (0, import_react.useState)(false);
	const [transcripts, setTranscripts] = (0, import_react.useState)([]);
	const wsRef = (0, import_react.useRef)(null);
	const inputCtxRef = (0, import_react.useRef)(null);
	const outputCtxRef = (0, import_react.useRef)(null);
	const outputSinkRef = (0, import_react.useRef)(null);
	const micStreamRef = (0, import_react.useRef)(null);
	const processorRef = (0, import_react.useRef)(null);
	const zeroGainRef = (0, import_react.useRef)(null);
	const nextStartTimeRef = (0, import_react.useRef)(0);
	const activeSourcesRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const liveActiveRef = (0, import_react.useRef)(false);
	const micMutedRef = (0, import_react.useRef)(false);
	const liveDuplexModeRef = (0, import_react.useRef)("speaker");
	const hadExplicitLiveErrorRef = (0, import_react.useRef)(false);
	const lastMicSpeechAtRef = (0, import_react.useRef)(0);
	const micHoldUntilRef = (0, import_react.useRef)(0);
	const aiSpeakingUntilRef = (0, import_react.useRef)(0);
	const [solveSubject, setSolveSubject] = (0, import_react.useState)(HSC_SUBJECTS[0]);
	const [solveLang, setSolveLang] = (0, import_react.useState)(() => lang);
	const [solveMode, setSolveMode] = (0, import_react.useState)("cq");
	const [fastMode, setFastMode] = (0, import_react.useState)(false);
	const [solvePrompt, setSolvePrompt] = (0, import_react.useState)("");
	const [solveImage, setSolveImage] = (0, import_react.useState)(null);
	const [saveToNotes, setSaveToNotes] = (0, import_react.useState)(true);
	const [solving, setSolving] = (0, import_react.useState)(false);
	const [solveError, setSolveError] = (0, import_react.useState)("");
	const [solveResult, setSolveResult] = (0, import_react.useState)("");
	const [translatingResult, setTranslatingResult] = (0, import_react.useState)(false);
	const [solvedModelUsed, setSolvedModelUsed] = (0, import_react.useState)("");
	const [ttsLoading, setTtsLoading] = (0, import_react.useState)(false);
	const [ttsAudioUrl, setTtsAudioUrl] = (0, import_react.useState)("");
	const [browserSpeaking, setBrowserSpeaking] = (0, import_react.useState)(false);
	const [ttsNotice, setTtsNotice] = (0, import_react.useState)("");
	const [copiedAnswer, setCopiedAnswer] = (0, import_react.useState)(false);
	const [savingFlashcard, setSavingFlashcard] = (0, import_react.useState)(false);
	const [flashcardSavedMsg, setFlashcardSavedMsg] = (0, import_react.useState)("");
	const solveVersionsRef = (0, import_react.useRef)({});
	const translationSeqRef = (0, import_react.useRef)(0);
	const prevAppLangRef = (0, import_react.useRef)(lang);
	const solveAbortRef = (0, import_react.useRef)(null);
	const [diagramSubject, setDiagramSubject] = (0, import_react.useState)("Physics Optics / Mechanics");
	const [diagramTopic, setDiagramTopic] = (0, import_react.useState)("Projectile Motion Trajectory with vx, vy and Maximum Height H");
	const [diagramLoading, setDiagramLoading] = (0, import_react.useState)(false);
	const [diagramError, setDiagramError] = (0, import_react.useState)("");
	const [diagramResult, setDiagramResult] = (0, import_react.useState)(null);
	const wbCanvasRef = (0, import_react.useRef)(null);
	const wbDrawingRef = (0, import_react.useRef)(false);
	const [wbColor, setWbColor] = (0, import_react.useState)("#a78bfa");
	const [wbErase, setWbErase] = (0, import_react.useState)(false);
	const [soundPlaying, setSoundPlaying] = (0, import_react.useState)(false);
	const [rainGainVal, setRainGainVal] = (0, import_react.useState)(.35);
	const [binauralGainVal, setBinauralGainVal] = (0, import_react.useState)(.22);
	const [binauralMode, setBinauralMode] = (0, import_react.useState)("alpha");
	const soundCtxRef = (0, import_react.useRef)(null);
	const rainGainRef = (0, import_react.useRef)(null);
	const binGainRef = (0, import_react.useRef)(null);
	const binOscRightRef = (0, import_react.useRef)(null);
	const [pomoMinutes, setPomoMinutes] = (0, import_react.useState)(25);
	const [pomoSecondsLeft, setPomoSecondsLeft] = (0, import_react.useState)(1500);
	const [pomoRunning, setPomoRunning] = (0, import_react.useState)(false);
	const [pomoTopic, setPomoTopic] = (0, import_react.useState)("HSC Chapter Revision");
	const [pomoMsg, setPomoMsg] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		fetchStudySummary().then((res) => {
			setSqlConfigured(res.sqlConfigured);
			setAiNotes(res.aiNotes);
			setStudyLogs(res.studyLogs);
		}).catch(() => {});
	}, []);
	(0, import_react.useEffect)(() => {
		micMutedRef.current = micMuted;
	}, [micMuted]);
	(0, import_react.useEffect)(() => {
		liveDuplexModeRef.current = liveDuplexMode;
	}, [liveDuplexMode]);
	const stopBrowserSpeech = (0, import_react.useCallback)(() => {
		if (typeof window !== "undefined" && "speechSynthesis" in window) try {
			window.speechSynthesis.cancel();
		} catch {}
		setBrowserSpeaking(false);
	}, []);
	const translateActiveSolutionTo = (0, import_react.useCallback)(async (targetLang) => {
		const versions = solveVersionsRef.current;
		const existing = versions[targetLang];
		if (existing) {
			setSolveResult(existing);
			return;
		}
		const source = versions.raw || versions.en || versions.bn;
		if (!source || !source.trim()) return;
		const seq = ++translationSeqRef.current;
		setTranslatingResult(true);
		try {
			const translated = await translateAiResponse(source, targetLang);
			if (translationSeqRef.current !== seq) return;
			solveVersionsRef.current = {
				...solveVersionsRef.current,
				[targetLang]: translated
			};
			setSolveResult(translated);
			setTtsAudioUrl("");
			stopBrowserSpeech();
		} catch {} finally {
			if (translationSeqRef.current === seq) setTranslatingResult(false);
		}
	}, [stopBrowserSpeech]);
	(0, import_react.useEffect)(() => {
		if (prevAppLangRef.current === lang) return;
		prevAppLangRef.current = lang;
		setSolveLang(lang);
		if (Boolean((solveVersionsRef.current.raw || "").trim())) translateActiveSolutionTo(lang);
	}, [lang, translateActiveSolutionTo]);
	const stopLiveSession = (0, import_react.useCallback)(() => {
		liveActiveRef.current = false;
		setLiveStatus("idle");
		setMicLevel(0);
		setAiCurrentlySpeaking(false);
		aiSpeakingUntilRef.current = 0;
		lastMicSpeechAtRef.current = 0;
		activeSourcesRef.current.forEach((src) => {
			try {
				src.stop();
			} catch {}
		});
		activeSourcesRef.current.clear();
		nextStartTimeRef.current = 0;
		try {
			processorRef.current?.disconnect();
		} catch {}
		processorRef.current = null;
		try {
			zeroGainRef.current?.disconnect();
		} catch {}
		zeroGainRef.current = null;
		if (micStreamRef.current) {
			micStreamRef.current.getTracks().forEach((t) => t.stop());
			micStreamRef.current = null;
		}
		if (wsRef.current) {
			try {
				wsRef.current.close();
			} catch {}
			wsRef.current = null;
		}
		inputCtxRef.current?.close().catch(() => {});
		inputCtxRef.current = null;
		outputSinkRef.current = null;
		outputCtxRef.current?.close().catch(() => {});
		outputCtxRef.current = null;
	}, []);
	const stopSoundscape = (0, import_react.useCallback)(() => {
		setSoundPlaying(false);
		rainGainRef.current = null;
		binGainRef.current = null;
		binOscRightRef.current = null;
		soundCtxRef.current?.close().catch(() => {});
		soundCtxRef.current = null;
	}, []);
	(0, import_react.useEffect)(() => {
		return () => {
			solveAbortRef.current?.abort();
			stopLiveSession();
			stopSoundscape();
			stopBrowserSpeech();
		};
	}, [
		stopLiveSession,
		stopSoundscape,
		stopBrowserSpeech
	]);
	const schedulePcmPlayback = (0, import_react.useCallback)((base64Pcm, sampleRate = 24e3) => {
		const ctx = outputCtxRef.current;
		if (!ctx) return;
		if (ctx.state === "suspended") ctx.resume().catch(() => {});
		const samples = base64Pcm24kToFloat32(base64Pcm);
		if (samples.length === 0) return;
		const now = ctx.currentTime;
		const isFreshBurst = nextStartTimeRef.current <= now + .004;
		if (isFreshBurst && samples.length > 48) {
			const rampSamples = Math.min(48, samples.length);
			for (let i = 0; i < rampSamples; i++) samples[i] *= i / rampSamples;
		}
		const safeRate = Number.isFinite(sampleRate) && sampleRate >= 8e3 ? sampleRate : 24e3;
		const buffer = ctx.createBuffer(1, samples.length, safeRate);
		buffer.getChannelData(0).set(samples);
		const src = ctx.createBufferSource();
		src.buffer = buffer;
		src.connect(outputSinkRef.current ?? ctx.destination);
		const startAt = isFreshBurst ? now + .08 : nextStartTimeRef.current;
		src.start(startAt);
		nextStartTimeRef.current = startAt + buffer.duration;
		const remainingPlaybackMs = Math.max(0, nextStartTimeRef.current - ctx.currentTime) * 1e3;
		aiSpeakingUntilRef.current = Math.max(aiSpeakingUntilRef.current, Date.now() + remainingPlaybackMs);
		setAiCurrentlySpeaking(true);
		activeSourcesRef.current.add(src);
		src.onended = () => {
			activeSourcesRef.current.delete(src);
			if (activeSourcesRef.current.size === 0) setAiCurrentlySpeaking(false);
		};
	}, []);
	const interruptAiSpeech = (0, import_react.useCallback)(() => {
		activeSourcesRef.current.forEach((src) => {
			try {
				src.stop();
			} catch {}
		});
		activeSourcesRef.current.clear();
		nextStartTimeRef.current = 0;
		aiSpeakingUntilRef.current = 0;
		lastMicSpeechAtRef.current = Date.now();
		setAiCurrentlySpeaking(false);
		setTranscripts((prev) => prev.map((item, idx) => idx === prev.length - 1 ? {
			...item,
			closed: true
		} : item));
	}, []);
	const startLiveSession = async () => {
		stopLiveSession();
		hadExplicitLiveErrorRef.current = false;
		setLiveError("");
		setMicMuted(false);
		micMutedRef.current = false;
		setLiveStatus("connecting");
		try {
			if (!navigator.mediaDevices?.getUserMedia) throw new Error(t("Microphone capture is not supported in this browser.", "এই ব্রাউজারে মাইক্রোফোন সাপোর্ট নেই।"));
			const token = await getFreshIdToken();
			const inputCtx = createAudioContextSafe(16e3);
			const outputCtx = new AudioContext();
			await inputCtx.resume();
			await outputCtx.resume();
			const outGain = outputCtx.createGain();
			outGain.gain.value = 1.12;
			const compressor = outputCtx.createDynamicsCompressor();
			compressor.threshold.value = -18;
			compressor.knee.value = 18;
			compressor.ratio.value = 3;
			compressor.attack.value = .005;
			compressor.release.value = .15;
			outGain.connect(compressor);
			compressor.connect(outputCtx.destination);
			inputCtxRef.current = inputCtx;
			outputCtxRef.current = outputCtx;
			outputSinkRef.current = outGain;
			const stream = await navigator.mediaDevices.getUserMedia({ audio: {
				channelCount: 1,
				echoCancellation: true,
				noiseSuppression: true,
				autoGainControl: true
			} });
			micStreamRef.current = stream;
			const wsUrl = resolveWsUrl(`/ws/live?token=${encodeURIComponent(token)}&subject=${encodeURIComponent(liveSubject)}&voice=${encodeURIComponent(liveVoice)}&lang=${encodeURIComponent(lang)}`);
			const ws = new WebSocket(wsUrl);
			wsRef.current = ws;
			const appendMergedTranscript = (role, chunk) => {
				const clean = chunk;
				if (!clean) return;
				setTranscripts((prev) => {
					const last = prev[prev.length - 1];
					if (last && last.role === role && !last.closed) {
						const needsSpace = last.text.length > 0 && !/[\s\n]$/.test(last.text) && !/^[\s.,!?;:\n]/.test(clean);
						const updated = {
							...last,
							text: `${last.text}${needsSpace ? " " : ""}${clean.trimStart()}`
						};
						return [...prev.slice(0, -1), updated];
					}
					return [...prev.slice(-24), {
						id: `${role}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
						role,
						text: clean.trimStart(),
						closed: false
					}];
				});
			};
			ws.onmessage = (ev) => {
				try {
					const msg = JSON.parse(String(ev.data));
					if (msg.error) {
						hadExplicitLiveErrorRef.current = true;
						setLiveError(msg.error);
						stopLiveSession();
						return;
					}
					if (msg.ready) {
						setLiveStatus("live");
						liveActiveRef.current = true;
					}
					if (msg.interrupted) {
						activeSourcesRef.current.forEach((s) => {
							try {
								s.stop();
							} catch {}
						});
						activeSourcesRef.current.clear();
						nextStartTimeRef.current = 0;
						aiSpeakingUntilRef.current = 0;
						setAiCurrentlySpeaking(false);
						setTranscripts((prev) => prev.map((item, idx) => idx === prev.length - 1 ? {
							...item,
							closed: true
						} : item));
					}
					if (msg.audio) schedulePcmPlayback(msg.audio, msg.sampleRate || 24e3);
					if (msg.inputTranscript) appendMergedTranscript("you", msg.inputTranscript);
					if (msg.outputTranscript) appendMergedTranscript("tutor", msg.outputTranscript);
					if (msg.turnComplete) setTranscripts((prev) => prev.map((item, idx) => idx === prev.length - 1 ? {
						...item,
						closed: true
					} : item));
				} catch {}
			};
			ws.onerror = () => {
				if (!hadExplicitLiveErrorRef.current) setLiveError(t("Live Tutor WebSocket connection failed. Please try again in a few seconds.", "লাইভ টিউটর সংযোগ ব্যর্থ হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।"));
				stopLiveSession();
			};
			ws.onclose = () => {
				if (liveActiveRef.current) stopLiveSession();
				else setLiveStatus("idle");
			};
			const source = inputCtx.createMediaStreamSource(stream);
			const processor = inputCtx.createScriptProcessor(4096, 1, 1);
			const zeroGain = inputCtx.createGain();
			zeroGain.gain.value = 0;
			processorRef.current = processor;
			zeroGainRef.current = zeroGain;
			source.connect(processor);
			processor.connect(zeroGain);
			zeroGain.connect(inputCtx.destination);
			processor.onaudioprocess = (e) => {
				if (!liveActiveRef.current || micMutedRef.current) {
					setMicLevel(0);
					return;
				}
				const activeWs = wsRef.current;
				if (!activeWs || activeWs.readyState !== WebSocket.OPEN) return;
				const nowMs = Date.now();
				if (nowMs < micHoldUntilRef.current) {
					setMicLevel(0);
					lastMicSpeechAtRef.current = 0;
					return;
				}
				if (liveDuplexModeRef.current === "speaker" && (activeSourcesRef.current.size > 0 || nowMs < aiSpeakingUntilRef.current + 800)) {
					setMicLevel(0);
					lastMicSpeechAtRef.current = 0;
					return;
				}
				const rawSamples = e.inputBuffer.getChannelData(0);
				let sumSq = 0;
				for (let i = 0; i < rawSamples.length; i += 8) sumSq += rawSamples[i] * rawSamples[i];
				const rms = Math.sqrt(sumSq / Math.max(1, rawSamples.length / 8));
				setMicLevel(Math.min(100, Math.round(rms * 420)));
				if (rms > (activeSourcesRef.current.size > 0 ? .015 : .003)) lastMicSpeechAtRef.current = nowMs;
				if (nowMs - lastMicSpeechAtRef.current > 850) return;
				const pcmBase64 = floatTo16BitPcmBase64(downsampleBuffer(rawSamples, inputCtx.sampleRate, 16e3));
				activeWs.send(JSON.stringify({ audio: pcmBase64 }));
			};
		} catch (err) {
			setLiveError(err instanceof Error ? err.message : t("Microphone access or Live Tutor initialization failed.", "মাইক্রোফোন অনুমতি বা লাইভ টিউটর চালু করা যায়নি।"));
			stopLiveSession();
		}
	};
	const sendLiveTextPrompt = (text) => {
		const trimmed = text.trim();
		if (!trimmed || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
		micHoldUntilRef.current = Date.now() + 450;
		wsRef.current.send(JSON.stringify({ text: trimmed }));
		setTranscripts((prev) => [...prev.map((m) => ({
			...m,
			closed: true
		})).slice(-24), {
			id: `u_${Date.now()}_${Math.random()}`,
			role: "you",
			text: trimmed,
			closed: true
		}]);
	};
	const sendLiveTextNudge = () => {
		const trimmed = liveTextInput.trim();
		if (!trimmed) return;
		sendLiveTextPrompt(trimmed);
		setLiveTextInput("");
	};
	const handleSelectProblemImage = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (![
			"image/jpeg",
			"image/png",
			"image/webp"
		].includes(file.type)) {
			setSolveError(t("Please select a JPEG, PNG, or WebP image.", "অনুগ্রহ করে JPEG, PNG বা WebP ছবি নির্বাচন করুন।"));
			return;
		}
		if (file.size > 25e5) {
			setSolveError(t("Image must be smaller than 2.5 MB.", "ছবির সাইজ ২.৫ MB-এর কম হতে হবে।"));
			return;
		}
		const reader = new FileReader();
		reader.onload = () => {
			const result = String(reader.result || "");
			const base64 = result.split(",")[1] || "";
			setSolveImage({
				base64,
				mimeType: file.type,
				preview: result
			});
			setSolveError("");
		};
		reader.readAsDataURL(file);
	};
	const handleStopSolving = () => {
		solveAbortRef.current?.abort();
		solveAbortRef.current = null;
		setSolving(false);
	};
	const handleSolveQuestion = async (overrideMode) => {
		solveAbortRef.current?.abort();
		const controller = new AbortController();
		solveAbortRef.current = controller;
		const modeToUse = overrideMode || solveMode;
		translationSeqRef.current += 1;
		setTranslatingResult(false);
		setSolveError("");
		setTtsAudioUrl("");
		setTtsNotice("");
		setFlashcardSavedMsg("");
		setSolvedModelUsed("");
		setSolveResult("");
		solveVersionsRef.current = {};
		stopBrowserSpeech();
		setSolving(true);
		let accumulated = "";
		try {
			const res = await solveAiStream({
				prompt: solvePrompt,
				subject: solveSubject,
				language: solveLang,
				mode: modeToUse,
				fastMode,
				imageBase64: solveImage?.base64,
				imageMimeType: solveImage?.mimeType,
				saveToNotes: saveToNotes && sqlConfigured
			}, (delta) => {
				accumulated += delta;
				setSolveResult(accumulated);
			}, controller.signal);
			if (controller.signal.aborted) return;
			const finalText = accumulated.trim();
			if (finalText) solveVersionsRef.current = {
				raw: finalText,
				...solveLang === "en" ? { en: finalText } : solveLang === "bn" ? { bn: finalText } : {}
			};
			setSolvedModelUsed(res.modelUsed || "");
			if (res.savedNote) setAiNotes((prev) => [res.savedNote, ...prev].slice(0, 20));
		} catch (err) {
			if (controller.signal.aborted) {
				const partial = accumulated.trim();
				if (partial) solveVersionsRef.current = {
					raw: partial,
					...solveLang === "en" ? { en: partial } : solveLang === "bn" ? { bn: partial } : {}
				};
				return;
			}
			setSolveError(err instanceof Error ? err.message : t("AI solver request failed.", "AI সমাধান অনুরোধ ব্যর্থ হয়েছে।"));
		} finally {
			if (solveAbortRef.current === controller) solveAbortRef.current = null;
			setSolving(false);
		}
	};
	const handleReadAloud = async () => {
		if (!solveResult.trim()) return;
		stopBrowserSpeech();
		setTtsLoading(true);
		setSolveError("");
		setTtsNotice("");
		try {
			const res = await generateAiTts({
				text: solveResult.slice(0, 1800),
				voiceName: "Kore"
			});
			setTtsAudioUrl(res.audioDataUrl);
		} catch {
			if (typeof window !== "undefined" && "speechSynthesis" in window) {
				const cleanSpeech = stripLatexToPlainText(solveResult).slice(0, 1600);
				const utter = new SpeechSynthesisUtterance(cleanSpeech);
				utter.lang = containsBanglaScript(cleanSpeech) ? "bn-BD" : "en-US";
				utter.rate = .98;
				utter.onend = () => setBrowserSpeaking(false);
				utter.onerror = () => setBrowserSpeaking(false);
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utter);
				setBrowserSpeaking(true);
				setTtsNotice(t("Playing via device voice fallback (Gemini TTS is temporarily busy).", "ডিভাইসের নিজস্ব ভয়েসে শোনানো হচ্ছে (সার্ভার TTS সাময়িক ব্যস্ত)।"));
			} else setSolveError(t("Speech synthesis could not start right now. Please try again.", "ভয়েস চালু করা যায়নি। আবার চেষ্টা করুন।"));
		} finally {
			setTtsLoading(false);
		}
	};
	const handleCopyAnswer = async () => {
		if (!solveResult.trim()) return;
		try {
			await navigator.clipboard.writeText(stripLatexToPlainText(solveResult));
			setCopiedAnswer(true);
			setTimeout(() => setCopiedAnswer(false), 2e3);
		} catch {}
	};
	const handleSaveAsFlashcardDeck = async () => {
		if (!solveResult.trim() || savingFlashcard) return;
		setSavingFlashcard(true);
		setFlashcardSavedMsg("");
		try {
			const now = (/* @__PURE__ */ new Date()).toISOString();
			const questionTitle = (solvePrompt.trim() || `${solveSubject} Photo Problem`).slice(0, 90);
			const cleanAnswer = stripLatexToPlainText(solveResult);
			const cards = [{
				id: `fc_${Date.now()}_1`,
				front: solvePrompt.trim() || `Solve this ${solveSubject} problem step-by-step`,
				back: cleanAnswer.slice(0, 1150),
				hint: `Subject: ${solveSubject}`,
				repetitions: 0,
				intervalDays: 0,
				easeFactor: 2.5,
				lapses: 0,
				dueAt: now,
				lastReviewedAt: "",
				createdAt: now
			}];
			await createFlashcardDeck(currentUser.id, {
				title: `AI Deck: ${questionTitle}`.slice(0, 110),
				subject: solveSubject,
				description: "Created from AI Study Studio solution for spaced-repetition revision.",
				cards
			});
			setFlashcardSavedMsg(t("Saved to Resource Library -> Flashcards!", "রিসোর্স লাইব্রেরি -> ফ্ল্যাশকার্ডসে সংরক্ষিত হয়েছে!"));
		} catch (err) {
			setSolveError(err instanceof Error ? err.message : t("Could not save flashcard deck.", "ফ্ল্যাশকার্ড ডেক সংরক্ষণ করা যায়নি।"));
		} finally {
			setSavingFlashcard(false);
		}
	};
	const handleGenerateDiagram = async () => {
		setDiagramError("");
		setDiagramLoading(true);
		try {
			const res = await generateAiDiagram({
				topic: diagramTopic,
				subject: diagramSubject,
				language: lang
			});
			setDiagramResult(res);
		} catch (err) {
			setDiagramError(err instanceof Error ? err.message : t("Diagram generation failed.", "ডায়াগ্রাম তৈরি করা যায়নি।"));
		} finally {
			setDiagramLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		const canvas = wbCanvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.fillStyle = "#09090b";
		ctx.fillRect(0, 0, canvas.width, canvas.height);
	}, [activeTab]);
	const drawWhiteboardPoint = (clientX, clientY, move) => {
		const canvas = wbCanvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const rect = canvas.getBoundingClientRect();
		const x = (clientX - rect.left) / rect.width * canvas.width;
		const y = (clientY - rect.top) / rect.height * canvas.height;
		ctx.strokeStyle = wbErase ? "#09090b" : wbColor;
		ctx.lineWidth = wbErase ? 18 : 3;
		ctx.lineCap = "round";
		ctx.lineJoin = "round";
		if (!move) {
			ctx.beginPath();
			ctx.moveTo(x, y);
		} else {
			ctx.lineTo(x, y);
			ctx.stroke();
		}
	};
	const clearWhiteboard = () => {
		const canvas = wbCanvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.fillStyle = "#09090b";
		ctx.fillRect(0, 0, canvas.width, canvas.height);
	};
	const exportWhiteboardPng = () => {
		const canvas = wbCanvasRef.current;
		if (!canvas) return;
		const url = canvas.toDataURL("image/png");
		const a = document.createElement("a");
		a.href = url;
		a.download = `hsc-sketch-${Date.now()}.png`;
		a.click();
	};
	const toggleSoundscape = async () => {
		if (soundPlaying) {
			stopSoundscape();
			return;
		}
		const ctx = new AudioContext();
		await ctx.resume();
		soundCtxRef.current = ctx;
		const bufferSize = ctx.sampleRate * 3;
		const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
		const data = noiseBuffer.getChannelData(0);
		let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
		for (let i = 0; i < bufferSize; i++) {
			const white = Math.random() * 2 - 1;
			b0 = .99886 * b0 + white * .0555179;
			b1 = .99332 * b1 + white * .0750759;
			b2 = .969 * b2 + white * .153852;
			b3 = .8665 * b3 + white * .3104856;
			b4 = .55 * b4 + white * .5329522;
			b5 = -.7616 * b5 - white * .016898;
			data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * .5362) * .05;
			b6 = white * .115926;
		}
		const noiseSrc = ctx.createBufferSource();
		noiseSrc.buffer = noiseBuffer;
		noiseSrc.loop = true;
		const filter = ctx.createBiquadFilter();
		filter.type = "lowpass";
		filter.frequency.value = 1100;
		const rainGain = ctx.createGain();
		rainGain.gain.value = rainGainVal;
		rainGainRef.current = rainGain;
		noiseSrc.connect(filter);
		filter.connect(rainGain);
		rainGain.connect(ctx.destination);
		noiseSrc.start();
		const merger = ctx.createChannelMerger(2);
		const oscL = ctx.createOscillator();
		const oscR = ctx.createOscillator();
		oscL.frequency.value = 200;
		oscR.frequency.value = binauralMode === "alpha" ? 210 : 206;
		binOscRightRef.current = oscR;
		const binGain = ctx.createGain();
		binGain.gain.value = binauralGainVal * .25;
		binGainRef.current = binGain;
		oscL.connect(merger, 0, 0);
		oscR.connect(merger, 0, 1);
		merger.connect(binGain);
		binGain.connect(ctx.destination);
		oscL.start();
		oscR.start();
		setSoundPlaying(true);
	};
	(0, import_react.useEffect)(() => {
		if (rainGainRef.current) rainGainRef.current.gain.value = rainGainVal;
	}, [rainGainVal]);
	(0, import_react.useEffect)(() => {
		if (binGainRef.current) binGainRef.current.gain.value = binauralGainVal * .25;
	}, [binauralGainVal]);
	(0, import_react.useEffect)(() => {
		if (binOscRightRef.current) binOscRightRef.current.frequency.value = binauralMode === "alpha" ? 210 : 206;
	}, [binauralMode]);
	(0, import_react.useEffect)(() => {
		if (!pomoRunning) return;
		const id = window.setInterval(() => {
			setPomoSecondsLeft((prev) => {
				if (prev <= 1) {
					window.clearInterval(id);
					setPomoRunning(false);
					try {
						const c = new AudioContext();
						const o = c.createOscillator();
						const g = c.createGain();
						o.frequency.setValueAtTime(528, c.currentTime);
						o.frequency.exponentialRampToValueAtTime(880, c.currentTime + .35);
						g.gain.setValueAtTime(.2, c.currentTime);
						g.gain.exponentialRampToValueAtTime(.001, c.currentTime + .6);
						o.connect(g);
						g.connect(c.destination);
						o.start();
						o.stop(c.currentTime + .6);
					} catch {}
					if (sqlConfigured) addStudyLogSql({
						subject: solveSubject,
						topic: pomoTopic || "Pomodoro Focus Session",
						minutes: pomoMinutes,
						studyDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
					}).then((res) => {
						setStudyLogs((prevLogs) => [res.record, ...prevLogs].slice(0, 40));
						setPomoMsg(lang === "bn" ? `${pomoMinutes} মিনিটের স্টাডি সেশন সম্পন্ন — ক্লাউড SQL-এ সংরক্ষিত!` : `Completed ${pomoMinutes} min study block — saved to Cloud SQL!`);
					}).catch(() => {});
					else setPomoMsg(lang === "bn" ? `${pomoMinutes} মিনিটের স্টাডি সেশন সম্পন্ন!` : `Completed ${pomoMinutes} min study block!`);
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(id);
	}, [
		pomoRunning,
		pomoMinutes,
		pomoTopic,
		solveSubject,
		sqlConfigured,
		lang
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 sm:p-6 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-bold tracking-tight",
					children: t("AI Study Studio & Focus Lab", "AI স্টাডি স্টুডিও ও ফোকাস ল্যাব")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
					children: t("Live Voice Tutor, Speech Translator, Doc Analyzer (PDF/DOCX/XLSX/PPTX), Calibrated Scorer, STEM Solver & Focus Synth.", "লাইভ ভয়েস টিউটর, লাইভ অনুবাদক, ডকুমেন্ট বিশ্লেষক (PDF/DOCX/XLSX/PPTX), রুব্রিক মূল্যায়ন, STEM সলভার ও ফোকাস সাউন্ড।")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "group",
						"aria-label": t("Select language", "ভাষা নির্বাচন করুন"),
						className: "inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5 text-xs font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLanguage("en"),
							className: `rounded-lg px-2.5 py-1 whitespace-nowrap transition-colors ${lang === "en" ? "bg-violet-600 text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
							children: "English"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLanguage("bn"),
							className: `rounded-lg px-2.5 py-1 whitespace-nowrap transition-colors ${lang === "bn" ? "bg-violet-600 text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
							children: "বাংলা"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-mono text-zinc-500",
						children: [
							t("Student:", "শিক্ষার্থী:"),
							" ",
							currentUser.full_name
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3",
				children: [
					{
						id: "chat",
						label: t("Personal AI Chat", "পার্সোনাল AI চ্যাট"),
						icon: MessageSquare
					},
					{
						id: "solver",
						label: t("STEM & Photo Solver", "STEM ও ফটো সলভার"),
						icon: Sparkles
					},
					{
						id: "tutor",
						label: t("Live Voice Tutor", "লাইভ ভয়েস টিউটর"),
						icon: Mic
					},
					{
						id: "translate",
						label: t("Live Translate", "লাইভ অনুবাদ"),
						icon: Languages
					},
					{
						id: "docs",
						label: t("Analyze Docs", "ডকুমেন্ট বিশ্লেষণ"),
						icon: FileText
					},
					{
						id: "decide",
						label: t("Sort & Score", "নম্বর ও যাচাই"),
						icon: Scale
					},
					{
						id: "diagram",
						label: t("Diagram & Whiteboard", "ডায়াগ্রাম ও হোয়াইটবোর্ড"),
						icon: PenTool
					},
					{
						id: "soundscape",
						label: t("Focus Synth & Pomodoro", "ফোকাস সাউন্ড ও পোমোডোরো"),
						icon: Headphones
					}
				].map((tab) => {
					const Icon = tab.icon;
					const active = activeTab === tab.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActiveTab(tab.id),
						className: `inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${active ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3.5 w-3.5" }), tab.label]
					}, tab.id);
				})
			}),
			activeTab === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonalAiTutorChat, {
				currentUser,
				lang
			}),
			activeTab === "translate" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveTranslatePanel, { lang }),
			activeTab === "docs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentAnalyzerPanel, { lang }),
			activeTab === "decide" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecisionGraderPanel, { lang }),
			activeTab === "tutor" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4 bg-zinc-50/70 dark:bg-zinc-900/40",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold",
							children: t("Real-Time Voice Tutor", "রিয়েল-টাইম ভয়েস টিউটর")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 dark:text-zinc-400",
							children: t("Speak directly with your HSC tutor over real-time 16kHz / 24kHz audio. Ask physics derivations, Bangla explanations, or oral board viva practice.", "সরাসরি আপনার HSC টিউটরের সাথে বাংলায় বা ইংরেজিতে কথা বলুন। পদার্থবিজ্ঞানের প্রমাণ, সূত্রের ব্যাখ্যা বা মৌখিক ভাইভা অনুশীলন করুন।")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: t("Subject Context", "বিষয় নির্বাচন")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: liveSubject,
								disabled: liveStatus !== "idle",
								onChange: (e) => setLiveSubject(e.target.value),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs",
								children: HSC_SUBJECTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s,
									children: translateSubjectLabel(s, lang)
								}, s))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: t("Tutor Voice", "টিউটরের কণ্ঠস্বর")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: liveVoice,
								disabled: liveStatus !== "idle",
								onChange: (e) => setLiveVoice(e.target.value),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs",
								children: [
									"Zephyr",
									"Kore",
									"Puck",
									"Charon",
									"Fenrir"
								].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: v,
									children: v
								}, v))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium block",
									children: t("Audio Environment (Echo Guard)", "অডিও পরিবেশ (ইকো গার্ড)")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setLiveDuplexMode("speaker"),
										className: `inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition-colors ${liveDuplexMode === "speaker" ? "border-violet-500 bg-violet-500/15 text-violet-700 dark:text-violet-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" }), t("Speaker Safe", "স্পিকার সেফ")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setLiveDuplexMode("headphones"),
										className: `inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition-colors ${liveDuplexMode === "headphones" ? "border-violet-500 bg-violet-500/15 text-violet-700 dark:text-violet-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "h-3.5 w-3.5" }), t("Earphones (Duplex)", "হেডফোন")]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500 dark:text-zinc-400",
									children: liveDuplexMode === "speaker" ? t("Automatically pauses mic while AI speaks so speaker audio never echoes back.", "AI কথা বলার সময় স্বয়ংক্রিয়ভাবে মাইক বিরতি রাখে যাতে স্পিকারের শব্দ ফিরে না যায়।") : t("Full-duplex capture enabled for headphones/earphones so you can interrupt mid-sentence.", "হেডফোনের জন্য ফুল-ডুপ্লেক্স মোড চালু।")
								})
							]
						}),
						liveError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300",
							children: liveError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: liveStatus === "idle" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void startLiveSession(),
								className: "flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2.5 text-xs font-semibold text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-4 w-4" }), t("Start Live Voice Session", "লাইভ ভয়েস সেশন শুরু করুন")]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: liveStatus !== "live",
									onClick: () => setMicMuted((m) => !m),
									className: `inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${micMuted ? "border-amber-500/50 bg-amber-500/10 text-amber-600 dark:text-amber-300" : "border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200"}`,
									children: [micMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-4 w-4 text-emerald-500" }), micMuted ? t("Unmute", "আনমিউট") : t("Mute", "মিউট")]
								}),
								aiCurrentlySpeaking && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: interruptAiSpeech,
									className: "inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-500/50 bg-cyan-500/10 px-3 py-2.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3.5 w-3.5" }), t("Interrupt & Speak", "থামিয়ে বলুন")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: stopLiveSession,
									className: "flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-500 px-4 py-2.5 text-xs font-semibold text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3.5 w-3.5" }), liveStatus === "connecting" ? t("Connecting...", "সংযোগ হচ্ছে...") : t("End Session", "সেশন শেষ করুন")]
								})
							] })
						}),
						liveStatus === "live" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 pt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[11px] font-mono text-zinc-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Mic Input Signal", "মাইক্রোফোন সিগন্যাল") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: micMuted ? t("MUTED", "মিউট") : aiCurrentlySpeaking && liveDuplexMode === "speaker" ? t("AI SPEAKING · ECHO GUARD", "AI বলছে · ইকো গার্ড") : `${micLevel}%` })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-emerald-500 transition-transform duration-75 origin-left",
										style: { transform: `scaleX(${micLevel / 100})` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5 pt-1",
									children: [
										t("Quiz me on 3 HSC formulas", "৩টি HSC সূত্র নিয়ে কুইজ নিন"),
										t("Explain today’s topic in easy Bangla", "সহজ বাংলায় আজকের বিষয়টি বুঝিয়ে দিন"),
										t("Give me 1 viva question", "১টি বোর্ড ভাইভা প্রশ্ন জিজ্ঞাসা করুন")
									].map((starter) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => sendLiveTextPrompt(starter),
										className: "rounded-lg border border-zinc-200 dark:border-zinc-700 px-2.5 py-1 text-[11px] font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800",
										children: starter
									}, starter))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] font-mono text-zinc-500 flex items-center justify-between pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								t("Status:", "অবস্থা:"),
								" ",
								liveStatus.toUpperCase()
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "16kHz PCM In / 24kHz PCM Out" })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col h-[440px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-xs font-bold uppercase tracking-wide text-zinc-500",
								children: t("Live Session Transcript", "লাইভ কথোপকথনের বিবরণ")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setTranscripts([]),
								className: "text-[11px] text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100",
								children: t("Clear", "মুছুন")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 overflow-y-auto p-4 space-y-2.5",
							children: transcripts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-500 text-center mt-16",
								children: t("Start the voice session and ask any HSC Physics, Chemistry, Math, Biology, ICT, or Commerce question.", "ভয়েস সেশন চালু করে পদার্থ, রসায়ন, গণিত, জীববিজ্ঞান, ICT বা বাণিজ্যের যেকোনো প্রশ্ন করুন।")
							}) : transcripts.map((msg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-xl px-3.5 py-2.5 text-xs max-w-[85%] border ${msg.role === "you" ? "ml-auto bg-violet-600/10 border-violet-500/30" : "bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[10px] font-semibold text-violet-600 dark:text-violet-400 mb-1",
									children: msg.role === "you" ? t("You", "আপনি") : t("HSC Tutor", "HSC টিউটর")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
									text: msg.text,
									compact: true
								})]
							}, msg.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 border-t border-zinc-200 dark:border-zinc-800 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: liveTextInput,
								onChange: (e) => setLiveTextInput(e.target.value),
								onKeyDown: (e) => e.key === "Enter" && sendLiveTextNudge(),
								placeholder: liveStatus === "live" ? t("Send a quick equation or hint to the tutor...", "টিউটরকে একটি সমীকরণ বা প্রশ্ন পাঠান...") : t("Connect voice session first...", "প্রথমে ভয়েস সেশন সংযুক্ত করুন..."),
								disabled: liveStatus !== "live",
								className: "flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs disabled:opacity-50"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: liveStatus !== "live" || !liveTextInput.trim(),
								onClick: sendLiveTextNudge,
								className: "rounded-xl bg-violet-600 disabled:opacity-50 px-3.5 py-2 text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-3.5 w-3.5" })
							})]
						})
					]
				})]
			}),
			activeTab === "solver" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: t("HSC Subject", "HSC বিষয়")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: solveSubject,
										onChange: (e) => setSolveSubject(e.target.value),
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2",
										children: HSC_SUBJECTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: s,
											children: translateSubjectLabel(s, lang)
										}, s))
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: t("Explanation Language", "ব্যাখ্যার ভাষা")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: solveLang,
										onChange: (e) => {
											const nextVal = e.target.value;
											setSolveLang(nextVal);
											if ((solveVersionsRef.current.raw || "").trim() && (nextVal === "en" || nextVal === "bn")) translateActiveSolutionTo(nextVal);
										},
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "en",
												children: t("English (Board Standard)", "ইংরেজি (বোর্ড স্ট্যান্ডার্ড)")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "bn",
												children: t("Bangla (বাংলা)", "বাংলা")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "bi",
												children: t("Bilingual (English + বাংলা)", "দ্বিভাষিক (ইংরেজি + বাংলা)")
											})
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-zinc-700 dark:text-zinc-300",
										children: t("Solve Format", "সমাধানের ধরন")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setFastMode((v) => !v),
										className: `inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${fastMode ? "border-amber-500/60 bg-amber-500/15 text-amber-600 dark:text-amber-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-500"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-3 w-3" }), t(`Fast Mode ${fastMode ? "ON" : "OFF"}`, `দ্রুত মোড ${fastMode ? "চালু" : "বন্ধ"}`)]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
									children: SOLVER_MODES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSolveMode(m.id),
										className: `rounded-xl border px-3 py-2 text-left transition-colors ${solveMode === m.id ? "border-violet-600 bg-violet-600/10 text-violet-700 dark:text-violet-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs font-semibold truncate",
											children: t(m.labelEn, m.labelBn)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[10px] opacity-75 truncate",
											children: t(m.hintEn, m.hintBn)
										})]
									}, m.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 4,
								value: solvePrompt,
								onChange: (e) => setSolvePrompt(e.target.value),
								placeholder: t("Paste any HSC CQ (সৃজনশীল), math derivation, organic reaction, accounting ledger, or physics problem...", "যেকোনো HSC সৃজনশীল (CQ), গণিত প্রমাণ, জৈব রসায়ন বিক্রিয়া, হিসাববিজ্ঞান বা পদার্থবিজ্ঞানের সমস্যা লিখুন..."),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-zinc-500 mr-1",
									children: t("Try sample:", "নমুনা প্রশ্ন:")
								}), QUICK_SAMPLE_PROBLEMS.map((sample) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setSolveSubject(sample.subject);
										setSolvePrompt(sample.prompt);
										setSolveError("");
									},
									className: "rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-500/50",
									children: t(sample.labelEn, sample.labelBn)
								}, sample.labelEn))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-900",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-3.5 w-3.5 text-violet-500" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: solveImage ? t("Change Photo", "ছবি পরিবর্তন") : t("Attach Question Photo", "প্রশ্নের ছবি যুক্ত করুন") }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "file",
												accept: "image/jpeg,image/png,image/webp",
												onChange: handleSelectProblemImage,
												className: "hidden"
											})
										]
									}), solveImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSolveImage(null),
										className: "text-xs text-rose-500 hover:underline",
										children: t("Remove image", "ছবি সরান")
									})]
								}), sqlConfigured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: saveToNotes,
										onChange: (e) => setSaveToNotes(e.target.checked),
										className: "rounded accent-violet-600"
									}), t("Save to Cloud SQL Notes", "ক্লাউড SQL নোটে সংরক্ষণ করুন")]
								})]
							}),
							solveImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: solveImage.preview,
								alt: t("Uploaded question preview", "আপলোড করা প্রশ্নের ছবি"),
								className: "max-h-48 rounded-xl border border-zinc-200 dark:border-zinc-800 object-contain"
							}),
							solveError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300",
								children: solveError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: solving || !solvePrompt.trim() && !solveImage,
									onClick: () => void handleSolveQuestion(),
									className: "flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 py-2.5 text-xs font-semibold text-white transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: `h-4 w-4 ${solving ? "animate-pulse" : ""}` }), solving ? solveResult ? t("Streaming solution live...", "সমাধান লাইভ আসছে...") : t("Thinking...", "চিন্তা করছি...") : t("Solve with AI HSC Tutor", "AI HSC টিউটর দিয়ে সমাধান করুন")]
								}), solving && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleStopSolving,
									className: "inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3.5 w-3.5 fill-current" }), t("Stop", "থামান")]
								})]
							})
						]
					}), (solveResult || solving) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-3 bg-zinc-50/70 dark:bg-zinc-900/40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-sm font-bold flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Worked Solution", "বিস্তারিত সমাধান") }), solving && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-[11px] font-medium text-violet-600 dark:text-violet-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-violet-500 animate-pulse" }), t("Live", "লাইভ")]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-500",
									children: [
										translateSubjectLabel(solveSubject, lang),
										solvedModelUsed ? ` · ${solvedModelUsed}` : "",
										translatingResult ? ` · ${t("Translating to English...", "বাংলায় অনুবাদ হচ্ছে...")}` : ""
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: translatingResult || solving || !solveResult.trim(),
											onClick: () => {
												const nextTarget = lang === "bn" ? "en" : "bn";
												setLanguage(nextTarget);
												translateActiveSolutionTo(nextTarget);
											},
											className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "h-3.5 w-3.5 text-violet-500" }), lang === "bn" ? "View in English" : "বাংলায় অনুবাদ"]
										}),
										browserSpeaking ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: stopBrowserSpeech,
											className: "inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3.5 w-3.5" }), t("Stop Voice", "ভয়েস বন্ধ")]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: ttsLoading || solving || !solveResult.trim(),
											onClick: () => void handleReadAloud(),
											className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5 text-violet-500" }), ttsLoading ? t("Generating Audio...", "অডিও তৈরি হচ্ছে...") : t("Read Aloud", "শুনুন")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: !solveResult.trim(),
											onClick: () => void handleCopyAnswer(),
											className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50",
											children: [copiedAnswer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), copiedAnswer ? t("Copied", "কপি হয়েছে") : t("Copy", "কপি")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: solving,
											onClick: () => void handleSolveQuestion("similar"),
											className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-amber-500" }), t("Practice Similar", "অনুরূপ অনুশীলন")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: savingFlashcard || solving || !solveResult.trim(),
											onClick: () => void handleSaveAsFlashcardDeck(),
											className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-3.5 w-3.5 text-emerald-500" }), savingFlashcard ? t("Saving...", "সংরক্ষণ হচ্ছে...") : t("Save Flashcard", "ফ্ল্যাশকার্ড সেভ")]
										})
									]
								})]
							}),
							ttsNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-amber-600 dark:text-amber-300",
								children: ttsNotice
							}),
							flashcardSavedMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-emerald-600 dark:text-emerald-400",
								children: flashcardSavedMsg
							}),
							ttsAudioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
								controls: true,
								autoPlay: true,
								src: ttsAudioUrl,
								className: "w-full h-9"
							}),
							solveResult ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, { text: solveResult }), solving && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "inline-block ml-1 h-4 w-1.5 align-middle rounded-sm bg-violet-500 animate-pulse"
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 py-4 text-xs text-zinc-500 dark:text-zinc-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-violet-500 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Preparing step-by-step board solution…", "ধাপে ধাপে বোর্ড সমাধান তৈরি হচ্ছে…") })]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookMarked, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold",
							children: t("Cloud SQL Saved AI Notes", "ক্লাউড SQL-এ সংরক্ষিত AI নোটস")
						})]
					}), aiNotes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "p-6 text-center text-xs text-zinc-500",
						children: t("Solved questions saved to your notes will appear here across devices.", "সমাধান করা প্রশ্নগুলো সংরক্ষণ করলে সব ডিভাইস থেকেই এখানে দেখতে পাবেন।")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-zinc-200 dark:divide-zinc-800 max-h-[38rem] overflow-y-auto",
						children: aiNotes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-[11px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-violet-600 dark:text-violet-400",
										children: translateSubjectLabel(note.subject, lang)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											translationSeqRef.current += 1;
											setTranslatingResult(false);
											setSolveSubject(note.subject);
											setSolvePrompt(note.prompt === "[Image Question]" ? "" : note.prompt);
											const isNoteBn = containsBanglaScript(note.responseText);
											solveVersionsRef.current = {
												raw: note.responseText,
												...isNoteBn ? { bn: note.responseText } : { en: note.responseText }
											};
											setSolveResult(note.responseText);
											if (lang === "bn" && !isNoteBn || lang === "en" && isNoteBn) translateActiveSolutionTo(lang);
										},
										className: "text-zinc-500 hover:text-violet-600 dark:hover:text-violet-300 font-medium",
										children: t("Open full view", "সম্পূর্ণ দেখুন")
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold line-clamp-2",
									children: note.prompt
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "max-h-32 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
										text: note.responseText.slice(0, 420),
										compact: true
									})
								})
							]
						}, note.id))
					})]
				})]
			}),
			activeTab === "diagram" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-2 gap-6 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold",
							children: t("HSC Vector Diagram Generator", "HSC ভেক্টর ডায়াগ্রাম জেনারেটর")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: diagramSubject,
								onChange: (e) => setDiagramSubject(e.target.value),
								placeholder: t("Subject (e.g. Physics, Biology)", "বিষয় (যেমন: পদার্থ, জীববিজ্ঞান)"),
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: diagramLoading || !diagramTopic.trim(),
								onClick: () => void handleGenerateDiagram(),
								className: "rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-4 py-2 font-semibold text-white",
								children: diagramLoading ? t("Drawing Vector...", "চিত্র অঙ্কন হচ্ছে...") : t("Generate Study Diagram", "স্টাডি ডায়াগ্রাম তৈরি করুন")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: diagramTopic,
							onChange: (e) => setDiagramTopic(e.target.value),
							placeholder: t("Diagram prompt (e.g. Wheatstone Bridge Circuit, Plant Chloroplast, Concave Lens Ray Diagram)", "ডায়াগ্রামের বিষয় লিখুন (যেমন: হুইটস্টোন ব্রিজ, ক্লোরোপ্লাস্ট, অবতল লেন্সের রশ্মিচিত্র)"),
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: DIAGRAM_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setDiagramSubject(preset.subject);
									setDiagramTopic(preset.topic);
									setDiagramError("");
								},
								className: "rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-500/50",
								children: t(preset.labelEn, preset.labelBn)
							}, preset.labelEn))
						}),
						diagramError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300",
							children: diagramError
						}),
						diagramResult ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: diagramResult.svgDataUrl,
									alt: diagramResult.title,
									className: "w-full h-auto block"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1 min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-bold",
											children: diagramResult.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-zinc-500",
											children: diagramResult.caption
										}),
										diagramResult.keyFormula && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
											text: diagramResult.keyFormula.includes("$") ? diagramResult.keyFormula : `$${diagramResult.keyFormula}$`,
											compact: true
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: diagramResult.svgDataUrl,
									download: "hsc-diagram.svg",
									className: "shrink-0 inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), "SVG"]
								})]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 p-10 text-center text-xs text-zinc-500",
							children: t("Pick a preset above or type any Physics circuit, ray optics diagram, Chemistry shell, Biology cell, or Economics graph.", "উপরের প্রিসেট বাছাই করুন অথবা পদার্থের বর্তনী, আলোকচিত্র, রসায়নের অরবিটাল, জীববিজ্ঞান কোষ বা অর্থনীতির লেখচিত্র লিখুন।")
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold",
							children: t("Rough Sketch & Formula Whiteboard", "খসড়া ও সূত্র লেখার হোয়াইটবোর্ড")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [
								[
									"#a78bfa",
									"#22d3ee",
									"#34d399",
									"#fbbf24",
									"#f4f4f5"
								].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `Pen color ${c}`,
									onClick: () => {
										setWbColor(c);
										setWbErase(false);
									},
									style: { backgroundColor: c },
									className: `h-5 w-5 rounded-full border ${wbColor === c && !wbErase ? "ring-2 ring-white scale-110" : "border-zinc-600"}`
								}, c)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setWbErase((v) => !v),
									className: `rounded-lg px-2 py-1 text-xs border ${wbErase ? "bg-violet-600 text-white border-violet-600" : "border-zinc-300 dark:border-zinc-700"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eraser, { className: "h-3.5 w-3.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: clearWhiteboard,
									className: "rounded-lg px-2 py-1 text-xs border border-zinc-300 dark:border-zinc-700",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: exportWhiteboardPng,
									className: "rounded-lg px-2 py-1 text-xs border border-zinc-300 dark:border-zinc-700",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" })
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
						ref: wbCanvasRef,
						width: 640,
						height: 360,
						onPointerDown: (e) => {
							wbDrawingRef.current = true;
							drawWhiteboardPoint(e.clientX, e.clientY, false);
						},
						onPointerMove: (e) => {
							if (!wbDrawingRef.current) return;
							drawWhiteboardPoint(e.clientX, e.clientY, true);
						},
						onPointerUp: () => {
							wbDrawingRef.current = false;
						},
						onPointerLeave: () => {
							wbDrawingRef.current = false;
						},
						className: "w-full rounded-xl border border-zinc-800 bg-zinc-950 touch-none cursor-crosshair"
					})]
				})]
			}),
			activeTab === "soundscape" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waves, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-sm font-bold",
									children: t("Procedural Study Soundscape", "মনোযোগ বাড়ানোর স্টাডি সাউন্ড")
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void toggleSoundscape(),
								className: `inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white ${soundPlaying ? "bg-rose-600 hover:bg-rose-500" : "bg-violet-600 hover:bg-violet-500"}`,
								children: [soundPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), soundPlaying ? t("Stop Audio", "অডিও বন্ধ") : t("Start Focus Audio", "ফোকাস অডিও চালু")]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500",
							children: t("Browser-synthesized Web Audio pink-noise rain and binaural focus waves (use headphones for binaural effect).", "বৃষ্টির শান্ত শব্দ ও বাইনোরাল ফোকাস ওয়েভ (বাইনোরাল অনুভূতির জন্য হেডফোন ব্যবহার করুন)।")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Soft Rain Ambient", "মৃদু বৃষ্টির শব্দ") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono tabular-nums",
											children: [Math.round(rainGainVal * 100), "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 0,
										max: 1,
										step: .05,
										value: rainGainVal,
										onChange: (e) => setRainGainVal(Number(e.target.value)),
										className: "w-full accent-violet-600"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Binaural Focus Wave", "বাইনোরাল ফোকাস তরঙ্গ") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono tabular-nums",
											children: [Math.round(binauralGainVal * 100), "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 0,
										max: 1,
										step: .05,
										value: binauralGainVal,
										onChange: (e) => setBinauralGainVal(Number(e.target.value)),
										className: "w-full accent-emerald-500"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setBinauralMode("alpha"),
										className: `flex-1 rounded-xl border py-2 text-xs font-semibold ${binauralMode === "alpha" ? "border-violet-600 bg-violet-600/15 text-violet-600 dark:text-violet-300" : "border-zinc-200 dark:border-zinc-800"}`,
										children: t("Alpha 10 Hz (Active Study)", "আলফা 10 Hz (সক্রিয় পড়া)")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setBinauralMode("theta"),
										className: `flex-1 rounded-xl border py-2 text-xs font-semibold ${binauralMode === "theta" ? "border-violet-600 bg-violet-600/15 text-violet-600 dark:text-violet-300" : "border-zinc-200 dark:border-zinc-800"}`,
										children: t("Theta 6 Hz (Deep Memorization)", "থিটা 6 Hz (গভীর মুখস্থ)")
									})]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-sm font-bold",
									children: t("Pomodoro Focus Block", "পোমোডোরো ফোকাস টাইমার")
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-1.5 text-xs",
								children: [
									15,
									25,
									50
								].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: pomoRunning,
									onClick: () => {
										setPomoMinutes(m);
										setPomoSecondsLeft(m * 60);
									},
									className: `rounded-lg px-2.5 py-1 font-mono ${pomoMinutes === m ? "bg-emerald-600 text-white" : "border border-zinc-200 dark:border-zinc-800"}`,
									children: [m, "m"]
								}, m))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-zinc-950 text-white py-6 text-center border border-zinc-800",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-4xl font-extrabold tabular-nums text-emerald-400",
									children: [
										String(Math.floor(pomoSecondsLeft / 60)).padStart(2, "0"),
										":",
										String(pomoSecondsLeft % 60).padStart(2, "0")
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: pomoTopic,
									onChange: (e) => setPomoTopic(e.target.value),
									placeholder: t("Study topic...", "পড়ার বিষয়..."),
									className: "mt-3 w-4/5 max-w-xs rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-1.5 text-xs text-center text-zinc-200"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex justify-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setPomoMsg("");
											setPomoRunning((r) => !r);
										},
										className: "rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2 text-xs font-semibold text-white",
										children: pomoRunning ? t("Pause", "বিরতি") : t("Start Focus", "শুরু করুন")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setPomoRunning(false);
											setPomoSecondsLeft(pomoMinutes * 60);
										},
										className: "rounded-xl border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300",
										children: t("Reset", "রিসেট")
									})]
								})
							]
						}),
						pomoMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-emerald-600 dark:text-emerald-400 font-medium",
							children: pomoMsg
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 max-h-44 overflow-y-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold uppercase tracking-wider text-zinc-500",
								children: t(`Recent Study Logs (${studyLogs.length})`, `সাম্প্রতিক স্টাডি লগ (${studyLogs.length})`)
							}), studyLogs.slice(0, 6).map((log) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: log.topic
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-emerald-600 dark:text-emerald-400 shrink-0 ml-2",
									children: [log.minutes, "m"]
								})]
							}, log.id))]
						})
					]
				})]
			})
		]
	});
}
export { AiStudioView };
