import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { B as Search, C as Timer, Ct as LoaderCircle, Dn as ChevronDown, En as ChevronLeft, G as RefreshCw, In as Bookmark, J as Plus, Ln as BookmarkCheck, Nn as Calculator, O as Square, On as Check, Ot as Layers, Rn as BookOpen, S as Trash2, Sn as CircleCheck, Tn as ChevronRight, U as RotateCcw, Ut as FlaskConical, Y as Play, _n as ClipboardCheck, cn as Cpu, er as require_react, jn as Camera, k as Sparkles, ln as Copy, qn as Atom, r as X, t as Zap, un as Compass, wn as ChevronUp, y as Trophy, yn as CircleX, zt as GraduationCap } from "./vendor-icons-C6qVTjxy.js";
import { C as searchStudySemantic, S as recordExamAttemptSql, a as translateFormulaEntry, h as fetchStudySummary, i as translateConstantEntry, l as translateSyllabusChapter, o as translateMcqQuestion, p as askFormulaAiAssist, s as translateStreamLabel, u as addStudyLogSql, w as toggleSavedFormulaSql } from "./i18n-c7EZ4Py2.js";
import { a as PERIODIC_ELEMENTS, i as HSC_SYLLABUS_CHAPTERS, n as HSC_FORMULAS, r as HSC_MCQ_BANK, t as HSC_CONSTANTS } from "./hscFormulas-D2_T9Edx.js";
import { l as cacheFormulaVaultOffline } from "./store-Bcuag_c5.js";
import { c as FOCUS_FORMULA_QUERY_KEY, f as formulaStringToLatex, u as findRelatedFormulas } from "./AuthenticatedApp-Di2xbwlM.js";
import { t as RichMathText } from "./RichMathText-C1MeJdpP.js";
import { t as VoiceSearchButton } from "./VoiceSearchButton-D6EFozv9.js";
import { t as require_jsx_runtime } from "./vendor-react-Z2ZykQbU.js";
// src/components/FormulaVaultHelpers.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* KaTeX-powered math & markdown renderer for Formula Vault AI responses.
* Splits numbered steps OR bold titled sections into interactive reveal toggles when 2+ exist.
*/
function SimpleFormattedText({ text, interactiveSteps = false, lang = "en" }) {
	const bn = lang === "bn";
	const parsedSteps = (0, import_react.useMemo)(() => {
		if (!interactiveSteps) return null;
		const lines = text.replace(/\r\n/g, "\n").split("\n");
		const stepRegex = /^\s*(?:\*\*)?(?:Step\s*\d+|ধাপ\s*[০-৯\d]+|\d+[.)]|[০-৯]+[.)])\s*[:.\-–]?\s*(.+)/i;
		const boldSectionRegex = /^\s*(?:[-*•]\s*)?\*\*([^*]{2,48}):\*\*\s*(.*)$/;
		const steps = [];
		const introLines = [];
		for (const line of lines) {
			const m = stepRegex.exec(line);
			const b = !m ? boldSectionRegex.exec(line) : null;
			if (m) steps.push({
				header: line.replace(/^\s*\*\*/, "").replace(/\*\*/g, "").split(/[:–-]/)[0].trim().slice(0, 56),
				body: line.trim()
			});
			else if (b) steps.push({
				header: b[1].trim().slice(0, 56),
				body: b[2]?.trim() ? `**${b[1].trim()}:** ${b[2].trim()}` : `**${b[1].trim()}**`
			});
			else if (steps.length > 0) steps[steps.length - 1].body += `\n${line}`;
			else introLines.push(line);
		}
		if (steps.length < 2) return null;
		return {
			intro: introLines.join("\n").trim(),
			steps
		};
	}, [interactiveSteps, text]);
	const [revealedCount, setRevealedCount] = (0, import_react.useState)(1);
	const [highlightedIdx, setHighlightedIdx] = (0, import_react.useState)(null);
	const highlightTimerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setRevealedCount(1);
		setHighlightedIdx(null);
	}, [text]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
		};
	}, []);
	const flashStep = (idx) => {
		setHighlightedIdx(idx);
		if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
		highlightTimerRef.current = window.setTimeout(() => setHighlightedIdx(null), 950);
	};
	if (!parsedSteps) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
		text,
		compact: true
	});
	const allShown = revealedCount >= parsedSteps.steps.length;
	const pct = Math.round(Math.min(revealedCount, parsedSteps.steps.length) / parsedSteps.steps.length * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2 derivation-panel-enter",
		children: [
			parsedSteps.intro && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
				text: parsedSteps.intro,
				compact: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-1 w-full rounded-full bg-violet-100 dark:bg-violet-950/60 overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full rounded-full bg-violet-500 transition-all duration-500 ease-out",
					style: { width: `${pct}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-1.5",
				children: parsedSteps.steps.map((step, idx) => {
					const visible = idx < revealedCount;
					const isHighlighted = highlightedIdx === idx;
					const staggerClass = `step-stagger-${Math.min(idx, 7)}`;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `derivation-step-enter ${staggerClass} rounded-xl border transition-all duration-300 ${visible ? "border-violet-500/35 bg-violet-50/50 dark:bg-violet-950/25 shadow-sm" : "border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50/60 dark:bg-zinc-900/40 hover:border-violet-400/70"} ${isHighlighted ? "derivation-step-highlight" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-expanded": visible,
							onClick: () => {
								const collapsing = visible && idx === revealedCount - 1 && idx > 0;
								setRevealedCount(collapsing ? idx : idx + 1);
								if (!collapsing) flashStep(idx);
							},
							className: "w-full px-3 py-2 text-left text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 hover:text-violet-600 dark:hover:text-violet-300 flex items-center justify-between gap-2 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: visible ? step.header : bn ? `ধাপ ${idx + 1}: ${step.header}` : `Reveal Step ${idx + 1}: ${step.header}`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-out ${visible ? "rotate-180 text-violet-500" : "text-zinc-400"}` })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `grid transition-all duration-350 ease-out ${visible ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `px-3 pb-2.5 pt-0.5 ${visible ? "derivation-eq-reveal" : ""}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
										text: step.body,
										compact: true
									})
								})
							})
						})]
					}, idx);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-[10px] text-zinc-500 tabular-nums",
					children: bn ? `খোলা: ${Math.min(revealedCount, parsedSteps.steps.length)}/${parsedSteps.steps.length}` : `Step ${Math.min(revealedCount, parsedSteps.steps.length)} of ${parsedSteps.steps.length}`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-3",
					children: !allShown ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setRevealedCount((c) => Math.min(parsedSteps.steps.length, c + 1)),
						className: "font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer",
						children: bn ? "পরবর্তী ধাপ" : "Next step"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setRevealedCount(parsedSteps.steps.length),
						className: "font-semibold text-zinc-600 dark:text-zinc-300 hover:underline cursor-pointer",
						children: bn ? "সব দেখুন" : "Show all"
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setRevealedCount(1),
						className: "font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:underline cursor-pointer",
						children: bn ? "গুছিয়ে রাখুন" : "Collapse steps"
					})
				})]
			})
		]
	});
}
/**
* Crisp KaTeX equation box + interactive step-by-step Quick Guide & AI Equation Derivation toggle.
*/
function FormulaDerivationToggle({ entry, lang, isOffline = false, aiDerivation, aiDerivationLoading = false, aiDerivationError = "", onRequestAiDerivation, onCancelAiDerivation }) {
	const bn = lang === "bn";
	const [open, setOpen] = (0, import_react.useState)(false);
	const [panelTab, setPanelTab] = (0, import_react.useState)("guide");
	const [revealedGuideStep, setRevealedGuideStep] = (0, import_react.useState)(1);
	const [openAiStepIndices, setOpenAiStepIndices] = (0, import_react.useState)(() => /* @__PURE__ */ new Set([0]));
	const [highlightedAiIdx, setHighlightedAiIdx] = (0, import_react.useState)(null);
	const [highlightedGuideIdx, setHighlightedGuideIdx] = (0, import_react.useState)(null);
	const aiHighlightTimerRef = (0, import_react.useRef)(null);
	const guideHighlightTimerRef = (0, import_react.useRef)(null);
	const [copiedLatex, setCopiedLatex] = (0, import_react.useState)(false);
	const [copiedProof, setCopiedProof] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		return () => {
			if (aiHighlightTimerRef.current) window.clearTimeout(aiHighlightTimerRef.current);
			if (guideHighlightTimerRef.current) window.clearTimeout(guideHighlightTimerRef.current);
		};
	}, []);
	const flashAiStep = (idx) => {
		setHighlightedAiIdx(idx);
		if (aiHighlightTimerRef.current) window.clearTimeout(aiHighlightTimerRef.current);
		aiHighlightTimerRef.current = window.setTimeout(() => setHighlightedAiIdx(null), 950);
	};
	const flashGuideStep = (idx) => {
		setHighlightedGuideIdx(idx);
		if (guideHighlightTimerRef.current) window.clearTimeout(guideHighlightTimerRef.current);
		guideHighlightTimerRef.current = window.setTimeout(() => setHighlightedGuideIdx(null), 950);
	};
	const latexFormula = (0, import_react.useMemo)(() => {
		return entry.formula.split(/,\s{2,}/).map((p) => `$$${formulaStringToLatex(p)}$$`).join("\n");
	}, [entry.formula]);
	const rawLatex = (0, import_react.useMemo)(() => {
		return entry.formula.split(/,\s{2,}/).map((p) => formulaStringToLatex(p)).join(" ; ");
	}, [entry.formula]);
	const t = (0, import_react.useMemo)(() => translateFormulaEntry(entry, lang), [entry, lang]);
	const guideSteps = (0, import_react.useMemo)(() => [
		{
			label: bn ? "ধাপ ১: মূল সূত্র (KaTeX)" : "Step 1: Core Formula (KaTeX)",
			content: latexFormula
		},
		{
			label: bn ? "ধাপ ২: চলক ও রাশি চিহ্নিতকরণ" : "Step 2: Identify Variables & Meaning",
			content: t.variables
		},
		{
			label: bn ? "ধাপ ৩: একক ও বোর্ড পরীক্ষার কৌশল" : "Step 3: Units & Exam Application Check",
			content: `**${bn ? "একক:" : "Unit:"}** ${t.siUnit}\n\n**${bn ? "টিপস:" : "Exam Tip:"}** ${t.boardTip}`
		}
	], [
		bn,
		latexFormula,
		t.boardTip,
		t.siUnit,
		t.variables
	]);
	const aiSteps = aiDerivation?.steps || [];
	(0, import_react.useEffect)(() => {
		if (aiSteps.length > 0) setOpenAiStepIndices(/* @__PURE__ */ new Set([0]));
	}, [
		aiSteps.length,
		entry.id,
		lang
	]);
	const openAiDerivationTab = (forceRetry = false) => {
		setOpen(true);
		setPanelTab("ai");
		if (onRequestAiDerivation) onRequestAiDerivation(forceRetry);
	};
	const toggleAiStep = (idx) => {
		const opening = !openAiStepIndices.has(idx);
		setOpenAiStepIndices((prev) => {
			const next = new Set(prev);
			if (next.has(idx)) next.delete(idx);
			else next.add(idx);
			return next;
		});
		if (opening) flashAiStep(idx);
	};
	const revealNextAiStep = () => {
		const nextHidden = aiSteps.findIndex((_, idx) => !openAiStepIndices.has(idx));
		if (nextHidden >= 0) {
			setOpenAiStepIndices((prev) => new Set(prev).add(nextHidden));
			flashAiStep(nextHidden);
		}
	};
	const allAiStepsOpen = aiSteps.length > 0 && openAiStepIndices.size >= aiSteps.length;
	const aiProgressPct = aiSteps.length > 0 ? Math.round(Math.min(openAiStepIndices.size, aiSteps.length) / aiSteps.length * 100) : 0;
	const handleCopyLatex = async () => {
		try {
			await navigator.clipboard.writeText(rawLatex);
			setCopiedLatex(true);
			window.setTimeout(() => setCopiedLatex(false), 1600);
		} catch {}
	};
	const handleCopyFullProof = async () => {
		if (!aiDerivation?.text) return;
		try {
			await navigator.clipboard.writeText(aiDerivation.text);
			setCopiedProof(true);
			window.setTimeout(() => setCopiedProof(false), 1600);
		} catch {}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "group relative rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2.5 text-center overflow-x-auto [&_span]:text-emerald-300 [&_.katex-display]:my-0 [&_.katex-display]:bg-transparent [&_.katex-display]:border-0 [&_.katex-display]:p-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
					text: latexFormula,
					compact: true,
					className: "text-emerald-300"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => void handleCopyLatex(),
					title: bn ? "LaTeX কপি করুন" : "Copy LaTeX",
					"aria-label": bn ? "LaTeX কপি করুন" : "Copy LaTeX",
					className: "absolute right-1.5 top-1.5 inline-flex h-6 items-center gap-1 rounded-md border border-zinc-700/80 bg-zinc-900/90 px-1.5 text-[10px] font-mono text-zinc-400 opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-emerald-300 transition-opacity cursor-pointer",
					children: [copiedLatex ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden sm:inline",
						children: copiedLatex ? "Copied" : "TeX"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						if (open && panelTab === "guide") setOpen(false);
						else {
							setOpen(true);
							setPanelTab("guide");
						}
					},
					className: `inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${open && panelTab === "guide" ? "border-emerald-500/70 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/70 text-zinc-600 dark:text-zinc-300 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-300"}`,
					children: [open && panelTab === "guide" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-3 w-3 text-emerald-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3 w-3 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "গাইড ও চলক" : "Step Guide" })]
				}), onRequestAiDerivation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						if (open && panelTab === "ai") {
							setOpen(false);
							onCancelAiDerivation?.();
						} else openAiDerivationTab(false);
					},
					className: `inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${open && panelTab === "ai" ? "border-violet-500/70 bg-violet-500/15 text-violet-700 dark:text-violet-300" : aiDerivation ? "border-violet-400/50 bg-violet-50/70 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300 hover:border-violet-500" : "border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/70 text-zinc-600 dark:text-zinc-300 hover:border-violet-500 hover:text-violet-700 dark:hover:text-violet-300"}`,
					children: [aiDerivationLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3 w-3 animate-spin text-violet-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: open && panelTab === "ai" ? bn ? "AI প্রমাণ লুকান" : "Hide AI Derivation" : aiDerivation ? bn ? `AI ধাপে ধাপে প্রমাণ (${aiSteps.length || "✓"})` : `AI Derivation (${aiSteps.length || "Saved"})` : bn ? "AI ধাপে ধাপে প্রতিপাদন" : "AI Step-by-Step Derivation" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "overflow-hidden",
					children: [open && panelTab === "guide" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "derivation-panel-enter rounded-xl border border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-950/15 p-3 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1 w-full rounded-full bg-emerald-100 dark:bg-emerald-950/70 overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full bg-emerald-500 transition-all duration-500 ease-out",
									style: { width: `${Math.round(revealedGuideStep / guideSteps.length * 100)}%` }
								})
							}),
							guideSteps.map((step, idx) => {
								const visible = idx < revealedGuideStep;
								const isHighlighted = highlightedGuideIdx === idx;
								const staggerClass = `step-stagger-${Math.min(idx, 7)}`;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `derivation-step-enter ${staggerClass} rounded-lg border transition-all duration-300 ${visible ? "border-emerald-500/35 bg-white dark:bg-zinc-950 shadow-sm" : "border-dashed border-emerald-400/50 bg-transparent hover:border-emerald-500/70"} ${isHighlighted ? "derivation-step-highlight-emerald" : ""}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-expanded": visible,
										onClick: () => {
											const collapsing = visible && idx === revealedGuideStep - 1 && idx > 0;
											setRevealedGuideStep(collapsing ? idx : idx + 1);
											if (!collapsing) flashGuideStep(idx);
										},
										className: "w-full px-2.5 py-2 text-left text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 flex items-center justify-between gap-2 cursor-pointer transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-out ${visible ? "rotate-180" : ""}` })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `grid transition-all duration-350 ease-out ${visible ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `px-2.5 pb-2.5 ${visible ? "derivation-eq-reveal" : ""}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
													text: step.content,
													compact: true
												})
											})
										})
									})]
								}, idx);
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px]",
								children: [revealedGuideStep < guideSteps.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setRevealedGuideStep(guideSteps.length),
									className: "font-semibold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer",
									children: bn ? "সব ধাপ দেখুন" : "Reveal all steps"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-500",
									children: bn ? "সব ধাপ দেখানো হয়েছে" : "All steps revealed"
								}), onRequestAiDerivation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openAiDerivationTab(false),
									className: "inline-flex items-center gap-1 font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "AI পূর্ণ প্রতিপাদন দেখুন" : "Open AI Derivation" })]
								})]
							})
						]
					}), open && panelTab === "ai" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "derivation-panel-enter rounded-xl border border-violet-500/30 bg-violet-50/45 dark:bg-violet-950/20 p-3 space-y-2.5",
						children: [
							aiDerivationLoading && !aiDerivation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 py-1 text-[11px] text-zinc-600 dark:text-zinc-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin text-violet-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "ধাপে ধাপে KaTeX প্রতিপাদন তৈরি হচ্ছে..." : "Generating step-by-step KaTeX derivation..." })]
								}), onCancelAiDerivation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onCancelAiDerivation,
									className: "font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer",
									children: bn ? "থামান" : "Cancel"
								})]
							}),
							aiDerivationError && !aiDerivation && !aiDerivationLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-300/70 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/30 px-2.5 py-2 text-[11px] text-amber-800 dark:text-amber-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: aiDerivationError }), !isOffline && onRequestAiDerivation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onRequestAiDerivation(true),
									className: "font-semibold underline cursor-pointer",
									children: bn ? "আবার চেষ্টা" : "Retry"
								})]
							}),
							aiDerivation && aiSteps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[10px] font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300 tabular-nums",
										children: bn ? `প্রতিপাদন ধাপ: ${openAiStepIndices.size}/${aiSteps.length} খোলা` : `AI Proof: ${openAiStepIndices.size}/${aiSteps.length} steps open`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-[10px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void handleCopyFullProof(),
											className: "inline-flex items-center gap-1 font-semibold text-zinc-600 dark:text-zinc-300 hover:text-violet-600 dark:hover:text-violet-300 cursor-pointer",
											children: [copiedProof ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-emerald-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedProof ? bn ? "কপিড" : "Copied" : bn ? "কপি" : "Copy" })]
										}), !isOffline && onRequestAiDerivation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => onRequestAiDerivation(true),
											disabled: aiDerivationLoading,
											title: bn ? "নতুন করে প্রতিপাদন তৈরি করুন" : "Regenerate derivation",
											className: "inline-flex items-center gap-1 font-semibold text-zinc-600 dark:text-zinc-300 hover:text-violet-600 dark:hover:text-violet-300 disabled:opacity-40 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3 w-3 ${aiDerivationLoading ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "রিফ্রেশ" : "Redo" })]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 w-full rounded-full bg-violet-100 dark:bg-violet-950/70 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full bg-violet-600 transition-all duration-500 ease-out",
										style: { width: `${aiProgressPct}%` }
									})
								}),
								aiDerivation.summary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-600 dark:text-zinc-300 leading-relaxed",
									children: aiDerivation.summary
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1.5",
									children: aiSteps.map((step, idx) => {
										const isOpen = openAiStepIndices.has(idx);
										const isHighlighted = highlightedAiIdx === idx;
										const staggerClass = `step-stagger-${Math.min(idx, 7)}`;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `derivation-step-enter ${staggerClass} rounded-xl border transition-all duration-300 ${isOpen ? "border-violet-500/45 bg-white dark:bg-zinc-950 shadow-sm" : "border-dashed border-violet-300/70 dark:border-violet-800/70 bg-white/50 dark:bg-zinc-950/40 hover:border-violet-500/70 hover:bg-white/80 dark:hover:bg-zinc-950/70"} ${isHighlighted ? "derivation-step-highlight" : ""}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => toggleAiStep(idx),
												"aria-expanded": isOpen,
												className: "w-full px-3 py-2 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "flex items-center gap-2 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold transition-all duration-300 ${isOpen ? "bg-violet-600 text-white scale-105 shadow-sm" : "bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300"}`,
														children: step.stepNumber || idx + 1
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `text-[11px] font-semibold truncate transition-colors ${isOpen ? "text-violet-900 dark:text-violet-100" : "text-zinc-800 dark:text-zinc-200"}`,
														children: step.title
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-3.5 w-3.5 shrink-0 text-violet-500 transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : ""}` })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `grid transition-all duration-350 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "overflow-hidden",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "px-3 pb-3 pt-1.5 space-y-2 border-t border-zinc-100 dark:border-zinc-900",
														children: [step.equationLatex && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: `rounded-lg bg-zinc-950 border border-violet-500/25 px-2.5 py-2 overflow-x-auto text-center [&_span]:text-emerald-300 [&_.katex-display]:my-0 [&_.katex-display]:bg-transparent [&_.katex-display]:border-0 [&_.katex-display]:p-0 ${isOpen ? "derivation-eq-reveal" : ""}`,
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
																text: `$$${step.equationLatex}$$`,
																compact: true
															})
														}), step.explanation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: `text-[11px] text-zinc-600 dark:text-zinc-300 leading-relaxed ${isOpen ? "derivation-eq-reveal" : ""}`,
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
																text: step.explanation,
																compact: true
															})
														})]
													})
												})
											})]
										}, `${entry.id}_step_${idx}`);
									})
								}),
								aiDerivation.keyCondition && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-amber-300/60 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/25 px-2.5 py-1.5 text-[11px] text-amber-800 dark:text-amber-200",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: bn ? "শর্ত / অনুমান:" : "Key Condition:" }),
										" ",
										aiDerivation.keyCondition
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-3",
										children: !allAiStepsOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: revealNextAiStep,
											className: "font-semibold text-violet-700 dark:text-violet-300 hover:underline cursor-pointer",
											children: bn ? "পরবর্তী ধাপ খুলুন" : "Next step"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setOpenAiStepIndices(new Set(aiSteps.map((_, i) => i))),
											className: "font-semibold text-zinc-600 dark:text-zinc-300 hover:underline cursor-pointer",
											children: bn ? "সব ধাপ দেখুন" : "Expand all"
										})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setOpenAiStepIndices(/* @__PURE__ */ new Set([0])),
											className: "font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:underline cursor-pointer",
											children: bn ? "ধাপগুলো গুছিয়ে রাখুন" : "Collapse steps"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[10px] text-zinc-400",
										children: bn ? "অফলাইনেও সংরক্ষিত" : "Saved offline"
									})]
								})
							] }),
							aiDerivation && aiSteps.length === 0 && aiDerivation.text && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleFormattedText, {
								text: aiDerivation.text,
								interactiveSteps: true,
								lang
							})
						]
					})]
				})
			})
		]
	});
}
var SOLVER_EXAMPLES_EN = [
	"A ball is thrown at 20 m/s at 30° angle. Find max height and range.",
	"2 kg body accelerates at 3 m/s². What force is needed?",
	"Find pH of 0.01 M HCl solution."
];
var SOLVER_EXAMPLES_BN = [
	"একটি বল ২০ m/s বেগে ৩০° কোণে নিক্ষেপ করলে সর্বোচ্চ উচ্চতা ও পাল্লা কত?",
	"২ কেজি ভরের বস্তুর ত্বরণ ৩ m/s² হলে প্রযুক্ত বল কত?",
	"০.০১ M HCl দ্রবণের pH নির্ণয় করো।"
];
function FormulaAiSolverDrawer({ open, onClose, lang, isOffline, defaultSubject = "Physics", initialQuestion = "", initialQuestionTick = 0 }) {
	const bn = lang === "bn";
	const [subject, setSubject] = (0, import_react.useState)(defaultSubject);
	const [question, setQuestion] = (0, import_react.useState)("");
	const [answer, setAnswer] = (0, import_react.useState)("");
	const [modelUsed, setModelUsed] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [autoSolveVoice, setAutoSolveVoice] = (0, import_react.useState)(true);
	const abortRef = (0, import_react.useRef)(null);
	const lastPrefillTickRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		if (open && initialQuestionTick > 0 && initialQuestionTick !== lastPrefillTickRef.current) {
			lastPrefillTickRef.current = initialQuestionTick;
			if (initialQuestion.trim()) setQuestion(initialQuestion.trim());
		}
	}, [
		open,
		initialQuestion,
		initialQuestionTick
	]);
	(0, import_react.useEffect)(() => {
		if (defaultSubject && defaultSubject !== "All") setSubject(defaultSubject);
	}, [defaultSubject]);
	(0, import_react.useEffect)(() => {
		return () => {
			abortRef.current?.abort();
		};
	}, []);
	if (!open) return null;
	const stopRequest = () => {
		abortRef.current?.abort();
		abortRef.current = null;
		setLoading(false);
	};
	const handleSolve = async (customQ) => {
		const q = (customQ ?? question).trim();
		if (q.length < 4) {
			setError(bn ? "দয়া করে ছোট একটি প্রশ্ন বা অঙ্ক লিখুন (বা মাইকে বলুন)।" : "Please type or speak a short numerical question first.");
			return;
		}
		if (isOffline) {
			setError(bn ? "অফলাইন অবস্থায় AI সমাধান চালু হয় না — ক্যালকুলেটর ও সূত্র অফলাইনে ব্যবহার করুন।" : "AI helper is paused while offline. All formulas and calculators still work offline.");
			return;
		}
		abortRef.current?.abort();
		const controller = new AbortController();
		abortRef.current = controller;
		setLoading(true);
		setError("");
		setAnswer("");
		try {
			const res = await askFormulaAiAssist({
				title: bn ? "দ্রুত সূত্র সমস্যা সমাধান" : "Quick Formula Problem Solver",
				formula: "Auto-select best HSC formula",
				subject,
				question: q,
				mode: "solve",
				language: lang
			}, controller.signal);
			if (abortRef.current === controller) {
				setAnswer(res.text);
				setModelUsed(res.modelUsed || "");
			}
		} catch (err) {
			if (controller.signal.aborted) return;
			const msg = err instanceof Error ? err.message : "";
			setError(msg.toLowerCase().includes("sign in") ? bn ? "AI সমাধানের জন্য আগে আপনার অ্যাকাউন্টে সাইন ইন করুন।" : "Sign in with your student account to use the AI solver." : bn ? "AI এখন একটু ব্যস্ত — কিছুক্ষণ পর আবার চেষ্টা করুন। আপনার পড়াশোনায় কোনো বাধা নেই।" : "AI helper is briefly busy. You can try again in a moment without interrupting your study.");
		} finally {
			if (abortRef.current === controller) {
				abortRef.current = null;
				setLoading(false);
			}
		}
	};
	const examples = bn ? SOLVER_EXAMPLES_BN : SOLVER_EXAMPLES_EN;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-2xl border border-violet-500/30 bg-violet-50/50 dark:bg-violet-950/20 p-4 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex h-7 w-7 items-center justify-center rounded-lg bg-violet-600 text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xs sm:text-sm font-bold text-zinc-950 dark:text-zinc-50",
						children: bn ? "কুইক AI সূত্র সমস্যা সমাধানকারী" : "Quick AI Formula Problem Solver"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-zinc-500 dark:text-zinc-400",
						children: bn ? "শুধু ক্লিক করলেই চলবে — ধাপে ধাপে সংক্ষিপ্ত HSC সমাধান ও সঠিক একক পাবেন।" : "Runs only when you ask — calm, step-by-step KaTeX derivation with units."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						stopRequest();
						onClose();
					},
					"aria-label": bn ? "সমাধানকারী বন্ধ করুন" : "Close solver",
					className: "h-7 w-7 rounded-lg flex items-center justify-center text-zinc-500 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: subject,
						onChange: (e) => setSubject(e.target.value),
						"aria-label": bn ? "বিষয়" : "Subject",
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-violet-500",
						children: [
							"Physics",
							"Chemistry",
							"Higher Math",
							"Biology",
							"ICT",
							"Commerce",
							"Humanities"
						].map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: sub,
							children: sub
						}, sub))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 min-w-[200px] flex items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: question,
							onChange: (e) => setQuestion(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Enter" && !loading) handleSolve();
							},
							placeholder: bn ? "অঙ্ক বা প্রশ্ন লিখুন, অথবা মাইকে বলুন..." : "Type a numerical problem or tap mic to speak...",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 pl-3 pr-11 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute right-1.5 top-1/2 -translate-y-1/2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceSearchButton, {
								appLang: lang,
								showLangChip: true,
								onTranscript: (txt) => setQuestion(txt),
								onFinalTranscript: (txt) => {
									setQuestion(txt);
									if (autoSolveVoice && txt.trim().length >= 6 && !isOffline) handleSolve(txt);
								}
							})
						})]
					}),
					loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: stopRequest,
						className: "inline-flex items-center gap-1.5 rounded-xl border border-rose-400 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-300 cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3 w-3 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "থামান" : "Stop" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void handleSolve(),
						disabled: isOffline,
						className: "btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "ধাপে ধাপে সমাধান" : "Solve Step-by-Step" })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: examples.map((ex, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setQuestion(ex);
							handleSolve(ex);
						},
						className: "rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 px-2.5 py-1 text-[11px] text-zinc-600 dark:text-zinc-300 hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors cursor-pointer text-left",
						children: ex
					}, i))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "inline-flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400 cursor-pointer select-none whitespace-nowrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: autoSolveVoice,
						onChange: (e) => setAutoSolveVoice(e.target.checked),
						className: "h-3.5 w-3.5 rounded accent-violet-600"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "মাইকে বললেই অটো-সমাধান" : "Auto-solve after voice" })]
				})]
			}),
			loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 rounded-xl border border-violet-500/20 bg-white/70 dark:bg-zinc-950/60 px-3.5 py-2.5 text-xs text-zinc-600 dark:text-zinc-300",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin text-violet-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "সঠিক সূত্র ও ধাপ তৈরি হচ্ছে..." : "Picking the right HSC formula and steps..." })]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300/70 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/30 px-3.5 py-2 text-xs text-amber-800 dark:text-amber-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error }), !isOffline && question.trim().length >= 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => void handleSolve(),
					className: "font-semibold underline hover:opacity-80 cursor-pointer",
					children: bn ? "আবার চেষ্টা করুন" : "Retry"
				})]
			}),
			answer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-violet-500/20 bg-white dark:bg-zinc-950 p-3.5 space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-900 pb-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-semibold text-violet-600 dark:text-violet-400",
						children: bn ? "AI সমাধান ও ব্যাখ্যা (KaTeX)" : "AI Step-by-Step Solution (KaTeX)"
					}), modelUsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-[10px] text-zinc-400",
						children: bn ? "কুইক হেল্পার" : "Instant Helper"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleFormattedText, {
					text: answer,
					interactiveSteps: true,
					lang
				})]
			})
		]
	});
}
var GENERATED_FORMULAS_STORAGE_KEY = "hsc_os_ai_generated_formulas_v1";
var GENERATOR_IDEAS_EN = [
	"Bernoulli's equation",
	"Energy stored in a stretched spring",
	"Henderson-Hasselbalch buffer pH",
	"Time period of a simple pendulum"
];
var GENERATOR_IDEAS_BN = [
	"বার্নুলির সমীকরণ",
	"স্প্রিংয়ে সঞ্চিত বিভব শক্তি",
	"হেন্ডারসন-হ্যাসেলবাল্ক বাফার pH",
	"সরল দোলকের পর্যায়কাল"
];
var TOPIC_EQUATION_PACKS = {
	All: [
		{
			en: "Projectile Range & Max Height",
			bn: "প্রাসের পাল্লা ও সর্বোচ্চ উচ্চতা"
		},
		{
			en: "Carnot Engine Efficiency",
			bn: "কার্নো ইঞ্জিনের দক্ষতা"
		},
		{
			en: "Henderson-Hasselbalch Buffer pH",
			bn: "বাফার দ্রবণের pH সমীকরণ"
		},
		{
			en: "Quadratic Roots Formula",
			bn: "দ্বিঘাত সমীকরণের মূল সূত্র"
		},
		{
			en: "Ohmic Power & Joule Heating",
			bn: "জুলের তাপীয় ক্রিয়া সূত্র"
		}
	],
	Physics: [
		{
			en: "Projectile Motion Equations",
			bn: "প্রাসের গতির সমীকরণ"
		},
		{
			en: "Escape Velocity of Earth",
			bn: "পৃথিবীর মুক্তিবেগ"
		},
		{
			en: "Simple Pendulum Time Period",
			bn: "সরল দোলকের পর্যায়কাল"
		},
		{
			en: "Doppler Shift Formula",
			bn: "ডপলার ক্রিয়া সূত্র"
		},
		{
			en: "Wheatstone Bridge Condition",
			bn: "হুইটস্টোন ব্রিজ সাম্যাবস্থা"
		},
		{
			en: "Einstein Photoelectric Equation",
			bn: "আইনস্টাইনের আলোক-তড়িৎ সমীকরণ"
		}
	],
	Chemistry: [
		{
			en: "Ideal Gas Law & Molar Mass",
			bn: "আদর্শ গ্যাস ও মোলার ভর"
		},
		{
			en: "Henderson-Hasselbalch Buffer pH",
			bn: "বাফার pH সমীকরণ"
		},
		{
			en: "Nernst Electrode Potential",
			bn: "নার্নস্ট সমীকরণ"
		},
		{
			en: "First-Order Half-Life",
			bn: "প্রথম ক্রম বিক্রিয়ার অর্ধায়ু"
		},
		{
			en: "Faraday First Law of Electrolysis",
			bn: "ফ্যারাডের তড়িৎ বিশ্লেষণ সূত্র"
		},
		{
			en: "Molarity Titration Dilution",
			bn: "টাইট্রেশন লঘুকরণ সূত্র"
		}
	],
	"Higher Math": [
		{
			en: "Quadratic Discriminant & Roots",
			bn: "দ্বিঘাত সমীকরণের নিশ্চায়ক ও মূল"
		},
		{
			en: "Integration by Parts",
			bn: "আংশিক যোগজীকরণ সূত্র"
		},
		{
			en: "Perpendicular Distance from Point to Line",
			bn: "বিন্দু থেকে সরলরেখার লম্ব দূরত্ব"
		},
		{
			en: "De Moivre Theorem",
			bn: "ডি ময়ভারের উপপাদ্য"
		},
		{
			en: "Bayes Conditional Probability",
			bn: "বেয়েসের শর্তাধীন সম্ভাবনা"
		},
		{
			en: "Ellipse Eccentricity & Foci",
			bn: "উপবৃত্তের উৎকেন্দ্রিকতা ও উপকেন্দ্র"
		}
	],
	Biology: [
		{
			en: "Hardy-Weinberg Equilibrium",
			bn: "হার্ডি-ওয়াইনবার্গ সমতা সূত্র"
		},
		{
			en: "BMI Body Mass Index",
			bn: "বিএমআই (BMI) নির্ণয় সূত্র"
		},
		{
			en: "Cardiac Output Formula",
			bn: "কার্ডিয়াক আউটপুট সূত্র"
		}
	],
	ICT: [
		{
			en: "De Morgan's Boolean Laws",
			bn: "ডি মরগানের বুলিয়ান উপপাদ্য"
		},
		{
			en: "2s Complement Range Formula",
			bn: "২-এর পরিপূরক রেঞ্জ সূত্র"
		},
		{
			en: "Binary to Decimal Positional Value",
			bn: "বাইনারি থেকে দশমিক রূপান্তর"
		}
	],
	Commerce: [
		{
			en: "Compound Interest & Future Value",
			bn: "চক্রবৃদ্ধি সুদ ও ভবিষ্যৎ মূল্য"
		},
		{
			en: "Break-Even Point Units",
			bn: "সমচ্ছেদ বিন্দু (Break-Even Point)"
		},
		{
			en: "Straight-Line Depreciation",
			bn: "সরলরৈখিক অবচয় সূত্র"
		}
	],
	Humanities: [
		{
			en: "Price Elasticity of Demand",
			bn: "চাহিদার স্থিতিস্থাপকতা সূত্র"
		},
		{
			en: "Keynesian GDP Expenditure Equation",
			bn: "জিডিপি ব্যয় পদ্ধতি সমীকরণ"
		},
		{
			en: "Investment Multiplier",
			bn: "বিনিয়োগ গুণক সূত্র"
		}
	]
};
function FormulaAiGeneratorDrawer({ open, onClose, lang, isOffline, defaultSubject = "All", externalPrompt = "", externalTriggerTick = 0, onSolveWithFormula }) {
	const bn = lang === "bn";
	const [prompt, setPrompt] = (0, import_react.useState)("");
	const [subject, setSubject] = (0, import_react.useState)(defaultSubject && defaultSubject !== "All" ? defaultSubject : "All");
	const [autoGenerateVoice, setAutoGenerateVoice] = (0, import_react.useState)(true);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [copiedId, setCopiedId] = (0, import_react.useState)("");
	const [showDerivation, setShowDerivation] = (0, import_react.useState)(false);
	const [openSteps, setOpenSteps] = (0, import_react.useState)(() => /* @__PURE__ */ new Set([0]));
	const [highlightedGenIdx, setHighlightedGenIdx] = (0, import_react.useState)(null);
	const genHighlightTimerRef = (0, import_react.useRef)(null);
	const [savedList, setSavedList] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem(GENERATED_FORMULAS_STORAGE_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) return parsed.slice(0, 30);
			}
		} catch {}
		return [];
	});
	const [activeFormula, setActiveFormula] = (0, import_react.useState)(null);
	const [genVoiceTriggerTick, setGenVoiceTriggerTick] = (0, import_react.useState)(0);
	const abortRef = (0, import_react.useRef)(null);
	const lastTriggerTickRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		if (defaultSubject && defaultSubject !== "All") setSubject(defaultSubject);
	}, [defaultSubject]);
	(0, import_react.useEffect)(() => {
		return () => {
			abortRef.current?.abort();
			if (genHighlightTimerRef.current) window.clearTimeout(genHighlightTimerRef.current);
		};
	}, []);
	const persistSaved = (next) => {
		setSavedList(next);
		try {
			localStorage.setItem(GENERATED_FORMULAS_STORAGE_KEY, JSON.stringify(next.slice(0, 30)));
		} catch {}
	};
	const stopRequest = () => {
		abortRef.current?.abort();
		abortRef.current = null;
		setLoading(false);
	};
	const handleGenerate = async (overridePrompt) => {
		const q = (overridePrompt ?? prompt).trim();
		if (q.length < 2) {
			setError(bn ? "যেকোনো সূত্রের নাম, অধ্যায় বা ধারণা লিখুন বা মাইকে বলুন।" : "Speak or type a formula name, topic, or rough idea first.");
			return;
		}
		if (isOffline) {
			setError(bn ? "অফলাইন অবস্থায় নতুন সূত্র তৈরি করা যায় না — নিচে আপনার সংরক্ষিত AI সূত্রগুলো দেখতে পারবেন।" : "You are offline. Reconnect to generate a new formula, or browse your saved AI formulas below.");
			return;
		}
		abortRef.current?.abort();
		const controller = new AbortController();
		abortRef.current = controller;
		setLoading(true);
		setError("");
		setShowDerivation(false);
		setOpenSteps(/* @__PURE__ */ new Set([0]));
		try {
			const res = await askFormulaAiAssist({
				title: q,
				formula: "",
				subject: subject === "All" ? "Auto-detect" : subject,
				question: q,
				mode: "generate",
				language: lang
			}, controller.signal);
			if (abortRef.current !== controller) return;
			if (!res.generatedFormula) {
				setError(bn ? "সূত্রটি পরিষ্কারভাবে তৈরি করা যায়নি। আরেকটু স্পষ্ট করে বলুন।" : "Could not structure a formula for that query. Try a slightly clearer topic.");
				return;
			}
			const record = {
				...res.generatedFormula,
				id: `gen_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
				query: q,
				language: lang,
				createdAt: Date.now()
			};
			setActiveFormula(record);
			const deduped = savedList.filter((item) => item.title.toLowerCase() !== record.title.toLowerCase());
			persistSaved([record, ...deduped].slice(0, 30));
		} catch (err) {
			if (controller.signal.aborted) return;
			const msg = err instanceof Error ? err.message : "";
			setError(msg.toLowerCase().includes("sign in") ? bn ? "AI সূত্র তৈরি করতে আগে আপনার অ্যাকাউন্টে সাইন ইন করুন।" : "Sign in with your student account to generate custom formulas." : bn ? "AI জেনারেটর এখন একটু ব্যস্ত — কিছুক্ষণ পর আবার চেষ্টা করুন।" : "AI formula generator is briefly busy. Please try again in a moment.");
		} finally {
			if (abortRef.current === controller) {
				abortRef.current = null;
				setLoading(false);
			}
		}
	};
	(0, import_react.useEffect)(() => {
		if (!open || !externalTriggerTick || externalTriggerTick === lastTriggerTickRef.current) return;
		lastTriggerTickRef.current = externalTriggerTick;
		const trimmed = externalPrompt.trim();
		if (trimmed) {
			setPrompt(trimmed);
			handleGenerate(trimmed);
		}
	}, [
		open,
		externalPrompt,
		externalTriggerTick
	]);
	if (!open) return null;
	const copyLatex = async (id, latex) => {
		try {
			await navigator.clipboard.writeText(latex);
			setCopiedId(id);
			window.setTimeout(() => setCopiedId(""), 1600);
		} catch {}
	};
	const flashGenStep = (idx) => {
		setHighlightedGenIdx(idx);
		if (genHighlightTimerRef.current) window.clearTimeout(genHighlightTimerRef.current);
		genHighlightTimerRef.current = window.setTimeout(() => setHighlightedGenIdx(null), 950);
	};
	const toggleStep = (idx) => {
		const opening = !openSteps.has(idx);
		setOpenSteps((prev) => {
			const next = new Set(prev);
			if (next.has(idx)) next.delete(idx);
			else next.add(idx);
			return next;
		});
		if (opening) flashGenStep(idx);
	};
	const ideas = bn ? GENERATOR_IDEAS_BN : GENERATOR_IDEAS_EN;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-2xl border border-emerald-500/35 bg-emerald-50/40 dark:bg-emerald-950/15 p-4 space-y-3.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xs sm:text-sm font-bold text-zinc-950 dark:text-zinc-50",
						children: bn ? "AI সূত্র জেনারেটর (নাম, টপিক বা ধারণা বলুন)" : "AI Formula Generator (Name, Topic, or Idea)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-zinc-500 dark:text-zinc-400",
						children: bn ? "মাইকে বলুন বা লিখুন — AI তাৎক্ষণিক KaTeX সূত্র, চলক, উদাহরণ ও প্রমাণ তৈরি করবে এবং অফলাইনে সংরক্ষণ করবে।" : "Speak or describe any formula, chapter topic, or idea to build a full KaTeX formula card saved offline."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						stopRequest();
						onClose();
					},
					"aria-label": bn ? "জেনারেটর বন্ধ করুন" : "Close generator",
					className: "h-7 w-7 rounded-lg flex items-center justify-center text-zinc-500 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: subject,
						onChange: (e) => setSubject(e.target.value),
						"aria-label": bn ? "বিষয়" : "Subject",
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500",
						children: [
							{
								v: "All",
								en: "Auto Subject",
								bn: "অটো বিষয়"
							},
							{
								v: "Physics",
								en: "Physics",
								bn: "পদার্থবিজ্ঞান"
							},
							{
								v: "Chemistry",
								en: "Chemistry",
								bn: "রসায়ন"
							},
							{
								v: "Higher Math",
								en: "Higher Math",
								bn: "উচ্চতর গণিত"
							},
							{
								v: "Biology",
								en: "Biology",
								bn: "জীববিজ্ঞান"
							},
							{
								v: "ICT",
								en: "ICT",
								bn: "ICT"
							},
							{
								v: "Commerce",
								en: "Accounting & Finance",
								bn: "ব্যবসায় শিক্ষা"
							},
							{
								v: "Humanities",
								en: "Economics",
								bn: "অর্থনীতি"
							}
						].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: opt.v,
							children: bn ? opt.bn : opt.en
						}, opt.v))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 min-w-[210px] flex items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: prompt,
							onChange: (e) => setPrompt(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Enter" && !loading) handleGenerate();
							},
							placeholder: bn ? "সূত্রের নাম, টপিক বা আইডিয়া লিখুন বা মাইকে বলুন..." : "Say or type a formula name, topic, or idea...",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 pl-3 pr-20 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5",
							children: [prompt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPrompt(""),
								"aria-label": bn ? "মুছুন" : "Clear",
								className: "h-6 w-6 rounded-md flex items-center justify-center text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceSearchButton, {
								appLang: lang,
								showLangChip: true,
								normalizeMath: true,
								triggerTick: genVoiceTriggerTick,
								onTranscript: (txt) => setPrompt(txt),
								onFinalTranscript: (txt) => {
									setPrompt(txt);
									if (autoGenerateVoice && txt.trim().length >= 3 && !isOffline) handleGenerate(txt);
								}
							})]
						})]
					}),
					loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: stopRequest,
						className: "inline-flex items-center gap-1.5 rounded-xl border border-rose-400 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-300 cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3 w-3 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "থামান" : "Stop" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void handleGenerate(),
						disabled: isOffline,
						className: "btn-press inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "সূত্র তৈরি করুন" : "Generate Formula" })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setGenVoiceTriggerTick((t) => t + 1),
							className: "inline-flex items-center gap-1 rounded-lg border border-rose-400/50 bg-rose-500/10 hover:bg-rose-500/20 px-2.5 py-1 text-[11px] font-semibold text-rose-700 dark:text-rose-300 transition-colors cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "🎤 সূত্রের নাম বলুন" : "🎤 Speak Formula Name" })
						}), (TOPIC_EQUATION_PACKS[subject] || TOPIC_EQUATION_PACKS.All).map((topic) => {
							const label = bn ? topic.bn : topic.en;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setPrompt(label);
									handleGenerate(label);
								},
								className: "rounded-lg border border-emerald-500/25 bg-white/90 dark:bg-zinc-950/90 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors cursor-pointer",
								children: label
							}, topic.en);
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "inline-flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400 cursor-pointer select-none whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: autoGenerateVoice,
							onChange: (e) => setAutoGenerateVoice(e.target.checked),
							className: "h-3.5 w-3.5 rounded accent-emerald-600"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "মাইকে বললেই তৈরি হবে" : "Auto-generate on voice" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-semibold uppercase tracking-wide text-zinc-400",
						children: bn ? "উদাহরণ:" : "Ideas:"
					}), ideas.map((idea) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setPrompt(idea);
							handleGenerate(idea);
						},
						className: "rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/70 px-2 py-0.5 text-[10px] text-zinc-500 dark:text-zinc-400 hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors cursor-pointer",
						children: idea
					}, idea))]
				})]
			}),
			loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-white/80 dark:bg-zinc-950/60 px-3.5 py-3 text-xs text-zinc-600 dark:text-zinc-300",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "আপনার বলা টপিক থেকে পূর্ণাঙ্গ KaTeX সূত্র, চলক ও প্রমাণ তৈরি হচ্ছে..." : "Generating your complete KaTeX formula card, variables, and derivation..." })]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300/70 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/30 px-3.5 py-2 text-xs text-amber-800 dark:text-amber-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error }), !isOffline && prompt.trim().length >= 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => void handleGenerate(),
					className: "font-semibold underline hover:opacity-80 cursor-pointer",
					children: bn ? "আবার চেষ্টা" : "Retry"
				})]
			}),
			activeFormula && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-medium text-emerald-700 dark:text-emerald-400",
								children: [
									activeFormula.subject,
									" · ",
									activeFormula.chapter,
									" · ",
									bn ? "SI একক" : "SI Unit",
									":",
									" ",
									activeFormula.siUnit || "—"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50 mt-0.5",
								children: bn && activeFormula.banglaTitle ? activeFormula.banglaTitle : activeFormula.title
							}),
							activeFormula.banglaTitle && !bn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500",
								children: activeFormula.banglaTitle
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void copyLatex(activeFormula.id, activeFormula.formulaLatex),
								className: "inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-700 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 hover:border-emerald-400 whitespace-nowrap cursor-pointer",
								children: copiedId === activeFormula.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "কপি হয়েছে" : "Copied" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "LaTeX কপি" : "Copy LaTeX" })] })
							}), onSolveWithFormula && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onSolveWithFormula(`Using ${activeFormula.title} (${activeFormula.formulaPlain}), solve a quick HSC example problem.`),
								className: "inline-flex items-center gap-1 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "অঙ্ক সমাধান" : "Solve Example" })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl bg-zinc-950 text-emerald-300 px-4 py-3.5 overflow-x-auto text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
							text: `$$${activeFormula.formulaLatex}$$`,
							compact: true,
							className: "text-emerald-300"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed",
						children: activeFormula.coreIdea
					}),
					activeFormula.variables.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-lg border border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800 text-xs",
						children: activeFormula.variables.map((v, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono font-semibold text-zinc-950 dark:text-zinc-100 shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
										text: `$${v.symbol}$`,
										compact: true
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-600 dark:text-zinc-300 truncate",
									children: v.meaning
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[11px] text-zinc-500 shrink-0",
								children: v.unit || "—"
							})]
						}, idx))
					}),
					activeFormula.exampleQuestion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg bg-zinc-50 dark:bg-zinc-900/60 p-3 space-y-1.5 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-zinc-900 dark:text-zinc-100",
								children: bn ? "সংক্ষিপ্ত উদাহরণ" : "Quick Worked Example"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-zinc-600 dark:text-zinc-300",
								children: activeFormula.exampleQuestion
							}),
							activeFormula.exampleSolutionLatex && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto pt-1 text-zinc-900 dark:text-zinc-100",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
									text: `$$${activeFormula.exampleSolutionLatex}$$`,
									compact: true
								})
							})
						]
					}),
					activeFormula.boardTip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "rounded-lg bg-amber-50 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/60 px-3 py-2 text-[11px] text-amber-800 dark:text-amber-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: bn ? "বোর্ড টিপ: " : "Board Tip: "
						}), activeFormula.boardTip]
					}),
					activeFormula.derivationSteps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 border-t border-zinc-200 dark:border-zinc-800 pt-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-expanded": showDerivation,
							onClick: () => setShowDerivation((v) => !v),
							className: "inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-3.5 w-3.5 transition-transform duration-300 ease-out ${showDerivation ? "rotate-180" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showDerivation ? bn ? "প্রমাণ লুকান" : "Hide Derivation Steps" : bn ? `ধাপে ধাপে প্রমাণ দেখুন (${activeFormula.derivationSteps.length} ধাপ)` : `View Step-by-Step Derivation (${activeFormula.derivationSteps.length} steps)` })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `grid transition-all duration-350 ease-out ${showDerivation ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 pt-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-1 w-full rounded-full bg-emerald-100 dark:bg-emerald-950/70 overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full rounded-full bg-emerald-500 transition-all duration-500 ease-out",
												style: { width: `${Math.round(Math.min(openSteps.size, activeFormula.derivationSteps.length) / activeFormula.derivationSteps.length * 100)}%` }
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-1.5",
											children: activeFormula.derivationSteps.map((step, idx) => {
												const isOpen = openSteps.has(idx);
												const isHighlighted = highlightedGenIdx === idx;
												const staggerClass = `step-stagger-${Math.min(idx, 7)}`;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: `rounded-xl border transition-all duration-300 ${showDerivation ? `derivation-step-enter ${staggerClass}` : ""} ${isOpen ? "border-emerald-500/45 bg-white dark:bg-zinc-950 shadow-sm" : "border-dashed border-emerald-300/70 dark:border-emerald-800/70 bg-emerald-50/30 dark:bg-zinc-900/40 hover:border-emerald-500/70"} ${isHighlighted ? "derivation-step-highlight-emerald" : ""}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														"aria-expanded": isOpen,
														onClick: () => toggleStep(idx),
														className: "w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold cursor-pointer transition-colors",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "flex items-center gap-2 min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: `flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold transition-all duration-300 ${isOpen ? "bg-emerald-600 text-white scale-105 shadow-sm" : "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"}`,
																children: step.stepNumber || idx + 1
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "truncate text-zinc-900 dark:text-zinc-100",
																children: step.title
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-3.5 w-3.5 shrink-0 text-emerald-600 transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : ""}` })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `grid transition-all duration-350 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "overflow-hidden",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "p-3 pt-1.5 space-y-2 border-t border-zinc-100 dark:border-zinc-900 text-xs",
																children: [step.equationLatex && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: `rounded-lg bg-zinc-950 border border-emerald-500/25 px-3 py-2 overflow-x-auto text-center [&_span]:text-emerald-300 [&_.katex-display]:my-0 [&_.katex-display]:bg-transparent [&_.katex-display]:border-0 [&_.katex-display]:p-0 ${isOpen ? "derivation-eq-reveal" : ""}`,
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
																		text: `$$${step.equationLatex}$$`,
																		compact: true
																	})
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: `text-zinc-600 dark:text-zinc-300 leading-relaxed ${isOpen ? "derivation-eq-reveal" : ""}`,
																	children: step.explanation
																})]
															})
														})
													})]
												}, `${activeFormula.id}_gen_step_${idx}`);
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2 text-[11px] pt-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center gap-3",
												children: openSteps.size < activeFormula.derivationSteps.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														const nextIdx = activeFormula.derivationSteps.findIndex((_, i) => !openSteps.has(i));
														if (nextIdx >= 0) {
															setOpenSteps((prev) => new Set(prev).add(nextIdx));
															flashGenStep(nextIdx);
														}
													},
													className: "font-semibold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer",
													children: bn ? "পরবর্তী ধাপ খুলুন" : "Next step"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setOpenSteps(new Set(activeFormula.derivationSteps.map((_, i) => i))),
													className: "font-semibold text-zinc-600 dark:text-zinc-300 hover:underline cursor-pointer",
													children: bn ? "সব ধাপ দেখুন" : "Expand all"
												})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setOpenSteps(/* @__PURE__ */ new Set([0])),
													className: "font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:underline cursor-pointer",
													children: bn ? "ধাপগুলো গুছিয়ে রাখুন" : "Collapse steps"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono text-[10px] text-zinc-400 tabular-nums",
												children: [
													openSteps.size,
													"/",
													activeFormula.derivationSteps.length
												]
											})]
										})
									]
								})
							})
						})]
					})
				]
			}),
			savedList.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2 border-t border-emerald-500/20 pt-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-between text-[11px] text-zinc-600 dark:text-zinc-400",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-3 w-3 text-emerald-600" }), bn ? `আপনার তৈরি ও সংরক্ষিত AI সূত্র (${savedList.length})` : `Saved AI Formulas on this device (${savedList.length})`]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1.5",
					children: savedList.slice(0, 8).map((item) => {
						const isSelected = activeFormula?.id === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] transition-colors ${isSelected ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setActiveFormula(item);
									setShowDerivation(false);
								},
								className: "font-medium max-w-[160px] truncate cursor-pointer",
								children: bn && item.banglaTitle ? item.banglaTitle : item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									const next = savedList.filter((x) => x.id !== item.id);
									persistSaved(next);
									if (activeFormula?.id === item.id) setActiveFormula(null);
								},
								"aria-label": bn ? "মুছে ফেলুন" : "Delete saved formula",
								className: "text-zinc-400 hover:text-rose-500 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" })
							})]
						}, item.id);
					})
				})]
			})
		]
	});
}
function FormulaRevisionDrillModal({ open, onClose, formulas, lang }) {
	const bn = lang === "bn";
	const [deckSeed, setDeckSeed] = (0, import_react.useState)(0);
	const [currentIdx, setCurrentIdx] = (0, import_react.useState)(0);
	const [flipped, setFlipped] = (0, import_react.useState)(false);
	const [gotItIds, setGotItIds] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	const [reviewIds, setReviewIds] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	const [finished, setFinished] = (0, import_react.useState)(false);
	const deck = (0, import_react.useMemo)(() => {
		if (!open) return [];
		const copy = [...formulas];
		let s = deckSeed + 17;
		for (let i = copy.length - 1; i > 0; i--) {
			s = (s * 1664525 + 1013904223) % 4294967296;
			const j = Math.floor(s / 4294967296 * (i + 1));
			[copy[i], copy[j]] = [copy[j], copy[i]];
		}
		return copy.slice(0, Math.min(8, copy.length));
	}, [
		formulas,
		deckSeed,
		open
	]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setCurrentIdx(0);
		setFlipped(false);
		setGotItIds(/* @__PURE__ */ new Set());
		setReviewIds(/* @__PURE__ */ new Set());
		setFinished(false);
	}, [open, deckSeed]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
			if (e.key === " " && !finished) {
				e.preventDefault();
				setFlipped((v) => !v);
			}
		};
		const onBack = () => onClose();
		window.addEventListener("keydown", onKey);
		window.addEventListener("hsc-os-back", onBack);
		return () => {
			window.removeEventListener("keydown", onKey);
			window.removeEventListener("hsc-os-back", onBack);
		};
	}, [
		open,
		finished,
		onClose
	]);
	if (!open || deck.length === 0) return null;
	const entry = deck[Math.min(currentIdx, deck.length - 1)];
	const t = translateFormulaEntry(entry, lang);
	const advance = (markGotIt) => {
		if (markGotIt === true) {
			setGotItIds((prev) => new Set(prev).add(entry.id));
			setReviewIds((prev) => {
				const next = new Set(prev);
				next.delete(entry.id);
				return next;
			});
		} else if (markGotIt === false) {
			setReviewIds((prev) => new Set(prev).add(entry.id));
			setGotItIds((prev) => {
				const next = new Set(prev);
				next.delete(entry.id);
				return next;
			});
		}
		if (currentIdx + 1 >= deck.length) setFinished(true);
		else {
			setCurrentIdx((i) => i + 1);
			setFlipped(false);
		}
	};
	const progressPct = Math.round((finished ? deck.length : currentIdx) / deck.length * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": bn ? "দ্রুত সূত্র রিভিশন ড্রিল" : "Quick Formula Revision Flashcards",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-lg rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-2xl space-y-4",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex h-8 w-8 items-center justify-center rounded-xl bg-violet-600/15 text-violet-600 dark:text-violet-400",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
							children: bn ? "দ্রুত রিভিশন ফ্ল্যাশকার্ড" : "Quick Revision Flashcards"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: finished ? bn ? "ড্রিল সম্পন্ন হয়েছে!" : "Drill complete!" : bn ? `কার্ড ${currentIdx + 1} / ${deck.length} · উল্টাতে ক্লিক বা Space চাপুন` : `Card ${currentIdx + 1} of ${deck.length} · Click card or press Space to flip`
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": bn ? "বন্ধ করুন" : "Close",
						className: "h-8 w-8 rounded-xl flex items-center justify-center text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full rounded-full bg-violet-600 transition-all duration-300",
						style: { width: `${progressPct}%` }
					})
				}),
				finished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/20 p-6 text-center space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-10 w-10 text-emerald-500 mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50",
							children: bn ? `দারুণ! ${deck.length}টির মধ্যে ${gotItIds.size}টি ভালোভাবে মনে আছে` : `Nice work! ${gotItIds.size} of ${deck.length} formulas mastered`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-600 dark:text-zinc-400",
							children: reviewIds.size > 0 ? bn ? `${reviewIds.size}টি সূত্র আরেকবার দেখে নিলে বোর্ড পরীক্ষার আগে একদম পাকা হবে।` : `${reviewIds.size} formula${reviewIds.size === 1 ? "" : "s"} marked for one more review.` : bn ? "এই সেটের প্রতিটি সূত্রই দারুণভাবে আয়ত্তে রয়েছে!" : "Every formula in this quick set felt solid!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-center gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setDeckSeed((s) => s + 1),
								className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "নতুন সেট শুরু করুন" : "Shuffle New Set" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer",
								children: bn ? "সূত্র তালিকায় ফিরুন" : "Back to Formulas"
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setFlipped((v) => !v),
					className: "w-full min-h-[210px] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-5 text-left flex flex-col justify-between gap-4 hover:border-violet-400 transition-colors cursor-pointer",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 text-[11px] font-semibold text-violet-600 dark:text-violet-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								t.subject,
								" · ",
								t.chapter
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md bg-violet-500/10 px-2 py-0.5 text-[10px]",
								children: flipped ? bn ? "উত্তর" : "Answer" : bn ? "প্রশ্ন" : "Prompt"
							})]
						}),
						!flipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 py-4 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-lg font-bold text-zinc-950 dark:text-zinc-50",
									children: t.title
								}),
								t.secondaryTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500",
									children: t.secondaryTitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-400 pt-2",
									children: bn ? "সূত্র ও বোর্ড টিপস দেখতে কার্ডে ট্যাপ করুন" : "Tap card to reveal formula & board tip"
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-xl bg-zinc-950 text-emerald-300 px-3 py-2 overflow-x-auto border border-zinc-800 [&_span]:text-emerald-300 [&_.katex-display]:my-0 [&_.katex-display]:bg-transparent [&_.katex-display]:border-0 [&_.katex-display]:p-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMathText, {
										text: `$$${formulaStringToLatex(entry.formula)}$$`,
										compact: true
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-zinc-950 dark:text-zinc-50",
											children: bn ? "বিস্তারিত:" : "Details:"
										}),
										" ",
										t.variables
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-amber-700 dark:text-amber-300 leading-relaxed",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: bn ? "বোর্ড টিপস:" : "Board Tip:" }),
										" ",
										t.boardTip
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[10px] font-mono text-zinc-400 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? `আয়ত্তে: ${gotItIds.size}` : `Got It: ${gotItIds.size}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.siUnit })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: currentIdx === 0,
						onClick: () => {
							setCurrentIdx((i) => Math.max(0, i - 1));
							setFlipped(false);
						},
						className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-600 dark:text-zinc-300 disabled:opacity-40 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "আগেরটি" : "Prev" })]
					}), flipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => advance(false),
							className: "rounded-xl border border-amber-400/70 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 cursor-pointer",
							children: bn ? "আবার দেখবো" : "Review Again"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => advance(true),
							className: "rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer",
							children: bn ? "মনে আছে ✓" : "Got It ✓"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setFlipped(true),
						className: "inline-flex items-center gap-1 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "উত্তর দেখুন" : "Reveal Formula" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3.5 w-3.5" })]
					})]
				})] })
			]
		})
	});
}
// src/components/FormulaVaultView.tsx
var STREAM_FILTERS = [
	"All",
	"Science",
	"Commerce",
	"Humanities",
	"Common (Bangla/Eng/ICT)"
];
var GRADE_POINTS_EN = [
	{
		label: "A+ (80-100)",
		gp: 5
	},
	{
		label: "A (70-79)",
		gp: 4
	},
	{
		label: "A- (60-69)",
		gp: 3.5
	},
	{
		label: "B (50-59)",
		gp: 3
	},
	{
		label: "C (40-49)",
		gp: 2
	},
	{
		label: "D (33-39)",
		gp: 1
	},
	{
		label: "F (0-32)",
		gp: 0
	}
];
var GRADE_POINTS_BN = [
	{
		label: "A+ (৮০–১০০)",
		gp: 5
	},
	{
		label: "A (৭০–৭৯)",
		gp: 4
	},
	{
		label: "A- (৬০–৬৯)",
		gp: 3.5
	},
	{
		label: "B (৫০–৫৯)",
		gp: 3
	},
	{
		label: "C (৪০–৪৯)",
		gp: 2
	},
	{
		label: "D (৩৩–৩৯)",
		gp: 1
	},
	{
		label: "F (০–৩২)",
		gp: 0
	}
];
var CATEGORY_COLORS = {
	alkali: "bg-rose-500/15 border-rose-500/40 text-rose-700 dark:text-rose-300",
	alkaline: "bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300",
	transition: "bg-sky-500/15 border-sky-500/40 text-sky-700 dark:text-sky-300",
	"post-transition": "bg-teal-500/15 border-teal-500/40 text-teal-700 dark:text-teal-300",
	metalloid: "bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300",
	nonmetal: "bg-violet-500/15 border-violet-500/40 text-violet-700 dark:text-violet-300",
	halogen: "bg-cyan-500/15 border-cyan-500/40 text-cyan-700 dark:text-cyan-300",
	noble: "bg-fuchsia-500/15 border-fuchsia-500/40 text-fuchsia-700 dark:text-fuchsia-300",
	lanthanide: "bg-indigo-500/15 border-indigo-500/40 text-indigo-700 dark:text-indigo-300",
	actinide: "bg-orange-500/15 border-orange-500/40 text-orange-700 dark:text-orange-300"
};
var PRESET_COMPOUNDS = [
	{
		label: "H₂O",
		parts: [{
			z: 1,
			count: 2
		}, {
			z: 8,
			count: 1
		}]
	},
	{
		label: "H₂SO₄",
		parts: [
			{
				z: 1,
				count: 2
			},
			{
				z: 16,
				count: 1
			},
			{
				z: 8,
				count: 4
			}
		]
	},
	{
		label: "NaOH",
		parts: [
			{
				z: 11,
				count: 1
			},
			{
				z: 8,
				count: 1
			},
			{
				z: 1,
				count: 1
			}
		]
	},
	{
		label: "Na₂CO₃",
		parts: [
			{
				z: 11,
				count: 2
			},
			{
				z: 6,
				count: 1
			},
			{
				z: 8,
				count: 3
			}
		]
	},
	{
		label: "KMnO₄",
		parts: [
			{
				z: 19,
				count: 1
			},
			{
				z: 25,
				count: 1
			},
			{
				z: 8,
				count: 4
			}
		]
	},
	{
		label: "HCl",
		parts: [{
			z: 1,
			count: 1
		}, {
			z: 17,
			count: 1
		}]
	},
	{
		label: "C₆H₁₂O₆",
		parts: [
			{
				z: 6,
				count: 6
			},
			{
				z: 1,
				count: 12
			},
			{
				z: 8,
				count: 6
			}
		]
	},
	{
		label: "CaCO₃",
		parts: [
			{
				z: 20,
				count: 1
			},
			{
				z: 6,
				count: 1
			},
			{
				z: 8,
				count: 3
			}
		]
	}
];
var UNIT_CONVERSIONS = {
	energy: {
		labelEn: "Energy",
		labelBn: "শক্তি",
		units: {
			J: {
				label: "Joule (J)",
				toBase: 1
			},
			kJ: {
				label: "Kilojoule (kJ)",
				toBase: 1e3
			},
			cal: {
				label: "Calorie (cal)",
				toBase: 4.184
			},
			eV: {
				label: "Electron-volt (eV)",
				toBase: 1602176634e-28
			},
			kWh: {
				label: "Kilowatt-hour (kWh)",
				toBase: 36e5
			}
		}
	},
	pressure: {
		labelEn: "Pressure",
		labelBn: "চাপ",
		units: {
			Pa: {
				label: "Pascal (Pa)",
				toBase: 1
			},
			kPa: {
				label: "Kilopascal (kPa)",
				toBase: 1e3
			},
			atm: {
				label: "Atmosphere (atm)",
				toBase: 101325
			},
			mmHg: {
				label: "Torr / mmHg",
				toBase: 133.322
			},
			bar: {
				label: "Bar",
				toBase: 1e5
			}
		}
	},
	length: {
		labelEn: "Length",
		labelBn: "দৈর্ঘ্য",
		units: {
			m: {
				label: "Meter (m)",
				toBase: 1
			},
			cm: {
				label: "Centimeter (cm)",
				toBase: .01
			},
			mm: {
				label: "Millimeter (mm)",
				toBase: .001
			},
			nm: {
				label: "Nanometer (nm)",
				toBase: 1e-9
			},
			A: {
				label: "Angstrom (A)",
				toBase: 1e-10
			},
			km: {
				label: "Kilometer (km)",
				toBase: 1e3
			}
		}
	},
	mass: {
		labelEn: "Mass",
		labelBn: "ভর",
		units: {
			kg: {
				label: "Kilogram (kg)",
				toBase: 1
			},
			g: {
				label: "Gram (g)",
				toBase: .001
			},
			mg: {
				label: "Milligram (mg)",
				toBase: 1e-6
			},
			amu: {
				label: "Atomic Mass Unit (u)",
				toBase: 1660539e-33
			}
		}
	}
};
function FormulaVaultView({ currentUser, appLang, onChangeLang }) {
	const [localLang, setLocalLang] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return "en";
		return window.localStorage.getItem("hsc_os_lang") === "bn" ? "bn" : "en";
	});
	const lang = appLang ?? localLang;
	const bn = lang === "bn";
	const setLanguage = (next) => {
		setLocalLang(next);
		try {
			window.localStorage.setItem("hsc_os_lang", next);
		} catch {}
		onChangeLang?.(next);
	};
	const [activeTab, setActiveTab] = (0, import_react.useState)("formulas");
	const [sqlConfigured, setSqlConfigured] = (0, import_react.useState)(true);
	const [savedFormulaIds, setSavedFormulaIds] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem(`hsc_os_formula_vault_summary_${currentUser.id}`);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed.savedFormulaIds)) return new Set(parsed.savedFormulaIds.map(String));
			}
		} catch {}
		return /* @__PURE__ */ new Set();
	});
	const [examHistory, setExamHistory] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem(`hsc_os_formula_vault_summary_${currentUser.id}`);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed.examAttempts)) return parsed.examAttempts;
			}
		} catch {}
		return [];
	});
	const [sqlBanner, setSqlBanner] = (0, import_react.useState)("");
	const [isOffline, setIsOffline] = (0, import_react.useState)(typeof navigator !== "undefined" ? !navigator.onLine : false);
	const [offlineSwReady, setOfflineSwReady] = (0, import_react.useState)(false);
	const [streamFilter, setStreamFilter] = (0, import_react.useState)("All");
	const [subjectFilter, setSubjectFilter] = (0, import_react.useState)("All");
	const [queryText, setQueryText] = (0, import_react.useState)("");
	const [savedOnly, setSavedOnly] = (0, import_react.useState)(false);
	const [copiedFormulaId, setCopiedFormulaId] = (0, import_react.useState)(null);
	const [semanticMatches, setSemanticMatches] = (0, import_react.useState)(null);
	const [semanticLoading, setSemanticLoading] = (0, import_react.useState)(false);
	const [semanticError, setSemanticError] = (0, import_react.useState)("");
	const [semanticPhotoLabel, setSemanticPhotoLabel] = (0, import_react.useState)("");
	const semanticFileRef = (0, import_react.useRef)(null);
	const [showAiSolver, setShowAiSolver] = (0, import_react.useState)(false);
	const [solverPrefill, setSolverPrefill] = (0, import_react.useState)("");
	const [solverPrefillTick, setSolverPrefillTick] = (0, import_react.useState)(0);
	const [showRevisionDrill, setShowRevisionDrill] = (0, import_react.useState)(false);
	const [openAiFormulaIds, setOpenAiFormulaIds] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	const [aiExplainCache, setAiExplainCache] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem("hsc_os_formula_ai_cache_v1");
			if (raw) {
				const parsed = JSON.parse(raw);
				if (parsed && typeof parsed === "object") return parsed;
			}
		} catch {}
		return {};
	});
	const [aiExplainLoading, setAiExplainLoading] = (0, import_react.useState)({});
	const [aiExplainError, setAiExplainError] = (0, import_react.useState)({});
	const aiExplainAbortsRef = (0, import_react.useRef)({});
	const [aiDerivationCache, setAiDerivationCache] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem("hsc_os_formula_derivation_cache_v1");
			if (raw) {
				const parsed = JSON.parse(raw);
				if (parsed && typeof parsed === "object") return parsed;
			}
		} catch {}
		return {};
	});
	const [aiDerivationLoading, setAiDerivationLoading] = (0, import_react.useState)({});
	const [aiDerivationError, setAiDerivationError] = (0, import_react.useState)({});
	const aiDerivationAbortsRef = (0, import_react.useRef)({});
	const [voiceTriggerTick, setVoiceTriggerTick] = (0, import_react.useState)(0);
	const [lastVoiceNotice, setLastVoiceNotice] = (0, import_react.useState)("");
	const voiceNoticeTimerRef = (0, import_react.useRef)(null);
	const [showAiGenerator, setShowAiGenerator] = (0, import_react.useState)(false);
	const [aiGeneratorPrompt, setAiGeneratorPrompt] = (0, import_react.useState)("");
	const [aiGeneratorTriggerTick, setAiGeneratorTriggerTick] = (0, import_react.useState)(0);
	const openAiGeneratorWith = (0, import_react.useCallback)((text) => {
		setAiGeneratorPrompt(text.trim());
		setShowAiGenerator(true);
		setAiGeneratorTriggerTick((t) => t + 1);
	}, []);
	(0, import_react.useEffect)(() => {
		const applyFocusQuery = (rawQuery) => {
			const q = (rawQuery || "").trim();
			if (!q) return;
			setActiveTab("formulas");
			setStreamFilter("All");
			setSubjectFilter("All");
			setSavedOnly(false);
			setSemanticMatches(null);
			setQueryText(q);
			try {
				window.sessionStorage.removeItem(FOCUS_FORMULA_QUERY_KEY);
			} catch {}
		};
		try {
			const pending = window.sessionStorage.getItem(FOCUS_FORMULA_QUERY_KEY);
			if (pending) applyFocusQuery(pending);
		} catch {}
		const onOpenFormula = (e) => {
			const detail = e.detail;
			applyFocusQuery(detail?.query);
		};
		window.addEventListener("hsc-os-open-formula", onOpenFormula);
		return () => {
			window.removeEventListener("hsc-os-open-formula", onOpenFormula);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		return () => {
			Object.values(aiExplainAbortsRef.current).forEach((ctrl) => ctrl.abort());
			aiExplainAbortsRef.current = {};
			Object.values(aiDerivationAbortsRef.current).forEach((ctrl) => ctrl.abort());
			aiDerivationAbortsRef.current = {};
			if (voiceNoticeTimerRef.current !== null) window.clearTimeout(voiceNoticeTimerRef.current);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const onKeyDown = (e) => {
			if (activeTab !== "formulas") return;
			if (e.altKey && (e.key === "v" || e.key === "V")) {
				e.preventDefault();
				setVoiceTriggerTick((t) => t + 1);
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [activeTab]);
	const showVoiceNotice = (0, import_react.useCallback)((msg) => {
		setLastVoiceNotice(msg);
		if (voiceNoticeTimerRef.current !== null) window.clearTimeout(voiceNoticeTimerRef.current);
		voiceNoticeTimerRef.current = window.setTimeout(() => {
			setLastVoiceNotice("");
			voiceNoticeTimerRef.current = null;
		}, 4500);
	}, []);
	const fetchFormulaDerivation = (0, import_react.useCallback)(async (entry, forceRetry = false) => {
		const cacheKey = `${entry.id}:${lang}`;
		if (!forceRetry && aiDerivationCache[cacheKey]) return;
		if (isOffline) {
			setAiDerivationError((prev) => ({
				...prev,
				[cacheKey]: bn ? "অফলাইন অবস্থায় নতুন AI প্রতিপাদন তৈরি করা যাচ্ছে না — আগের সংরক্ষিত প্রতিপাদন ও গাইড দেখতে পারবেন।" : "Offline right now — new AI derivations will load once back online. Saved derivations remain viewable."
			}));
			return;
		}
		aiDerivationAbortsRef.current[cacheKey]?.abort();
		const controller = new AbortController();
		aiDerivationAbortsRef.current[cacheKey] = controller;
		setAiDerivationLoading((prev) => ({
			...prev,
			[cacheKey]: true
		}));
		setAiDerivationError((prev) => {
			const next = { ...prev };
			delete next[cacheKey];
			return next;
		});
		const t = translateFormulaEntry(entry, lang);
		try {
			const res = await askFormulaAiAssist({
				title: t.title,
				formula: entry.formula,
				subject: entry.subject,
				chapter: t.chapter,
				variables: t.variables,
				mode: "derive",
				language: lang
			}, controller.signal);
			if (aiDerivationAbortsRef.current[cacheKey] !== controller) return;
			const record = {
				summary: res.summary || "",
				keyCondition: res.keyCondition || "",
				steps: Array.isArray(res.steps) ? res.steps : [],
				text: res.text || ""
			};
			setAiDerivationCache((prev) => {
				const next = {
					...prev,
					[cacheKey]: record
				};
				const keys = Object.keys(next);
				if (keys.length > 40) for (const oldKey of keys.slice(0, keys.length - 40)) delete next[oldKey];
				try {
					localStorage.setItem("hsc_os_formula_derivation_cache_v1", JSON.stringify(next));
				} catch {}
				return next;
			});
		} catch (err) {
			if (controller.signal.aborted) return;
			const msg = err instanceof Error ? err.message : "";
			setAiDerivationError((prev) => ({
				...prev,
				[cacheKey]: msg.toLowerCase().includes("sign in") ? bn ? "AI প্রতিপাদনের জন্য আগে সাইন ইন করুন।" : "Sign in with your student account to generate AI derivations." : bn ? "AI প্রতিপাদন এখন একটু ব্যস্ত — পরে আবার চেষ্টা করুন।" : "AI derivation helper is briefly busy. Please retry in a moment."
			}));
		} finally {
			if (aiDerivationAbortsRef.current[cacheKey] === controller) {
				delete aiDerivationAbortsRef.current[cacheKey];
				setAiDerivationLoading((prev) => ({
					...prev,
					[cacheKey]: false
				}));
			}
		}
	}, [
		aiDerivationCache,
		bn,
		isOffline,
		lang
	]);
	const cancelFormulaDerivation = (0, import_react.useCallback)((entryId) => {
		const cacheKey = `${entryId}:${lang}`;
		aiDerivationAbortsRef.current[cacheKey]?.abort();
		delete aiDerivationAbortsRef.current[cacheKey];
		setAiDerivationLoading((prev) => ({
			...prev,
			[cacheKey]: false
		}));
	}, [lang]);
	const fetchFormulaIntuition = (0, import_react.useCallback)(async (entry, forceRetry = false) => {
		const cacheKey = `${entry.id}:${lang}`;
		if (!forceRetry && aiExplainCache[cacheKey]) return;
		if (isOffline) {
			setAiExplainError((prev) => ({
				...prev,
				[cacheKey]: bn ? "অফলাইন অবস্থায় নতুন AI ব্যাখ্যা লোড করা যাচ্ছে না — সূত্রের বিবরণ ও টিপস সবসময় অফলাইনে পাবেন।" : "Offline right now — new AI explanations will load once back online. Formula details remain available."
			}));
			return;
		}
		aiExplainAbortsRef.current[cacheKey]?.abort();
		const controller = new AbortController();
		aiExplainAbortsRef.current[cacheKey] = controller;
		setAiExplainLoading((prev) => ({
			...prev,
			[cacheKey]: true
		}));
		setAiExplainError((prev) => {
			const next = { ...prev };
			delete next[cacheKey];
			return next;
		});
		const t = translateFormulaEntry(entry, lang);
		try {
			const res = await askFormulaAiAssist({
				title: t.title,
				formula: entry.formula,
				subject: entry.subject,
				chapter: t.chapter,
				variables: t.variables,
				mode: "explain",
				language: lang
			}, controller.signal);
			if (aiExplainAbortsRef.current[cacheKey] !== controller) return;
			setAiExplainCache((prev) => {
				const next = {
					...prev,
					[cacheKey]: res.text
				};
				const keys = Object.keys(next);
				if (keys.length > 40) for (const oldKey of keys.slice(0, keys.length - 40)) delete next[oldKey];
				try {
					localStorage.setItem("hsc_os_formula_ai_cache_v1", JSON.stringify(next));
				} catch {}
				return next;
			});
		} catch (err) {
			if (controller.signal.aborted) return;
			const msg = err instanceof Error ? err.message : "";
			setAiExplainError((prev) => ({
				...prev,
				[cacheKey]: msg.toLowerCase().includes("sign in") ? bn ? "AI ব্যাখ্যার জন্য আগে সাইন ইন করুন।" : "Sign in with your student account to load AI intuition." : bn ? "AI এই মুহূর্তে একটু ব্যস্ত — পরে আবার চেষ্টা করুন।" : "AI helper is briefly busy. Feel free to retry in a moment."
			}));
		} finally {
			if (aiExplainAbortsRef.current[cacheKey] === controller) {
				delete aiExplainAbortsRef.current[cacheKey];
				setAiExplainLoading((prev) => ({
					...prev,
					[cacheKey]: false
				}));
			}
		}
	}, [
		aiExplainCache,
		bn,
		isOffline,
		lang
	]);
	const toggleFormulaIntuition = (0, import_react.useCallback)((entry) => {
		const cacheKey = `${entry.id}:${lang}`;
		setOpenAiFormulaIds((prev) => {
			const next = new Set(prev);
			if (next.has(entry.id)) {
				next.delete(entry.id);
				aiExplainAbortsRef.current[cacheKey]?.abort();
				delete aiExplainAbortsRef.current[cacheKey];
				setAiExplainLoading((l) => ({
					...l,
					[cacheKey]: false
				}));
			} else {
				next.add(entry.id);
				fetchFormulaIntuition(entry);
			}
			return next;
		});
	}, [fetchFormulaIntuition, lang]);
	const [elementQuery, setElementQuery] = (0, import_react.useState)("");
	const [selectedElement, setSelectedElement] = (0, import_react.useState)(PERIODIC_ELEMENTS[5]);
	const [compBangla, setCompBangla] = (0, import_react.useState)(5);
	const [compEnglish, setCompEnglish] = (0, import_react.useState)(5);
	const [compIct, setCompIct] = (0, import_react.useState)(5);
	const [grpSub1, setGrpSub1] = (0, import_react.useState)(5);
	const [grpSub2, setGrpSub2] = (0, import_react.useState)(5);
	const [grpSub3, setGrpSub3] = (0, import_react.useState)(5);
	const [fourthSub, setFourthSub] = (0, import_react.useState)(5);
	const [sscGpa, setSscGpa] = (0, import_react.useState)("5.00");
	const [decInput, setDecInput] = (0, import_react.useState)("42");
	const [gateA, setGateA] = (0, import_react.useState)(true);
	const [gateB, setGateB] = (0, import_react.useState)(false);
	const [unitDim, setUnitDim] = (0, import_react.useState)("energy");
	const [unitAmount, setUnitAmount] = (0, import_react.useState)("1");
	const [unitFrom, setUnitFrom] = (0, import_react.useState)("kWh");
	const [unitTo, setUnitTo] = (0, import_react.useState)("J");
	const [tempC, setTempC] = (0, import_react.useState)("25");
	const [mockSubject, setMockSubject] = (0, import_react.useState)("All");
	const [mockCount, setMockCount] = (0, import_react.useState)(10);
	const [mockQuestions, setMockQuestions] = (0, import_react.useState)([]);
	const [mockAnswers, setMockAnswers] = (0, import_react.useState)({});
	const [mockRunning, setMockRunning] = (0, import_react.useState)(false);
	const [mockSubmitted, setMockSubmitted] = (0, import_react.useState)(false);
	const [mockSecondsLeft, setMockSecondsLeft] = (0, import_react.useState)(0);
	const [mockStartedAt, setMockStartedAt] = (0, import_react.useState)(0);
	const [savingExam, setSavingExam] = (0, import_react.useState)(false);
	const [physicsLaw, setPhysicsLaw] = (0, import_react.useState)("newton");
	const [newtonSolveFor, setNewtonSolveFor] = (0, import_react.useState)("F");
	const [phyForce, setPhyForce] = (0, import_react.useState)("98");
	const [phyMass, setPhyMass] = (0, import_react.useState)("10");
	const [phyAccel, setPhyAccel] = (0, import_react.useState)("9.8");
	const [workForce, setWorkForce] = (0, import_react.useState)("50");
	const [workDist, setWorkDist] = (0, import_react.useState)("12");
	const [workTheta, setWorkTheta] = (0, import_react.useState)("30");
	const [workMass, setWorkMass] = (0, import_react.useState)("4");
	const [workVel, setWorkVel] = (0, import_react.useState)("10");
	const [workTime, setWorkTime] = (0, import_react.useState)("5");
	const [kinU, setKinU] = (0, import_react.useState)("5");
	const [kinA, setKinA] = (0, import_react.useState)("3");
	const [kinT, setKinT] = (0, import_react.useState)("6");
	const [gravM1, setGravM1] = (0, import_react.useState)("5.972e24");
	const [gravM2, setGravM2] = (0, import_react.useState)("70");
	const [gravR, setGravR] = (0, import_react.useState)("6.4e6");
	const [gravAltKm, setGravAltKm] = (0, import_react.useState)("400");
	const [ohmsSolveFor, setOhmsSolveFor] = (0, import_react.useState)("V");
	const [ohmsV, setOhmsV] = (0, import_react.useState)("12");
	const [ohmsI, setOhmsI] = (0, import_react.useState)("2.5");
	const [ohmsR, setOhmsR] = (0, import_react.useState)("4.8");
	const [moleculeParts, setMoleculeParts] = (0, import_react.useState)(PRESET_COMPOUNDS[1].parts);
	const [pickerZ, setPickerZ] = (0, import_react.useState)(8);
	const [pickerCount, setPickerCount] = (0, import_react.useState)("1");
	const [chemSampleMassG, setChemSampleMassG] = (0, import_react.useState)("4.9");
	const [chemVolMl, setChemVolMl] = (0, import_react.useState)("250");
	const [titrationSolveFor, setTitrationSolveFor] = (0, import_react.useState)("S2");
	const [titA, setTitA] = (0, import_react.useState)("1");
	const [titB, setTitB] = (0, import_react.useState)("2");
	const [titS1, setTitS1] = (0, import_react.useState)("0.2");
	const [titV1, setTitV1] = (0, import_react.useState)("20");
	const [titS2, setTitS2] = (0, import_react.useState)("0.16");
	const [titV2, setTitV2] = (0, import_react.useState)("50");
	const [quadA, setQuadA] = (0, import_react.useState)("1");
	const [quadB, setQuadB] = (0, import_react.useState)("-5");
	const [quadC, setQuadC] = (0, import_react.useState)("6");
	const [sysA1, setSysA1] = (0, import_react.useState)("2");
	const [sysB1, setSysB1] = (0, import_react.useState)("3");
	const [sysC1, setSysC1] = (0, import_react.useState)("13");
	const [sysA2, setSysA2] = (0, import_react.useState)("5");
	const [sysB2, setSysB2] = (0, import_react.useState)("-1");
	const [sysC2, setSysC2] = (0, import_react.useState)("7");
	const [projV0, setProjV0] = (0, import_react.useState)("30");
	const [projAngle, setProjAngle] = (0, import_react.useState)("45");
	const [projG, setProjG] = (0, import_react.useState)("9.8");
	const [gasN, setGasN] = (0, import_react.useState)("1");
	const [gasT, setGasT] = (0, import_react.useState)("298");
	const [gasV, setGasV] = (0, import_react.useState)("22.4");
	const [bepFixed, setBepFixed] = (0, import_react.useState)("60000");
	const [bepPrice, setBepPrice] = (0, import_react.useState)("50");
	const [bepVarCost, setBepVarCost] = (0, import_react.useState)("30");
	const syllabusStorageKey = `hsc_os_syllabus_done_${currentUser.id}`;
	const [syllabusStream, setSyllabusStream] = (0, import_react.useState)("All");
	const [completedChapters, setCompletedChapters] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem(syllabusStorageKey);
			const parsed = raw ? JSON.parse(raw) : [];
			return new Set(Array.isArray(parsed) ? parsed.map(String) : []);
		} catch {
			return /* @__PURE__ */ new Set();
		}
	});
	const [syllabusLogMsg, setSyllabusLogMsg] = (0, import_react.useState)("");
	const summaryCacheKey = `hsc_os_formula_vault_summary_${currentUser.id}`;
	(0, import_react.useEffect)(() => {
		const onOnline = () => setIsOffline(false);
		const onOffline = () => setIsOffline(true);
		window.addEventListener("online", onOnline);
		window.addEventListener("offline", onOffline);
		cacheFormulaVaultOffline().then((ready) => {
			if (ready) setOfflineSwReady(true);
		});
		return () => {
			window.removeEventListener("online", onOnline);
			window.removeEventListener("offline", onOffline);
		};
	}, []);
	const loadSqlSummary = (0, import_react.useCallback)(async () => {
		try {
			const summary = await fetchStudySummary();
			const ids = summary.savedFormulas.map((f) => f.formulaId);
			setSqlConfigured(summary.sqlConfigured);
			setSavedFormulaIds(new Set(ids));
			setExamHistory(summary.examAttempts);
			try {
				localStorage.setItem(summaryCacheKey, JSON.stringify({
					savedFormulaIds: ids,
					examAttempts: summary.examAttempts
				}));
			} catch {}
		} catch (err) {
			if (typeof navigator !== "undefined" && !navigator.onLine) {
				setSqlBanner("");
				return;
			}
			setSqlBanner(err instanceof Error ? err.message : bn ? "ক্লাউড SQL বিশ্লেষণ সিঙ্ক করা যায়নি।" : "Unable to sync Cloud SQL analytics.");
		}
	}, [bn, summaryCacheKey]);
	(0, import_react.useEffect)(() => {
		loadSqlSummary();
	}, [loadSqlSummary]);
	const handleToggleFormula = async (entry) => {
		setSqlBanner("");
		if (typeof navigator !== "undefined" && !navigator.onLine) {
			setSavedFormulaIds((prev) => {
				const next = new Set(prev);
				if (next.has(entry.id)) next.delete(entry.id);
				else next.add(entry.id);
				try {
					localStorage.setItem(summaryCacheKey, JSON.stringify({
						savedFormulaIds: Array.from(next),
						examAttempts: examHistory
					}));
				} catch {}
				return next;
			});
			return;
		}
		try {
			const res = await toggleSavedFormulaSql({
				formulaId: entry.id,
				subject: entry.subject,
				title: entry.title,
				note: entry.formula
			});
			setSavedFormulaIds((prev) => {
				const next = new Set(prev);
				if (res.saved) next.add(entry.id);
				else next.delete(entry.id);
				try {
					localStorage.setItem(summaryCacheKey, JSON.stringify({
						savedFormulaIds: Array.from(next),
						examAttempts: examHistory
					}));
				} catch {}
				return next;
			});
		} catch (err) {
			setSqlBanner(err instanceof Error ? err.message : bn ? "সূত্র সংরক্ষণ আপডেট করা যায়নি।" : "Could not update saved formula.");
		}
	};
	const handleCopyFormula = async (id, formulaText) => {
		try {
			await navigator.clipboard.writeText(formulaText);
			setCopiedFormulaId(id);
			window.setTimeout(() => {
				setCopiedFormulaId((prev) => prev === id ? null : prev);
			}, 1800);
		} catch {}
	};
	const runSemanticFormulaFinder = async (file, overrideQuery) => {
		const trimmed = (overrideQuery ?? queryText).trim();
		if (!trimmed && !file) {
			setSemanticError(bn ? "ধারণা লিখুন বা সমস্যার ছবি আপলোড করুন।" : "Type a concept or upload an equation photo to match.");
			return;
		}
		setSemanticLoading(true);
		setSemanticError("");
		try {
			let mediaBase64;
			let mediaMimeType;
			if (file) {
				if (file.size > 2621440) throw new Error(bn ? "ছবির আকার ২.৫ MB-এর কম হতে হবে।" : "Photo must be under 2.5 MB.");
				setSemanticPhotoLabel(file.name);
				mediaMimeType = file.type || "image/jpeg";
				mediaBase64 = await new Promise((resolve, reject) => {
					const reader = new FileReader();
					reader.onload = () => {
						const raw = String(reader.result || "");
						const comma = raw.indexOf(",");
						resolve(comma >= 0 ? raw.slice(comma + 1) : raw);
					};
					reader.onerror = () => reject(/* @__PURE__ */ new Error("Failed to read image file."));
					reader.readAsDataURL(file);
				});
			}
			const res = await searchStudySemantic({
				query: trimmed || void 0,
				mediaBase64,
				mediaMimeType,
				category: "formula",
				topK: 8
			});
			setSemanticMatches(res.matches);
		} catch (err) {
			setSemanticError(err instanceof Error ? err.message : bn ? "AI সূত্র খোঁজা ব্যর্থ হয়েছে।" : "Semantic formula search failed.");
		} finally {
			setSemanticLoading(false);
		}
	};
	const semanticScoreById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		if (semanticMatches) for (const m of semanticMatches) map.set(m.id, m.score);
		return map;
	}, [semanticMatches]);
	const matchesSubjectChip = (subject, chip) => {
		if (chip === "All") return true;
		const s = subject.toLowerCase();
		if (chip === "Physics") return s.includes("physics");
		if (chip === "Chemistry") return s.includes("chemistry");
		if (chip === "Higher Math") return s.includes("math");
		if (chip === "Biology") return s.includes("biology");
		if (chip === "ICT") return s.includes("ict");
		if (chip === "Commerce") return s.includes("accounting") || s.includes("finance");
		if (chip === "Humanities") return s.includes("economics");
		if (chip === "Bangla & English") return s.includes("bangla") || s.includes("english");
		return true;
	};
	const filteredFormulas = (0, import_react.useMemo)(() => {
		if (semanticMatches && semanticMatches.length > 0) {
			const rankMap = /* @__PURE__ */ new Map();
			semanticMatches.forEach((m, idx) => rankMap.set(m.id, idx));
			return HSC_FORMULAS.filter((item) => rankMap.has(item.id)).sort((a, b) => (rankMap.get(a.id) ?? 999) - (rankMap.get(b.id) ?? 999));
		}
		const q = queryText.trim().toLowerCase();
		return HSC_FORMULAS.filter((item) => {
			if (streamFilter !== "All" && item.stream !== streamFilter) return false;
			if (!matchesSubjectChip(item.subject, subjectFilter)) return false;
			if (savedOnly && !savedFormulaIds.has(item.id)) return false;
			if (!q) return true;
			const bnMeta = translateFormulaEntry(item, "bn");
			return item.title.toLowerCase().includes(q) || item.subject.toLowerCase().includes(q) || item.chapter.toLowerCase().includes(q) || item.formula.toLowerCase().includes(q) || item.variables.toLowerCase().includes(q) || (item.banglaTitle || "").toLowerCase().includes(q) || bnMeta.subject.toLowerCase().includes(q) || bnMeta.chapter.toLowerCase().includes(q) || bnMeta.variables.toLowerCase().includes(q);
		});
	}, [
		streamFilter,
		subjectFilter,
		queryText,
		savedOnly,
		savedFormulaIds,
		semanticMatches
	]);
	const filteredElements = (0, import_react.useMemo)(() => {
		const q = elementQuery.trim().toLowerCase();
		if (!q) return PERIODIC_ELEMENTS;
		return PERIODIC_ELEMENTS.filter((el) => el.name.toLowerCase().includes(q) || el.symbol.toLowerCase().includes(q) || String(el.z) === q);
	}, [elementQuery]);
	const physicsResult = (0, import_react.useMemo)(() => {
		if (physicsLaw === "newton") {
			const f = Number.parseFloat(phyForce);
			const m = Number.parseFloat(phyMass);
			const a = Number.parseFloat(phyAccel);
			if (newtonSolveFor === "F") {
				if (!Number.isFinite(m) || !Number.isFinite(a) || m < 0) return { error: bn ? "ভর (m ≥ 0) এবং ত্বরণ (a)-এর সঠিক মান দিন।" : "Enter valid mass (m ≥ 0) and acceleration (a)." };
				const calcF = m * a;
				return {
					headline: `F = ${calcF.toFixed(3)} N`,
					step: `F = m × a = ${m} kg × ${a} m/s² = ${calcF.toFixed(3)} N`,
					extra: bn ? `বলের ঘাত (১ সেকেন্ডে ভরবেগ পরিবর্তন): Δp = ${calcF.toFixed(2)} kg·m/s · ওজন (mg): ${(m * 9.8).toFixed(2)} N` : `Impulse per second: Δp = ${calcF.toFixed(2)} kg·m/s · Weight (mg): ${(m * 9.8).toFixed(2)} N`
				};
			}
			if (newtonSolveFor === "m") {
				if (!Number.isFinite(f) || !Number.isFinite(a) || Math.abs(a) < 1e-9) return { error: bn ? "ত্বরণ (a) শূন্য হতে পারবে না এবং বল (F) সঠিক হতে হবে।" : "Acceleration (a) must be non-zero and Force (F) valid." };
				const calcM = f / a;
				if (calcM < 0) return { error: bn ? "বল ও ত্বরণের চিহ্ন বিপরীত হওয়ায় ঋণাত্মক ভর পাওয়া যাচ্ছে।" : "Opposite signs for F and a produce negative mass." };
				return {
					headline: `m = ${calcM.toFixed(4)} kg`,
					step: `m = F / a = ${f} N / ${a} m/s² = ${calcM.toFixed(4)} kg`,
					extra: bn ? `গ্রাম এককে ভর: ${(calcM * 1e3).toFixed(1)} g · ভূপৃষ্ঠে ওজন: ${(calcM * 9.8).toFixed(2)} N` : `Mass in grams: ${(calcM * 1e3).toFixed(1)} g · Surface Weight: ${(calcM * 9.8).toFixed(2)} N`
				};
			}
			if (!Number.isFinite(f) || !Number.isFinite(m) || m <= 0) return { error: bn ? "ভর (m > 0) এবং বল (F) সঠিকভাবে দিন।" : "Mass (m > 0) and Force (F) must be valid." };
			const calcA = f / m;
			return {
				headline: `a = ${calcA.toFixed(4)} m/s²`,
				step: `a = F / m = ${f} N / ${m} kg = ${calcA.toFixed(4)} m/s²`,
				extra: bn ? `অভিকর্ষজ ত্বরণের তুলনায়: ${(calcA / 9.8).toFixed(3)} g` : `Relative to gravity: ${(calcA / 9.8).toFixed(3)} g`
			};
		}
		if (physicsLaw === "work") {
			const f = Number.parseFloat(workForce) || 0;
			const s = Number.parseFloat(workDist) || 0;
			const deg = Number.parseFloat(workTheta) || 0;
			const m = Math.max(0, Number.parseFloat(workMass) || 0);
			const v = Number.parseFloat(workVel) || 0;
			const t = Math.max(1e-4, Number.parseFloat(workTime) || 1);
			const rad = deg * Math.PI / 180;
			const workJ = f * s * Math.cos(rad);
			const ke = .5 * m * v * v;
			const powerW = workJ / t;
			const momentum = m * v;
			return {
				headline: `W = ${workJ.toFixed(2)} J  ·  K = ${ke.toFixed(2)} J`,
				step: `W = F·s·cos(${deg}°) = ${f} × ${s} × ${Math.cos(rad).toFixed(4)} = ${workJ.toFixed(2)} J`,
				extra: bn ? `ক্ষমতা P = W/t = ${powerW.toFixed(2)} W · ভরবেগ p = mv = ${momentum.toFixed(2)} kg·m/s` : `Power P = W/t = ${powerW.toFixed(2)} W · Momentum p = mv = ${momentum.toFixed(2)} kg·m/s`
			};
		}
		if (physicsLaw === "kinematics") {
			const u = Number.parseFloat(kinU) || 0;
			const a = Number.parseFloat(kinA) || 0;
			const t = Math.max(0, Number.parseFloat(kinT) || 0);
			const v = u + a * t;
			const s = u * t + .5 * a * t * t;
			const vAvg = (u + v) / 2;
			return {
				headline: `v = ${v.toFixed(2)} m/s  ·  s = ${s.toFixed(2)} m`,
				step: `v = ${u} + (${a})(${t}) = ${v.toFixed(2)} m/s  |  s = (${u})(${t}) + 0.5(${a})(${t})² = ${s.toFixed(2)} m`,
				extra: bn ? `গড় বেগ = ${vAvg.toFixed(2)} m/s · v² = ${(v * v).toFixed(2)} m²/s²` : `Average velocity = ${vAvg.toFixed(2)} m/s · v² = ${(v * v).toFixed(2)} m²/s²`
			};
		}
		if (physicsLaw === "gravitation") {
			const G = 66743e-15;
			const Re = 64e5;
			const m1 = Math.max(0, Number.parseFloat(gravM1) || 0);
			const m2 = Math.max(0, Number.parseFloat(gravM2) || 0);
			const r = Math.max(1, Number.parseFloat(gravR) || 1);
			const hMeters = Math.max(0, (Number.parseFloat(gravAltKm) || 0) * 1e3);
			const force = G * m1 * m2 / (r * r);
			const gh = 9.8 * Math.pow(Re / (Re + hMeters), 2);
			const veKmS = Math.sqrt(2 * gh * (Re + hMeters)) / 1e3;
			return {
				headline: `F = ${force.toExponential(3)} N  ·  g_h = ${gh.toFixed(3)} m/s²`,
				step: `F = G·m₁·m₂ / r² = 6.674×10⁻¹¹ × ${m1.toExponential(2)} × ${m2} / (${r.toExponential(2)})²`,
				extra: bn ? `${gravAltKm} km উচ্চতায় অভিকর্ষজ ত্বরণ g_h = ${gh.toFixed(3)} m/s² এবং মুক্তিবেগ v_e = ${veKmS.toFixed(2)} km/s` : `At ${gravAltKm} km altitude: g_h = ${gh.toFixed(3)} m/s² · Escape speed v_e = ${veKmS.toFixed(2)} km/s`
			};
		}
		const v = Number.parseFloat(ohmsV);
		const i = Number.parseFloat(ohmsI);
		const r = Number.parseFloat(ohmsR);
		if (ohmsSolveFor === "V") {
			if (!Number.isFinite(i) || !Number.isFinite(r) || r < 0) return { error: bn ? "প্রবাহ I এবং রোধ R (≥ 0) দিন।" : "Enter valid current I and resistance R (≥ 0)." };
			const calcV = i * r;
			const pW = calcV * i;
			return {
				headline: `V = ${calcV.toFixed(3)} V  ·  P = ${pW.toFixed(2)} W`,
				step: `V = I × R = ${i} A × ${r} Ω = ${calcV.toFixed(3)} V`,
				extra: bn ? `১ ঘণ্টায় ব্যয়িত শক্তি: ${(pW / 1e3).toFixed(4)} kWh (${(pW * 3600).toFixed(0)} J)` : `Energy per hour: ${(pW / 1e3).toFixed(4)} kWh (${(pW * 3600).toFixed(0)} J)`
			};
		}
		if (ohmsSolveFor === "I") {
			if (!Number.isFinite(v) || !Number.isFinite(r) || r <= 0) return { error: bn ? "বিভব V এবং রোধ R (> 0) দিন।" : "Enter valid voltage V and resistance R (> 0)." };
			const calcI = v / r;
			const pW = v * calcI;
			return {
				headline: `I = ${calcI.toFixed(4)} A  ·  P = ${pW.toFixed(2)} W`,
				step: `I = V / R = ${v} V / ${r} Ω = ${calcI.toFixed(4)} A`,
				extra: bn ? `১ মিনিটে প্রবাহিত চার্জ q = It = ${(calcI * 60).toFixed(2)} C` : `Charge transferred in 1 min: q = It = ${(calcI * 60).toFixed(2)} C`
			};
		}
		if (!Number.isFinite(v) || !Number.isFinite(i) || Math.abs(i) < 1e-9) return { error: bn ? "বিভব V এবং অশূন্য প্রবাহ I দিন।" : "Enter valid voltage V and non-zero current I." };
		const calcR = v / i;
		const pW = v * i;
		return {
			headline: `R = ${calcR.toFixed(3)} Ω  ·  P = ${pW.toFixed(2)} W`,
			step: `R = V / I = ${v} V / ${i} A = ${calcR.toFixed(3)} Ω`,
			extra: bn ? `পরিবাহিতা G = 1/R = ${(1 / Math.max(1e-9, calcR)).toFixed(4)} S` : `Conductance G = 1/R = ${(1 / Math.max(1e-9, calcR)).toFixed(4)} S`
		};
	}, [
		physicsLaw,
		newtonSolveFor,
		phyForce,
		phyMass,
		phyAccel,
		workForce,
		workDist,
		workTheta,
		workMass,
		workVel,
		workTime,
		kinU,
		kinA,
		kinT,
		gravM1,
		gravM2,
		gravR,
		gravAltKm,
		ohmsSolveFor,
		ohmsV,
		ohmsI,
		ohmsR,
		bn
	]);
	const elementByZ = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const el of PERIODIC_ELEMENTS) map.set(el.z, el);
		return map;
	}, []);
	const moleculeSummary = (0, import_react.useMemo)(() => {
		const parseAtomicMass = (raw) => {
			if (typeof raw === "number") return Number.isFinite(raw) ? raw : 0;
			const cleaned = raw.replace(/[()[\]\s]/g, "");
			const val = Number.parseFloat(cleaned);
			return Number.isFinite(val) ? val : 0;
		};
		const detailed = moleculeParts.map((part) => {
			const el = elementByZ.get(part.z);
			if (!el) return null;
			const atomicMass = parseAtomicMass(el.mass);
			const subtotal = atomicMass * part.count;
			return {
				...part,
				el,
				atomicMass,
				subtotal
			};
		}).filter((x) => Boolean(x));
		const molarMass = detailed.reduce((sum, item) => sum + item.subtotal, 0);
		const formulaStr = detailed.map((item) => `${item.el.symbol}${item.count > 1 ? item.count : ""}`).join("");
		const sampleG = Math.max(0, Number.parseFloat(chemSampleMassG) || 0);
		const volMl = Math.max(1e-4, Number.parseFloat(chemVolMl) || 1);
		const moles = molarMass > 0 ? sampleG / molarMass : 0;
		const molarity = molarMass > 0 ? 1e3 * sampleG / (molarMass * volMl) : 0;
		const ppm = sampleG * 1e6 / volMl;
		return {
			detailed,
			molarMass,
			formulaStr: formulaStr || "—",
			moles,
			molarity,
			ppm
		};
	}, [
		moleculeParts,
		elementByZ,
		chemSampleMassG,
		chemVolMl
	]);
	const titrationResult = (0, import_react.useMemo)(() => {
		const a = Math.max(.001, Number.parseFloat(titA) || 1);
		const b = Math.max(.001, Number.parseFloat(titB) || 1);
		const s1 = Number.parseFloat(titS1) || 0;
		const v1 = Number.parseFloat(titV1) || 0;
		const s2 = Number.parseFloat(titS2) || 0;
		const v2 = Number.parseFloat(titV2) || 0;
		if (titrationSolveFor === "S2") {
			if (v2 <= 0) return { error: bn ? "V₂ অবশ্যই শূন্যের চেয়ে বড় হতে হবে।" : "V₂ must be greater than 0." };
			const ans = b * v1 * s1 / (a * v2);
			return {
				headline: `S₂ = ${ans.toFixed(4)} M`,
				step: `S₂ = (b·V₁·S₁) / (a·V₂) = (${b}×${v1}×${s1}) / (${a}×${v2}) = ${ans.toFixed(4)} mol/L`,
				extra: bn ? `মিলিমোল তুল্য: ${(v1 * s1).toFixed(2)} mmol | লঘুকরণ অনুপাত (a=b=1 হলে): ${(v2 / Math.max(1e-9, v1)).toFixed(2)}x` : `Millimoles = ${(v1 * s1).toFixed(2)} mmol · Dilution factor (when a=b=1): ${(v2 / Math.max(1e-9, v1)).toFixed(2)}x`
			};
		}
		if (titrationSolveFor === "V2") {
			if (s2 <= 0) return { error: bn ? "S₂ অবশ্যই শূন্যের চেয়ে বড় হতে হবে।" : "S₂ must be greater than 0." };
			const ans = b * v1 * s1 / (a * s2);
			const waterToAdd = ans - v1;
			return {
				headline: `V₂ = ${ans.toFixed(2)} mL`,
				step: `V₂ = (b·V₁·S₁) / (a·S₂) = (${b}×${v1}×${s1}) / (${a}×${s2}) = ${ans.toFixed(2)} mL`,
				extra: a === b && waterToAdd > 0 ? bn ? `লঘুকরণের জন্য যোগ করতে হবে পানি: ${waterToAdd.toFixed(2)} mL` : `Water to add for dilution (a=b): ${waterToAdd.toFixed(2)} mL` : bn ? `টাইট্রেশন সমতুল্য আয়তন: ${ans.toFixed(2)} mL` : `Titration equivalence volume: ${ans.toFixed(2)} mL`
			};
		}
		if (titrationSolveFor === "S1") {
			if (v1 <= 0) return { error: bn ? "V₁ অবশ্যই শূন্যের চেয়ে বড় হতে হবে।" : "V₁ must be greater than 0." };
			const ans = a * v2 * s2 / (b * v1);
			return {
				headline: `S₁ = ${ans.toFixed(4)} M`,
				step: `S₁ = (a·V₂·S₂) / (b·V₁) = (${a}×${v2}×${s2}) / (${b}×${v1}) = ${ans.toFixed(4)} mol/L`,
				extra: bn ? `মূল দ্রবণের ঘনমাত্রা = ${ans.toFixed(4)} M` : `Stock / titrant molarity = ${ans.toFixed(4)} M`
			};
		}
		if (s1 <= 0) return { error: bn ? "S₁ অবশ্যই শূন্যের চেয়ে বড় হতে হবে।" : "S₁ must be greater than 0." };
		const ans = a * v2 * s2 / (b * s1);
		return {
			headline: `V₁ = ${ans.toFixed(2)} mL`,
			step: `V₁ = (a·V₂·S₂) / (b·S₁) = (${a}×${v2}×${s2}) / (${b}×${s1}) = ${ans.toFixed(2)} mL`,
			extra: bn ? `প্রয়োজনীয় স্টক আয়তন V₁ = ${ans.toFixed(2)} mL` : `Required stock volume V₁ = ${ans.toFixed(2)} mL`
		};
	}, [
		titrationSolveFor,
		titA,
		titB,
		titS1,
		titV1,
		titS2,
		titV2,
		bn
	]);
	const addAtomToMolecule = () => {
		const qty = Math.max(1, Math.min(99, Number.parseInt(pickerCount, 10) || 1));
		setMoleculeParts((prev) => {
			const idx = prev.findIndex((p) => p.z === pickerZ);
			if (idx >= 0) return prev.map((p, i) => i === idx ? {
				...p,
				count: Math.min(99, p.count + qty)
			} : p);
			return [...prev, {
				z: pickerZ,
				count: qty
			}];
		});
	};
	const gpaResult = (0, import_react.useMemo)(() => {
		const core = [
			compBangla,
			compEnglish,
			compIct,
			grpSub1,
			grpSub2,
			grpSub3
		];
		const hasFail = core.some((g) => g === 0);
		const coreSum = core.reduce((acc, v) => acc + v, 0);
		const fourthBonus = Math.max(0, fourthSub - 2);
		const rawGpa = hasFail ? 0 : Math.min(5, (coreSum + fourthBonus) / 6);
		const golden = !hasFail && core.every((g) => g === 5);
		const sscNum = Math.max(0, Math.min(5, Number.parseFloat(sscGpa) || 0));
		const medicalMerit = sscNum * 15 + rawGpa * 25;
		const duMerit = sscNum * 10 + rawGpa * 15;
		return {
			hasFail,
			gpa: rawGpa.toFixed(2),
			golden,
			fourthBonus: fourthBonus.toFixed(2),
			medicalMerit: medicalMerit.toFixed(1),
			duMerit: duMerit.toFixed(1)
		};
	}, [
		compBangla,
		compEnglish,
		compIct,
		grpSub1,
		grpSub2,
		grpSub3,
		fourthSub,
		sscGpa
	]);
	const parsedDec = (0, import_react.useMemo)(() => {
		const n = Number.parseInt(decInput, 10);
		if (Number.isNaN(n)) return null;
		return Math.max(-2147483648, Math.min(2147483647, n));
	}, [decInput]);
	const twosComplement8Bit = (0, import_react.useMemo)(() => {
		if (parsedDec === null || parsedDec < -128 || parsedDec > 127) return bn ? "৮-বিটের জন্য -১২৮ থেকে ১২৭ লিখুন" : "Enter -128 to 127 for 8-bit";
		return (parsedDec < 0 ? 256 + parsedDec : parsedDec).toString(2).padStart(8, "0");
	}, [parsedDec, bn]);
	const unitConvertedValue = (0, import_react.useMemo)(() => {
		const amt = Number.parseFloat(unitAmount);
		if (!Number.isFinite(amt)) return "—";
		const dim = UNIT_CONVERSIONS[unitDim].units;
		const fromFactor = dim[unitFrom]?.toBase ?? 1;
		const toFactor = dim[unitTo]?.toBase ?? 1;
		const result = amt * fromFactor / toFactor;
		if (Math.abs(result) > 1e6 || Math.abs(result) > 0 && Math.abs(result) < 1e-4) return result.toExponential(4);
		return Number(result.toPrecision(6)).toString();
	}, [
		unitDim,
		unitAmount,
		unitFrom,
		unitTo
	]);
	const quadSolution = (0, import_react.useMemo)(() => {
		const a = Number.parseFloat(quadA);
		const b = Number.parseFloat(quadB);
		const c = Number.parseFloat(quadC);
		if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c) || a === 0) return {
			valid: false,
			message: bn ? "দ্বিঘাত সমীকরণের জন্য a-এর মান শূন্য হওয়া যাবে না।" : "Coefficient a must be non-zero for a quadratic equation."
		};
		const disc = b * b - 4 * a * c;
		const h = -b / (2 * a);
		const k = a * h * h + b * h + c;
		const sumRoots = (-b / a).toFixed(4);
		const prodRoots = (c / a).toFixed(4);
		if (disc >= 0) {
			const sqrtD = Math.sqrt(disc);
			const x1 = ((-b + sqrtD) / (2 * a)).toFixed(4);
			const x2 = ((-b - sqrtD) / (2 * a)).toFixed(4);
			return {
				valid: true,
				disc: disc.toFixed(3),
				nature: disc === 0 ? bn ? "বাস্তব ও সমান মূল" : "Real & Equal Roots" : bn ? "দুটি ভিন্ন বাস্তব মূল" : "Two Distinct Real Roots",
				rootsText: disc === 0 ? `x = ${x1}` : `x1 = ${x1},  x2 = ${x2}`,
				vertex: `(${h.toFixed(2)}, ${k.toFixed(2)})`,
				sumRoots,
				prodRoots
			};
		}
		const realPart = (-b / (2 * a)).toFixed(3);
		const imagPart = (Math.sqrt(-disc) / (2 * a)).toFixed(3);
		return {
			valid: true,
			disc: disc.toFixed(3),
			nature: bn ? "জটিল অনুবন্ধী মূল" : "Complex Conjugate Roots",
			rootsText: `x = ${realPart} ± ${imagPart}i`,
			vertex: `(${h.toFixed(2)}, ${k.toFixed(2)})`,
			sumRoots,
			prodRoots
		};
	}, [
		quadA,
		quadB,
		quadC,
		bn
	]);
	const linearSolution = (0, import_react.useMemo)(() => {
		const a1 = Number.parseFloat(sysA1);
		const b1 = Number.parseFloat(sysB1);
		const c1 = Number.parseFloat(sysC1);
		const a2 = Number.parseFloat(sysA2);
		const b2 = Number.parseFloat(sysB2);
		const c2 = Number.parseFloat(sysC2);
		if (![
			a1,
			b1,
			c1,
			a2,
			b2,
			c2
		].every(Number.isFinite)) return { status: bn ? "অবৈধ মান" : "Invalid inputs" };
		const D = a1 * b2 - a2 * b1;
		const Dx = c1 * b2 - c2 * b1;
		const Dy = a1 * c2 - a2 * c1;
		if (Math.abs(D) < 1e-9) return {
			D: 0,
			Dx,
			Dy,
			status: Math.abs(Dx) < 1e-9 && Math.abs(Dy) < 1e-9 ? bn ? "অসীম সমাধান (সমাপতিত সরলরেখা)" : "Infinite Solutions (Coincident Lines)" : bn ? "কোনো সমাধান নেই (সমান্তরাল রেখা)" : "No Solution (Parallel Lines)"
		};
		return {
			D: Number(D.toFixed(4)),
			Dx: Number(Dx.toFixed(4)),
			Dy: Number(Dy.toFixed(4)),
			x: (Dx / D).toFixed(4),
			y: (Dy / D).toFixed(4),
			status: bn ? "অনন্য সমাধান" : "Unique Solution"
		};
	}, [
		sysA1,
		sysB1,
		sysC1,
		sysA2,
		sysB2,
		sysC2,
		bn
	]);
	const projectileSolution = (0, import_react.useMemo)(() => {
		const v0 = Math.max(0, Number.parseFloat(projV0) || 0);
		const deg = Math.max(1, Math.min(89, Number.parseFloat(projAngle) || 45));
		const g = Math.max(.1, Number.parseFloat(projG) || 9.8);
		const rad = deg * Math.PI / 180;
		const T = 2 * v0 * Math.sin(rad) / g;
		const H = v0 * v0 * Math.sin(rad) ** 2 / (2 * g);
		const R = v0 * v0 * Math.sin(2 * rad) / g;
		return {
			T: T.toFixed(2),
			H: H.toFixed(2),
			R: R.toFixed(2),
			vx: (v0 * Math.cos(rad)).toFixed(2),
			vy0: (v0 * Math.sin(rad)).toFixed(2)
		};
	}, [
		projV0,
		projAngle,
		projG
	]);
	const toggleSyllabusChapter = (id) => {
		setCompletedChapters((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			try {
				localStorage.setItem(syllabusStorageKey, JSON.stringify(Array.from(next)));
			} catch {}
			return next;
		});
	};
	const logSyllabusRevision = async (subject, chapter) => {
		if (!sqlConfigured) {
			setSyllabusLogMsg(bn ? `${subject} অধ্যায়ের রিভিশন চিহ্নিত হয়েছে।` : `Marked revision session for ${subject}.`);
			return;
		}
		try {
			await addStudyLogSql({
				subject,
				topic: chapter.slice(0, 140),
				minutes: 30,
				studyDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
			});
			setSyllabusLogMsg(bn ? `${subject}-এর ৩০ মিনিটের রিভিশন ক্লাউড SQL-এ লগ হয়েছে!` : `Logged 30 min revision for ${subject} -> Cloud SQL!`);
		} catch (err) {
			setSyllabusLogMsg(err instanceof Error ? err.message : bn ? "স্টাডি সেশন লগ করা যায়নি।" : "Could not log study session.");
		}
	};
	const startMockTest = () => {
		const chosen = [...mockSubject === "All" ? HSC_MCQ_BANK : HSC_MCQ_BANK.filter((q) => q.subject === mockSubject)].sort(() => Math.random() - .5).slice(0, mockCount);
		setMockQuestions(chosen);
		setMockAnswers({});
		setMockSubmitted(false);
		setMockRunning(true);
		setMockSecondsLeft(chosen.length * 45);
		setMockStartedAt(Date.now());
	};
	const finishMockTest = (0, import_react.useCallback)(async () => {
		if (mockSubmitted || mockQuestions.length === 0) return;
		setMockRunning(false);
		setMockSubmitted(true);
		const correctCount = mockQuestions.reduce((acc, q) => acc + (mockAnswers[q.id] === q.correctIndex ? 1 : 0), 0);
		const scorePercent = Math.round(correctCount / mockQuestions.length * 100);
		const durationSec = Math.max(1, Math.round((Date.now() - mockStartedAt) / 1e3));
		if (!sqlConfigured) return;
		setSavingExam(true);
		try {
			const res = await recordExamAttemptSql({
				subject: mockSubject === "All" ? "HSC Mixed Mock" : mockSubject,
				stream: currentUser.section || "Science",
				totalQuestions: mockQuestions.length,
				correctCount,
				scorePercent,
				durationSec
			});
			setExamHistory((prev) => [res.record, ...prev].slice(0, 30));
		} catch (err) {
			setSqlBanner(err instanceof Error ? err.message : bn ? "মক পরীক্ষার ফলাফল সংরক্ষণ করা যায়নি।" : "Could not save exam attempt.");
		} finally {
			setSavingExam(false);
		}
	}, [
		mockSubmitted,
		mockQuestions,
		mockAnswers,
		mockStartedAt,
		sqlConfigured,
		mockSubject,
		currentUser.section,
		bn
	]);
	(0, import_react.useEffect)(() => {
		if (!mockRunning) return;
		const id = window.setInterval(() => {
			setMockSecondsLeft((prev) => {
				if (prev <= 1) {
					window.clearInterval(id);
					finishMockTest();
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(id);
	}, [mockRunning, finishMockTest]);
	const mockSubjectsList = (0, import_react.useMemo)(() => ["All", ...Array.from(new Set(HSC_MCQ_BANK.map((q) => q.subject)))], []);
	const mockSubjectBnMap = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const q of HSC_MCQ_BANK) map.set(q.subject, translateMcqQuestion(q, "bn").subject);
		return map;
	}, []);
	const gradeOptions = bn ? GRADE_POINTS_BN : GRADE_POINTS_EN;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 sm:p-6 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-bold tracking-tight",
					children: bn ? "HSC সূত্র ভাণ্ডার, ক্যালকুলেটর ও মক ল্যাব" : "HSC Formula Vault, Data & Mock Lab"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
					children: bn ? "বিজ্ঞান, ব্যবসায় ও মানবিকের NCTB সূত্রাবলি, পদার্থ ও রসায়ন ক্যালকুলেটর, ১১৮ মৌলের পর্যায় সারণি, GPA 5.00 ও টাইমড MCQ মক।" : "NCTB formulas across Science, Commerce & Humanities, Physics & Chemistry calculators, 118-Element Table, BD GPA 5.00, ICT logic & timed MCQ mocks."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "group",
						"aria-label": bn ? "ভাষা নির্বাচন করুন" : "Select language",
						className: "inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5 text-xs font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLanguage("en"),
							className: `rounded-lg px-2.5 py-1 whitespace-nowrap transition-colors ${!bn ? "bg-violet-600 text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
							children: "English"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLanguage("bn"),
							className: `rounded-lg px-2.5 py-1 whitespace-nowrap transition-colors ${bn ? "bg-violet-600 text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
							children: "বাংলা"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 px-1 tabular-nums",
						children: [
							(isOffline || offlineSwReady) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `rounded-md border px-2 py-0.5 text-[10px] font-semibold ${isOffline ? "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-300" : "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"}`,
								children: isOffline ? bn ? "অফলাইন ক্যাশ সক্রিয়" : "Offline Mode (Cached)" : bn ? "অফলাইন রেডি" : "Offline Ready"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								bn ? "সংরক্ষিত সূত্র:" : "Saved Formulas:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-violet-600 dark:text-violet-400",
									children: savedFormulaIds.size
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								bn ? "মক পরীক্ষা:" : "Mocks Logged:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-emerald-600 dark:text-emerald-400",
									children: examHistory.length
								})
							] })
						]
					})]
				})]
			}),
			sqlBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/30 px-4 py-2.5 text-xs text-amber-800 dark:text-amber-200",
				children: sqlBanner
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3",
				children: [
					{
						id: "formulas",
						label: bn ? "সূত্র ও ধ্রুবক" : "Formulas & Constants",
						icon: Bookmark
					},
					{
						id: "calculators",
						label: bn ? "বিজ্ঞান ও গণিত ক্যালকুলেটর" : "Physics, Chem & Math Lab",
						icon: Compass
					},
					{
						id: "syllabus",
						label: bn ? "বোর্ড সিলেবাস ট্র্যাকার" : "Board Syllabus Tracker",
						icon: ClipboardCheck
					},
					{
						id: "periodic",
						label: bn ? "পর্যায় সারণি (১১৮)" : "Periodic Table (118)",
						icon: Atom
					},
					{
						id: "gpa",
						label: bn ? "GPA 5.00 ও ভর্তি" : "GPA 5.00 & Admission",
						icon: GraduationCap
					},
					{
						id: "converters",
						label: bn ? "ICT লজিক ও কনভার্টার" : "ICT Logic & Converters",
						icon: Cpu
					},
					{
						id: "mock",
						label: bn ? "টাইমড MCQ মক" : "Timed MCQ Mock",
						icon: Timer
					}
				].map((tab) => {
					const Icon = tab.icon;
					const active = activeTab === tab.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActiveTab(tab.id),
						className: `inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${active ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3.5 w-3.5" }), tab.label]
					}, tab.id);
				})
			}),
			activeTab === "formulas" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-1 min-w-[240px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: queryText,
										onChange: (e) => {
											setQueryText(e.target.value);
											if (semanticMatches) setSemanticMatches(null);
										},
										onKeyDown: (e) => {
											if (e.key === "Enter" && queryText.trim().length > 3 && !isOffline) runSemanticFormulaFinder();
										},
										placeholder: bn ? "সূত্র খুঁজুন বা মাইকে বলুন (Alt+V) — যেমন: \"কৈশিক নল\"..." : "Search formula or speak (Alt+V) — e.g. \"projectile height\"...",
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 pl-9 pr-28 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1",
										children: [queryText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setQueryText("");
												setSemanticMatches(null);
												setSemanticPhotoLabel("");
												setSemanticError("");
												setLastVoiceNotice("");
											},
											"aria-label": bn ? "সার্চ মুছুন" : "Clear search",
											className: "flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceSearchButton, {
											appLang: lang,
											showLangChip: true,
											normalizeMath: true,
											triggerTick: voiceTriggerTick,
											onTranscript: (txt) => {
												setQueryText(txt);
												if (semanticMatches) setSemanticMatches(null);
											},
											onFinalTranscript: (spoken) => {
												setQueryText(spoken);
												const q = spoken.trim().toLowerCase();
												if (!q) return;
												const localHits = HSC_FORMULAS.filter((item) => {
													if (streamFilter !== "All" && item.stream !== streamFilter) return false;
													if (!matchesSubjectChip(item.subject, subjectFilter)) return false;
													const bnMeta = translateFormulaEntry(item, "bn");
													return item.title.toLowerCase().includes(q) || item.subject.toLowerCase().includes(q) || item.chapter.toLowerCase().includes(q) || item.formula.toLowerCase().includes(q) || item.variables.toLowerCase().includes(q) || (item.banglaTitle || "").toLowerCase().includes(q) || bnMeta.subject.toLowerCase().includes(q) || bnMeta.chapter.toLowerCase().includes(q) || bnMeta.variables.toLowerCase().includes(q);
												});
												if (localHits.length > 0) showVoiceNotice(bn ? `ভয়েস সার্চ “${spoken}” — ${localHits.length}টি সূত্র সাথে সাথে পাওয়া গেছে।` : `Voice matched ${localHits.length} formula${localHits.length === 1 ? "" : "s"} for “${spoken}”.`);
												else if (!isOffline && spoken.trim().length > 2) {
													showVoiceNotice(bn ? `“${spoken}”-এর সরাসরি মিল নেই — AI নিজেই নতুন সূত্র তৈরি করছে...` : `No exact hit for “${spoken}” — generating a custom formula with AI...`);
													openAiGeneratorWith(spoken);
													runSemanticFormulaFinder(void 0, spoken);
												} else showVoiceNotice(bn ? `“${spoken}” খুঁজে পাওয়া যায়নি। অন্য শব্দে চেষ্টা করুন।` : `No formula found for “${spoken}”. Try another term.`);
											}
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowAiGenerator((v) => !v),
								className: `btn-press inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${showAiGenerator ? "bg-emerald-600 text-white" : "bg-emerald-600/12 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600/20"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "AI সূত্র তৈরি" : "Generate Formula" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: semanticLoading || isOffline,
								onClick: () => void runSemanticFormulaFinder(),
								className: "btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-3 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer",
								children: [semanticLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "AI স্মার্ট ম্যাচ" : "AI Concept Match" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowAiSolver((v) => !v),
								className: `btn-press inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${showAiSolver ? "border-violet-600 bg-violet-600/10 text-violet-700 dark:text-violet-300" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-200 hover:border-violet-500"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-3.5 w-3.5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "AI সমাধান" : "Quick AI Solver" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: semanticFileRef,
								type: "file",
								accept: "image/jpeg,image/png,image/webp",
								className: "hidden",
								onChange: (e) => {
									const file = e.target.files?.[0];
									e.target.value = "";
									if (file) runSemanticFormulaFinder(file);
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: semanticLoading || isOffline,
								onClick: () => semanticFileRef.current?.click(),
								title: bn ? "অঙ্কের ছবি দিয়ে সূত্র খুঁজুন" : "Match formula from equation photo",
								className: "btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-500 disabled:opacity-50 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 whitespace-nowrap shrink-0 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-3.5 w-3.5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: bn ? "ছবি দিয়ে খুঁজুন" : "Photo Match"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: filteredFormulas.length === 0,
								onClick: () => setShowRevisionDrill(true),
								className: "btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-emerald-500 disabled:opacity-45 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 whitespace-nowrap shrink-0 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-3.5 w-3.5 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: bn ? "রিভিশন ড্রিল" : "Flashcard Drill"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setSemanticMatches(null);
									setSavedOnly((v) => !v);
								},
								className: `inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${savedOnly ? "border-violet-600 bg-violet-600/10 text-violet-600 dark:text-violet-400" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-3.5 w-3.5" }), bn ? `সংরক্ষিত (${savedFormulaIds.size})` : `Saved (${savedFormulaIds.size})`]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormulaAiGeneratorDrawer, {
						open: showAiGenerator,
						onClose: () => setShowAiGenerator(false),
						lang,
						isOffline,
						defaultSubject: subjectFilter !== "All" ? subjectFilter : "All",
						externalPrompt: aiGeneratorPrompt,
						externalTriggerTick: aiGeneratorTriggerTick,
						onSolveWithFormula: (formulaPrompt) => {
							setSolverPrefill(bn ? `${formulaPrompt} ব্যবহার করে একটি বোর্ড স্ট্যান্ডার্ড অঙ্ক সমাধান করো।` : `Solve a short HSC board-style numerical example using ${formulaPrompt}.`);
							setSolverPrefillTick((t) => t + 1);
							setShowAiSolver(true);
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormulaAiSolverDrawer, {
						open: showAiSolver,
						onClose: () => setShowAiSolver(false),
						lang,
						isOffline,
						defaultSubject: subjectFilter !== "All" ? subjectFilter : "Physics",
						initialQuestion: solverPrefill,
						initialQuestionTick: solverPrefillTick
					}),
					lastVoiceNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/25 px-3.5 py-1.5 text-[11px] font-medium text-emerald-800 dark:text-emerald-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lastVoiceNotice }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [queryText.trim().length > 1 && !showAiGenerator && !isOffline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => openAiGeneratorWith(queryText),
								className: "font-semibold underline hover:opacity-80 cursor-pointer whitespace-nowrap",
								children: bn ? "AI দিয়ে নতুন সূত্র তৈরি করুন" : "Generate with AI"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setLastVoiceNotice(""),
								"aria-label": bn ? "বন্ধ করুন" : "Dismiss",
								className: "text-emerald-700/70 hover:text-emerald-900 dark:text-emerald-300 cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
							})]
						})]
					}),
					semanticError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-700 dark:text-rose-300",
						children: semanticError
					}),
					semanticMatches && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3.5 py-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-violet-800 dark:text-violet-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? `AI সেমান্টিক ম্যাচ সক্রিয় (${filteredFormulas.length}টি সূত্র প্রাসঙ্গিকতার ক্রমানুসারে)${semanticPhotoLabel ? ` · ${semanticPhotoLabel}` : ""}` : `AI Semantic Ranking Active (${filteredFormulas.length} formulas matched by meaning)${semanticPhotoLabel ? ` · ${semanticPhotoLabel}` : ""}` })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setSemanticMatches(null);
								setSemanticPhotoLabel("");
							},
							className: "font-semibold text-violet-700 dark:text-violet-300 hover:underline whitespace-nowrap",
							children: bn ? "সব সূত্র দেখুন" : "Reset to All"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: STREAM_FILTERS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setSemanticMatches(null);
										setStreamFilter(s);
									},
									className: `rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${streamFilter === s && !semanticMatches ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
									children: translateStreamLabel(s, lang)
								}, s))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[11px] text-zinc-500 tabular-nums",
								children: bn ? `দেখানো হচ্ছে ${filteredFormulas.length} / ${HSC_FORMULAS.length} সূত্র` : `Showing ${filteredFormulas.length} of ${HSC_FORMULAS.length} formulas`
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 overflow-x-auto pb-1",
							children: [
								{
									id: "All",
									en: "All Subjects",
									bn: "সব বিষয়"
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
									en: "HSC ICT",
									bn: "ICT"
								},
								{
									id: "Commerce",
									en: "Accounting & Finance",
									bn: "হিসাব ও ফিন্যান্স"
								},
								{
									id: "Humanities",
									en: "Economics",
									bn: "অর্থনীতি"
								},
								{
									id: "Bangla & English",
									en: "Bangla & English",
									bn: "বাংলা ও ইংরেজি"
								}
							].map((chip) => {
								const selected = subjectFilter === chip.id && !semanticMatches;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setSemanticMatches(null);
										setSubjectFilter(chip.id);
									},
									className: `rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${selected ? "border-violet-600 bg-violet-600/15 text-violet-700 dark:text-violet-300" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 hover:border-violet-400"}`,
									children: bn ? chip.bn : chip.en
								}, chip.id);
							})
						})]
					}),
					filteredFormulas.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500",
							children: bn ? "এই ফিল্টারে কোনো সূত্র পাওয়া যায়নি। সার্চ বক্স খালি করুন বা AI দিয়ে সাথে সাথে তৈরি করুন।" : "No local formulas match your search yet. You can generate this formula directly with AI."
						}), queryText.trim().length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: isOffline,
							onClick: () => openAiGeneratorWith(queryText),
							className: "btn-press inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 px-4 py-2 text-xs font-semibold text-white cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? `AI দিয়ে “${queryText.trim().slice(0, 32)}” সূত্র তৈরি করুন` : `Generate Formula for “${queryText.trim().slice(0, 32)}”` })]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: filteredFormulas.map((entry) => {
							const isSaved = savedFormulaIds.has(entry.id);
							const isCopied = copiedFormulaId === entry.id;
							const matchScore = semanticScoreById.get(entry.id);
							const t = translateFormulaEntry(entry, lang);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 flex flex-col justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-2 text-[11px] font-semibold text-violet-600 dark:text-violet-400",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															t.subject,
															" · ",
															t.chapter
														] }), typeof matchScore === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono text-[10px] text-emerald-600 dark:text-emerald-400 tabular-nums",
															children: [Math.max(1, Math.round(matchScore * 100)), "% match"]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 mt-0.5",
														children: t.title
													}),
													t.secondaryTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-zinc-500 dark:text-zinc-400",
														children: t.secondaryTitle
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => void handleCopyFormula(entry.id, entry.formula),
													title: bn ? "সূত্র কপি করুন" : "Copy formula",
													className: `h-8 w-8 rounded-xl border flex items-center justify-center transition-colors ${isCopied ? "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-violet-600"}`,
													children: isCopied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => void handleToggleFormula(entry),
													title: isSaved ? bn ? "সংরক্ষণ তালিকা থেকে সরান" : "Remove from Saved Formulas" : bn ? "ক্লাউড SQL-এ সূত্র সংরক্ষণ করুন" : "Save formula to Cloud SQL",
													className: `h-8 w-8 rounded-xl border flex items-center justify-center transition-colors ${isSaved ? "border-violet-600 bg-violet-600 text-white" : "border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-violet-600"}`,
													children: isSaved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-4 w-4" })
												})]
											})]
										}),
										(() => {
											const derivKey = `${entry.id}:${lang}`;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormulaDerivationToggle, {
												entry,
												lang,
												isOffline,
												aiDerivation: aiDerivationCache[derivKey],
												aiDerivationLoading: Boolean(aiDerivationLoading[derivKey]),
												aiDerivationError: aiDerivationError[derivKey] || "",
												onRequestAiDerivation: (forceRetry) => void fetchFormulaDerivation(entry, forceRetry),
												onCancelAiDerivation: () => cancelFormulaDerivation(entry.id)
											});
										})(),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-zinc-900 dark:text-zinc-100",
													children: bn ? "বিস্তারিত:" : "Details:"
												}),
												" ",
												t.variables
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-2 text-[11px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-zinc-500 dark:text-zinc-400",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-zinc-700 dark:text-zinc-300",
													children: bn ? "একক / স্কেল:" : "Unit / Scale:"
												}),
												" ",
												t.siUnit
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-amber-700 dark:text-amber-300 leading-relaxed",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: bn ? "বোর্ড পরীক্ষার টিপস:" : "Board Exam Tip:" }),
												" ",
												t.boardTip
											]
										})]
									}), (() => {
										const cacheKey = `${entry.id}:${lang}`;
										const isOpen = openAiFormulaIds.has(entry.id);
										const cachedText = aiExplainCache[cacheKey];
										const isLoading = Boolean(aiExplainLoading[cacheKey]);
										const errText = aiExplainError[cacheKey];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => toggleFormulaIntuition(entry),
												className: `inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${isOpen ? "border-violet-500/60 bg-violet-500/10 text-violet-700 dark:text-violet-300" : "border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/70 text-zinc-600 dark:text-zinc-300 hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-300"}`,
												children: [isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3 w-3 animate-spin text-violet-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isOpen ? bn ? "AI ব্যাখ্যা লুকান" : "Hide AI Intuition" : cachedText ? bn ? "AI সহজ ব্যাখ্যা ও উদাহরণ (ক্যাশড)" : "AI Intuition & Example (Saved)" : bn ? "AI সহজ ব্যাখ্যা ও উদাহরণ" : "AI Intuition & Example" })]
											}), isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl border border-violet-500/25 bg-white dark:bg-zinc-950 p-3 space-y-2",
												children: [
													isLoading && !cachedText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2 text-[11px] text-zinc-500",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3 w-3 animate-spin text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "সহজ ব্যাখ্যা ও উদাহরণ তৈরি হচ্ছে..." : "Preparing a calm HSC intuition & example..." })]
													}),
													errText && !cachedText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-700 dark:text-amber-300",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errText }), !isOffline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => void fetchFormulaIntuition(entry, true),
															className: "font-semibold underline cursor-pointer",
															children: bn ? "আবার চেষ্টা" : "Retry"
														})]
													}),
													cachedText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleFormattedText, {
														text: cachedText,
														interactiveSteps: true,
														lang
													})
												]
											})]
										});
									})()]
								})]
							}, entry.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormulaRevisionDrillModal, {
						open: showRevisionDrill,
						onClose: () => setShowRevisionDrill(false),
						formulas: filteredFormulas,
						lang
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-bold",
								children: bn ? "HSC-এর প্রয়োজনীয় পদার্থ ও গাণিতিক ধ্রুবকসমূহ" : "Essential HSC Physical & Mathematical Constants"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "bg-zinc-100/70 dark:bg-zinc-900 text-zinc-500 uppercase text-[10px]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-2.5",
											children: bn ? "প্রতীক" : "Symbol"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-2.5",
											children: bn ? "ধ্রুবক" : "Constant"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-2.5",
											children: bn ? "মান" : "Value"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-2.5",
											children: bn ? "SI একক" : "SI Unit"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-2.5",
											children: bn ? "ব্যবহার" : "Used In"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-zinc-200 dark:divide-zinc-800",
									children: HSC_CONSTANTS.map((c) => {
										const cb = translateConstantEntry(c, lang);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-zinc-50 dark:hover:bg-zinc-900/40",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-2.5 font-mono font-bold text-violet-600 dark:text-violet-400",
													children: c.symbol
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-2.5 font-medium",
													children: cb.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-2.5 font-mono tabular-nums",
													children: c.value
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-2.5 font-mono text-zinc-500",
													children: c.unit
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-2.5 text-zinc-500 dark:text-zinc-400",
													children: cb.usage
												})
											]
										}, c.symbol);
									})
								})]
							})
						})]
					})
				]
			}),
			activeTab === "calculators" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-bold",
										children: bn ? "পদার্থবিজ্ঞান সূত্র ক্যালকুলেটর (HSC কারিকুলাম)" : "Interactive Physics Formula Calculator (HSC Curriculum)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500 dark:text-zinc-400",
										children: bn ? "ভর, ত্বরণ, বল, কাজ-শক্তি, গতিবিদ্যা, মহাকর্ষ ও ওহমের সূত্রের মান বসিয়ে তাৎক্ষণিক সমাধান দেখুন।" : "Input mass, acceleration, force, kinematics, gravitation, or Ohm’s Law variables for instant step-by-step calculation."
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: [
										{
											id: "newton",
											label: bn ? "নিউটনের ২য় সূত্র (F=ma)" : "Newton's 2nd (F=ma)"
										},
										{
											id: "work",
											label: bn ? "কাজ ও গতিশক্তি" : "Work & Energy"
										},
										{
											id: "kinematics",
											label: bn ? "সরলরৈখিক গতিবিদ্যা" : "Kinematics"
										},
										{
											id: "gravitation",
											label: bn ? "মহাকর্ষ ও g_h" : "Gravitation & g_h"
										},
										{
											id: "ohms",
											label: bn ? "ওহমের সূত্র ও ক্ষমতা" : "Ohm's Law & Power"
										}
									].map((law) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setPhysicsLaw(law.id),
										className: `rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${physicsLaw === law.id ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
										children: law.label
									}, law.id))
								})]
							}),
							physicsLaw === "newton" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-500 font-medium",
										children: bn ? "নির্ণয় করতে চাই:" : "Solve for:"
									}), [
										"F",
										"m",
										"a"
									].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setNewtonSolveFor(v),
										className: `rounded-lg px-2.5 py-1 font-mono font-semibold transition-colors ${newtonSolveFor === v ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-200/70 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
										children: v === "F" ? bn ? "বল F (N)" : "Force F (N)" : v === "m" ? bn ? "ভর m (kg)" : "Mass m (kg)" : bn ? "ত্বরণ a (m/s²)" : "Accel a (m/s²)"
									}, v))]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-500",
												children: bn ? "বল F (নিউটন N)" : "Force F (N)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "any",
												disabled: newtonSolveFor === "F",
												value: phyForce,
												onChange: (e) => setPhyForce(e.target.value),
												className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums disabled:opacity-50"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-500",
												children: bn ? "ভর m (কেজি kg)" : "Mass m (kg)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "any",
												disabled: newtonSolveFor === "m",
												value: phyMass,
												onChange: (e) => setPhyMass(e.target.value),
												className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums disabled:opacity-50"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-500",
												children: bn ? "ত্বরণ a (m/s²)" : "Acceleration a (m/s²)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "any",
												disabled: newtonSolveFor === "a",
												value: phyAccel,
												onChange: (e) => setPhyAccel(e.target.value),
												className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums disabled:opacity-50"
											})]
										})
									]
								})]
							}),
							physicsLaw === "work" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: bn ? "বল F (N)" : "Force F (N)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: workForce,
											onChange: (e) => setWorkForce(e.target.value),
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: bn ? "সরণ s (m)" : "Disp. s (m)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: workDist,
											onChange: (e) => setWorkDist(e.target.value),
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: bn ? "কোণ θ (°)" : "Angle θ (°)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: workTheta,
											onChange: (e) => setWorkTheta(e.target.value),
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: bn ? "ভর m (kg)" : "Mass m (kg)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: workMass,
											onChange: (e) => setWorkMass(e.target.value),
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: bn ? "বেগ v (m/s)" : "Speed v (m/s)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: workVel,
											onChange: (e) => setWorkVel(e.target.value),
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: bn ? "সময় t (s)" : "Time t (s)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: workTime,
											onChange: (e) => setWorkTime(e.target.value),
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
										})]
									})
								]
							}),
							physicsLaw === "kinematics" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: bn ? "আদিবেগ u (m/s)" : "Initial Velocity u (m/s)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: kinU,
											onChange: (e) => setKinU(e.target.value),
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: bn ? "ত্বরণ a (m/s²)" : "Acceleration a (m/s²)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: kinA,
											onChange: (e) => setKinA(e.target.value),
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: bn ? "সময় t (s)" : "Time t (s)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: kinT,
											onChange: (e) => setKinT(e.target.value),
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
										})]
									})
								]
							}),
							physicsLaw === "gravitation" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: bn ? "ভর m₁ (kg)" : "Mass m₁ (kg)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: gravM1,
											onChange: (e) => setGravM1(e.target.value),
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: bn ? "ভর m₂ (kg)" : "Mass m₂ (kg)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: gravM2,
											onChange: (e) => setGravM2(e.target.value),
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: bn ? "দূরত্ব r (m)" : "Distance r (m)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: gravR,
											onChange: (e) => setGravR(e.target.value),
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-500",
											children: bn ? "উচ্চতা h (km)" : "Altitude h (km)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											value: gravAltKm,
											onChange: (e) => setGravAltKm(e.target.value),
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
										})]
									})
								]
							}),
							physicsLaw === "ohms" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-500 font-medium",
										children: bn ? "নির্ণয় করতে চাই:" : "Solve for:"
									}), [
										"V",
										"I",
										"R"
									].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setOhmsSolveFor(v),
										className: `rounded-lg px-2.5 py-1 font-mono font-semibold transition-colors ${ohmsSolveFor === v ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-200/70 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
										children: v === "V" ? bn ? "বিভব V (Volt)" : "Voltage V" : v === "I" ? bn ? "প্রবাহ I (Amp)" : "Current I" : bn ? "রোধ R (Ohm)" : "Resistance R"
									}, v))]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-500",
												children: bn ? "বিভব পার্থক্য V (V)" : "Voltage V (V)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "any",
												disabled: ohmsSolveFor === "V",
												value: ohmsV,
												onChange: (e) => setOhmsV(e.target.value),
												className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums disabled:opacity-50"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-500",
												children: bn ? "তড়িৎ প্রবাহ I (A)" : "Current I (A)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "any",
												disabled: ohmsSolveFor === "I",
												value: ohmsI,
												onChange: (e) => setOhmsI(e.target.value),
												className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums disabled:opacity-50"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-500",
												children: bn ? "রোধ R (Ω)" : "Resistance R (Ω)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "any",
												disabled: ohmsSolveFor === "R",
												value: ohmsR,
												onChange: (e) => setOhmsR(e.target.value),
												className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums disabled:opacity-50"
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl bg-zinc-950 text-zinc-100 p-4 font-mono text-xs space-y-1.5 border border-zinc-800 tabular-nums",
								children: "error" in physicsResult ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-rose-400",
									children: physicsResult.error
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-emerald-400 font-bold text-sm",
										children: physicsResult.headline
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-zinc-300",
										children: physicsResult.step
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-zinc-400",
										children: physicsResult.extra
									})
								] })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-5 space-y-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "h-4 w-4 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-sm font-bold",
									children: bn ? "রসায়ন মোলার ভর, মোলারিটি ও টাইট্রেশন ক্যালকুলেটর" : "Chemistry Molar Mass, Concentration & Titration Calculator"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500 dark:text-zinc-400",
									children: bn ? "যেকোনো মৌল যোগ করে যৌগের আণবিক ভর (M), মোলারিটি (S) এবং টাইট্রেশন/লঘুকরণ (aV₁S₁ = bV₂S₂) নির্ণয় করুন।" : "Select elements from the 118-element table to compute Molar Mass, Molarity S, and Titration/Dilution concentrations."
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: PRESET_COMPOUNDS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setMoleculeParts(preset.parts),
									className: "rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1 font-mono text-[11px] font-semibold hover:border-emerald-500/60 transition-colors",
									children: preset.label
								}, preset.label))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:col-span-7 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-end gap-2 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex-1 min-w-[180px] space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: bn ? "মৌল নির্বাচন করুন (১–১১৮)" : "Select Chemical Element (1–118)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													value: pickerZ,
													onChange: (e) => setPickerZ(Number(e.target.value)),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs",
													children: PERIODIC_ELEMENTS.map((el) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
														value: el.z,
														children: [
															el.z,
															". ",
															el.symbol,
															" — ",
															el.name,
															" (",
															el.mass,
															" g/mol)"
														]
													}, el.z))
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "w-20 space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: bn ? "পরমাণু" : "Atoms"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: 1,
													max: 99,
													value: pickerCount,
													onChange: (e) => setPickerCount(e.target.value),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: addAtomToMolecule,
												className: "inline-flex items-center gap-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 font-semibold text-white whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), bn ? "যোগ করুন" : "Add Element"]
											}),
											moleculeParts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setMoleculeParts([]),
												className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-zinc-500 hover:text-rose-500",
												children: bn ? "মুছুন" : "Clear"
											})
										]
									}),
									moleculeSummary.detailed.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 p-4 text-center text-xs text-zinc-500",
										children: bn ? "উপর থেকে মৌল বা প্রিসেট যৌগ নির্বাচন করে মোলার ভর হিসাব শুরু করুন।" : "Add elements above or click a preset compound to calculate Molar Mass."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 divide-y divide-zinc-200 dark:divide-zinc-800 text-xs",
										children: moleculeSummary.detailed.map((item) => {
											const pct = moleculeSummary.molarMass > 0 ? item.subtotal / moleculeSummary.molarMass * 100 : 0;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-2 px-3 py-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono font-bold text-violet-600 dark:text-violet-400 w-7",
														children: item.el.symbol
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "truncate text-zinc-700 dark:text-zinc-300",
														children: [
															item.el.name,
															" (",
															item.el.mass,
															" u)"
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 font-mono tabular-nums",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": "Decrease atom count",
															onClick: () => setMoleculeParts((prev) => prev.map((p) => p.z === item.z ? {
																...p,
																count: p.count - 1
															} : p).filter((p) => p.count > 0)),
															className: "h-6 w-6 rounded-md border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-900",
															children: "-"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "w-6 text-center font-bold",
															children: item.count
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": "Increase atom count",
															onClick: () => setMoleculeParts((prev) => prev.map((p) => p.z === item.z ? {
																...p,
																count: Math.min(99, p.count + 1)
															} : p)),
															className: "h-6 w-6 rounded-md border border-zinc-200 dark:border-zinc-800 flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-900",
															children: "+"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-zinc-500 w-24 text-right",
															children: [
																item.subtotal.toFixed(2),
																" (",
																pct.toFixed(1),
																"%)"
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-label": `Remove ${item.el.symbol}`,
															onClick: () => setMoleculeParts((prev) => prev.filter((p) => p.z !== item.z)),
															className: "text-zinc-400 hover:text-rose-500",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
														})
													]
												})]
											}, item.z);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-500",
												children: bn ? "দ্রবের ভর w (গ্রাম g)" : "Solute Mass w (g)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "any",
												value: chemSampleMassG,
												onChange: (e) => setChemSampleMassG(e.target.value),
												className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-zinc-500",
												children: bn ? "দ্রবণের আয়তন V (mL)" : "Solution Volume V (mL)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "any",
												value: chemVolMl,
												onChange: (e) => setChemVolMl(e.target.value),
												className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono tabular-nums"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-zinc-950 text-zinc-100 p-4 font-mono text-xs space-y-1 border border-zinc-800 tabular-nums",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-emerald-400 font-bold text-sm",
													children: [
														moleculeSummary.formulaStr,
														" · M = ",
														moleculeSummary.molarMass.toFixed(3),
														" g/mol"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: moleculeSummary.molarity <= 0,
													onClick: () => setTitS1(moleculeSummary.molarity.toFixed(4)),
													className: "rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-40 px-2.5 py-1 font-sans text-[11px] font-semibold text-white",
													children: bn ? "S₁ হিসেবে ব্যবহার করুন" : "Use S as S₁"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-cyan-300",
												children: [bn ? "মোলার ঘনমাত্রা S = 1000w / (MV) = " : "Molarity S = 1000w / (MV) = ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [moleculeSummary.molarity.toFixed(4), " M"] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-zinc-400",
												children: [
													bn ? "মোল সংখ্যা n = " : "Moles n = ",
													moleculeSummary.moles.toFixed(4),
													" mol · ppm ≈ ",
													moleculeSummary.ppm.toFixed(1),
													" mg/L"
												]
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:col-span-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-display text-xs font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400",
											children: bn ? "টাইট্রেশন ও লঘুকরণ (aV₁S₁ = bV₂S₂)" : "Titration & Dilution (aV₁S₁ = bV₂S₂)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-500",
											children: bn ? "প্রশমন অনুপাত (a, b) এবং জানা মান বসিয়ে অজানা ঘনমাত্রা বা আয়তন বের করুন।" : "Enter stoichiometric ratio (a, b) and known quantities; pure dilution uses a = 1, b = 1."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1.5 text-xs",
										children: [
											"S2",
											"V2",
											"S1",
											"V1"
										].map((target) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setTitrationSolveFor(target),
											className: `rounded-lg px-2.5 py-1 font-mono font-semibold ${titrationSolveFor === target ? "bg-violet-600 text-white" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300"}`,
											children: bn ? `নির্ণয়: ${target}` : `Solve ${target}`
										}, target))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2.5 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: bn ? "সহগ a (বিকারক ১)" : "Coeff a (Solution 1)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													step: "any",
													value: titA,
													onChange: (e) => setTitA(e.target.value),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: bn ? "সহগ b (বিকারক ২)" : "Coeff b (Solution 2)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													step: "any",
													value: titB,
													onChange: (e) => setTitB(e.target.value),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: bn ? "মোলারিটি S₁ (M)" : "Molarity S₁ (M)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													step: "any",
													disabled: titrationSolveFor === "S1",
													value: titS1,
													onChange: (e) => setTitS1(e.target.value),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums disabled:opacity-50"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: bn ? "আয়তন V₁ (mL)" : "Volume V₁ (mL)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													step: "any",
													disabled: titrationSolveFor === "V1",
													value: titV1,
													onChange: (e) => setTitV1(e.target.value),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums disabled:opacity-50"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: bn ? "মোলারিটি S₂ (M)" : "Molarity S₂ (M)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													step: "any",
													disabled: titrationSolveFor === "S2",
													value: titS2,
													onChange: (e) => setTitS2(e.target.value),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums disabled:opacity-50"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: bn ? "আয়তন V₂ (mL)" : "Volume V₂ (mL)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													step: "any",
													disabled: titrationSolveFor === "V2",
													value: titV2,
													onChange: (e) => setTitV2(e.target.value),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums disabled:opacity-50"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl bg-zinc-950 text-zinc-100 p-3.5 font-mono text-xs space-y-1 border border-zinc-800 tabular-nums",
										children: "error" in titrationResult ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-rose-400",
											children: titrationResult.error
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-emerald-400 font-bold text-sm",
												children: titrationResult.headline
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-zinc-300 break-all",
												children: titrationResult.step
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-zinc-400",
												children: titrationResult.extra
											})
										] })
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 lg:grid-cols-2 gap-6 items-start",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-bold",
										children: bn ? "উচ্চতর গণিত: দ্বিঘাত সমীকরণ সমাধান (ax² + bx + c = 0)" : "Higher Math: Quadratic Solver (ax² + bx + c = 0)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-2.5 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: "a"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													value: quadA,
													onChange: (e) => setQuadA(e.target.value),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: "b"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													value: quadB,
													onChange: (e) => setQuadB(e.target.value),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: "c"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													value: quadC,
													onChange: (e) => setQuadC(e.target.value),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl bg-zinc-950 text-zinc-100 p-4 font-mono text-xs space-y-1.5 border border-zinc-800 tabular-nums",
										children: quadSolution.valid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-emerald-400 font-bold text-sm",
												children: quadSolution.rootsText
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-zinc-400",
												children: [
													bn ? "মুলের প্রকৃতি:" : "Nature:",
													" ",
													quadSolution.nature,
													" ·",
													" ",
													bn ? "নিশ্চায়ক" : "Discriminant",
													" Δ = ",
													quadSolution.disc
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-zinc-400",
												children: [
													bn ? "শীর্ষ:" : "Vertex:",
													" ",
													quadSolution.vertex,
													" · α+β = ",
													quadSolution.sumRoots,
													" · αβ =",
													" ",
													quadSolution.prodRoots
												]
											})
										] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-rose-400",
											children: quadSolution.message
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-bold",
										children: bn ? "ম্যাট্রিক্স ও ক্রেমারের নিয়ম (a₁x + b₁y = c₁, a₂x + b₂y = c₂)" : "Matrix & Cramer's Rule (a₁x + b₁y = c₁, a₂x + b₂y = c₂)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-2 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												"aria-label": "a1",
												value: sysA1,
												onChange: (e) => setSysA1(e.target.value),
												placeholder: "a1",
												className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												"aria-label": "b1",
												value: sysB1,
												onChange: (e) => setSysB1(e.target.value),
												placeholder: "b1",
												className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												"aria-label": "c1",
												value: sysC1,
												onChange: (e) => setSysC1(e.target.value),
												placeholder: "c1",
												className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												"aria-label": "a2",
												value: sysA2,
												onChange: (e) => setSysA2(e.target.value),
												placeholder: "a2",
												className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												"aria-label": "b2",
												value: sysB2,
												onChange: (e) => setSysB2(e.target.value),
												placeholder: "b2",
												className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												"aria-label": "c2",
												value: sysC2,
												onChange: (e) => setSysC2(e.target.value),
												placeholder: "c2",
												className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-zinc-950 text-zinc-100 p-4 font-mono text-xs space-y-1.5 border border-zinc-800 tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-violet-400 font-bold text-sm",
											children: "x" in linearSolution ? `x = ${linearSolution.x},   y = ${linearSolution.y}` : linearSolution.status
										}), "D" in linearSolution && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-zinc-400",
											children: [
												"D = ",
												linearSolution.D,
												" · Dx = ",
												linearSolution.Dx,
												" · Dy = ",
												linearSolution.Dy
											]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-bold",
										children: bn ? "পদার্থবিজ্ঞান প্রাসের গতি ল্যাব" : "Physics Projectile Motion Lab (প্রাসের গতি)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-2.5 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: bn ? "বেগ v₀ (m/s)" : "v₀ (m/s)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													value: projV0,
													onChange: (e) => setProjV0(e.target.value),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: bn ? "কোণ θ (°)" : "Angle θ (°)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: 1,
													max: 89,
													value: projAngle,
													onChange: (e) => setProjAngle(e.target.value),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: "g (m/s²)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													step: "0.1",
													value: projG,
													onChange: (e) => setProjG(e.target.value),
													className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-2 font-mono text-xs tabular-nums",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-zinc-950 p-3 border border-zinc-800",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-[10px] text-zinc-400",
													children: bn ? "বিচরণকাল T" : "Time of Flight T"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-cyan-400 text-sm",
													children: [projectileSolution.T, " s"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-zinc-950 p-3 border border-zinc-800",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-[10px] text-zinc-400",
													children: bn ? "সর্বাধিক উচ্চতা H" : "Max Height H"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-amber-400 text-sm",
													children: [projectileSolution.H, " m"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-zinc-950 p-3 border border-zinc-800",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-[10px] text-zinc-400",
													children: bn ? "অনুভূমিক পাল্লা R" : "Range R"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-emerald-400 text-sm",
													children: [projectileSolution.R, " m"]
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] font-mono text-zinc-500 tabular-nums",
										children: [
											bn ? "আদি উপাংশ:" : "Initial components:",
											" v_x = ",
											projectileSolution.vx,
											" m/s · v_y0 =",
											" ",
											projectileSolution.vy0,
											" m/s"
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-sm font-bold",
											children: bn ? "রসায়ন: আদর্শ গ্যাস চাপ (PV = nRT)" : "Chemistry: Ideal Gas Pressure (PV = nRT)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-3 gap-2 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-zinc-500",
														children: bn ? "মোল (n)" : "Moles (n)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														value: gasN,
														onChange: (e) => setGasN(e.target.value),
														className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-zinc-500",
														children: bn ? "তাপমাত্রা (K)" : "Temp (K)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														value: gasT,
														onChange: (e) => setGasT(e.target.value),
														className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-zinc-500",
														children: bn ? "আয়তন (L)" : "Volume (L)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														value: gasV,
														onChange: (e) => setGasV(e.target.value),
														className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "rounded-xl bg-zinc-950 text-cyan-300 font-mono text-xs px-3.5 py-2.5 border border-zinc-800 tabular-nums",
											children: [
												bn ? "চাপ P = " : "Pressure P = ",
												((Number.parseFloat(gasN) || 0) * .0821 * (Number.parseFloat(gasT) || 0) / Math.max(1e-4, Number.parseFloat(gasV) || 1)).toFixed(4),
												" ",
												"atm"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-sm font-bold",
											children: bn ? "ব্যবসায় শিক্ষা: সমচ্ছেদ বিন্দু (BEP)" : "Commerce: Break-Even Point (BEP)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-3 gap-2 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-zinc-500",
														children: bn ? "স্থির ব্যয়" : "Fixed Cost"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														value: bepFixed,
														onChange: (e) => setBepFixed(e.target.value),
														className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-zinc-500",
														children: bn ? "বিক্রয়মূল্য" : "Price / Unit"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														value: bepPrice,
														onChange: (e) => setBepPrice(e.target.value),
														className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-zinc-500",
														children: bn ? "পরিবর্তনশীল ব্যয়" : "Variable Cost"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														value: bepVarCost,
														onChange: (e) => setBepVarCost(e.target.value),
														className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
													})]
												})
											]
										}),
										(() => {
											const fc = Number.parseFloat(bepFixed) || 0;
											const sp = Number.parseFloat(bepPrice) || 0;
											const cm = sp - (Number.parseFloat(bepVarCost) || 0);
											if (cm <= 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "rounded-xl bg-zinc-950 text-rose-400 font-mono text-xs px-3.5 py-2.5 border border-zinc-800",
												children: bn ? "এককপ্রতি বিক্রয়মূল্য অবশ্যই পরিবর্তনশীল ব্যয়ের চেয়ে বেশি হতে হবে।" : "Price must exceed Variable Cost per unit."
											});
											const units = Math.ceil(fc / cm);
											const sales = units * sp;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "rounded-xl bg-zinc-950 text-emerald-300 font-mono text-xs px-3.5 py-2.5 border border-zinc-800 tabular-nums",
												children: [
													"BEP = ",
													units.toLocaleString(),
													" ",
													bn ? "একক" : "units",
													" (",
													sales.toLocaleString(),
													" BDT) · CM =",
													" ",
													cm,
													" BDT/",
													bn ? "একক" : "unit"
												]
											});
										})()
									]
								})]
							})
						]
					})
				]
			}),
			activeTab === "syllabus" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-5",
				children: (() => {
					const visibleChapters = HSC_SYLLABUS_CHAPTERS.filter((ch) => syllabusStream === "All" || ch.stream === syllabusStream);
					const doneCount = visibleChapters.filter((ch) => completedChapters.has(ch.id)).length;
					const pct = visibleChapters.length > 0 ? Math.round(doneCount / visibleChapters.length * 100) : 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 flex flex-wrap items-center justify-between gap-4 bg-zinc-50/70 dark:bg-zinc-900/40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-bold",
									children: bn ? "NCTB HSC অধ্যায় প্রস্তুতি ট্র্যাকার" : "NCTB HSC Chapter Readiness Tracker"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500",
									children: bn ? "সম্পন্ন অধ্যায়ে টিক চিহ্ন দিন এবং সরাসরি ক্লাউড SQL-এ ৩০ মিনিটের রিভিশন সেশন লগ করুন।" : "Check off mastered chapters to measure board prep and log 30-minute study sessions directly to Cloud SQL."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-[200px] space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs font-mono tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-500",
										children: bn ? "সম্পন্ন" : "Completed"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-emerald-600 dark:text-emerald-400",
										children: [
											doneCount,
											"/",
											visibleChapters.length,
											" (",
											pct,
											"%)"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-emerald-500 transition-transform duration-200 origin-left",
										style: { transform: `scaleX(${pct / 100})` }
									})
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: STREAM_FILTERS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSyllabusStream(s),
									className: `rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${syllabusStream === s ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400"}`,
									children: translateStreamLabel(s, lang)
								}, s))
							}), syllabusLogMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium text-emerald-600 dark:text-emerald-400",
								children: syllabusLogMsg
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-3",
							children: visibleChapters.map((ch) => {
								const checked = completedChapters.has(ch.id);
								const chT = translateSyllabusChapter(ch, lang);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `rounded-2xl border p-4 flex items-center justify-between gap-3 transition-colors ${checked ? "border-emerald-500/40 bg-emerald-500/5" : "border-zinc-200 dark:border-zinc-800"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-start gap-3 cursor-pointer min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked,
											onChange: () => toggleSyllabusChapter(ch.id),
											className: "mt-1 h-4 w-4 rounded accent-emerald-600 shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] font-medium text-violet-600 dark:text-violet-400",
													children: [
														chT.subject,
														" · ",
														chT.weightage
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `text-xs font-semibold ${checked ? "line-through opacity-70" : "text-zinc-900 dark:text-zinc-100"}`,
													children: chT.chapter
												}),
												chT.explanation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400",
													children: chT.explanation
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void logSyllabusRevision(chT.subject, chT.chapter),
										className: "shrink-0 rounded-lg border border-zinc-200 dark:border-zinc-700 px-2.5 py-1 text-[11px] font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap",
										children: bn ? "+৩০মি লগ" : "+30m Log"
									})]
								}, ch.id);
							})
						})
					] });
				})()
			}),
			activeTab === "periodic" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 min-w-[220px] max-w-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: elementQuery,
								onChange: (e) => setElementQuery(e.target.value),
								placeholder: bn ? "মৌলের নাম, প্রতীক (Fe) বা সংখ্যা বলুন বা লিখুন..." : "Search or speak element name, symbol (Fe), or Z...",
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 pl-9 pr-20 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1",
								children: [elementQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setElementQuery(""),
									"aria-label": bn ? "মুছুন" : "Clear",
									className: "flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceSearchButton, {
									appLang: lang,
									onTranscript: (txt) => setElementQuery(txt)
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3 rounded-2xl border border-violet-500/40 bg-violet-500/10 px-4 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "h-11 w-11 rounded-xl bg-violet-600 text-white flex flex-col items-center justify-center font-mono",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] leading-none",
								children: selectedElement.z
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-base font-bold leading-tight",
								children: selectedElement.symbol
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display font-bold text-sm",
								children: [
									selectedElement.name,
									" (",
									selectedElement.symbol,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[11px] text-zinc-600 dark:text-zinc-300 tabular-nums",
								children: bn ? `ভর: ${selectedElement.mass} u · গ্রুপ ${selectedElement.group} · বিন্যাস: ${selectedElement.config}` : `Mass: ${selectedElement.mass} u · Group ${selectedElement.group} · Config: ${selectedElement.config}`
							})]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto pb-2",
					children: elementQuery.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2",
						children: filteredElements.map((el) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedElement(el),
							className: `rounded-xl border p-2.5 text-left transition-transform hover:scale-[1.02] ${CATEGORY_COLORS[el.category]} ${selectedElement.z === el.z ? "ring-2 ring-violet-500" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[10px] font-mono tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: el.z }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: el.mass })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-base font-bold mt-0.5",
									children: el.symbol
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] truncate",
									children: el.name
								})
							]
						}, el.z))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-w-[820px] grid grid-cols-18 gap-1",
						children: PERIODIC_ELEMENTS.map((el) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedElement(el),
							style: {
								gridColumnStart: el.group,
								gridRowStart: el.period
							},
							className: `rounded-lg border p-1 text-left transition-transform hover:scale-105 ${CATEGORY_COLORS[el.category]} ${selectedElement.z === el.z ? "ring-2 ring-violet-500" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[9px] font-mono leading-none opacity-80",
									children: el.z
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-display text-xs font-bold leading-tight",
									children: el.symbol
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[8px] truncate opacity-80",
									children: el.name
								})
							]
						}, el.z))
					})
				})]
			}),
			activeTab === "gpa" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-bold",
								children: bn ? "বাংলাদেশ HSC অফিশিয়াল GPA ক্যালকুলেটর" : "Bangladesh HSC Official GPA Calculator"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 dark:text-zinc-400",
							children: bn ? "NCTB-এর ৪র্থ বিষয়ের বোনাস নিয়ম অনুসরণ করে: ৪র্থ বিষয়ে ২.০০-এর অতিরিক্ত পয়েন্ট মূল GPA-তে যুক্ত হয় (সর্বোচ্চ ৫.০০)।" : "Follows NCTB 4th-subject bonus rule: excess points above GP 2.00 in your 4th (optional) subject boost your total GPA (max 5.00)."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs",
							children: [[
								{
									label: bn ? "বাংলা (১ম ও ২য় গড়)" : "Bangla (1st & 2nd Avg)",
									val: compBangla,
									set: setCompBangla
								},
								{
									label: bn ? "ইংরেজি (১ম ও ২য় গড়)" : "English (1st & 2nd Avg)",
									val: compEnglish,
									set: setCompEnglish
								},
								{
									label: bn ? "তথ্য ও যোগাযোগ প্রযুক্তি (ICT)" : "ICT (Compulsory)",
									val: compIct,
									set: setCompIct
								},
								{
									label: bn ? "বিভাগীয় বিষয় ১ (পদার্থ / হিসাববিজ্ঞান / ইতিহাস)" : "Group Subject 1 (e.g. Physics / Acc / Hist)",
									val: grpSub1,
									set: setGrpSub1
								},
								{
									label: bn ? "বিভাগীয় বিষয় ২ (রসায়ন / ফিন্যান্স / অর্থনীতি)" : "Group Subject 2 (e.g. Chemistry / Fin / Econ)",
									val: grpSub2,
									set: setGrpSub2
								},
								{
									label: bn ? "বিভাগীয় বিষয় ৩ (উচ্চতর গণিত / জীববিজ্ঞান / ব্যবস্থাপনা)" : "Group Subject 3 (e.g. Math / Bio / Mgmt)",
									val: grpSub3,
									set: setGrpSub3
								},
								{
									label: bn ? "৪র্থ / ঐচ্ছিক বিষয়" : "4th / Optional Subject",
									val: fourthSub,
									set: setFourthSub
								}
							].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1 block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-zinc-700 dark:text-zinc-300",
									children: row.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: row.val,
									onChange: (e) => row.set(Number(e.target.value)),
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs",
									children: gradeOptions.map((gp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: gp.gp,
										children: gp.label
									}, gp.label))
								})]
							}, row.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1 block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-zinc-700 dark:text-zinc-300",
									children: bn ? "আপনার SSC GPA (ভর্তি স্কোরের জন্য)" : "Your SSC GPA (for Admission Estimate)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									step: "0.01",
									min: "1",
									max: "5",
									value: sscGpa,
									onChange: (e) => setSscGpa(e.target.value),
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-mono tabular-nums"
								})]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center py-4 rounded-2xl bg-zinc-950 text-white border border-zinc-800",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] uppercase tracking-wider text-zinc-400",
								children: bn ? "সম্ভাব্য HSC GPA" : "Projected HSC GPA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-4xl font-extrabold text-violet-400 mt-1 tabular-nums",
								children: gpaResult.hasFail ? "0.00 (F)" : gpaResult.gpa
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-emerald-400 mt-1 font-medium",
								children: gpaResult.hasFail ? bn ? "এক বা একাধিক আবশ্যিক/বিভাগীয় বিষয়ে অকৃতকার্য" : "Failed in one or more compulsory/group subjects" : gpaResult.golden ? bn ? "গোল্ডেন A+ (সকল মূল ও বিভাগীয় বিষয়ে ৫.০০)" : "Golden A+ (5.00 in every compulsory & group subject)" : bn ? `৪র্থ বিষয় বোনাস যুক্ত হয়েছে: +${gpaResult.fourthBonus} পয়েন্ট` : `4th Subject Bonus Added: +${gpaResult.fourthBonus} pts`
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 text-xs tabular-nums",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-500",
									children: bn ? "মেডিকেল GPA স্কোর (SSC×১৫ + HSC×২৫ / ২০০)" : "Medical GPA Score (SSC×15 + HSC×25 / 200)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono font-bold text-emerald-600 dark:text-emerald-400",
									children: [gpaResult.medicalMerit, " / 200"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-500",
									children: bn ? "ঢাবি (DU) GPA স্কোর (SSC×১০ + HSC×১৫)" : "DU Written + MCQ GPA Weight (SSC×10 + HSC×15)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono font-bold text-violet-600 dark:text-violet-400",
									children: [gpaResult.duMerit, " / 125"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500 leading-relaxed pt-1",
								children: bn ? "দ্রষ্টব্য: BUET, CKRUET, ঢাবি ক/খ/গ, GST এবং মেডিকেলের আবেদনের ন্যূনতম যোগ্যতা প্রতিবছর ভর্তি সার্কুলার অনুযায়ী নির্ধারিত হয়।" : "Note: University eligibility thresholds (BUET, CKRUET, DU Ka/Kha/Ga, GST, Medical) are set annually by admission circulars; keep SSC + HSC total ≥ 8.0–9.0 with strong Physics/Chemistry/Math/Biology/English GP."
							})
						]
					})]
				})]
			}),
			activeTab === "converters" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold",
							children: bn ? "ICT অধ্যায় ৩: সংখ্যা পদ্ধতি ও ২-এর পরিপূরক" : "ICT Ch 3: Number System & 2's Complement"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-zinc-500",
								children: bn ? "দশমিক পূর্ণসংখ্যা লিখুন (ঋণাত্মক সংখ্যাও সমর্থিত)" : "Enter Decimal Integer (supports negative values)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								value: decInput,
								onChange: (e) => setDecInput(e.target.value),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-sm tabular-nums"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5 text-xs font-mono tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-zinc-950 text-zinc-100 p-3 border border-zinc-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] text-zinc-400",
										children: bn ? "বাইনারি (ভিত্তি ২)" : "Binary (Base 2)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "break-all font-bold text-cyan-300",
										children: parsedDec === null ? "—" : (parsedDec < 0 ? "-" : "") + Math.abs(parsedDec).toString(2)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-zinc-950 text-zinc-100 p-3 border border-zinc-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] text-zinc-400",
										children: bn ? "অক্টাল (ভিত্তি ৮)" : "Octal (Base 8)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-amber-300",
										children: parsedDec === null ? "—" : (parsedDec < 0 ? "-" : "") + Math.abs(parsedDec).toString(8)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-zinc-950 text-zinc-100 p-3 border border-zinc-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] text-zinc-400",
										children: bn ? "হেক্সাডেসিমেল (ভিত্তি ১৬)" : "Hexadecimal (Base 16)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-violet-300",
										children: parsedDec === null ? "—" : (parsedDec < 0 ? "-" : "") + Math.abs(parsedDec).toString(16).toUpperCase()
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-zinc-950 text-zinc-100 p-3 border border-zinc-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] text-zinc-400",
										children: bn ? "৮-বিট ২-এর পরিপূরক" : "8-Bit 2's Complement"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-emerald-300",
										children: twosComplement8Bit
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-xs font-bold uppercase tracking-wide text-zinc-500",
									children: bn ? "ডিজিটাল লজিক গেট সিমুলেটর" : "Digital Logic Gate Simulator"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setGateA((v) => !v),
										className: `rounded-lg px-3 py-1 font-mono text-xs font-bold ${gateA ? "bg-emerald-600 text-white" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
										children: ["A = ", gateA ? 1 : 0]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setGateB((v) => !v),
										className: `rounded-lg px-3 py-1 font-mono text-xs font-bold ${gateB ? "bg-emerald-600 text-white" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
										children: ["B = ", gateB ? 1 : 0]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 sm:grid-cols-6 gap-2 text-center font-mono text-xs tabular-nums",
								children: [
									{
										name: "AND",
										val: gateA && gateB
									},
									{
										name: "OR",
										val: gateA || gateB
									},
									{
										name: "NAND",
										val: !(gateA && gateB)
									},
									{
										name: "NOR",
										val: !(gateA || gateB)
									},
									{
										name: "XOR",
										val: gateA !== gateB
									},
									{
										name: "XNOR",
										val: gateA === gateB
									}
								].map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `rounded-xl border p-2 ${g.val ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-500"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px]",
										children: g.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-bold",
										children: g.val ? 1 : 0
									})]
								}, g.name))
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold",
							children: bn ? "বৈজ্ঞানিক SI একক ও তাপমাত্রা কনভার্টার" : "Scientific SI Unit & Temperature Converter"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: Object.keys(UNIT_CONVERSIONS).map((dim) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									const keys = Object.keys(UNIT_CONVERSIONS[dim].units);
									setUnitDim(dim);
									setUnitFrom(keys[0]);
									setUnitTo(keys[1] || keys[0]);
								},
								className: `rounded-lg px-3 py-1.5 text-xs font-semibold ${unitDim === dim ? "bg-violet-600 text-white" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300"}`,
								children: bn ? UNIT_CONVERSIONS[dim].labelBn : UNIT_CONVERSIONS[dim].labelEn
							}, dim))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-500",
										children: bn ? "মান" : "Value"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										value: unitAmount,
										onChange: (e) => setUnitAmount(e.target.value),
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono tabular-nums"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-500",
										children: bn ? "হতে" : "From"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: unitFrom,
										onChange: (e) => setUnitFrom(e.target.value),
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2",
										children: Object.entries(UNIT_CONVERSIONS[unitDim].units).map(([k, u]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: k,
											children: u.label
										}, k))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-500",
										children: bn ? "থেকে / এককে" : "To"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: unitTo,
										onChange: (e) => setUnitTo(e.target.value),
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2",
										children: Object.entries(UNIT_CONVERSIONS[unitDim].units).map(([k, u]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: k,
											children: u.label
										}, k))
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-zinc-950 text-white p-3.5 font-mono text-sm border border-zinc-800 tabular-nums",
							children: [
								unitAmount || "0",
								" ",
								unitFrom,
								" = ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-violet-400",
									children: unitConvertedValue
								}),
								" ",
								unitTo
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-zinc-700 dark:text-zinc-300",
									children: bn ? "তাপমাত্রা (°C)" : "Temperature (°C)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									value: tempC,
									onChange: (e) => setTempC(e.target.value),
									className: "w-32 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono tabular-nums"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between font-mono text-zinc-500 tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									bn ? "কেলভিন:" : "Kelvin:",
									" ",
									((Number.parseFloat(tempC) || 0) + 273.15).toFixed(2),
									" K"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									bn ? "ফারেনহাইট:" : "Fahrenheit:",
									" ",
									((Number.parseFloat(tempC) || 0) * 9 / 5 + 32).toFixed(2),
									" °F"
								] })]
							})]
						})
					]
				})]
			}),
			activeTab === "mock" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-8 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex flex-wrap items-center justify-between gap-3 bg-zinc-50/70 dark:bg-zinc-900/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 flex-wrap",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: mockSubject,
									onChange: (e) => setMockSubject(e.target.value),
									disabled: mockRunning,
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-medium",
									children: mockSubjectsList.map((subj) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: subj,
										children: subj === "All" ? bn ? "সকল HSC বিষয় (মিশ্র)" : "All HSC Subjects (Mixed)" : bn ? mockSubjectBnMap.get(subj) || subj : subj
									}, subj))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: mockCount,
									onChange: (e) => setMockCount(Number(e.target.value) === 15 ? 15 : 10),
									disabled: mockRunning,
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-medium font-mono",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 10,
										children: bn ? "১০টি MCQ" : "10 MCQs"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 15,
										children: bn ? "১৫টি MCQ" : "15 MCQs"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: startMockTest,
									className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap",
									children: [mockQuestions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), mockQuestions.length > 0 ? bn ? "নতুন মক সেট" : "New Mock Set" : bn ? "টাইমড মক শুরু করুন" : "Start Timed Mock"]
								})
							]
						}), mockQuestions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 font-mono text-xs tabular-nums",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: mockSecondsLeft <= 30 && mockRunning ? "text-rose-500 font-bold" : "text-zinc-500",
								children: [
									bn ? "সময়:" : "Time:",
									" ",
									Math.floor(mockSecondsLeft / 60),
									":",
									String(mockSecondsLeft % 60).padStart(2, "0")
								]
							}), mockRunning && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void finishMockTest(),
								className: "rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 font-sans font-semibold text-white",
								children: bn ? "উত্তর জমা দিন" : "Submit Answers"
							})]
						})]
					}), mockQuestions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-8 w-8 mx-auto text-violet-500" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-sm font-bold",
								children: bn ? "HSC বোর্ড MCQ অনুশীলনের জন্য প্রস্তুত" : "Ready for HSC Board MCQ Practice"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-500 max-w-md mx-auto",
								children: bn ? "উপরে বিষয় নির্বাচন করে টাইমড মক টেস্ট শুরু করুন। আপনার স্কোর ও নির্ভুলতা স্থায়ীভাবে ক্লাউড SQL-এ সংরক্ষিত হবে।" : "Choose a subject above and start a timed mock test. Your score and accuracy are permanently saved to Cloud SQL PostgreSQL analytics."
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [mockSubmitted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-sm font-bold text-emerald-700 dark:text-emerald-300 tabular-nums",
								children: [
									bn ? "ফলাফল:" : "Result:",
									" ",
									mockQuestions.reduce((acc, q) => acc + (mockAnswers[q.id] === q.correctIndex ? 1 : 0), 0),
									" ",
									"/ ",
									mockQuestions.length,
									" ",
									bn ? "সঠিক" : "Correct",
									" (",
									Math.round(mockQuestions.reduce((acc, q) => acc + (mockAnswers[q.id] === q.correctIndex ? 1 : 0), 0) / mockQuestions.length * 100),
									"%)"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-600 dark:text-zinc-300",
								children: savingExam ? bn ? "ক্লাউড SQL-এ ফলাফল সংরক্ষণ করা হচ্ছে..." : "Saving attempt to Cloud SQL..." : sqlConfigured ? bn ? "ফলাফল আপনার ক্লাউড SQL পরীক্ষার ইতিহাসে সংরক্ষিত হয়েছে।" : "Attempt synced to your Cloud SQL Exam History." : bn ? "লোকাল প্রিভিউ সম্পন্ন।" : "Local preview completed."
							})] })
						}), mockQuestions.map((q, idx) => {
							const chosen = mockAnswers[q.id];
							const qb = translateMcqQuestion(q, lang);
							const options = qb.options;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold leading-relaxed",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-violet-600 dark:text-violet-400 mr-1.5",
												children: bn ? `প্রশ্ন ${idx + 1}.` : `Q${idx + 1}.`
											}), qb.question]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "shrink-0 text-[10px] font-mono text-zinc-500",
											children: qb.subject
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
										children: options.map((opt, optIdx) => {
											const isSelected = chosen === optIdx;
											const isCorrect = q.correctIndex === optIdx;
											let cls = "border-zinc-200 dark:border-zinc-800 hover:border-violet-500/60 text-zinc-700 dark:text-zinc-300";
											if (mockSubmitted) {
												if (isCorrect) cls = "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold";
												else if (isSelected) cls = "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300";
											} else if (isSelected) cls = "border-violet-600 bg-violet-600 text-white font-semibold";
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: mockSubmitted,
												onClick: () => setMockAnswers((prev) => ({
													...prev,
													[q.id]: optIdx
												})),
												className: `flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-colors ${cls}`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }),
													mockSubmitted && isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 shrink-0" }),
													mockSubmitted && isSelected && !isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5 shrink-0" })
												]
											}, `${q.id}-${optIdx}`);
										})
									}),
									mockSubmitted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 rounded-xl p-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: bn ? "ব্যাখ্যা:" : "Explanation:" }),
												" ",
												qb.explanation
											]
										}), chosen !== q.correctIndex && (() => {
											const links = findRelatedFormulas({
												subject: q.subject,
												question: `${q.question} ${qb.question}`,
												explanation: `${q.explanation} ${qb.explanation}`,
												limit: 2
											});
											if (links.length === 0) return null;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-1.5 pt-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400",
													children: bn ? "সংশ্লিষ্ট সূত্র দেখুন:" : "Review Formula:"
												}), links.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														setActiveTab("formulas");
														setStreamFilter("All");
														setSubjectFilter("All");
														setSavedOnly(false);
														setSemanticMatches(null);
														setQueryText(f.title);
													},
													className: "inline-flex items-center gap-1 rounded-lg border border-violet-500/35 bg-violet-500/10 hover:bg-violet-500/20 px-2.5 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300 transition-colors cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate max-w-[200px]",
														children: bn && f.banglaTitle ? f.banglaTitle : f.title
													})]
												}, f.id))]
											});
										})()]
									})
								]
							}, q.id);
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "lg:col-span-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold",
							children: bn ? "ক্লাউড SQL পরীক্ষার ইতিহাস" : "Cloud SQL Exam History"
						})]
					}), examHistory.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "p-6 text-center text-xs text-zinc-500",
						children: bn ? "আপনার পরীক্ষার নির্ভুলতা দেখতে একটি মক টেস্ট সম্পন্ন করুন।" : "Complete a mock test to track your HSC exam accuracy here."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-zinc-200 dark:divide-zinc-800 max-h-96 overflow-y-auto",
						children: examHistory.map((attempt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 flex items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold truncate",
									children: attempt.subject
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-500 font-mono tabular-nums",
									children: [
										attempt.correctCount,
										"/",
										attempt.totalQuestions,
										" · ",
										attempt.durationSec,
										"s"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `font-mono font-bold px-2 py-0.5 rounded-lg tabular-nums ${attempt.scorePercent >= 80 ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-violet-500/15 text-violet-600 dark:text-violet-400"}`,
								children: [attempt.scorePercent, "%"]
							})]
						}, attempt.id))
					})]
				})]
			})
		]
	});
}
export { FormulaVaultView };
