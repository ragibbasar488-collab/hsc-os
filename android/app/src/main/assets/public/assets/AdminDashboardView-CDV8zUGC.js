import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { At as KeyRound, B as Search, Bn as BookOpen, Cn as CircleCheck, F as ShieldCheck, G as RefreshCw, I as ShieldAlert, J as Plus, Kn as Ban, Mn as Camera, N as Shield, Rt as Globe, S as Trash2, Sn as CirclePause, Vt as Gauge, _ as UserCheck, b as TriangleAlert, bt as Lock, kn as Check, ln as Cpu, m as UserX, nn as EyeOff, nr as require_react, qn as BadgeCheck, qt as Fingerprint, r as X, rn as ExternalLink, t as Zap, tn as Eye, tr as Activity, xn as CircleQuestionMark } from "./vendor-icons-CWXogtao.js";
import { C as isPrivateNoIndexRoute, S as getAllPublicSeoRoutes, b as CANONICAL_ORIGIN, w as matchPublicSeoRoute } from "./index-C354wRhh.js";
import { S as formatRelativeTime, adminCreateInvite, adminDeleteInvite, adminDeleteUser, adminModerateDelete, adminResolveReport, adminUpdateGenderVerification, adminUpdateUser, createCurriculumModule, deleteCurriculumModule, fetchAdminDashboardData, logAdminAction, subscribeToCurriculumModules } from "./store-BKbQSNTh.js";
import { r as fetchAuthenticatedFileUrl } from "./media-N37ZP69A.js";
import { a as resolveApiUrl } from "./runtimeOrigin-CH949Rt2.js";
import { t as require_jsx_runtime } from "./vendor-react-z6YE1BKX.js";
import { a as subscribePerfSnapshot, n as getPerfSnapshot, o as timedFetch, t as clearPerfMetrics } from "./perfDiagnostics-Bf71KH0J.js";
import { S as isPermanentAdminAccount, b as Avatar, x as AdminVerifiedBadge } from "./AuthenticatedApp-G8CYgsgp.js";
// src/components/AdminCurriculumCmsPanel.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var STREAMS = [
	"Science",
	"Arts / Humanities",
	"Commerce / Business Studies",
	"Common"
];
function AdminCurriculumCmsPanel({ currentUser }) {
	const [modules, setModules] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [streamFilter, setStreamFilter] = (0, import_react.useState)("All");
	const [title, setTitle] = (0, import_react.useState)("");
	const [subject, setSubject] = (0, import_react.useState)("Physics 1st Paper");
	const [stream, setStream] = (0, import_react.useState)("Science");
	const [moduleType, setModuleType] = (0, import_react.useState)("note");
	const [summary, setSummary] = (0, import_react.useState)("");
	const [content, setContent] = (0, import_react.useState)("");
	const [mcqQuestion, setMcqQuestion] = (0, import_react.useState)("");
	const [optA, setOptA] = (0, import_react.useState)("");
	const [optB, setOptB] = (0, import_react.useState)("");
	const [optC, setOptC] = (0, import_react.useState)("");
	const [optD, setOptD] = (0, import_react.useState)("");
	const [correctIndex, setCorrectIndex] = (0, import_react.useState)(0);
	const [mcqExplanation, setMcqExplanation] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setLoading(true);
		const unsub = subscribeToCurriculumModules((list) => {
			setModules(list);
			setLoading(false);
		}, (err) => {
			setError(err.message || "Could not load curriculum modules.");
			setLoading(false);
		});
		return () => unsub();
	}, []);
	const handlePublish = async (e) => {
		e.preventDefault();
		setError("");
		setNotice("");
		setSaving(true);
		try {
			const options = [
				optA,
				optB,
				optC,
				optD
			].map((s) => s.trim()).filter(Boolean);
			await createCurriculumModule(currentUser, {
				title,
				subject,
				stream,
				moduleType,
				summary,
				content,
				mcqQuestion: moduleType === "mcq_practice" ? mcqQuestion : void 0,
				mcqOptions: moduleType === "mcq_practice" ? options : void 0,
				mcqCorrectIndex: moduleType === "mcq_practice" ? correctIndex : void 0,
				mcqExplanation: moduleType === "mcq_practice" ? mcqExplanation : void 0
			});
			setTitle("");
			setSummary("");
			setContent("");
			setMcqQuestion("");
			setOptA("");
			setOptB("");
			setOptC("");
			setOptD("");
			setCorrectIndex(0);
			setMcqExplanation("");
			setNotice("Curriculum module published to Academic Hub for students.");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to publish module.");
		} finally {
			setSaving(false);
		}
	};
	const handleDelete = async (id) => {
		setError("");
		setNotice("");
		try {
			await deleteCurriculumModule(id);
			setNotice("Curriculum module removed.");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to remove module.");
		}
	};
	const visibleModules = streamFilter === "All" ? modules : modules.filter((m) => m.stream === streamFilter || m.stream === "Common");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50",
					children: "HSC Curriculum & Practice Content CMS"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
					children: "Publish Admin Curated Study Notes and Practice MCQs for Science, Arts/Humanities, and Business Studies students."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-lg border border-amber-300/70 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1 text-[11px] font-medium text-amber-800 dark:text-amber-300",
					children: "Displayed with “Admin Curated” label"
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300",
				children: error
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 px-3.5 py-2.5 text-xs text-emerald-700 dark:text-emerald-300",
				children: notice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handlePublish,
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 sm:p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1",
								children: "HSC Stream / Track"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: stream,
								onChange: (e) => setStream(e.target.value),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
								children: STREAMS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s,
									children: s
								}, s))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1",
								children: "Subject"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: subject,
								onChange: (e) => setSubject(e.target.value),
								maxLength: 80,
								required: true,
								placeholder: "e.g. Physics 1st Paper / Accounting / Economics",
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1",
								children: "Module Type"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: moduleType,
								onChange: (e) => setModuleType(e.target.value),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "note",
									children: "Admin Curated Study Note"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "mcq_practice",
									children: "Admin Practice MCQ"
								})]
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1",
							children: "Module Title"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: title,
							onChange: (e) => setTitle(e.target.value),
							maxLength: 180,
							required: true,
							placeholder: "e.g. Vector Calculus Quick Revision & Key Derivations",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1",
							children: "Short Summary (Optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: summary,
							onChange: (e) => setSummary(e.target.value),
							maxLength: 320,
							placeholder: "1-line summary shown in Academic Hub",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1",
						children: "Study Content / Key Points"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 4,
						value: content,
						onChange: (e) => setContent(e.target.value),
						maxLength: 6e3,
						required: true,
						placeholder: "Write accurate chapter notes, formulas, or exam writing steps (Bangla or English)...",
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
					})] }),
					moduleType === "mcq_practice" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-violet-200 dark:border-violet-900/50 bg-white dark:bg-zinc-950/60 p-3.5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-semibold text-violet-700 dark:text-violet-300 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Practice MCQ Details" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: mcqQuestion,
								onChange: (e) => setMcqQuestion(e.target.value),
								maxLength: 400,
								required: true,
								placeholder: "Enter MCQ question stem...",
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: optA,
										onChange: (e) => setOptA(e.target.value),
										maxLength: 180,
										required: true,
										placeholder: "Option A",
										className: "rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: optB,
										onChange: (e) => setOptB(e.target.value),
										maxLength: 180,
										required: true,
										placeholder: "Option B",
										className: "rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: optC,
										onChange: (e) => setOptC(e.target.value),
										maxLength: 180,
										placeholder: "Option C (optional)",
										className: "rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: optD,
										onChange: (e) => setOptD(e.target.value),
										maxLength: 180,
										placeholder: "Option D (optional)",
										className: "rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-medium text-zinc-500 mb-1",
									children: "Correct Option"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: correctIndex,
									onChange: (e) => setCorrectIndex(Number(e.target.value)),
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 0,
											children: "Option A"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 1,
											children: "Option B"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 2,
											children: "Option C"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: 3,
											children: "Option D"
										})
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-medium text-zinc-500 mb-1",
									children: "Solution Explanation"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: mcqExplanation,
									onChange: (e) => setMcqExplanation(e.target.value),
									maxLength: 600,
									placeholder: "Why this answer is correct...",
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
								})] })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: saving,
							className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saving ? "Publishing..." : "Publish to Academic Hub" })]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
						className: "font-display text-sm font-bold flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Published Curriculum Modules (",
							visibleModules.length,
							")"
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: ["All", ...STREAMS].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStreamFilter(item),
							className: `rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${streamFilter === item ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
							children: item
						}, item))
					})]
				}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 py-6 text-center",
					children: "Loading curriculum modules..."
				}) : visibleModules.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 py-8 text-center rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800",
					children: "No Admin curriculum modules published for this track yet. Use the form above to add study notes or practice MCQs."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: visibleModules.map((mod) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-4 flex flex-col justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex items-center rounded-md bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:text-violet-300",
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
									children: mod.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-600 dark:text-zinc-400 line-clamp-3 whitespace-pre-wrap",
									children: mod.content
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[11px] text-zinc-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								mod.author_name,
								" · ",
								formatRelativeTime(mod.created_at)
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleDelete(mod.id),
								"aria-label": `Delete ${mod.title}`,
								className: "inline-flex items-center gap-1 rounded-lg px-2 py-1 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Delete" })]
							})]
						})]
					}, mod.id))
				})]
			})
		]
	});
}
// src/components/AdminDiagnosticsPanel.tsx
function AdminDiagnosticsPanel() {
	const [snapshot, setSnapshot] = (0, import_react.useState)(() => getPerfSnapshot());
	const [probing, setProbing] = (0, import_react.useState)(false);
	const [probeResult, setProbeResult] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setSnapshot(getPerfSnapshot());
		const unsub = subscribePerfSnapshot(() => {
			setSnapshot(getPerfSnapshot());
		});
		const timer = window.setInterval(() => {
			setSnapshot(getPerfSnapshot());
		}, 3e3);
		return () => {
			unsub();
			window.clearInterval(timer);
		};
	}, []);
	const handleRunHealthProbe = async () => {
		setProbing(true);
		const start = typeof performance !== "undefined" ? performance.now() : Date.now();
		try {
			const res = await timedFetch("/api/health", { cache: "no-store" });
			const elapsed = Math.round((typeof performance !== "undefined" ? performance.now() : Date.now()) - start);
			const data = await res.json().catch(() => ({}));
			setProbeResult({
				ok: res.ok && Boolean(data.ok),
				ms: elapsed,
				sqlConfigured: data.sqlConfigured,
				message: res.ok ? `/api/health responded HTTP ${res.status} in ${elapsed} ms` : `/api/health returned HTTP ${res.status}`
			});
		} catch (err) {
			const elapsed = Math.round((typeof performance !== "undefined" ? performance.now() : Date.now()) - start);
			setProbeResult({
				ok: false,
				ms: elapsed,
				message: err instanceof Error ? err.message : "Health probe failed"
			});
		} finally {
			setProbing(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "h-4 w-4 text-violet-600 dark:text-violet-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Performance Diagnostics ('Furious' Mode Monitor)" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
					children: "Live API response latencies, React view mount durations, and runtime bottleneck telemetry."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: probing,
						onClick: () => void handleRunHealthProbe(),
						className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${probing ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: probing ? "Probing..." : "Probe /api/health" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							clearPerfMetrics();
							setProbeResult(null);
						},
						className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap shrink-0 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset Metrics" })]
					})]
				})]
			}),
			probeResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `rounded-xl border px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2 ${probeResult.ok ? "border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200" : "border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium tabular-nums",
					children: probeResult.message
				}), typeof probeResult.sqlConfigured === "boolean" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[11px] opacity-85",
					children: ["PostgreSQL / SQL Repo: ", probeResult.sqlConfigured ? "Configured" : "Firestore-Primary"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-3.5 w-3.5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Avg API Latency" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50 mt-1",
								children: [
									snapshot.avgLatencyMs,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-normal text-zinc-500",
										children: "ms"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-zinc-500 mt-1 tabular-nums",
								children: [
									"p95: ",
									snapshot.p95LatencyMs,
									" ms · ",
									snapshot.totalRequests,
									" calls"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-3.5 w-3.5 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Avg View Mount" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50 mt-1",
								children: [
									snapshot.avgMountMs,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-normal text-zinc-500",
										children: "ms"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-zinc-500 mt-1 tabular-nums",
								children: ["Hydration: ", snapshot.hydrationMs !== null ? `${snapshot.hydrationMs} ms` : "—"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-medium text-zinc-500 dark:text-zinc-400",
								children: "Slow Calls (>800ms)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `font-mono text-2xl font-bold tabular-nums mt-1 ${snapshot.slowCount > 0 ? "text-amber-600 dark:text-amber-400" : "text-emerald-600 dark:text-emerald-400"}`,
								children: snapshot.slowCount
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-zinc-500 mt-1 tabular-nums",
								children: [
									"Error rate: ",
									snapshot.errorRatePct,
									"%"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "h-3.5 w-3.5 text-sky-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Client Runtime" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-lg font-bold tabular-nums text-zinc-950 dark:text-zinc-50 mt-1",
								children: [
									snapshot.environment.domNodeCount,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-normal text-zinc-500",
										children: "DOM"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-zinc-500 mt-1 tabular-nums",
								children: [
									"Net: ",
									snapshot.environment.effectiveType,
									snapshot.environment.jsHeapUsedMb !== null ? ` · Heap ${snapshot.environment.jsHeapUsedMb} MB` : ""
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display text-sm font-bold",
							children: "API Endpoint Latency Breakdown"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: "Sorted slowest average latency first to highlight bottlenecks"
						})]
					}), snapshot.endpoints.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "p-6 text-center text-xs text-zinc-500",
						children: "No API telemetry recorded in this session yet. Click “Probe /api/health” or use AI Studio / Board Results / Chat uploads."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto max-h-80 overflow-y-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-zinc-200 dark:border-zinc-800 text-zinc-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-3 font-medium",
										children: "Endpoint"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2 font-medium text-right",
										children: "Calls"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2 font-medium text-right",
										children: "Avg"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2 font-medium text-right",
										children: "p95"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-3 font-medium text-right",
										children: "Status"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-zinc-100 dark:divide-zinc-900",
								children: snapshot.endpoints.map((ep) => {
									const isSlow = ep.avgMs > 800;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2 px-3 font-mono text-[11px] text-zinc-800 dark:text-zinc-200 max-w-[200px] truncate",
												title: ep.endpoint,
												children: ep.endpoint
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2 px-2 text-right font-mono tabular-nums text-zinc-600 dark:text-zinc-400",
												children: ep.count
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2 px-2 text-right font-mono tabular-nums",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${isSlow ? "bg-amber-500/15 text-amber-700 dark:text-amber-300" : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"}`,
													children: [ep.avgMs, " ms"]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2 px-2 text-right font-mono tabular-nums text-zinc-600 dark:text-zinc-400",
												children: [ep.p95Ms, " ms"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2 px-3 text-right font-mono tabular-nums",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: ep.errorCount > 0 ? "text-rose-600 dark:text-rose-400 font-semibold" : "text-zinc-500",
													children: [ep.lastStatus || "ERR", ep.errorCount > 0 ? ` (${ep.errorCount} err)` : ""]
												})
											})
										]
									}, ep.endpoint);
								})
							})]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display text-sm font-bold",
							children: "Component & View Mount Durations"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500",
							children: "Measures lazy chunk switch + first animation frame paint"
						})]
					}), snapshot.mounts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "p-6 text-center text-xs text-zinc-500",
						children: "Switch between Study Feed, Academic Hub, Formula Vault, and AI Studio to record view mount speeds."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto max-h-80 overflow-y-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-zinc-200 dark:border-zinc-800 text-zinc-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-3 font-medium",
										children: "View"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2 font-medium text-right",
										children: "Mounts"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2 font-medium text-right",
										children: "Avg"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-2 font-medium text-right",
										children: "Max"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 px-3 font-medium text-right",
										children: "Last"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-zinc-100 dark:divide-zinc-900",
								children: snapshot.mounts.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2 px-3 font-mono text-[11px] font-semibold text-zinc-800 dark:text-zinc-200",
											children: m.view
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2 px-2 text-right font-mono tabular-nums text-zinc-500",
											children: m.mounts
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2 px-2 text-right font-mono tabular-nums",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${m.avgMs > 250 ? "bg-amber-500/15 text-amber-700 dark:text-amber-300" : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"}`,
												children: [m.avgMs, " ms"]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-2 px-2 text-right font-mono tabular-nums text-zinc-600 dark:text-zinc-400",
											children: [m.maxMs, " ms"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-2 px-3 text-right font-mono tabular-nums text-zinc-500",
											children: [m.lastMs, " ms"]
										})
									]
								}, m.view))
							})]
						})
					})]
				})]
			})
		]
	});
}
// src/components/AdminDashboardView.tsx
function AdminDashboardView({ currentUser, onNavigateTab }) {
	const [subTab, setSubTab] = (0, import_react.useState)("members");
	const [modCategory, setModCategory] = (0, import_react.useState)("posts");
	const [modSearch, setModSearch] = (0, import_react.useState)("");
	const [userSearch, setUserSearch] = (0, import_react.useState)("");
	const [userFilter, setUserFilter] = (0, import_react.useState)("all");
	const [overrideGenderLock, setOverrideGenderLock] = (0, import_react.useState)(() => {
		try {
			return window.localStorage.getItem("hsc_admin_gender_override") === "1";
		} catch {
			return false;
		}
	});
	const [modRoomFilter, setModRoomFilter] = (0, import_react.useState)("all");
	const [stats, setStats] = (0, import_react.useState)(null);
	const [users, setUsers] = (0, import_react.useState)([]);
	const [invites, setInvites] = (0, import_react.useState)([]);
	const [reports, setReports] = (0, import_react.useState)([]);
	const [moderation, setModeration] = (0, import_react.useState)({
		posts: [],
		comments: [],
		messages: []
	});
	const [auditLogs, setAuditLogs] = (0, import_react.useState)([]);
	const [auditFilter, setAuditFilter] = (0, import_react.useState)("all");
	const [seoSearch, setSeoSearch] = (0, import_react.useState)("");
	const [seoTestPath, setSeoTestPath] = (0, import_react.useState)("/hsc/physics/1st-paper");
	const [seoCheckBusy, setSeoCheckBusy] = (0, import_react.useState)(false);
	const [seoCheckReport, setSeoCheckReport] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [feedback, setFeedback] = (0, import_react.useState)("");
	const [newCode, setNewCode] = (0, import_react.useState)("");
	const [newLabel, setNewLabel] = (0, import_react.useState)("HSC Student Invite");
	const [newMaxUses, setNewMaxUses] = (0, import_react.useState)(50);
	const [statusModal, setStatusModal] = (0, import_react.useState)(null);
	const [statusReason, setStatusReason] = (0, import_react.useState)("");
	const [confirmDeleteUserId, setConfirmDeleteUserId] = (0, import_react.useState)(null);
	const [auditUser, setAuditUser] = (0, import_react.useState)(null);
	const [auditNote, setAuditNote] = (0, import_react.useState)("");
	const [auditSelfieUrl, setAuditSelfieUrl] = (0, import_react.useState)("");
	const [auditSelfieLoading, setAuditSelfieLoading] = (0, import_react.useState)(false);
	const [auditSelfieError, setAuditSelfieError] = (0, import_react.useState)("");
	const [auditSaving, setAuditSaving] = (0, import_react.useState)(false);
	const seoRouteAudit = (0, import_react.useMemo)(() => {
		return getAllPublicSeoRoutes().map((entry) => {
			const path = entry.loc.startsWith("https://hsc-os.ai.studio") ? entry.loc.slice(24) || "/" : "/";
			const resolved = matchPublicSeoRoute(path);
			const title = resolved?.title || "";
			const description = resolved?.description || "";
			const titleOk = title.length >= 24 && title.length <= 78;
			const descOk = description.length >= 70 && description.length <= 165;
			return {
				path,
				loc: entry.loc,
				priority: entry.priority,
				changefreq: entry.changefreq,
				kind: resolved?.kind || "home",
				title,
				titleBn: resolved?.titleBn || "",
				description,
				titleOk,
				descOk
			};
		});
	}, []);
	const privateExcludedSample = (0, import_react.useMemo)(() => [
		"/admin",
		"/dashboard",
		"/messages",
		"/profile",
		"/directory",
		"/monetize",
		"/login",
		"/signup",
		"/api/health"
	], []);
	const handleRunLiveSeoCheck = (0, import_react.useCallback)(async () => {
		setSeoCheckBusy(true);
		try {
			const [sitemapRes, robotsRes] = await Promise.all([fetch(resolveApiUrl("/sitemap.xml"), { cache: "no-store" }), fetch(resolveApiUrl("/robots.txt"), { cache: "no-store" })]);
			const sitemapXml = sitemapRes.ok ? await sitemapRes.text() : "";
			const robotsTxt = robotsRes.ok ? await robotsRes.text() : "";
			const locMatches = sitemapXml.match(/<loc>[^<]+<\/loc>/g) || [];
			const hasPrivateLeak = /\/(admin|dashboard|messages|profile|directory|monetize|login|signup|api\/)/.test(sitemapXml);
			const hasRunAppLeak = sitemapXml.includes(".run.app");
			setSeoCheckReport({
				checkedAt: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
				sitemapOk: sitemapRes.ok && sitemapXml.includes("<urlset"),
				sitemapCount: locMatches.length,
				sitemapClean: !hasPrivateLeak && !hasRunAppLeak && sitemapXml.includes("https://hsc-os.ai.studio"),
				robotsOk: robotsRes.ok,
				robotsAllowsHsc: robotsTxt.includes("Allow: /hsc/") || robotsTxt.includes("Allow: /"),
				robotsBlocksPrivate: robotsTxt.includes("Disallow: /admin") && robotsTxt.includes("Disallow: /messages") && robotsTxt.includes("Disallow: /api/")
			});
		} catch (err) {
			setSeoCheckReport({
				checkedAt: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
				sitemapOk: false,
				sitemapCount: 0,
				sitemapClean: false,
				robotsOk: false,
				robotsAllowsHsc: false,
				robotsBlocksPrivate: false,
				error: err instanceof Error ? err.message : "Live SEO endpoint check failed."
			});
		} finally {
			setSeoCheckBusy(false);
		}
	}, []);
	const loadAll = (0, import_react.useCallback)(async () => {
		setLoading(true);
		setError("");
		try {
			const bundle = await fetchAdminDashboardData();
			setStats(bundle.stats);
			setUsers(bundle.users);
			setInvites(bundle.invites);
			setReports(bundle.reports);
			setModeration(bundle.moderation);
			setAuditLogs(bundle.auditLogs);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to load admin console.");
		} finally {
			setLoading(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		loadAll();
	}, [loadAll]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		let objectUrlToRevoke = "";
		const selfiePath = auditUser?.verification_selfie_url || "";
		setAuditSelfieUrl("");
		setAuditSelfieError("");
		if (!auditUser || !selfiePath) {
			setAuditSelfieLoading(false);
			return;
		}
		setAuditSelfieLoading(true);
		fetchAuthenticatedFileUrl(selfiePath).then((blobUrl) => {
			if (cancelled) {
				URL.revokeObjectURL(blobUrl);
				return;
			}
			objectUrlToRevoke = blobUrl;
			setAuditSelfieUrl(blobUrl);
		}).catch((err) => {
			if (!cancelled) setAuditSelfieError(err instanceof Error ? err.message : "Could not load private verification selfie.");
		}).finally(() => {
			if (!cancelled) setAuditSelfieLoading(false);
		});
		return () => {
			cancelled = true;
			if (objectUrlToRevoke) URL.revokeObjectURL(objectUrlToRevoke);
		};
	}, [auditUser]);
	const handleToggleOverride = () => {
		const prev = overrideGenderLock;
		const next = !prev;
		setOverrideGenderLock(next);
		try {
			window.localStorage.setItem("hsc_admin_gender_override", next ? "1" : "0");
		} catch {}
		if (!next) setModRoomFilter("all");
		logAdminAction({
			actorId: currentUser.id,
			targetUserId: currentUser.id,
			actionType: "admin_gender_override",
			oldValue: prev ? "override_enabled" : "override_disabled",
			newValue: next ? "override_enabled" : "override_disabled",
			actorName: currentUser.full_name,
			actorEmail: currentUser.email,
			targetType: "gender_rooms",
			timestamp: (/* @__PURE__ */ new Date()).toISOString(),
			metadata: `Admin ${next ? "enabled" : "disabled"} gender-group override (Male-Only & Female-Only moderation ${next ? "unlocked" : "locked"}).`
		}).then((entry) => {
			if (entry) setAuditLogs((logs) => [entry, ...logs]);
		});
	};
	const openAuditModal = (target) => {
		setAuditUser(target);
		setAuditNote(target.verification_note || "");
		setError("");
	};
	const handleUpdateUser = async (userId, patch) => {
		setError("");
		setFeedback("");
		const targetUser = users.find((u) => u.id === userId);
		if (!targetUser) {
			setError("Member record could not be found.");
			return;
		}
		try {
			await adminUpdateUser(currentUser, targetUser, patch);
			await loadAll();
		} catch (err) {
			setError(err instanceof Error ? err.message : "User update failed.");
		}
	};
	const handleConfirmStatusModal = async (e) => {
		e.preventDefault();
		if (!statusModal) return;
		await handleUpdateUser(statusModal.userId, {
			status: statusModal.targetStatus,
			statusReason: statusReason.trim()
		});
		setFeedback(`${statusModal.userName} has been ${statusModal.targetStatus === "banned" ? "permanently banned" : "suspended"}.`);
		setStatusModal(null);
		setStatusReason("");
	};
	const handleDeleteUser = async (userId, fullName) => {
		setError("");
		setFeedback("");
		const targetUser = users.find((u) => u.id === userId);
		if (!targetUser) {
			setError("Member record could not be found.");
			return;
		}
		try {
			await adminDeleteUser(currentUser, targetUser);
			setConfirmDeleteUserId(null);
			setFeedback(`Deleted account for ${fullName} from HSC ULTIMATE OS.`);
			await loadAll();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to delete user.");
		}
	};
	const handleCreateInvite = async (e) => {
		e.preventDefault();
		setError("");
		try {
			await adminCreateInvite(currentUser, {
				code: newCode.trim(),
				label: newLabel.trim(),
				maxUses: newMaxUses
			});
			setNewCode("");
			setFeedback("Invitation code created and saved to cloud.");
			await loadAll();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to create invite code.");
		}
	};
	const handleDeleteInvite = async (id) => {
		setError("");
		try {
			await adminDeleteInvite(currentUser, id);
			await loadAll();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to delete invite code.");
		}
	};
	const handleReportAction = async (report, action) => {
		setError("");
		try {
			await adminResolveReport(currentUser, report, action);
			await loadAll();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to resolve report.");
		}
	};
	const handleModerateDelete = async (type, id, parentId) => {
		setError("");
		try {
			await adminModerateDelete(currentUser, type, id, parentId);
			await loadAll();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to remove item.");
		}
	};
	const handleGenderAuditDecision = async (targetUser, nextStatus) => {
		setAuditSaving(true);
		setError("");
		setFeedback("");
		try {
			const cleanNote = auditNote.trim() || (nextStatus === "flagged" ? "Live camera verification requested by Admin." : nextStatus === "verified" ? "Verified by Admin identity audit." : "");
			await adminUpdateGenderVerification(currentUser, targetUser, nextStatus, cleanNote);
			setFeedback(`${targetUser.full_name} identity status updated to ${nextStatus.toUpperCase()}.`);
			setAuditUser(null);
			setAuditNote("");
			await loadAll();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to update identity verification status.");
		} finally {
			setAuditSaving(false);
		}
	};
	const pendingUsers = users.filter((u) => u.status === "pending");
	const pendingSelfieUsers = users.filter((u) => !u.is_permanent_admin && (u.gender_verified_status === "pending" || u.gender_verified_status === "flagged") && Boolean(u.verification_selfie_url));
	const reviewQueueCount = users.filter((u) => u.gender_verified_status === "flagged" || u.gender_verified_status === "pending").length;
	const filteredUsers = users.filter((u) => {
		if (userFilter === "flagged_or_pending") {
			if (u.gender_verified_status !== "flagged" && u.gender_verified_status !== "pending") return false;
		} else if (userFilter === "female" && u.gender !== "female") return false;
		else if (userFilter === "male" && u.gender !== "male") return false;
		const q = userSearch.trim().toLowerCase();
		if (!q) return true;
		return u.full_name.toLowerCase().includes(q) || (u.google_display_name || "").toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || (u.hsc_batch || "").toLowerCase().includes(q) || (u.college_name || "").toLowerCase().includes(q) || u.status.toLowerCase().includes(q) || (u.gender_verified_status || "").toLowerCase().includes(q);
	});
	const qMod = modSearch.trim().toLowerCase();
	const filteredPosts = moderation.posts.filter((p) => !qMod || p.content.toLowerCase().includes(qMod) || p.author_name.toLowerCase().includes(qMod));
	const filteredComments = moderation.comments.filter((c) => !qMod || c.content.toLowerCase().includes(qMod) || c.author_name.toLowerCase().includes(qMod));
	const visibleModerationMessages = moderation.messages.filter((m) => {
		if (!overrideGenderLock) return m.room === "batch";
		if (modRoomFilter !== "all" && m.room !== modRoomFilter) return false;
		return true;
	});
	const filteredMessages = visibleModerationMessages.filter((m) => !qMod || m.content.toLowerCase().includes(qMod) || m.sender_name.toLowerCase().includes(qMod) || (m.attachment_name || "").toLowerCase().includes(qMod));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 sm:p-6 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-bold tracking-tight",
						children: "Platform Admin Console"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminVerifiedBadge, {
						variant: "pill",
						isPermanent: isPermanentAdminAccount(currentUser)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
					children: "Users & roles, content moderation panel, HSC Curriculum CMS, SEO audit, and Furious performance diagnostics."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleToggleOverride,
							className: `inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${overrideGenderLock ? "border-violet-500 bg-violet-600 text-white shadow-sm" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
							title: "Toggle Admin override to inspect and moderate Male-Only & Female-Only groups",
							children: [overrideGenderLock ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: overrideGenderLock ? "Group Override: ON" : "Group Override: OFF" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigateTab("notices"),
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900",
							children: "Notices"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigateTab("polls"),
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900",
							children: "Polls"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onNavigateTab("hub"),
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900",
							children: "Academic Hub"
						})
					]
				})]
			}),
			stats && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3",
				children: [
					{
						label: "Approved Students",
						value: stats.totalStudents
					},
					{
						label: "Active (24h)",
						value: stats.activeLast24h
					},
					{
						label: "Online Now",
						value: stats.onlineNow
					},
					{
						label: "Pending Queue",
						value: stats.pendingApprovals
					},
					{
						label: "Open Reports",
						value: stats.openReports
					},
					{
						label: "Total Posts",
						value: stats.totalPosts
					}
				].map((kpi) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-zinc-500 dark:text-zinc-400",
						children: kpi.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50 mt-1",
						children: kpi.value
					})]
				}, kpi.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-1.5 border-b border-zinc-200 dark:border-zinc-800 pb-3 overflow-x-auto",
				children: [
					{
						id: "members",
						label: `Users & Roles (${users.length})`
					},
					{
						id: "moderation",
						label: `Moderation Panel (${reports.filter((r) => r.status === "open").length})`
					},
					{
						id: "curriculum",
						label: "Content CMS"
					},
					{
						id: "access",
						label: "Invite Codes"
					},
					{
						id: "audit",
						label: "Audit Logs"
					},
					{
						id: "seo",
						label: `SEO & Search Console (${seoRouteAudit.length})`
					},
					{
						id: "diagnostics",
						label: "Diagnostics"
					}
				].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSubTab(tab.id),
					className: `rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${subTab === tab.id ? "bg-violet-600 text-white" : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
					children: tab.label
				}, tab.id))
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-xl px-3.5 py-2.5",
				children: error
			}),
			feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800/60 rounded-xl px-3.5 py-2.5",
				children: feedback
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-zinc-500 py-8 text-center",
				children: "Loading admin data..."
			}) : subTab === "members" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					pendingUsers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-violet-500/40 bg-violet-50/40 dark:bg-violet-950/15 p-4 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-sm font-bold text-violet-700 dark:text-violet-300",
							children: [
								"Pending Student Approvals (",
								pendingUsers.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-zinc-200 dark:divide-zinc-800",
							children: pendingUsers.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-3 flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold",
									children: u.full_name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-zinc-500",
									children: [
										u.email,
										u.hsc_batch ? ` · ${u.hsc_batch}` : "",
										u.college_name ? ` · ${u.college_name}` : "",
										" · Requested",
										" ",
										formatRelativeTime(u.created_at)
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleUpdateUser(u.id, { status: "approved" }),
										className: "inline-flex items-center gap-1 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), "Approve"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleUpdateUser(u.id, { status: "rejected" }),
										className: "inline-flex items-center gap-1 rounded-xl border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "h-3.5 w-3.5" }), "Reject"]
									})]
								})]
							}, u.id))
						})]
					}),
					pendingSelfieUsers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-amber-500/40 bg-amber-50/50 dark:bg-amber-950/15 p-4 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-sm font-bold text-amber-800 dark:text-amber-300 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Live Photo Verification Queue (",
									pendingSelfieUsers.length,
									")"
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-zinc-600 dark:text-zinc-400",
								children: "Private selfies visible only to Admin"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-zinc-200 dark:divide-zinc-800",
							children: pendingSelfieUsers.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-2.5 flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate",
										children: [u.full_name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "ml-2 text-xs font-normal capitalize text-zinc-500",
											children: [
												"(",
												u.gender || "Unset",
												" · ",
												u.hsc_batch || "HSC",
												")"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-zinc-500 truncate",
										children: [u.email, u.verification_submitted_at ? ` · Selfie submitted ${formatRelativeTime(u.verification_submitted_at)}` : ""]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openAuditModal(u),
									className: "btn-press inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { className: "h-3.5 w-3.5" }), "Inspect Selfie & Decide"]
								})]
							}, u.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-sm font-bold",
									children: "Student & Admin Controls"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500",
									children: "Inspect Google Auth records, audit live selfie checks, and moderate student accounts."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative w-full sm:w-64",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3.5 w-3.5 text-zinc-400 absolute left-3 top-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: userSearch,
										onChange: (e) => setUserSearch(e.target.value),
										placeholder: "Search member, Google name, email...",
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-3 py-1.5 text-xs focus:border-violet-500 focus:outline-none"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [
									{
										id: "all",
										label: `All (${users.length})`
									},
									{
										id: "flagged_or_pending",
										label: `Identity Review (${reviewQueueCount})`
									},
									{
										id: "female",
										label: `Female (${users.filter((u) => u.gender === "female").length})`
									},
									{
										id: "male",
										label: `Male (${users.filter((u) => u.gender === "male").length})`
									}
								].map((pill) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setUserFilter(pill.id),
									className: `rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${userFilter === pill.id ? pill.id === "flagged_or_pending" && reviewQueueCount > 0 ? "bg-amber-600 text-white" : "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
									children: pill.label
								}, pill.id))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-4 font-medium",
											children: "Member"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 font-medium",
											children: "Batch, Gender & Audit"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 font-medium",
											children: "Role"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 font-medium",
											children: "Status"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-4 font-medium text-right",
											children: "Admin Actions"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-zinc-100 dark:divide-zinc-900",
									children: filteredUsers.map((u) => {
										const isLockedPermanent = Boolean(u.is_permanent_admin);
										const isSelf = u.id === currentUser.id;
										const vStatus = u.gender_verified_status || "unverified";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
															name: u.full_name,
															src: u.avatar_url,
															size: "xs"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "font-semibold text-zinc-950 dark:text-zinc-50 flex flex-wrap items-center gap-1.5",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: u.full_name }),
																vStatus === "verified" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "h-3.5 w-3.5 text-emerald-500 shrink-0" }),
																u.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminVerifiedBadge, {
																	variant: "compact",
																	isPermanent: isLockedPermanent
																})
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] text-zinc-500",
															children: [
																u.email,
																u.google_display_name && u.google_display_name !== u.full_name ? ` · Google: ${u.google_display_name}` : "",
																u.college_name ? ` · ${u.college_name}` : ""
															]
														})] })]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 text-zinc-600 dark:text-zinc-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
														u.hsc_batch || "—",
														u.gender ? ` · ${u.gender === "male" ? "Male" : "Female"}` : "",
														u.date_of_birth ? ` · DOB ${u.date_of_birth}` : ""
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mt-1",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${vStatus === "verified" ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : vStatus === "pending" ? "bg-amber-500/15 text-amber-700 dark:text-amber-300" : vStatus === "flagged" ? "bg-rose-500/15 text-rose-700 dark:text-rose-300" : "bg-zinc-200/70 dark:bg-zinc-800 text-zinc-500"}`,
															children: vStatus === "verified" ? "ID Verified" : vStatus === "pending" ? "Selfie Pending" : vStatus === "flagged" ? "Flagged" : "Unverified"
														})
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-medium capitalize",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: u.role === "admin" ? "text-violet-600 dark:text-violet-400" : "",
														children: u.role
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `capitalize font-medium ${u.status === "banned" ? "text-red-600 dark:text-red-400" : u.status === "suspended" ? "text-amber-600 dark:text-amber-400" : u.status === "approved" ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-500"}`,
														children: u.status
													}), u.status_reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10px] text-zinc-500 max-w-[160px] truncate",
														title: u.status_reason,
														children: u.status_reason
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-4 text-right whitespace-nowrap",
													children: isLockedPermanent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[11px] font-medium text-zinc-400 inline-flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3 w-3" }), "Protected Founder"]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "inline-flex flex-wrap items-center justify-end gap-1.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => openAuditModal(u),
																className: `inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium ${vStatus === "flagged" || vStatus === "pending" ? "border-amber-400 bg-amber-500/10 text-amber-700 dark:text-amber-300" : "border-zinc-200 dark:border-zinc-800 hover:border-violet-500"}`,
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { className: "h-3 w-3" }), "Audit ID"]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => handleUpdateUser(u.id, { role: u.role === "admin" ? "student" : "admin" }),
																disabled: isSelf && u.role === "admin",
																className: "inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px] font-medium hover:border-violet-500 disabled:opacity-40",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-3 w-3" }), u.role === "admin" ? "Demote" : "Make Admin"]
															}),
															u.status === "approved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																disabled: isSelf,
																onClick: () => setStatusModal({
																	userId: u.id,
																	userName: u.full_name,
																	targetStatus: "suspended"
																}),
																className: "inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px] font-medium text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30 disabled:opacity-40",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "h-3 w-3" }), "Suspend"]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																disabled: isSelf,
																onClick: () => setStatusModal({
																	userId: u.id,
																	userName: u.full_name,
																	targetStatus: "banned"
																}),
																className: "inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px] font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-40",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "h-3 w-3" }), "Ban"]
															})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => handleUpdateUser(u.id, {
																	status: "approved",
																	statusReason: ""
																}),
																className: "inline-flex items-center gap-1 rounded-lg bg-violet-600 px-2 py-1 text-[11px] font-medium text-white hover:bg-violet-500",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-3 w-3" }), "Activate"]
															}),
															!isSelf && (confirmDeleteUserId === u.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => handleDeleteUser(u.id, u.full_name),
																	className: "rounded-lg bg-red-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-red-500",
																	children: "Confirm Delete"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => setConfirmDeleteUserId(null),
																	className: "rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px]",
																	children: "Cancel"
																})]
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => setConfirmDeleteUserId(u.id),
																className: "inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px] font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30",
																"aria-label": `Delete ${u.full_name}`,
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" }), "Delete"]
															}))
														]
													})
												})
											]
										}, u.id);
									})
								})]
							})
						})]
					})
				]
			}) : subTab === "moderation" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold",
							children: "Student Reports Queue"
						})]
					}), reports.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "p-6 text-center text-xs text-zinc-500",
						children: "No reports filed yet."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-zinc-200 dark:divide-zinc-800",
						children: reports.map((rep) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 flex flex-wrap items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1 max-w-xl",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-xs text-zinc-500",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-semibold uppercase text-violet-600 dark:text-violet-400",
												children: [
													rep.target_type,
													" #",
													rep.target_id.slice(-6)
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rep.reason }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["By ", rep.reporter_name] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "tabular-nums",
												children: formatRelativeTime(rep.created_at)
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-zinc-900 dark:text-zinc-100",
										children: rep.target_preview
									}),
									rep.details && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-zinc-500",
										children: ["Note: ", rep.details]
									})
								]
							}), rep.status === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 shrink-0",
								children: [
									rep.target_type === "profile" && (() => {
										const matchedUser = users.find((u) => u.id === rep.target_id);
										return matchedUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => openAuditModal(matchedUser),
											className: "inline-flex items-center gap-1 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-500/20",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { className: "h-3.5 w-3.5" }), "Inspect ID"]
										}) : null;
									})(),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleReportAction(rep, "dismiss"),
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900",
										children: "Dismiss"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleReportAction(rep, "remove_content"),
										className: "rounded-xl bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500",
										children: rep.target_type === "profile" ? "Flag Fake ID" : "Remove Content"
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium text-zinc-500 capitalize",
								children: rep.status.replace("_", " ")
							})]
						}, rep.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-bold",
								children: "Live Content Moderation Panel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500",
								children: "Inspect, remove content, or suspend/ban offending authors across study posts, comments, and study chats."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 w-full sm:w-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleToggleOverride,
									className: `inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${overrideGenderLock ? "border-violet-500 bg-violet-600/15 text-violet-700 dark:text-violet-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
									children: [overrideGenderLock ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: overrideGenderLock ? "Gender Rooms Unlocked" : "Override to View Gender Rooms" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1 sm:w-56",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3.5 w-3.5 text-zinc-400 absolute left-3 top-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: modSearch,
										onChange: (e) => setModSearch(e.target.value),
										placeholder: "Filter by keyword or student...",
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-3 py-1.5 text-xs focus:border-violet-500 focus:outline-none"
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 bg-zinc-50/60 dark:bg-zinc-900/40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1.5 overflow-x-auto",
								children: [
									{
										id: "posts",
										label: `Posts (${moderation.posts.length})`
									},
									{
										id: "comments",
										label: `Comments (${moderation.comments.length})`
									},
									{
										id: "messages",
										label: `Study Chat (${visibleModerationMessages.length})`
									}
								].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setModCategory(cat.id),
									className: `rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${modCategory === cat.id ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"}`,
									children: cat.label
								}, cat.id))
							}), modCategory === "messages" && overrideGenderLock && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [
									{
										id: "all",
										label: "All Rooms"
									},
									{
										id: "batch",
										label: "Batch"
									},
									{
										id: "male_group",
										label: "Male Group"
									},
									{
										id: "female_group",
										label: "Female Group"
									}
								].map((rf) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setModRoomFilter(rf.id),
									className: `rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${modRoomFilter === rf.id ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800"}`,
									children: rf.label
								}, rf.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "divide-y divide-zinc-100 dark:divide-zinc-900 max-h-[32rem] overflow-y-auto",
							children: [
								modCategory === "posts" && (filteredPosts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "p-6 text-center text-xs text-zinc-500",
									children: "No matching posts."
								}) : filteredPosts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-zinc-500",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-zinc-900 dark:text-zinc-100",
													children: p.author_name
												}),
												" ·",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "tabular-nums",
													children: formatRelativeTime(p.created_at)
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-zinc-800 dark:text-zinc-200 mt-0.5 break-words",
											children: p.content || (p.voice_url ? "[Voice Note Post]" : "[Photo Post]")
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [!p.author_is_permanent && p.user_id !== currentUser.id && p.author_status === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setStatusModal({
												userId: p.user_id,
												userName: p.author_name,
												targetStatus: "suspended"
											}),
											className: "rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30",
											children: "Suspend Author"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleModerateDelete("post", p.id),
											className: "rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30",
											children: "Remove Post"
										})]
									})]
								}, p.id))),
								modCategory === "comments" && (filteredComments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "p-6 text-center text-xs text-zinc-500",
									children: "No matching comments."
								}) : filteredComments.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-zinc-500",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-zinc-900 dark:text-zinc-100",
													children: c.author_name
												}),
												" ·",
												" ",
												"Post #",
												c.post_id.slice(-6),
												" ·",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "tabular-nums",
													children: formatRelativeTime(c.created_at)
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-zinc-800 dark:text-zinc-200 mt-0.5 break-words",
											children: c.content
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleModerateDelete("comment", c.id, c.post_id),
										className: "rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 shrink-0",
										children: "Remove Comment"
									})]
								}, c.id))),
								modCategory === "messages" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [!overrideGenderLock && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-2.5 bg-amber-50/70 dark:bg-amber-950/20 text-[11px] text-amber-800 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Male-Only and Female-Only study chats are hidden by default. Enable Admin Override to view & moderate all gender groups." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleToggleOverride,
										className: "rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-amber-500",
										children: "Enable Override"
									})]
								}), filteredMessages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "p-6 text-center text-xs text-zinc-500",
									children: "No matching messages."
								}) : filteredMessages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-zinc-500 flex flex-wrap items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-zinc-900 dark:text-zinc-100",
													children: m.sender_name
												}),
												overrideGenderLock && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `rounded px-1.5 py-0.5 text-[10px] font-semibold ${m.room === "female_group" ? "bg-rose-500/15 text-rose-700 dark:text-rose-300" : m.room === "male_group" ? "bg-sky-500/15 text-sky-700 dark:text-sky-300" : "bg-zinc-200/80 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
													children: m.room === "female_group" ? "Female Group" : m.room === "male_group" ? "Male Group" : "Batch Room"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "tabular-nums",
													children: formatRelativeTime(m.created_at)
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-zinc-800 dark:text-zinc-200 truncate mt-0.5",
											children: m.content || (m.attachment_name ? `[File: ${m.attachment_name}]` : m.voice_url ? "[Voice Message]" : "[Image Attachment]")
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [!m.author_is_permanent && m.sender_id !== currentUser.id && m.sender_status === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setStatusModal({
												userId: m.sender_id,
												userName: m.sender_name,
												targetStatus: "banned"
											}),
											className: "rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30",
											children: "Ban Sender"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleModerateDelete("message", m.id, m.room),
											className: "rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30",
											children: "Delete"
										})]
									})]
								}, m.id))] })
							]
						})
					]
				})]
			}) : subTab === "access" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-bold",
								children: "Invitation Codes"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleCreateInvite,
							className: "grid grid-cols-1 sm:grid-cols-4 gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: newCode,
									onChange: (e) => setNewCode(e.target.value.toUpperCase()),
									placeholder: "Code (leave blank to auto)",
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-mono uppercase focus:border-violet-500 focus:outline-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: newLabel,
									onChange: (e) => setNewLabel(e.target.value),
									placeholder: "Label (e.g. HSC 2027 Invite)",
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									max: 1e3,
									value: newMaxUses,
									onChange: (e) => setNewMaxUses(Number(e.target.value)),
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-mono tabular-nums focus:border-violet-500 focus:outline-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), "Create Code"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-zinc-200 dark:border-zinc-800 text-zinc-500",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2 pr-3 font-medium",
											children: "Code"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2 pr-3 font-medium",
											children: "Label"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2 pr-3 font-medium text-right",
											children: "Uses"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2 font-medium text-right",
											children: "Action"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-zinc-100 dark:divide-zinc-900",
									children: invites.map((inv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2.5 pr-3 font-mono font-semibold text-violet-600 dark:text-violet-400",
											children: inv.code
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2.5 pr-3 text-zinc-700 dark:text-zinc-300",
											children: inv.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-2.5 pr-3 font-mono tabular-nums text-right",
											children: [
												inv.uses_count,
												" / ",
												inv.max_uses
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2.5 text-right",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleDeleteInvite(inv.id),
												className: "text-zinc-400 hover:text-red-500",
												"aria-label": `Delete invite ${inv.code}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5 inline" })
											})
										})
									] }, inv.id))
								})]
							})
						})
					]
				})
			}) : subTab === "audit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 bg-zinc-50/70 dark:bg-zinc-900/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-bold",
						children: "Security & Moderation Audit Logs"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-zinc-500",
						children: "Tracks gender selections/changes, Admin override toggles, identity verification audits, and moderation actions."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [
							{
								id: "all",
								label: `All (${auditLogs.length})`
							},
							{
								id: "gender_override",
								label: `Gender & Overrides (${auditLogs.filter((l) => l.action.includes("gender") || l.action.includes("override")).length})`
							},
							{
								id: "moderation",
								label: "Users & Moderation"
							}
						].map((pill) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setAuditFilter(pill.id),
							className: `rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${auditFilter === pill.id ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
							children: pill.label
						}, pill.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-4 font-medium",
									children: "Timestamp"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3 font-medium",
									children: "Actor"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3 font-medium",
									children: "User ID"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3 font-medium",
									children: "Action"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3 font-medium",
									children: "Previous → New"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-4 font-medium",
									children: "Notes"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-zinc-100 dark:divide-zinc-900 font-mono",
							children: auditLogs.filter((log) => {
								const isGenderOrOverride = log.action.includes("gender") || log.action.includes("override");
								if (auditFilter === "gender_override") return isGenderOrOverride;
								if (auditFilter === "moderation") return !isGenderOrOverride;
								return true;
							}).map((log) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 px-4 text-zinc-500 tabular-nums whitespace-nowrap",
										title: log.timestamp || log.created_at,
										children: formatRelativeTime(log.timestamp || log.created_at)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-2.5 px-3 text-zinc-800 dark:text-zinc-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: log.actor_name || "System" }), log.actor_id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-zinc-400 truncate max-w-[130px]",
											title: log.actor_id,
											children: log.actor_id
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 px-3 text-zinc-500 text-[11px]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-block truncate max-w-[130px]",
											title: log.user_id || log.target_id || "",
											children: log.user_id || log.target_id || "—"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 px-3 text-violet-600 dark:text-violet-400 font-medium whitespace-nowrap",
										children: log.action
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 px-3 whitespace-nowrap",
										children: log.previous_value || log.new_value ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 rounded-md bg-zinc-100 dark:bg-zinc-900 px-2 py-0.5 text-[11px]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-500",
													children: log.previous_value || "—"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-zinc-400",
													children: "→"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-emerald-600 dark:text-emerald-400",
													children: log.new_value || "—"
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-400",
											children: "—"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 px-4 text-zinc-600 dark:text-zinc-400 max-w-xs truncate",
										title: log.metadata,
										children: log.metadata || `${log.target_type}${log.target_id ? ` #${log.target_id}` : ""}`
									})
								]
							}, log.id))
						})]
					})
				})]
			}) : subTab === "seo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500 dark:text-zinc-400",
									children: "Indexable Public Routes"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50 mt-1",
									children: seoRouteAudit.length
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500 dark:text-zinc-400",
									children: "Title Length Audit"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400 mt-1",
									children: [
										seoRouteAudit.filter((r) => r.titleOk).length,
										"/",
										seoRouteAudit.length
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500 dark:text-zinc-400",
									children: "Meta Description Audit"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400 mt-1",
									children: [
										seoRouteAudit.filter((r) => r.descOk).length,
										"/",
										seoRouteAudit.length
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500 dark:text-zinc-400",
									children: "Private Noindex Guards"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-2xl font-bold tabular-nums text-violet-600 dark:text-violet-400 mt-1",
									children: [
										privateExcludedSample.filter((p) => isPrivateNoIndexRoute(p)).length,
										"/",
										privateExcludedSample.length
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 lg:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-sm font-bold",
											children: "Live Crawler & Sitemap Audit"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: seoCheckBusy,
										onClick: () => void handleRunLiveSeoCheck(),
										className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${seoCheckBusy ? "animate-spin" : ""}` }), seoCheckBusy ? "Checking..." : "Verify /sitemap.xml & /robots.txt Live"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500 dark:text-zinc-400",
									children: "Runs live HTTP verification against the active server endpoints to confirm XML sitemap count, canonical domain hygiene, and strict private-route exclusions."
								}),
								seoCheckReport ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-3 space-y-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-[11px] text-zinc-500",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Last Verified" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono",
												children: seoCheckReport.checkedAt
											})]
										}),
										seoCheckReport.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-rose-600 dark:text-rose-400",
											children: seoCheckReport.error
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: `h-3.5 w-3.5 shrink-0 ${seoCheckReport.sitemapOk ? "text-emerald-500" : "text-rose-500"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"/sitemap.xml (",
														seoCheckReport.sitemapCount,
														" URLs)"
													] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: `h-3.5 w-3.5 shrink-0 ${seoCheckReport.sitemapClean ? "text-emerald-500" : "text-rose-500"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: seoCheckReport.sitemapClean ? "Zero private/.run.app leaks" : "Sitemap hygiene warning" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: `h-3.5 w-3.5 shrink-0 ${seoCheckReport.robotsOk && seoCheckReport.robotsAllowsHsc ? "text-emerald-500" : "text-rose-500"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/robots.txt allows /hsc/*" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: `h-3.5 w-3.5 shrink-0 ${seoCheckReport.robotsBlocksPrivate ? "text-emerald-500" : "text-rose-500"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Private paths disallowed" })]
												})
											]
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 p-3 text-xs text-zinc-500",
									children: [
										"Click the verification button to inspect live server responses for",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono",
											children: "/sitemap.xml"
										}),
										" and",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono",
											children: "/robots.txt"
										}),
										"."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-semibold uppercase tracking-wider text-zinc-500",
											children: "Route Status & Indexability Simulator"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: seoTestPath,
												onChange: (e) => setSeoTestPath(e.target.value),
												placeholder: "/hsc/physics/1st-paper or /admin",
												className: "flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-mono focus:border-violet-500 focus:outline-none"
											})
										}),
										(() => {
											const raw = seoTestPath.trim() || "/";
											const normalized = raw.startsWith("/") ? raw : `/${raw}`;
											const isPriv = isPrivateNoIndexRoute(normalized);
											const matched = isPriv ? null : matchPublicSeoRoute(normalized);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-zinc-50 dark:bg-zinc-900/60 px-3 py-2 text-xs space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-zinc-700 dark:text-zinc-200",
														children: normalized
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `rounded-md px-2 py-0.5 text-[11px] font-semibold ${isPriv ? "bg-amber-500/15 text-amber-700 dark:text-amber-300" : matched ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-rose-500/15 text-rose-700 dark:text-rose-300"}`,
														children: isPriv ? "HTTP 200 · Private (noindex, nofollow)" : matched ? `HTTP 200 · Indexable (${matched.kind})` : "HTTP 404 · Unknown Public Route (noindex)"
													})]
												}), matched && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-zinc-500 truncate",
													children: ["Canonical: ", matched.canonicalUrl]
												})]
											});
										})()
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-bold",
										children: "Google Search Console Configuration"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500 dark:text-zinc-400",
									children: "Real search impressions, clicks, and crawl stats are recorded inside Google Search Console (never simulated locally). Verify using these active credentials:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-zinc-500",
												children: "Canonical Domain"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-mono font-semibold text-zinc-900 dark:text-zinc-100",
												children: CANONICAL_ORIGIN
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-zinc-500",
												children: "Submitted XML Sitemap URL"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-mono font-semibold text-violet-600 dark:text-violet-400 break-all",
												children: [CANONICAL_ORIGIN, "/sitemap.xml"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-zinc-500",
													children: "Verification Meta Token & HTML File"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-mono text-[11px] text-zinc-800 dark:text-zinc-200 break-all",
													children: "nB6G5Cmpn8XbbshPVIDwvsN0hs6thx-zdZNMnOb9uh8"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-mono text-[11px] text-zinc-500 mt-0.5",
													children: "/googled014308013e62c59.html"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2 pt-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: "/sitemap.xml",
													target: "_blank",
													rel: "noreferrer",
													className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" }), "Open sitemap.xml"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: "/robots.txt",
													target: "_blank",
													rel: "noreferrer",
													className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" }), "Open robots.txt"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: "https://search.google.com/search-console",
													target: "_blank",
													rel: "noreferrer",
													className: "inline-flex items-center gap-1 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3 py-1.5 text-xs font-semibold hover:opacity-90",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" }), "Search Console"]
												})
											]
										})
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 bg-zinc-50/70 dark:bg-zinc-900/40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-sm font-bold",
								children: [
									"Indexable Public SEO Route Inventory (",
									seoRouteAudit.length,
									" Pages)"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500",
								children: "Bilingual English + বাংলা pages with dynamic canonical tags, hreflang, and Schema.org JSON-LD."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-full sm:w-64",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3.5 w-3.5 text-zinc-400 absolute left-3 top-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: seoSearch,
									onChange: (e) => setSeoSearch(e.target.value),
									placeholder: "Filter /hsc/* path or title...",
									className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-3 py-1.5 text-xs focus:border-violet-500 focus:outline-none"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto max-h-[28rem] overflow-y-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-4 font-medium",
											children: "Path"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 font-medium",
											children: "Type"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 font-medium",
											children: "Title & Meta Audit"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 font-medium text-right",
											children: "Priority"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-4 font-medium text-right",
											children: "Preview"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-zinc-100 dark:divide-zinc-900",
									children: seoRouteAudit.filter((item) => {
										const q = seoSearch.trim().toLowerCase();
										if (!q) return true;
										return item.path.toLowerCase().includes(q) || item.title.toLowerCase().includes(q) || item.titleBn.toLowerCase().includes(q);
									}).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-4 font-mono text-violet-600 dark:text-violet-400 whitespace-nowrap",
												children: item.path
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 capitalize text-zinc-600 dark:text-zinc-400 whitespace-nowrap",
												children: item.kind.replace("_", " ")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3 max-w-md",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-medium text-zinc-900 dark:text-zinc-100 truncate",
													title: item.title,
													children: item.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2 mt-0.5 text-[10px]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: item.titleOk ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400",
														children: [
															"Title: ",
															item.title.length,
															" chars"
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: item.descOk ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400",
														children: [
															"Desc: ",
															item.description.length,
															" chars"
														]
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 font-mono text-right text-zinc-500",
												children: item.priority
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-4 text-right whitespace-nowrap",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: item.path,
													target: "_blank",
													rel: "noreferrer",
													className: "inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px] font-medium hover:border-violet-500",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" }), "View"]
												})
											})
										]
									}, item.path))
								})]
							})
						})]
					})
				]
			}) : subTab === "curriculum" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminCurriculumCmsPanel, { currentUser }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDiagnosticsPanel, {}),
			statusModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-xl space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50",
								children: statusModal.targetStatus === "banned" ? "Ban Account Permanently" : "Suspend Account"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setStatusModal(null);
									setStatusReason("");
								},
								"aria-label": "Close modal",
								className: "h-8 w-8 flex items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-600 dark:text-zinc-400",
							children: statusModal.targetStatus === "banned" ? `Banning ${statusModal.userName} permanently blocks them from signing in via Google until an Admin reverses it.` : `Suspending ${statusModal.userName} temporarily locks their access to the HSC ULTIMATE OS feed, chat, and community tools.`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleConfirmStatusModal,
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
								children: "Reason (shown to student & recorded in audit log)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 200,
								value: statusReason,
								onChange: (e) => setStatusReason(e.target.value),
								placeholder: "e.g. Repeated spam or guideline violation",
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setStatusModal(null);
										setStatusReason("");
									},
									className: "rounded-xl px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: `rounded-xl px-4 py-2 text-xs font-semibold text-white ${statusModal.targetStatus === "banned" ? "bg-red-600 hover:bg-red-500" : "bg-amber-600 hover:bg-amber-500"}`,
									children: statusModal.targetStatus === "banned" ? "Confirm Permanent Ban" : "Confirm Suspend"
								})]
							})]
						})
					]
				})
			}),
			auditUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-400",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { className: "h-5 w-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50",
									children: "Identity & Gender Audit Inspector"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500",
									children: "Private Admin comparison of Claimed Profile vs. Google Auth Record & Live Selfie."
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setAuditUser(null);
									setAuditNote("");
								},
								"aria-label": "Close audit inspector",
								className: "h-8 w-8 flex items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})]
						}),
						(auditUser.gender_verified_status === "flagged" || auditUser.google_display_name && auditUser.google_display_name.toLowerCase().trim() !== auditUser.full_name.toLowerCase().trim()) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-amber-300 dark:border-amber-800/70 bg-amber-50 dark:bg-amber-950/30 p-3 flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "Identity Review Alert"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5",
								children: auditUser.gender_verified_status === "flagged" ? "This account is currently flagged and restricted from gender-only groups until verified." : "Claimed profile name differs from Google Auth display name. Inspect live camera selfie before trusting."
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold uppercase tracking-wider text-zinc-500",
									children: "Claimed Student Profile"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
										name: auditUser.full_name,
										src: auditUser.avatar_url,
										size: "md"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-bold text-zinc-950 dark:text-zinc-50 truncate",
												children: auditUser.full_name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-zinc-500 capitalize",
												children: [
													"Gender: ",
													auditUser.gender || "Unset",
													" · ",
													auditUser.hsc_batch || "No Batch"
												]
											}),
											auditUser.date_of_birth && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-mono text-zinc-600 dark:text-zinc-300",
												children: ["DOB: ", auditUser.date_of_birth]
											}),
											auditUser.college_name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-zinc-500 truncate",
												children: auditUser.college_name
											})
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold uppercase tracking-wider text-zinc-500",
									children: "Immutable Google Auth Record"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [auditUser.google_photo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: auditUser.google_photo_url,
										alt: "Google account",
										className: "h-11 w-11 rounded-full object-cover border border-zinc-200 dark:border-zinc-700 shrink-0"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
										name: auditUser.google_display_name || auditUser.email,
										size: "md"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-bold text-zinc-950 dark:text-zinc-50 truncate",
												children: auditUser.google_display_name || "No Google Display Name"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-zinc-500 truncate",
												children: auditUser.email
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-emerald-600 dark:text-emerald-400",
												children: auditUser.google_email_verified ? "Google Email Verified" : "Email Unverified"
											})
										]
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-bold flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Private Live Camera Verification Selfie" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-zinc-500",
									children: auditUser.verification_submitted_at ? `Submitted ${formatRelativeTime(auditUser.verification_submitted_at)}` : "Not submitted yet"
								})]
							}), auditSelfieLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-8 text-center text-xs text-zinc-500",
								children: "Decrypting & loading private verification selfie..."
							}) : auditSelfieError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-4 text-center text-xs text-rose-500",
								children: auditSelfieError
							}) : auditSelfieUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 flex justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: auditSelfieUrl,
									alt: `Live verification selfie for ${auditUser.full_name}`,
									className: "max-h-72 w-auto object-contain"
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-6 text-center text-xs text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50 rounded-xl",
								children: "This user has not captured a live camera verification selfie yet. Flag the account to require live verification before accessing gender-only rooms."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400",
								children: "Admin Audit Note (visible only to student & Admin)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 280,
								value: auditNote,
								onChange: (e) => setAuditNote(e.target.value),
								placeholder: "e.g. Selfie matches female student profile / Suspected male account in female group",
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-xs focus:border-violet-500 focus:outline-none"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: auditUser.status === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										const target = auditUser;
										setAuditUser(null);
										setStatusModal({
											userId: target.id,
											userName: target.full_name,
											targetStatus: "suspended"
										});
									},
									className: "inline-flex items-center gap-1 rounded-xl border border-amber-300 dark:border-amber-800 px-3 py-2 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/30",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "h-3.5 w-3.5" }), "Suspend"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										const target = auditUser;
										setAuditUser(null);
										setStatusModal({
											userId: target.id,
											userName: target.full_name,
											targetStatus: "banned"
										});
									},
									className: "inline-flex items-center gap-1 rounded-xl border border-rose-300 dark:border-rose-800 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/30",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "h-3.5 w-3.5" }), "Ban Fake ID"]
								})] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: auditSaving,
									onClick: () => void handleGenderAuditDecision(auditUser, "flagged"),
									className: "inline-flex items-center gap-1.5 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-3.5 w-3.5" }), "Flag & Require Live Selfie"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: auditSaving,
									onClick: () => void handleGenderAuditDecision(auditUser, "verified"),
									className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }), "Approve Verified"]
								})]
							})]
						})
					]
				})
			})
		]
	});
}
export { AdminDashboardView };
