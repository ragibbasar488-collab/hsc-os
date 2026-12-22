import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { B as Search, Bn as BookOpen, Bt as Gift, Cn as CircleCheck, F as ShieldCheck, Ft as HeartHandshake, G as RefreshCw, J as Plus, Jn as Award, Nt as History, R as Settings2, S as Trash2, T as Tag, Tt as Link2, Vn as BookOpenCheck, Y as Play, Zt as FileDown, _n as Clock3, b as TriangleAlert, bn as CircleX, bt as Lock, cn as Crown, k as Sparkles, kn as Check, mt as Megaphone, nn as EyeOff, nr as require_react, pn as Coins, q as Printer, qn as BadgeCheck, rn as ExternalLink, rt as Pause, s as Wallet, st as MousePointerClick, tn as Eye, tr as Activity, u as Video, x as TrendingUp, y as Trophy, z as Send } from "./vendor-icons-CWXogtao.js";
import { d as fetchRemoteSyncedAds, p as isRemoteSyncedAd } from "./index-C354wRhh.js";
import { S as formatRelativeTime, activateRewardedProPass, checkinStudyStreak, createSponsorAd, createSupportTransaction, deleteSponsorAd, isProPassActive, maskWalletNumber, recordSponsorClick, reviewProOrder, reviewSupportTransaction, saveMonetizationSettings, savePayoutSecrets, submitProOrder, submitSupportTrxId, subscribeToPayoutSecrets, subscribeToSupportTransactions, subscribeToSupportersWall, toggleSponsorAdActive } from "./store-BKbQSNTh.js";
import { b as getFreshIdToken, n as tLabel, y as generateProAiPack } from "./i18n-DEWcNuYc.js";
import { t as require_jsx_runtime } from "./vendor-react-z6YE1BKX.js";
import { SponsorInterstitialModal } from "./SponsorInterstitialModal-ByrRJsVz.js";
import { a as resolveApiUrl } from "./runtimeOrigin-CH949Rt2.js";
import { b as Avatar } from "./AuthenticatedApp-G8CYgsgp.js";
// src/components/ProAiPackView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PACK_SUBJECTS = [
	"Physics 1st Paper",
	"Physics 2nd Paper",
	"Chemistry 1st Paper",
	"Chemistry 2nd Paper",
	"Higher Math 1st Paper",
	"Higher Math 2nd Paper",
	"Biology 1st & 2nd Paper",
	"ICT (Digital Logic, C, SQL)",
	"Accounting 1st & 2nd Paper",
	"Finance & Banking",
	"Economics & Civics",
	"Bangla & English"
];
function ProAiPackView({ currentUser, appLang, hasPro, onRequestSpotlightUnlock, spotlightUnlocked }) {
	const t = (en, bn) => tLabel(appLang, en, bn);
	const canGenerate = hasPro || spotlightUnlocked || currentUser.role === "admin";
	const [mode, setMode] = (0, import_react.useState)("mock");
	const [subject, setSubject] = (0, import_react.useState)(PACK_SUBJECTS[0]);
	const [chapter, setChapter] = (0, import_react.useState)("");
	const [difficulty, setDifficulty] = (0, import_react.useState)("Board Standard");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [mockData, setMockData] = (0, import_react.useState)(null);
	const [mockAnswers, setMockAnswers] = (0, import_react.useState)({});
	const [mockSubmitted, setMockSubmitted] = (0, import_react.useState)(false);
	const [pdfPack, setPdfPack] = (0, import_react.useState)(null);
	const handleGenerate = async (e) => {
		e.preventDefault();
		if (!canGenerate) return;
		setLoading(true);
		setError("");
		try {
			const res = await generateProAiPack({
				mode,
				subject,
				chapter: chapter.trim() || "High-Yield Board Topics",
				difficulty,
				language: appLang
			});
			if (res.mode === "mock") {
				setMockData(res.mock);
				setMockAnswers({});
				setMockSubmitted(false);
			} else setPdfPack(res.pack);
		} catch (err) {
			setError(err instanceof Error ? err.message : t("Could not generate study pack.", "স্টাডি প্যাক তৈরি করা যায়নি।"));
		} finally {
			setLoading(false);
		}
	};
	const handleSubmitMock = async () => {
		setMockSubmitted(true);
		try {
			await checkinStudyStreak(currentUser, { pointsBonus: 20 });
		} catch {}
	};
	const mockScore = mockData?.questions.reduce((sum, q, idx) => sum + (mockAnswers[idx] === q.correctIndex ? 1 : 0), 0) ?? 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-3.5 w-3.5 text-amber-500" }), t("HSC Pro · AI Mock Test & PDF Study Packs", "HSC প্রো · AI মক টেস্ট ও PDF স্টাডি প্যাক")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50",
						children: t("Generate Custom Board Mock Exams & Printable Formula PDF Sheets", "কাস্টম বোর্ড মক টেস্ট ও প্রিন্টযোগ্য সূত্র PDF শিট তৈরি করুন")
					})]
				}), !canGenerate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onRequestSpotlightUnlock,
					className: "inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 px-3.5 py-2 text-xs font-bold text-zinc-950 transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-3.5 w-3.5" }), t("Watch 10s Spotlight to Unlock", "১০ সেকেন্ড স্পটলাইট দেখে আনলক করুন")]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), hasPro ? t("Pro Unlocked", "প্রো আনলকড") : t("Spotlight Pass Active", "স্পটলাইট পাস চালু")]
				})]
			}),
			!canGenerate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-dashed border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 p-5 flex flex-wrap items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 max-w-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5 text-amber-600" }), t("Pro Feature Locked", "প্রো ফিচারটি লক করা আছে")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-600 dark:text-zinc-400",
						children: t("Upgrade to HSC Pro above or watch a quick 10-second Paid Sponsor Spotlight break to generate unlimited AI Mock Tests and Printable PDF Packs.", "উপরে HSC প্রো আপগ্রেড করুন অথবা মাত্র ১০ সেকেন্ডের একটি স্পন্সর স্পটলাইট দেখেই AI মক টেস্ট ও PDF প্যাক ব্যবহার করুন।")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onRequestSpotlightUnlock,
					className: "rounded-xl bg-violet-600 hover:bg-violet-700 px-4 py-2 text-xs font-bold text-white",
					children: t("Unlock via Spotlight Break", "স্পটলাইট দিয়ে আনলক করুন")
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleGenerate,
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setMode("mock"),
							className: `rounded-xl border px-3.5 py-2.5 text-left transition-colors ${mode === "mock" ? "border-violet-600 bg-violet-50/70 dark:bg-violet-950/30" : "border-zinc-200 dark:border-zinc-800"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpenCheck, { className: "h-3.5 w-3.5 text-violet-600" }), t("AI Mock Test (8 MCQs)", "AI মক টেস্ট (৮টি MCQ)")]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500",
								children: t("Interactive timed quiz with solutions", "সমাধানসহ ইন্টার‍্যাক্টিভ কুইজ")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setMode("pdf_pack"),
							className: `rounded-xl border px-3.5 py-2.5 text-left transition-colors ${mode === "pdf_pack" ? "border-violet-600 bg-violet-50/70 dark:bg-violet-950/30" : "border-zinc-200 dark:border-zinc-800"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-3.5 w-3.5 text-emerald-600" }), t("Printable PDF Study Pack", "প্রিন্টযোগ্য PDF স্টাডি প্যাক")]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500",
								children: t("Formulas, pitfalls & short Q&A export", "সূত্র, বোর্ড সতর্কতা ও প্রশ্নোত্তর PDF")
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: subject,
								onChange: (e) => setSubject(e.target.value),
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs",
								children: PACK_SUBJECTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s,
									children: s
								}, s))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 100,
								value: chapter,
								onChange: (e) => setChapter(e.target.value),
								placeholder: t("Chapter / topic (optional)", "অধ্যায় বা টপিক (ঐচ্ছিক)"),
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
							}),
							mode === "mock" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: difficulty,
								onChange: (e) => setDifficulty(e.target.value === "Admission Hard" ? "Admission Hard" : "Board Standard"),
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "Board Standard",
									children: t("Board Standard", "বোর্ড স্ট্যান্ডার্ড")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "Admission Hard",
									children: t("BUET / DU Admission Level", "ভর্তি পরীক্ষা স্ট্যান্ডার্ড")
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: loading,
								className: "rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 px-4 py-2 text-xs font-bold text-white inline-flex items-center justify-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), loading ? t("Generating...", "তৈরি হচ্ছে...") : t("Generate PDF Pack", "PDF প্যাক তৈরি করুন")]
							})
						]
					}),
					mode === "mock" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: loading,
						className: "rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 px-5 py-2 text-xs font-bold text-white inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), loading ? t("Generating AI Mock Test...", "AI মক টেস্ট তৈরি হচ্ছে...") : t("Generate 8-MCQ AI Mock Test", "৮টি প্রশ্নের AI মক টেস্ট তৈরি করুন")]
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 px-4 py-2.5 text-xs text-rose-700 dark:text-rose-300",
				children: error
			}),
			mockData && mode === "mock" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 sm:p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
							children: mockData.subject
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
							children: mockData.title
						})] }), mockSubmitted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 font-mono text-xs font-bold text-white tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-3.5 w-3.5" }),
								mockScore,
								"/",
								mockData.questions.length,
								" (+20 pts)"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-4",
						children: mockData.questions.map((q, idx) => {
							const picked = mockAnswers[idx];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-semibold text-zinc-950 dark:text-zinc-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-violet-600 mr-1.5",
											children: [
												"Q",
												idx + 1,
												"."
											]
										}), q.question]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
										children: q.options.map((opt, optIdx) => {
											const isPicked = picked === optIdx;
											const isRight = q.correctIndex === optIdx;
											let cls = "border-zinc-200 dark:border-zinc-800 hover:border-violet-500 text-zinc-700 dark:text-zinc-300";
											if (mockSubmitted) {
												if (isRight) cls = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200";
												else if (isPicked) cls = "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200";
											} else if (isPicked) cls = "border-violet-600 bg-violet-50 dark:bg-violet-950/40 text-violet-900 dark:text-violet-100";
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: mockSubmitted,
												onClick: () => setMockAnswers((prev) => ({
													...prev,
													[idx]: optIdx
												})),
												className: `rounded-lg border px-3 py-2 text-left text-xs font-medium flex items-center justify-between gap-2 ${cls}`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono font-bold mr-1.5",
														children: [String.fromCharCode(65 + optIdx), "."]
													}), opt] }),
													mockSubmitted && isRight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-emerald-500 shrink-0" }),
													mockSubmitted && isPicked && !isRight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5 text-rose-500 shrink-0" })
												]
											}, optIdx);
										})
									}),
									mockSubmitted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 rounded-lg px-3 py-2",
										children: q.explanation
									})
								]
							}, idx);
						})
					}),
					!mockSubmitted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void handleSubmitMock(),
						className: "rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2 text-xs font-bold text-white",
						children: t("Submit & Grade Mock Test", "মক টেস্ট জমা দিন ও নম্বর দেখুন")
					})
				]
			}),
			pdfPack && mode === "pdf_pack" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-5 print:border-0 print:p-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400",
								children: [
									pdfPack.subject,
									" · ",
									pdfPack.chapter
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "font-display text-lg font-bold text-zinc-950 dark:text-zinc-50 mt-0.5",
								children: pdfPack.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-600 dark:text-zinc-400 mt-1",
								children: pdfPack.overview
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => window.print(),
							className: "print:hidden inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3.5 py-2 text-xs font-bold hover:opacity-90",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-3.5 w-3.5" }), t("Save as PDF / Print", "PDF সেভ বা প্রিন্ট করুন")]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
							className: "text-xs font-bold uppercase tracking-wider text-zinc-500",
							children: t("Key Formulas & Concepts", "গুরুত্বপূর্ণ সূত্র ও ধারণা")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-3",
							children: pdfPack.keyFormulas.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-zinc-950 dark:text-zinc-50",
										children: item.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-lg bg-zinc-950 text-emerald-300 font-mono text-xs px-3 py-2 overflow-x-auto",
										children: item.formula
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-600 dark:text-zinc-400",
										children: item.variables
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-amber-700 dark:text-amber-300",
										children: item.tip
									})
								]
							}, i))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
								className: "text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400",
								children: t("Board Exam Pitfalls to Avoid", "বোর্ড পরীক্ষায় সতর্কতা")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300 list-disc pl-4",
								children: pdfPack.boardPitfalls.map((tip, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: tip }, i))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
								className: "text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
								children: t("Short Practice Q&A", "সংক্ষিপ্ত প্রশ্নোত্তর")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5",
								children: pdfPack.practiceQuestions.map((qa, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-semibold text-zinc-950 dark:text-zinc-50",
										children: [
											i + 1,
											". ",
											qa.q
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-zinc-600 dark:text-zinc-400",
										children: qa.a
									})]
								}, i))
							})]
						})]
					})
				]
			})
		]
	});
}
// src/components/SupportUsView.tsx
var PRESET_AMOUNTS = [
	50,
	100,
	250,
	500
];
function SupportUsView({ currentUser, appLang, settings }) {
	const t = (en, bn) => tLabel(appLang, en, bn);
	const isAdmin = currentUser.role === "admin";
	const [transactions, setTransactions] = (0, import_react.useState)([]);
	const [supportersWall, setSupportersWall] = (0, import_react.useState)([]);
	const [payoutSecrets, setPayoutSecrets] = (0, import_react.useState)(null);
	const [method, setMethod] = (0, import_react.useState)("bKash");
	const [amountInput, setAmountInput] = (0, import_react.useState)("100");
	const [senderHint, setSenderHint] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [submittingRequest, setSubmittingRequest] = (0, import_react.useState)(false);
	const [activeRequest, setActiveRequest] = (0, import_react.useState)(null);
	const [trxInput, setTrxInput] = (0, import_react.useState)("");
	const [trxSenderHint, setTrxSenderHint] = (0, import_react.useState)("");
	const [submittingTrx, setSubmittingTrx] = (0, import_react.useState)(false);
	const [showAdminNumber, setShowAdminNumber] = (0, import_react.useState)(false);
	const [vaultBkash, setVaultBkash] = (0, import_react.useState)("");
	const [vaultNagad, setVaultNagad] = (0, import_react.useState)("");
	const [vaultHostedBkash, setVaultHostedBkash] = (0, import_react.useState)(settings.hosted_bkash_url);
	const [vaultHostedNagad, setVaultHostedNagad] = (0, import_react.useState)(settings.hosted_nagad_url);
	const [savingVault, setSavingVault] = (0, import_react.useState)(false);
	const [reviewNotes, setReviewNotes] = (0, import_react.useState)({});
	const [reviewingId, setReviewingId] = (0, import_react.useState)(null);
	const [statusBanner, setStatusBanner] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setVaultHostedBkash(settings.hosted_bkash_url);
		setVaultHostedNagad(settings.hosted_nagad_url);
	}, [settings.hosted_bkash_url, settings.hosted_nagad_url]);
	(0, import_react.useEffect)(() => {
		const unsubTx = subscribeToSupportTransactions(currentUser, setTransactions);
		const unsubWall = subscribeToSupportersWall(setSupportersWall);
		let unsubSecrets;
		if (isAdmin) unsubSecrets = subscribeToPayoutSecrets((sec) => {
			setPayoutSecrets(sec);
			setVaultBkash(sec.bkash_number || "");
			setVaultNagad(sec.nagad_number || "");
		});
		return () => {
			unsubTx();
			unsubWall();
			unsubSecrets?.();
		};
	}, [currentUser, isAdmin]);
	const myTransactions = (0, import_react.useMemo)(() => transactions.filter((tx) => tx.user_id === currentUser.id), [transactions, currentUser.id]);
	const latestConfirmed = (0, import_react.useMemo)(() => myTransactions.find((tx) => tx.status === "confirmed") || null, [myTransactions]);
	const pendingAdminQueue = (0, import_react.useMemo)(() => transactions.filter((tx) => tx.status === "requested" || tx.status === "submitted"), [transactions]);
	const wallTotalBdt = (0, import_react.useMemo)(() => supportersWall.reduce((sum, item) => sum + item.amount_bdt, 0), [supportersWall]);
	const activeHostedUrl = method === "Nagad" ? settings.hosted_nagad_url.trim() : settings.hosted_bkash_url.trim();
	const maskedDestination = method === "Nagad" ? settings.nagad_masked || "018••••4505" : settings.bkash_masked || "018••••4505";
	const handleInitiateSupport = async (e) => {
		e.preventDefault();
		setStatusBanner(null);
		const amountBdt = Math.max(10, Math.min(5e5, Math.round(Number(amountInput) || 0)));
		if (!Number.isFinite(amountBdt) || amountBdt < 10) {
			setStatusBanner({
				type: "err",
				text: t("Minimum support amount is ৳10 BDT.", "সর্বনিম্ন সাপোর্ট পরিমাণ ১০ টাকা।")
			});
			return;
		}
		setSubmittingRequest(true);
		try {
			const referenceCode = `SUP-${Date.now().toString(36).toUpperCase().slice(-6)}`;
			const token = await getFreshIdToken();
			const resp = await fetch(resolveApiUrl("/api/support/initiate"), {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({
					method,
					amountBdt,
					referenceCode,
					hostedUrl: activeHostedUrl
				})
			});
			const initData = await resp.json().catch(() => ({}));
			if (!resp.ok) throw new Error(initData.error || t("Could not start payment request.", "পেমেন্ট অনুরোধ শুরু করা যায়নি।"));
			const checkoutUrl = initData.checkoutUrl || (activeHostedUrl.startsWith("https://") ? activeHostedUrl : null);
			const tx = await createSupportTransaction(currentUser, {
				reference_code: initData.referenceCode || referenceCode,
				amount_bdt: amountBdt,
				payment_method: method,
				masked_destination: initData.maskedDestination || maskedDestination,
				gateway_mode: checkoutUrl ? "hosted_link" : "verified_request",
				sender_hint: senderHint.trim(),
				note: note.trim()
			});
			setActiveRequest({
				tx,
				checkoutUrl,
				message: initData.message || t("Payment request logged. Complete payment using the hosted link and submit your TrxID.", "পেমেন্ট অনুরোধ তৈরি হয়েছে। হোস্টেড লিংকে পেমেন্ট করে নিচে TrxID জমা দিন।")
			});
			setTrxInput("");
			setTrxSenderHint(senderHint.trim());
			setNote("");
			setStatusBanner({
				type: "ok",
				text: t(`Request ${tx.reference_code} created for ৳${tx.amount_bdt} (${tx.payment_method}).`, `${tx.reference_code} রেফারেন্সে ৳${tx.amount_bdt} (${tx.payment_method}) অনুরোধ তৈরি হয়েছে।`)
			});
		} catch (err) {
			setStatusBanner({
				type: "err",
				text: err instanceof Error ? err.message : t("Failed to start support request.", "অনুরোধ তৈরি হয়নি।")
			});
		} finally {
			setSubmittingRequest(false);
		}
	};
	const handleSubmitTrx = async (txId, e) => {
		e.preventDefault();
		setStatusBanner(null);
		setSubmittingTrx(true);
		try {
			await submitSupportTrxId(txId, trxInput, trxSenderHint);
			setActiveRequest((prev) => prev && prev.tx.id === txId ? {
				...prev,
				tx: {
					...prev.tx,
					trx_id: trxInput.trim(),
					status: "submitted"
				}
			} : prev);
			setTrxInput("");
			setStatusBanner({
				type: "ok",
				text: t("Transaction ID submitted! Admin confirmation will publish your support badge shortly.", "TrxID জমা হয়েছে! অ্যাডমিন যাচাই করলেই আপনার সাপোর্ট কনফার্মেশন ও ওয়াল ব্যাজ দেখা যাবে।")
			});
		} catch (err) {
			setStatusBanner({
				type: "err",
				text: err instanceof Error ? err.message : t("Could not submit TrxID.", "TrxID জমা দেওয়া যায়নি।")
			});
		} finally {
			setSubmittingTrx(false);
		}
	};
	const handleReviewTx = async (tx, decision) => {
		setReviewingId(tx.id);
		setStatusBanner(null);
		try {
			await reviewSupportTransaction(currentUser, tx, decision, reviewNotes[tx.id] || "");
			setStatusBanner({
				type: "ok",
				text: decision === "confirmed" ? t(`Confirmed ৳${tx.amount_bdt} from ${tx.user_name} and added to Supporters Wall.`, `${tx.user_name}-এর ৳${tx.amount_bdt} সাপোর্ট নিশ্চিত হয়েছে এবং সাপোর্টার ওয়ালে যুক্ত হয়েছে।`) : t(`Declined request ${tx.reference_code}.`, `${tx.reference_code} অনুরোধ বাতিল করা হয়েছে।`)
			});
		} catch (err) {
			setStatusBanner({
				type: "err",
				text: err instanceof Error ? err.message : t("Could not update status.", "স্ট্যাটাস আপডেট হয়নি।")
			});
		} finally {
			setReviewingId(null);
		}
	};
	const handleSaveVault = async (e) => {
		e.preventDefault();
		setSavingVault(true);
		setStatusBanner(null);
		try {
			const nextBkash = vaultBkash.trim();
			const nextNagad = vaultNagad.trim();
			await savePayoutSecrets(currentUser, settings, {
				bkash_number: nextBkash,
				nagad_number: nextNagad,
				rocket_number: payoutSecrets?.rocket_number || ""
			});
			await saveMonetizationSettings(currentUser, {
				...settings,
				bkash_enabled: Boolean(nextBkash) || settings.bkash_enabled,
				nagad_enabled: Boolean(nextNagad) || settings.nagad_enabled,
				bkash_masked: nextBkash ? maskWalletNumber(nextBkash) : settings.bkash_masked,
				nagad_masked: nextNagad ? maskWalletNumber(nextNagad) : settings.nagad_masked,
				hosted_bkash_url: vaultHostedBkash.trim(),
				hosted_nagad_url: vaultHostedNagad.trim()
			});
			setStatusBanner({
				type: "ok",
				text: t("Hidden wallet vault and Hosted Payment Links updated.", "গোপন ওয়ালেট ও হোস্টেড পেমেন্ট লিংক সংরক্ষিত হয়েছে।")
			});
		} catch (err) {
			setStatusBanner({
				type: "err",
				text: err instanceof Error ? err.message : t("Failed to save vault.", "সংরক্ষণ করা যায়নি।")
			});
		} finally {
			setSavingVault(false);
		}
	};
	const statusBadge = (status) => {
		if (status === "confirmed") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3" }), t("Confirmed", "নিশ্চিত")]
		});
		if (status === "submitted") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1 rounded-md bg-violet-100 dark:bg-violet-950/60 px-2 py-0.5 text-[10px] font-bold text-violet-700 dark:text-violet-300",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-3 w-3" }), t("Pending Check", "যাচাই চলছে")]
		});
		if (status === "declined") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1 rounded-md bg-rose-100 dark:bg-rose-950/60 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-300",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3 w-3" }), t("Declined", "বাতিল")]
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1 rounded-md bg-amber-100 dark:bg-amber-950/60 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-300",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-3 w-3" }), t("Awaiting TrxID", "TrxID বাকি")]
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			statusBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `rounded-xl border px-4 py-3 text-xs font-medium flex items-center justify-between gap-2 ${statusBanner.type === "ok" ? "border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200" : "border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusBanner.text }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setStatusBanner(null),
					className: "text-[11px] opacity-70 hover:opacity-100",
					children: t("Dismiss", "বন্ধ করুন")
				})]
			}),
			latestConfirmed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/25 p-5 flex flex-wrap items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), t("Support Received · Verified Receipt", "সাপোর্ট গৃহীত হয়েছে · রিসিপ্ট")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50",
							children: latestConfirmed.confirmation_message || t(`Your support of ৳${latestConfirmed.amount_bdt} has been received!`, `আপনার ৳${latestConfirmed.amount_bdt} সাপোর্ট সফলভাবে গৃহীত হয়েছে!`)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-[11px] text-zinc-600 dark:text-zinc-400 tabular-nums",
							children: [
								latestConfirmed.reference_code,
								" · ",
								latestConfirmed.payment_method,
								" · ৳",
								latestConfirmed.amount_bdt,
								" ·",
								" ",
								latestConfirmed.confirmed_at ? formatRelativeTime(latestConfirmed.confirmed_at) : ""
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-3.5 w-3.5" }), t("Supporter Wall Listed", "সাপোর্টার ওয়ালে যুক্ত")]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleInitiateSupport,
					className: "lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartHandshake, { className: "h-4 w-4 text-violet-600 dark:text-violet-400" }), t("Support HSC ULTIMATE OS", "HSC ULTIMATE OS-কে সাপোর্ট করুন")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500 dark:text-zinc-400",
									children: t("Help keep servers, AI Tutor, and formula tools free for Bangladesh HSC students.", "শিক্ষার্থীদের জন্য AI টিউটর ও সূত্র ভাণ্ডার ফ্রি রাখতে আপনার সহায়তা গুরুত্বপূর্ণ ভূমিকা রাখে।")
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1 text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3 w-3 text-emerald-500" }), maskedDestination]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: ["bKash", "Nagad"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setMethod(m),
								className: `rounded-xl border px-3.5 py-2.5 text-left transition-colors ${method === m ? "border-violet-600 bg-violet-50/70 dark:bg-violet-950/30" : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-zinc-950 dark:text-zinc-50",
									children: m
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-[11px] text-zinc-500 tabular-nums",
									children: m === "Nagad" ? settings.nagad_masked || "018••••4505" : settings.bkash_masked || "018••••4505"
								})]
							}, m))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-semibold uppercase tracking-wider text-zinc-500",
								children: t("Select Support Amount (BDT)", "সাপোর্টের পরিমাণ নির্বাচন করুন (টাকা)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-4 gap-2",
								children: PRESET_AMOUNTS.map((amt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setAmountInput(String(amt)),
									className: `rounded-xl border py-2 font-mono text-xs font-bold tabular-nums transition-colors ${Number(amountInput) === amt ? "border-violet-600 bg-violet-600 text-white" : "border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900"}`,
									children: ["৳", amt]
								}, amt))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-medium text-zinc-500 mb-1",
								children: t("Custom Amount (BDT)", "নিজস্ব পরিমাণ (BDT)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 10,
								max: 5e5,
								required: true,
								value: amountInput,
								onChange: (e) => setAmountInput(e.target.value),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-xs tabular-nums focus:outline-none focus:ring-2 focus:ring-violet-500"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-medium text-zinc-500 mb-1",
								children: t("Sender Hint (optional, e.g. last 4 digits)", "প্রেরকের শেষ ৪ ডিজিট (ঐচ্ছিক)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 24,
								value: senderHint,
								onChange: (e) => setSenderHint(e.target.value),
								placeholder: "e.g. ••••1234",
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-medium text-zinc-500 mb-1",
							children: t("Message for Supporters Wall (optional)", "সাপোর্টার ওয়ালের জন্য বার্তা (ঐচ্ছিক)")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							maxLength: 200,
							value: note,
							onChange: (e) => setNote(e.target.value),
							placeholder: t("Best wishes for HSC Batch!", "HSC ব্যাচের সবার জন্য শুভকামনা!"),
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: submittingRequest,
							className: "w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 px-4 py-2.5 text-xs font-bold text-white transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-3.5 w-3.5" }), submittingRequest ? t("Creating Request...", "অনুরোধ তৈরি হচ্ছে...") : t(`Initiate ৳${Number(amountInput) || 100} ${method} Support`, `${method}-এ ৳${Number(amountInput) || 100} সাপোর্ট অনুরোধ শুরু করুন`)]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-5 space-y-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-5 space-y-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }), t("Privacy-Protected Payment Routing", "গোপনীয়তা-সুরক্ষিত পেমেন্ট ব্যবস্থা")]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed",
								children: t(`The receiving ${method} account (${maskedDestination}) is hidden for owner privacy. Use the Hosted Payment Link when available and submit your TrxID so the owner confirms your support directly.`, `অ্যাডমিনের নিরাপত্তার জন্য ${method} নম্বরটি (${maskedDestination}) আড়াল রাখা হয়েছে। হোস্টেড পেমেন্ট লিংকের মাধ্যমে পেমেন্ট করে TrxID জমা দিন।`)
							}),
							activeRequest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-violet-300 dark:border-violet-800 bg-white dark:bg-zinc-950 p-4 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-xs font-bold text-violet-600 dark:text-violet-400",
											children: activeRequest.tx.reference_code
										}), statusBadge(activeRequest.tx.status)]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-zinc-600 dark:text-zinc-300",
										children: activeRequest.message
									}),
									activeRequest.checkoutUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: activeRequest.checkoutUrl,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-pink-600 hover:bg-pink-700 px-3.5 py-2 text-xs font-bold text-white transition-colors",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-3.5 w-3.5" }),
											t(`Open Hosted ${activeRequest.tx.payment_method} Link`, `হোস্টেড ${activeRequest.tx.payment_method} পেমেন্ট লিংক খুলুন`),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-amber-700 dark:text-amber-300",
										children: t("No external hosted payment URL saved yet—submit your TrxID once sent, or ask Admin to paste a hosted payment link in Earn Studio.", "হোস্টেড পেমেন্ট লিংক এখনো সেট করা হয়নি—টাকা পাঠিয়ে থাকলে নিচে TrxID জমা দিন।")
									}),
									activeRequest.tx.status !== "confirmed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: (e) => void handleSubmitTrx(activeRequest.tx.id, e),
										className: "space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300",
											children: t("Submit Transaction ID (TrxID)", "ট্রানজ্যাকশন আইডি (TrxID) দিন")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												required: true,
												minLength: 4,
												maxLength: 64,
												value: trxInput,
												onChange: (e) => setTrxInput(e.target.value),
												placeholder: "e.g. BKA94X72M",
												className: "min-w-0 flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												disabled: submittingTrx,
												className: "shrink-0 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 px-3.5 py-2 text-xs font-bold text-white",
												children: submittingTrx ? "..." : t("Submit", "জমা দিন")
											})]
										})]
									})
								]
							}) : activeHostedUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: activeHostedUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-violet-300 dark:border-violet-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/30",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-3.5 w-3.5" }),
									t(`Preview Hosted ${method} Page`, `হোস্টেড ${method} পেজ দেখুন`),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })
								]
							}) : null
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "font-display text-sm font-bold flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-4 w-4 text-violet-500" }), t("My Support Transaction History", "আমার সাপোর্ট লেনদেনের ইতিহাস")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-xs text-zinc-500 tabular-nums",
						children: [
							myTransactions.length,
							" ",
							t("records", "টি রেকর্ড")
						]
					})]
				}), myTransactions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "p-6 text-center text-xs text-zinc-500",
					children: t("No support requests submitted yet.", "এখনো কোনো সাপোর্ট লেনদেন নেই।")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-zinc-200 dark:divide-zinc-800",
					children: myTransactions.map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100",
											children: tx.reference_code
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-xs font-bold text-violet-600 dark:text-violet-400 tabular-nums",
											children: [
												"৳",
												tx.amount_bdt,
												" · ",
												tx.payment_method
											]
										}),
										statusBadge(tx.status)
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-zinc-500 dark:text-zinc-400",
									children: [
										tx.trx_id ? `TrxID: ${tx.trx_id}` : t("Waiting for TrxID", "TrxID জমা বাকি"),
										" ·",
										" ",
										tx.created_at ? formatRelativeTime(tx.created_at) : ""
									]
								}),
								tx.confirmation_message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-emerald-700 dark:text-emerald-300",
									children: tx.confirmation_message
								})
							]
						}), tx.status === "requested" && (!activeRequest || activeRequest.tx.id !== tx.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setActiveRequest({
								tx,
								checkoutUrl: (tx.payment_method === "Nagad" ? settings.hosted_nagad_url : settings.hosted_bkash_url) || null,
								message: t("Submit your TrxID below once payment is completed.", "পেমেন্ট সম্পন্ন হলে নিচে TrxID জমা দিন।")
							}),
							className: "rounded-lg border border-violet-300 dark:border-violet-700 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/30",
							children: t("Enter TrxID", "TrxID দিন")
						})]
					}, tx.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "font-display text-base font-bold flex items-center gap-2 text-zinc-950 dark:text-zinc-50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-amber-500" }), t("Verified Supporters Wall", "যাচাইকৃত সাপোর্টার ওয়াল")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 dark:text-zinc-400",
						children: t("Batch members appear here automatically after Admin confirms their bKash or Nagad support.", "অ্যাডমিন বিকাশ বা নগদ সাপোর্ট নিশ্চিত করলেই শিক্ষার্থীরা স্বয়ংক্রিয়ভাবে এখানে প্রদর্শিত হন।")
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] uppercase tracking-wider text-zinc-500",
							children: t("Community Support", "মোট সাপোর্ট")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400 tabular-nums",
							children: [
								"৳",
								wallTotalBdt.toLocaleString(),
								" (",
								supportersWall.length,
								")"
							]
						})]
					})]
				}), supportersWall.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-5 text-center text-xs text-zinc-500",
					children: t("Be the first verified supporter on the wall!", "সাপোর্টার ওয়ালে প্রথম নাম লেখান!")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
					children: supportersWall.map((entry) => {
						const tierLabel = entry.amount_bdt >= 500 ? t("Gold Patron", "গোল্ড প্যাট্রন") : entry.amount_bdt >= 200 ? t("Silver Patron", "সিলভার প্যাট্রন") : t("Supporter", "সাপোর্টার");
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-3.5 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
										name: entry.user_name,
										src: entry.user_avatar,
										size: "xs"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate",
											children: entry.user_name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-amber-600 dark:text-amber-400 font-semibold",
											children: [
												tierLabel,
												" · ",
												entry.payment_method
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0",
									children: ["৳", entry.amount_bdt]
								})]
							}), entry.note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-zinc-600 dark:text-zinc-400 line-clamp-2",
								children: [
									"“",
									entry.note,
									"”"
								]
							})]
						}, entry.id);
					})
				})]
			}),
			isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-amber-300/70 dark:border-amber-800/60 bg-amber-50/40 dark:bg-amber-950/15 p-5 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-amber-600" }), t("Admin Confirmation Queue & Hidden Wallet Vault", "অ্যাডমিন যাচাই কিউ ও গোপন ওয়ালেট")]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-600 dark:text-zinc-400",
							children: t("Configure your private Nokia bKash/Nagad number and Hosted Payment Links, then confirm student TrxID submissions.", "আপনার গোপন বিকাশ/নগদ নম্বর ও হোস্টেড পেমেন্ট লিংক সেট করুন এবং শিক্ষার্থীদের TrxID যাচাই করুন।")
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowAdminNumber((v) => !v),
							className: "rounded-lg border border-amber-300 dark:border-amber-700 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300",
							children: showAdminNumber ? t("Hide Number", "নম্বর লুকান") : t("Reveal Hidden Number", "গোপন নম্বর দেখুন")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSaveVault,
						className: "grid grid-cols-1 md:grid-cols-2 gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-medium text-zinc-500 mb-1",
								children: t("Hidden bKash Wallet (Admin Only)", "গোপন বিকাশ নম্বর (শুধু অ্যাডমিন)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: showAdminNumber ? "text" : "password",
								value: vaultBkash,
								onChange: (e) => setVaultBkash(e.target.value),
								placeholder: "01XXXXXXXXX",
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-medium text-zinc-500 mb-1",
								children: t("Hidden Nagad Wallet (Admin Only)", "গোপন নগদ নম্বর (শুধু অ্যাডমিন)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: showAdminNumber ? "text" : "password",
								value: vaultNagad,
								onChange: (e) => setVaultNagad(e.target.value),
								placeholder: "01XXXXXXXXX",
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-medium text-zinc-500 mb-1",
								children: t("Hosted bKash Payment Link (https://)", "হোস্টেড বিকাশ পেমেন্ট লিংক (https://)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "url",
								value: vaultHostedBkash,
								onChange: (e) => setVaultHostedBkash(e.target.value),
								placeholder: "https://shop.bkash.com/your-link",
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-medium text-zinc-500 mb-1",
								children: t("Hosted Nagad Payment Link (https://)", "হোস্টেড নগদ পেমেন্ট লিংক (https://)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "url",
								value: vaultHostedNagad,
								onChange: (e) => setVaultHostedNagad(e.target.value),
								placeholder: "https://nagad.com.bd/...",
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "md:col-span-2 flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: savingVault,
									className: "rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-60 px-4 py-2 text-xs font-bold text-white",
									children: savingVault ? t("Saving...", "সংরক্ষণ হচ্ছে...") : t("Save Vault & Hosted Links", "ভল্ট ও লিংক সেভ করুন")
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300",
							children: t(`Pending Confirmations (${pendingAdminQueue.length})`, `অপেক্ষমাণ যাচাই (${pendingAdminQueue.length})`)
						}), pendingAdminQueue.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs text-zinc-500",
							children: t("All support transactions have been reviewed.", "সকল সাপোর্ট লেনদেন পর্যালোচনা সম্পন্ন হয়েছে।")
						}) : pendingAdminQueue.map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-bold text-zinc-950 dark:text-zinc-50",
										children: [
											tx.user_name,
											" · ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono",
												children: ["৳", tx.amount_bdt]
											}),
											" (",
											tx.payment_method,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-[11px] text-zinc-500",
										children: [
											"Ref: ",
											tx.reference_code,
											" · TrxID: ",
											tx.trx_id || "—",
											" · Hint: ",
											tx.sender_hint || "—"
										]
									})]
								}), statusBadge(tx.status)]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: reviewNotes[tx.id] ?? "",
										onChange: (e) => setReviewNotes((prev) => ({
											...prev,
											[tx.id]: e.target.value
										})),
										placeholder: t("Thank-you / confirmation message (optional)", "ধন্যবাদ বার্তা (ঐচ্ছিক)"),
										className: "min-w-[200px] flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: reviewingId === tx.id,
										onClick: () => void handleReviewTx(tx, "confirmed"),
										className: "rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white",
										children: t("Confirm & Publish", "নিশ্চিত ও প্রকাশ করুন")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: reviewingId === tx.id,
										onClick: () => void handleReviewTx(tx, "declined"),
										className: "rounded-lg border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 px-3 py-1.5 text-xs font-semibold",
										children: t("Decline", "বাতিল")
									})
								]
							})]
						}, tx.id))]
					})
				]
			})
		]
	});
}
// src/components/MonetizationView.tsx
function MonetizationView({ currentUser, appLang, settings, ads, myProPass, orders }) {
	const t = (en, bn) => tLabel(appLang, en, bn);
	const isAdmin = currentUser.role === "admin";
	const hasPro = isProPassActive(myProPass);
	const [subTab, setSubTab] = (0, import_react.useState)("pro");
	const [bannerMsg, setBannerMsg] = (0, import_react.useState)(null);
	const [spotlightOpen, setSpotlightOpen] = (0, import_react.useState)(false);
	const [spotlightAdTarget, setSpotlightAdTarget] = (0, import_react.useState)(null);
	const [spotlightMode, setSpotlightMode] = (0, import_react.useState)("reward_pass");
	const [aiPackUnlocked, setAiPackUnlocked] = (0, import_react.useState)(false);
	const [selectedPlan, setSelectedPlan] = (0, import_react.useState)("monthly");
	const [paymentMethod, setPaymentMethod] = (0, import_react.useState)("bKash");
	const [senderNumber, setSenderNumber] = (0, import_react.useState)("");
	const [trxId, setTrxId] = (0, import_react.useState)("");
	const [submittingOrder, setSubmittingOrder] = (0, import_react.useState)(false);
	const [dealCategory, setDealCategory] = (0, import_react.useState)("All");
	const [dealSearch, setDealSearch] = (0, import_react.useState)("");
	const [cfgAdsEnabled, setCfgAdsEnabled] = (0, import_react.useState)(settings.ads_enabled);
	const [cfgAdsenseClient, setCfgAdsenseClient] = (0, import_react.useState)(settings.adsense_client_id);
	const [cfgSlotFeed, setCfgSlotFeed] = (0, import_react.useState)(settings.adsense_slot_feed);
	const [cfgSlotRail, setCfgSlotRail] = (0, import_react.useState)(settings.adsense_slot_rail);
	const [cfgSlotInterstitial, setCfgSlotInterstitial] = (0, import_react.useState)(settings.adsense_slot_interstitial);
	const [cfgInterstitialEnabled, setCfgInterstitialEnabled] = (0, import_react.useState)(settings.interstitial_enabled);
	const [cfgAutoSyncEnabled, setCfgAutoSyncEnabled] = (0, import_react.useState)(settings.auto_sync_enabled);
	const [cfgAdsenseAutoAds, setCfgAdsenseAutoAds] = (0, import_react.useState)(settings.adsense_auto_ads);
	const [cfgRotationSeconds, setCfgRotationSeconds] = (0, import_react.useState)(String(settings.ad_rotation_seconds));
	const [cfgSourceMode, setCfgSourceMode] = (0, import_react.useState)(settings.ad_source_mode);
	const [cfgAutoHideUnfilled, setCfgAutoHideUnfilled] = (0, import_react.useState)(settings.auto_hide_unfilled);
	const [cfgAdFeedUrl, setCfgAdFeedUrl] = (0, import_react.useState)(settings.ad_feed_url);
	const [testingFeed, setTestingFeed] = (0, import_react.useState)(false);
	const [feedTestResult, setFeedTestResult] = (0, import_react.useState)("");
	const [cfgHostedBkash, setCfgHostedBkash] = (0, import_react.useState)(settings.hosted_bkash_url);
	const [cfgHostedNagad, setCfgHostedNagad] = (0, import_react.useState)(settings.hosted_nagad_url);
	const [cfgMonthlyBdt, setCfgMonthlyBdt] = (0, import_react.useState)(String(settings.pro_monthly_bdt));
	const [cfgSeasonBdt, setCfgSeasonBdt] = (0, import_react.useState)(String(settings.pro_season_bdt));
	const [cfgRewardHours, setCfgRewardHours] = (0, import_react.useState)(String(settings.rewarded_pass_hours));
	const [savingSettings, setSavingSettings] = (0, import_react.useState)(false);
	const [payoutSecrets, setPayoutSecrets] = (0, import_react.useState)(null);
	const [secretBkash, setSecretBkash] = (0, import_react.useState)("");
	const [secretNagad, setSecretNagad] = (0, import_react.useState)("");
	const [secretRocket, setSecretRocket] = (0, import_react.useState)("");
	const [showRawSecrets, setShowRawSecrets] = (0, import_react.useState)(false);
	const [savingSecrets, setSavingSecrets] = (0, import_react.useState)(false);
	const [adSponsor, setAdSponsor] = (0, import_react.useState)("");
	const [adTitle, setAdTitle] = (0, import_react.useState)("");
	const [adDesc, setAdDesc] = (0, import_react.useState)("");
	const [adCtaLabel, setAdCtaLabel] = (0, import_react.useState)("");
	const [adCtaUrl, setAdCtaUrl] = (0, import_react.useState)("");
	const [adVideoUrl, setAdVideoUrl] = (0, import_react.useState)("");
	const [adPlacement, setAdPlacement] = (0, import_react.useState)("feed");
	const [adCategory, setAdCategory] = (0, import_react.useState)("Sponsor");
	const [adPriceBadge, setAdPriceBadge] = (0, import_react.useState)("");
	const [adCpmBdt, setAdCpmBdt] = (0, import_react.useState)("120");
	const [creatingAd, setCreatingAd] = (0, import_react.useState)(false);
	const [seedingStarterAds, setSeedingStarterAds] = (0, import_react.useState)(false);
	const [reviewingOrderId, setReviewingOrderId] = (0, import_react.useState)(null);
	const [copiedAdsTxt, setCopiedAdsTxt] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setCfgAdsEnabled(settings.ads_enabled);
		setCfgAdsenseClient(settings.adsense_client_id);
		setCfgSlotFeed(settings.adsense_slot_feed);
		setCfgSlotRail(settings.adsense_slot_rail);
		setCfgSlotInterstitial(settings.adsense_slot_interstitial);
		setCfgInterstitialEnabled(settings.interstitial_enabled);
		setCfgAutoSyncEnabled(settings.auto_sync_enabled);
		setCfgAdsenseAutoAds(settings.adsense_auto_ads);
		setCfgRotationSeconds(String(settings.ad_rotation_seconds));
		setCfgSourceMode(settings.ad_source_mode);
		setCfgAutoHideUnfilled(settings.auto_hide_unfilled);
		setCfgAdFeedUrl(settings.ad_feed_url);
		setCfgHostedBkash(settings.hosted_bkash_url);
		setCfgHostedNagad(settings.hosted_nagad_url);
		setCfgMonthlyBdt(String(settings.pro_monthly_bdt));
		setCfgSeasonBdt(String(settings.pro_season_bdt));
		setCfgRewardHours(String(settings.rewarded_pass_hours));
	}, [settings]);
	(0, import_react.useEffect)(() => {
		if (!isAdmin) return;
		const unsub = subscribeToPayoutSecrets((sec) => {
			setPayoutSecrets(sec);
			setSecretBkash(sec.bkash_number || "");
			setSecretNagad(sec.nagad_number || "");
			setSecretRocket(sec.rocket_number || "");
		});
		return () => unsub();
	}, [isAdmin]);
	const activeAds = (0, import_react.useMemo)(() => ads.filter((a) => a.active), [ads]);
	const filteredDeals = (0, import_react.useMemo)(() => {
		const q = dealSearch.trim().toLowerCase();
		return activeAds.filter((a) => {
			if (dealCategory !== "All" && a.category !== dealCategory) return false;
			if (!q) return true;
			return a.title.toLowerCase().includes(q) || a.sponsor_name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q);
		});
	}, [
		activeAds,
		dealCategory,
		dealSearch
	]);
	const myOrders = (0, import_react.useMemo)(() => orders.filter((o) => o.user_id === currentUser.id), [orders, currentUser.id]);
	const pendingOrders = (0, import_react.useMemo)(() => orders.filter((o) => o.status === "pending"), [orders]);
	const analytics = (0, import_react.useMemo)(() => {
		const approvedOrdersRevenue = orders.filter((o) => o.status === "approved").reduce((acc, o) => acc + o.amount_bdt, 0);
		const totalImpressions = ads.reduce((acc, a) => acc + a.impressions, 0);
		const totalClicks = ads.reduce((acc, a) => acc + a.clicks, 0);
		return {
			approvedOrdersRevenue,
			totalImpressions,
			totalClicks,
			estAdRevenue: ads.reduce((acc, a) => acc + a.impressions / 1e3 * (a.estimated_cpm_bdt || 0), 0),
			ctr: totalImpressions > 0 ? totalClicks / totalImpressions * 100 : 0
		};
	}, [orders, ads]);
	const adsenseDiagnostics = (0, import_react.useMemo)(() => {
		const pubId = cfgAdsenseClient.trim();
		const hasValidPub = /^ca-pub-\d{10,20}$/.test(pubId);
		const hasFeedSlot = /^\d{6,20}$/.test(cfgSlotFeed.trim());
		const hasRailSlot = /^\d{6,20}$/.test(cfgSlotRail.trim());
		const hasInterstitialSlot = /^\d{6,20}$/.test(cfgSlotInterstitial.trim());
		const host = typeof window !== "undefined" ? window.location.hostname : "";
		return {
			hasValidPub,
			hasFeedSlot,
			hasRailSlot,
			hasInterstitialSlot,
			host,
			isPreviewOrLocal: !host || host === "localhost" || host === "127.0.0.1" || host.endsWith(".run.app") || host.endsWith(".web.app"),
			adsTxtLine: hasValidPub ? `google.com, pub-${pubId.replace(/^ca-pub-/, "")}, DIRECT, f08c47fec0942fa0` : ""
		};
	}, [
		cfgAdsenseClient,
		cfgSlotFeed,
		cfgSlotRail,
		cfgSlotInterstitial
	]);
	const openSpotlightModal = (mode, preferredAd = null) => {
		setBannerMsg(null);
		setSpotlightMode(mode);
		setSpotlightAdTarget(preferredAd);
		setSpotlightOpen(true);
	};
	const handleSpotlightReward = async () => {
		if (spotlightMode === "preview") {
			setSpotlightOpen(false);
			return;
		}
		try {
			await activateRewardedProPass(currentUser.id, settings.rewarded_pass_hours);
			setAiPackUnlocked(true);
			setSpotlightOpen(false);
			setBannerMsg({
				type: "ok",
				text: spotlightMode === "ai_pack" ? t(`Sponsor break complete! Pro AI Mock & PDF Packs + ${settings.rewarded_pass_hours}h Ad-Free Pass unlocked.`, `স্পন্সর ব্রেক সম্পন্ন হয়েছে! প্রো AI মক ও PDF প্যাক এবং ${settings.rewarded_pass_hours} ঘণ্টার প্রো পাস চালু হয়েছে।`) : t(`Ad-Free Pass activated for ${settings.rewarded_pass_hours} hours!`, `${settings.rewarded_pass_hours} ঘণ্টার জন্য বিজ্ঞাপন-মুক্ত প্রো পাস চালু হয়েছে!`)
			});
		} catch (err) {
			setBannerMsg({
				type: "err",
				text: err instanceof Error ? err.message : t("Could not activate pass.", "পাস চালু করা যায়নি।")
			});
		}
	};
	const handleSubmitOrder = async (e) => {
		e.preventDefault();
		setSubmittingOrder(true);
		setBannerMsg(null);
		try {
			const amount = selectedPlan === "season" ? settings.pro_season_bdt : settings.pro_monthly_bdt;
			await submitProOrder(currentUser, {
				plan_id: selectedPlan,
				amount_bdt: amount,
				payment_method: paymentMethod,
				sender_number: senderNumber,
				trx_id: trxId
			});
			setSenderNumber("");
			setTrxId("");
			setBannerMsg({
				type: "ok",
				text: t("Payment TrxID submitted! Admin verification will unlock your HSC Pro badge shortly.", "পেমেন্ট TrxID জমা হয়েছে! অ্যাডমিন যাচাই করলেই আপনার HSC প্রো ব্যাজ চালু হবে।")
			});
		} catch (err) {
			setBannerMsg({
				type: "err",
				text: err instanceof Error ? err.message : t("Submission failed.", "জমা দেওয়া যায়নি।")
			});
		} finally {
			setSubmittingOrder(false);
		}
	};
	const handleSaveSettings = async (e) => {
		e.preventDefault();
		setSavingSettings(true);
		setBannerMsg(null);
		try {
			await saveMonetizationSettings(currentUser, {
				ads_enabled: cfgAdsEnabled,
				adsense_client_id: cfgAdsenseClient,
				adsense_slot_feed: cfgSlotFeed,
				adsense_slot_rail: cfgSlotRail,
				adsense_slot_interstitial: cfgSlotInterstitial,
				interstitial_enabled: cfgInterstitialEnabled,
				auto_sync_enabled: cfgAutoSyncEnabled,
				adsense_auto_ads: cfgAdsenseAutoAds,
				ad_rotation_seconds: Math.max(15, Math.min(300, Number(cfgRotationSeconds) || 45)),
				ad_source_mode: cfgSourceMode,
				auto_hide_unfilled: cfgAutoHideUnfilled,
				ad_feed_url: cfgAdFeedUrl.trim(),
				bkash_enabled: settings.bkash_enabled,
				nagad_enabled: settings.nagad_enabled,
				rocket_enabled: settings.rocket_enabled,
				bkash_masked: settings.bkash_masked,
				nagad_masked: settings.nagad_masked,
				rocket_masked: settings.rocket_masked,
				hosted_bkash_url: cfgHostedBkash,
				hosted_nagad_url: cfgHostedNagad,
				pro_monthly_bdt: Number(cfgMonthlyBdt) || 99,
				pro_season_bdt: Number(cfgSeasonBdt) || 499,
				rewarded_pass_hours: Number(cfgRewardHours) || 24
			});
			setBannerMsg({
				type: "ok",
				text: t("Auto-Sync Ad Engine, AdSense, hosted payment links & pricing saved live!", "অটো-সিঙ্ক বিজ্ঞাপন, AdSense, হোস্টেড লিংক ও মূল্য সেটিংস লাইভ সংরক্ষিত হয়েছে!")
			});
		} catch (err) {
			setBannerMsg({
				type: "err",
				text: err instanceof Error ? err.message : t("Failed to save settings.", "সেটিংস সেভ হয়নি।")
			});
		} finally {
			setSavingSettings(false);
		}
	};
	const handleTestRemoteFeed = async () => {
		const cleanUrl = cfgAdFeedUrl.trim();
		if (!cleanUrl) {
			setFeedTestResult(t("Enter an https:// JSON ad feed URL first.", "আগে একটি https:// JSON অ্যাড ফিড লিংক দিন।"));
			return;
		}
		setTestingFeed(true);
		setFeedTestResult("");
		try {
			const res = await fetchRemoteSyncedAds({
				testUrl: cleanUrl,
				refresh: true
			});
			setFeedTestResult(t(`Synced ${res.ads.length} valid ad(s) from ${res.sourceHost}. Click Save to activate for all users.`, `${res.sourceHost} থেকে ${res.ads.length}টি বিজ্ঞাপন পাওয়া গেছে। সবার জন্য চালু করতে সেভ করুন।`));
		} catch (err) {
			setFeedTestResult(err instanceof Error ? err.message : t("Remote feed test failed.", "রিমোট ফিড পরীক্ষা ব্যর্থ হয়েছে।"));
		} finally {
			setTestingFeed(false);
		}
	};
	const handleSavePayoutVault = async (e) => {
		e.preventDefault();
		setSavingSecrets(true);
		setBannerMsg(null);
		try {
			await savePayoutSecrets(currentUser, settings, {
				bkash_number: secretBkash.trim(),
				nagad_number: secretNagad.trim(),
				rocket_number: secretRocket.trim()
			});
			setBannerMsg({
				type: "ok",
				text: t("Hidden wallet vault updated! Raw numbers stay hidden from students.", "গোপন ওয়ালেট ভল্ট আপডেট হয়েছে! সাধারণ শিক্ষার্থীরা আসল নম্বর দেখতে পাবে না।")
			});
		} catch (err) {
			setBannerMsg({
				type: "err",
				text: err instanceof Error ? err.message : t("Could not update vault.", "ভল্ট আপডেট করা যায়নি।")
			});
		} finally {
			setSavingSecrets(false);
		}
	};
	const handleCreateAd = async (e) => {
		e.preventDefault();
		setCreatingAd(true);
		setBannerMsg(null);
		try {
			await createSponsorAd(currentUser, {
				sponsor_name: adSponsor,
				title: adTitle,
				description: adDesc,
				cta_label: adCtaLabel || t("View Offer", "অফার দেখুন"),
				cta_url: adCtaUrl,
				video_url: adVideoUrl.trim(),
				placement: adPlacement,
				category: adCategory,
				price_badge: adPriceBadge,
				estimated_cpm_bdt: Number(adCpmBdt) || 0
			});
			setAdSponsor("");
			setAdTitle("");
			setAdDesc("");
			setAdCtaLabel("");
			setAdCtaUrl("");
			setAdVideoUrl("");
			setAdPriceBadge("");
			setBannerMsg({
				type: "ok",
				text: t("Sponsor / Video campaign published live!", "স্পন্সর / ভিডিও ক্যাম্পেইন প্রকাশিত হয়েছে!")
			});
		} catch (err) {
			setBannerMsg({
				type: "err",
				text: err instanceof Error ? err.message : t("Could not create campaign.", "ক্যাম্পেইন তৈরি হয়নি।")
			});
		} finally {
			setCreatingAd(false);
		}
	};
	const handleSeedStarterAds = async () => {
		setSeedingStarterAds(true);
		setBannerMsg(null);
		try {
			const existingTitles = new Set(ads.map((a) => a.title.trim().toLowerCase()));
			const starterPacks = [
				{
					sponsor_name: "Rokomari HSC Store",
					title: "HSC 2027 Test Paper & Guide Collection",
					description: "Official Board Question Banks, Royal & Panjeree Guides, and Formula Pocket Books delivered across Bangladesh.",
					cta_label: "Browse Books",
					cta_url: "https://www.rokomari.com/book/category/2111/hsc-books",
					video_url: "",
					placement: "feed",
					category: "Affiliate",
					price_badge: "UP TO 28% OFF",
					estimated_cpm_bdt: 140
				},
				{
					sponsor_name: "HSC Science Lab Partner",
					title: "HSC Physics & Chemistry Practical Formula Pack",
					description: "High-yield MCQ cheat sheets, vector/calculus notes, and board practical exam walkthroughs for 2027 candidates.",
					cta_label: "Explore Pack",
					cta_url: "https://hsc-os.ai.studio/subjects/hsc-physics-1st-2nd-paper",
					video_url: "",
					placement: "rail",
					category: "Course",
					price_badge: "HSC 2027",
					estimated_cpm_bdt: 110
				},
				{
					sponsor_name: "HSC Study Essentials",
					title: "Casio Scientific Calculator & Exam Kit",
					description: "Board-approved fx-991EX/CW scientific calculators & geometry box bundles curated for HSC Science exams.",
					cta_label: "View Exam Kit",
					cta_url: "https://www.rokomari.com/electronics/category/2144/scientific-calculator",
					video_url: "",
					placement: "formulas",
					category: "Sponsor",
					price_badge: "POPULAR",
					estimated_cpm_bdt: 95
				}
			];
			let createdCount = 0;
			for (const pack of starterPacks) {
				if (existingTitles.has(pack.title.toLowerCase())) continue;
				await createSponsorAd(currentUser, pack);
				createdCount += 1;
			}
			setBannerMsg({
				type: "ok",
				text: createdCount > 0 ? t(`Published ${createdCount} HSC Sponsor/Affiliate ad card(s) across Feed, Right Rail & Formula Vault!`, `ফিড, ডান সাইডবার এবং সূত্র ভাণ্ডারে ${createdCount}টি স্পন্সর/অ্যাফিলিয়েট কার্ড চালু করা হয়েছে!`) : t("Starter HSC Sponsor/Affiliate pack is already active.", "স্টার্টার HSC স্পন্সর/অ্যাফিলিয়েট কার্ডগুলো ইতোমধ্যেই চালু আছে।")
			});
		} catch (err) {
			setBannerMsg({
				type: "err",
				text: err instanceof Error ? err.message : t("Could not load starter ads.", "স্টার্টার বিজ্ঞাপন চালু করা যায়নি।")
			});
		} finally {
			setSeedingStarterAds(false);
		}
	};
	const handleReviewOrder = async (order, decision) => {
		setReviewingOrderId(order.id);
		setBannerMsg(null);
		try {
			await reviewProOrder(currentUser, order, decision, decision === "approved" ? "Verified & Pro activated" : "TrxID mismatch / unverified");
			setBannerMsg({
				type: "ok",
				text: decision === "approved" ? t(`Approved Pro for ${order.user_name}`, `${order.user_name}-এর প্রো অনুমোদিত হয়েছে`) : t(`Rejected order from ${order.user_name}`, `${order.user_name}-এর অর্ডার বাতিল করা হয়েছে`)
			});
		} catch (err) {
			setBannerMsg({
				type: "err",
				text: err instanceof Error ? err.message : t("Review failed.", "রিভিউ করা যায়নি।")
			});
		} finally {
			setReviewingOrderId(null);
		}
	};
	const passExpiryText = (0, import_react.useMemo)(() => {
		if (!myProPass?.expires_at) return "";
		const d = new Date(myProPass.expires_at);
		if (Number.isNaN(d.getTime())) return "";
		return d.toLocaleString(appLang === "bn" ? "bn-BD" : "en-US", {
			dateStyle: "medium",
			timeStyle: "short"
		});
	}, [myProPass?.expires_at, appLang]);
	const hostedCheckoutLinks = [{
		name: "bKash Payment Link",
		url: settings.hosted_bkash_url
	}, {
		name: "Nagad Payment Link",
		url: settings.hosted_nagad_url
	}].filter((item) => item.url.startsWith("https://"));
	const maskedPayoutList = [
		settings.bkash_enabled && settings.bkash_masked ? {
			name: "bKash",
			masked: settings.bkash_masked,
			color: "text-pink-600 dark:text-pink-400"
		} : null,
		settings.nagad_enabled && settings.nagad_masked ? {
			name: "Nagad",
			masked: settings.nagad_masked,
			color: "text-orange-600 dark:text-orange-400"
		} : null,
		settings.rocket_enabled && settings.rocket_masked ? {
			name: "Rocket",
			masked: settings.rocket_masked,
			color: "text-purple-600 dark:text-purple-400"
		} : null
	].filter((x) => Boolean(x));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 sm:p-6 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-violet-600/10 via-white to-amber-500/10 dark:from-violet-950/50 dark:via-zinc-950 dark:to-amber-950/20 p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-1.5 rounded-md bg-violet-100 dark:bg-violet-950/70 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-3.5 w-3.5 text-amber-500" }), t("HSC Pro, Support Us & Revenue Hub", "HSC প্রো, সাপোর্ট ও আয় কেন্দ্র")]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-bold text-zinc-950 dark:text-zinc-50",
								children: hasPro ? t("HSC Pro Ad-Free Access Active", "HSC প্রো বিজ্ঞাপন-মুক্ত অ্যাক্সেস চালু আছে") : t("Upgrade to HSC Pro, Support Us or Watch Spotlight", "HSC প্রো নিন, সাপোর্ট করুন অথবা স্পটলাইট দেখুন")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-600 dark:text-zinc-400 max-w-2xl",
								children: hasPro ? t(`Your account is Ad-Free (${myProPass?.plan_tier === "pro_season" ? "HSC Season Pro" : myProPass?.plan_tier === "pro_monthly" ? "Monthly Pro" : "24h Reward Pass"}) until ${passExpiryText}.`, `আপনার অ্যাকাউন্ট এখন বিজ্ঞাপন-মুক্ত (${passExpiryText} পর্যন্ত সক্রিয়)।`) : t("Unlock AI Mock & PDF Study Packs, remove ads via 10s Sponsor Spotlight, or support the developer securely with masked bKash/Nagad checkout.", "AI মক টেস্ট ও প্রিন্টেবল PDF প্যাক আনলক করুন, ১০ সেকেন্ড স্পন্সর স্পটলাইটে বিজ্ঞাপন বন্ধ করুন অথবা নিরাপদ বিকাশ/নগদ সাপোর্ট পাঠান।")
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `rounded-xl border px-3.5 py-2 text-xs font-semibold flex items-center gap-2 ${hasPro ? "border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`,
							children: hasPro ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "h-4 w-4 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Ad-Free Active", "বিজ্ঞাপন-মুক্ত চালু") })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "h-4 w-4 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("Free Ad-Supported", "ফ্রি (বিজ্ঞাপনসহ)") })] })
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 pt-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSubTab("pro"),
							className: `inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${subTab === "pro" ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "h-3.5 w-3.5" }), t("HSC Pro & AI Pack", "HSC প্রো ও AI প্যাক")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSubTab("support"),
							className: `inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${subTab === "support" ? "bg-pink-600 text-white" : "border border-pink-200 dark:border-pink-800/60 bg-pink-50/70 dark:bg-pink-950/30 text-pink-700 dark:text-pink-300 hover:bg-pink-100/70 dark:hover:bg-pink-950/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartHandshake, { className: "h-3.5 w-3.5" }), t("Support Us (bKash / Nagad)", "সাপোর্ট করুন (বিকাশ / নগদ)")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSubTab("deals"),
							className: `inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${subTab === "deals" ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5" }),
								t("Sponsors & Video Deals", "স্পন্সর ও ভিডিও অফার"),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-[10px] opacity-80",
									children: [
										"(",
										activeAds.length,
										")"
									]
								})
							]
						}),
						isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSubTab("studio"),
							className: `inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${subTab === "studio" ? "bg-amber-600 text-white" : "border border-amber-300 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-950/60"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }),
								t("Owner Earn Studio", "অ্যাডমিন আয় স্টুডিও"),
								pendingOrders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-md bg-rose-600 px-1.5 py-0.5 text-[10px] font-mono text-white",
									children: pendingOrders.length
								})
							]
						})
					]
				})]
			}),
			bannerMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `rounded-xl border px-4 py-3 text-xs font-medium flex items-center justify-between gap-2 ${bannerMsg.type === "ok" ? "border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200" : "border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bannerMsg.text }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setBannerMsg(null),
					className: "text-[11px] opacity-70 hover:opacity-100",
					children: t("Dismiss", "বন্ধ করুন")
				})]
			}),
			subTab === "pro" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-amber-200 dark:border-amber-800/50 bg-amber-50/60 dark:bg-amber-950/20 p-5 flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "h-4 w-4 text-amber-500" }), t(`Unlock ${settings.rewarded_pass_hours}h Free Ad-Free Pass + AI Mock Pack`, `ফ্রি ${settings.rewarded_pass_hours} ঘণ্টার প্রো পাস ও AI মক প্যাক আনলক করুন`)]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-600 dark:text-zinc-400",
								children: t("Open a 10-second Web Interstitial / Sponsor Video Spotlight to unlock Pro features for free.", "১০ সেকেন্ডের একটি স্পন্সর ভিডিও স্পটলাইট দেখেই সম্পূর্ণ ফ্রিতে প্রো সুবিধা আনলক করুন।")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openSpotlightModal("reward_pass"),
							className: "inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 px-4 py-2.5 text-xs font-bold text-zinc-950 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), t("Watch 10s Sponsor Spotlight", "১০ সেকেন্ড স্পটলাইট দেখুন")]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedPlan("monthly"),
							className: `text-left rounded-2xl border p-5 space-y-3 transition-all ${selectedPlan === "monthly" ? "border-violet-600 bg-violet-50/70 dark:bg-violet-950/30 ring-2 ring-violet-600/20" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-zinc-300 dark:hover:border-zinc-700"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
										children: t("Monthly Pro · 30 Days", "মাসিক প্রো · ৩০ দিন")
									}), selectedPlan === "monthly" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-violet-600 dark:text-violet-400" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-display text-3xl font-bold text-zinc-950 dark:text-zinc-50",
										children: ["৳", settings.pro_monthly_bdt]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-zinc-500",
										children: ["/ ", t("month", "মাস")]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-500 shrink-0" }), t("100% Ad-Free Feed, Formula Vault & Break Arena", "সম্পূর্ণ বিজ্ঞাপন-মুক্ত ফিড, সূত্র ভাণ্ডার ও গেম এরিনা")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-500 shrink-0" }), t("Unlimited Pro AI Mock Tests & Printable PDF Study Packs", "আনলিমিটেড AI মক টেস্ট ও প্রিন্টেবল PDF প্যাক")]
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedPlan("season"),
							className: `text-left rounded-2xl border p-5 space-y-3 transition-all ${selectedPlan === "season" ? "border-violet-600 bg-violet-50/70 dark:bg-violet-950/30 ring-2 ring-violet-600/20" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-zinc-300 dark:hover:border-zinc-700"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400",
										children: t("HSC Board Season · 6 Months", "HSC বোর্ড সিজন · ৬ মাস")
									}), selectedPlan === "season" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-violet-600 dark:text-violet-400" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-display text-3xl font-bold text-zinc-950 dark:text-zinc-50",
										children: ["৳", settings.pro_season_bdt]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-zinc-500",
										children: ["/ ", t("180 days", "১৮০ দিন")]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-500 shrink-0" }), t("Best value — full HSC exam season Ad-Free & AI Packs", "সেরা সাশ্রয় — পুরো HSC পরীক্ষার সিজন প্রো অ্যাক্সেস")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-500 shrink-0" }), t("Directly funds AI & Cloud server uptime", "AI ও ক্লাউড সার্ভার সচল রাখতে সরাসরি সহায়তা")]
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "h-4 w-4 text-violet-500" }), t("Complete Upgrade via bKash / Nagad", "বিকাশ / নগদ দিয়ে প্রো আপগ্রেড সম্পন্ন করুন")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-xs font-bold text-violet-600 dark:text-violet-400",
									children: ["৳", selectedPlan === "season" ? settings.pro_season_bdt : settings.pro_monthly_bdt]
								})]
							}),
							hostedCheckoutLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: hostedCheckoutLinks.map((lnk) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: lnk.url,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex items-center gap-1.5 rounded-xl bg-pink-600 hover:bg-pink-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-3.5 w-3.5" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lnk.name }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })
									]
								}, lnk.name))
							}),
							maskedPayoutList.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
								children: maskedPayoutList.map((pm) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-3 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: `text-[11px] font-bold ${pm.color}`,
											children: [pm.name, " Protected Wallet"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate",
											children: pm.masked
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5 text-zinc-400 shrink-0" })]
								}, pm.name))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-pink-200/80 dark:border-pink-800/40 bg-pink-50/50 dark:bg-pink-950/20 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-700 dark:text-zinc-300",
									children: t("Want to send a direct support gift or use Hosted Payment Request first? Open the Support Us tab.", "হোস্টেড লিংক বা সাপোর্ট রিকোয়েস্ট পাঠাতে চাইলে সাপোর্ট করুন ট্যাব ব্যবহার করুন।")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSubTab("support"),
									className: "font-semibold text-pink-600 dark:text-pink-400 hover:underline",
									children: t("Open Support Us ->", "সাপোর্ট ট্যাব খুলুন ->")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSubmitOrder,
								className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-semibold text-zinc-500 mb-1",
										children: t("Payment Method", "পেমেন্ট মাধ্যম")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: paymentMethod,
										onChange: (e) => setPaymentMethod(e.target.value),
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "bKash",
												children: "bKash"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "Nagad",
												children: "Nagad"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "Rocket",
												children: "Rocket"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "Bank/Card",
												children: "Bank / Card"
											})
										]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-semibold text-zinc-500 mb-1",
										children: t("Sender Number (Last digits ok)", "প্রেরকের নম্বর")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: senderNumber,
										onChange: (e) => setSenderNumber(e.target.value),
										placeholder: "01XXXXXXXXX",
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-semibold text-zinc-500 mb-1",
										children: t("Transaction ID (TrxID)", "ট্রানজেকশন আইডি (TrxID)")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: trxId,
										onChange: (e) => setTrxId(e.target.value),
										placeholder: "e.g. BL74K92X1Q",
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono uppercase"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "sm:col-span-3 flex items-center justify-end",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: submittingOrder,
											className: "rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 px-5 py-2.5 text-xs font-semibold text-white transition-colors",
											children: submittingOrder ? t("Submitting...", "জমা হচ্ছে...") : t("Submit TrxID for Verification", "যাচাইয়ের জন্য TrxID জমা দিন")
										})
									})
								]
							}),
							myOrders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-zinc-700 dark:text-zinc-300",
									children: t("My Upgrade Submissions", "আমার পেমেন্ট ইতিহাস")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: myOrders.map((ord) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-semibold text-zinc-900 dark:text-zinc-100",
												children: [
													ord.plan_id === "season" ? "HSC Season Pro" : "Monthly Pro",
													" · ৳",
													ord.amount_bdt,
													" (",
													ord.payment_method,
													")"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-mono text-zinc-500",
												children: [
													"TrxID: ",
													ord.trx_id,
													" · ",
													ord.sender_number,
													" · ",
													formatRelativeTime(ord.created_at)
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `rounded-md px-2 py-0.5 text-[11px] font-bold uppercase ${ord.status === "approved" ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300" : ord.status === "rejected" ? "bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300" : "bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300"}`,
											children: ord.status === "approved" ? t("Approved", "অনুমোদিত") : ord.status === "rejected" ? t("Rejected", "বাতিল") : t("Pending Review", "যাচাই চলছে")
										})]
									}, ord.id))
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProAiPackView, {
						currentUser,
						appLang,
						hasPro,
						spotlightUnlocked: aiPackUnlocked,
						onRequestSpotlightUnlock: () => openSpotlightModal("ai_pack")
					})
				]
			}),
			subTab === "support" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupportUsView, {
				currentUser,
				appLang,
				settings
			}),
			subTab === "deals" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 flex-wrap",
						children: [
							"All",
							"Video Spotlight",
							"Sponsor",
							"Affiliate",
							"Course"
						].map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setDealCategory(cat),
							className: `rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${dealCategory === cat ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
							children: cat === "All" ? t("All Offers", "সব অফার") : cat === "Video Spotlight" ? t("Video Spotlights", "ভিডিও স্পটলাইট") : cat === "Affiliate" ? t("Affiliate Books", "অ্যাফিলিয়েট বই") : cat === "Course" ? t("HSC Courses", "HSC কোর্স") : t("Sponsors", "স্পন্সর")
						}, cat))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full sm:w-64",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3.5 w-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: dealSearch,
							onChange: (e) => setDealSearch(e.target.value),
							placeholder: t("Search books, coaching, offers...", "বই, কোর্স বা অফার খুঁজুন..."),
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 pl-8 pr-3 py-1.5 text-xs"
						})]
					})]
				}), filteredDeals.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-10 text-center space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-8 w-8 text-zinc-400 mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-zinc-800 dark:text-zinc-200",
							children: t("No partner deals published yet", "এখনো কোনো পার্টনার অফার যোগ করা হয়নি")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 max-w-md mx-auto",
							children: isAdmin ? t("Open the Owner Earn Studio tab to add Rokomari affiliate books, coaching courses, or Video Spotlights.", "রকমারি অ্যাফিলিয়েট বই, কোর্স বা ভিডিও স্পটলাইট যোগ করতে অ্যাডমিন আয় স্টুডিও ট্যাব খুলুন।") : t("Verified HSC books, test paper discounts, and sponsor video offers added by the admin will appear here.", "অ্যাডমিন কর্তৃক যুক্ত যাচাইকৃত HSC বই, টেস্ট পেপার ও স্পন্সর অফার এখানে দেখা যাবে।")
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-4",
					children: filteredDeals.map((ad) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 flex flex-col justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "rounded-md bg-violet-100 dark:bg-violet-950/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300",
										children: [
											ad.category,
											" · ",
											ad.sponsor_name
										]
									}), ad.price_badge && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-3 w-3" }), ad.price_badge]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
									children: ad.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed",
									children: ad.description
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-900 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] text-zinc-400",
								children: [
									t("Placement", "প্লেসমেন্ট"),
									": ",
									ad.placement
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									(ad.video_url || ad.category === "Video Spotlight" || ad.placement === "interstitial") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openSpotlightModal("reward_pass", ad),
										className: "inline-flex items-center gap-1 rounded-xl border border-amber-300 dark:border-amber-700 px-3 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/30",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-3.5 w-3.5" }), t("Watch Spotlight", "স্পটলাইট দেখুন")]
									}),
									!isRemoteSyncedAd(ad) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: ad.cta_url,
										target: "_blank",
										rel: "noopener noreferrer",
										onClick: () => void recordSponsorClick(ad.id),
										className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ad.cta_label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
									}),
									isRemoteSyncedAd(ad) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: ad.cta_url,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ad.cta_label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
									})
								]
							})]
						})]
					}, ad.id))
				})]
			}),
			subTab === "studio" && isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-semibold text-zinc-500 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "h-3.5 w-3.5 text-emerald-500" }), t("Verified Pro Revenue", "প্রো সদস্য আয়")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50",
									children: ["৳", analytics.approvedOrdersRevenue]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-semibold text-zinc-500 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-3.5 w-3.5 text-amber-500" }), t("Est. Sponsor CPM Value", "আনুমানিক স্পন্সর আয়")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50",
									children: ["৳", analytics.estAdRevenue.toFixed(2)]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-semibold text-zinc-500 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5 text-violet-500" }), t("Ad Impressions", "মোট ইমপ্রেশন")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50",
									children: analytics.totalImpressions
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-semibold text-zinc-500 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MousePointerClick, { className: "h-3.5 w-3.5 text-sky-500" }), t("Clicks / CTR", "ক্লিক ও CTR")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50",
									children: [
										analytics.totalClicks,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-mono text-zinc-500",
											children: [
												"(",
												analytics.ctr.toFixed(1),
												"%)"
											]
										})
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-sky-200 dark:border-sky-800/60 bg-sky-50/50 dark:bg-sky-950/20 p-5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-4 w-4 text-sky-600 dark:text-sky-400" }), t("Google AdSense Web Readiness & Why Preview Shows Fallback", "Google AdSense স্ট্যাটাস ও ডায়াগনস্টিকস")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openSpotlightModal("preview"),
										className: "inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3 py-1.5 text-xs font-semibold hover:opacity-90",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-3.5 w-3.5" }), t("Preview Interstitial Ad Break", "ইন্টারস্টিশিয়াল প্রিভিউ")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "/ads.txt",
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center gap-1 rounded-xl border border-sky-300 dark:border-sky-700 px-3 py-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 hover:bg-sky-100/60 dark:hover:bg-sky-900/30",
										children: ["/ads.txt", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Publisher ID (ca-pub)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono font-bold ${adsenseDiagnostics.hasValidPub ? "text-emerald-600" : "text-rose-500"}`,
											children: adsenseDiagnostics.hasValidPub ? "VALID" : "MISSING"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Feed Slot ID" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono font-bold ${adsenseDiagnostics.hasFeedSlot ? "text-emerald-600" : "text-amber-500"}`,
											children: adsenseDiagnostics.hasFeedSlot ? "READY" : "NOT SET"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Right Rail Slot ID" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono font-bold ${adsenseDiagnostics.hasRailSlot ? "text-emerald-600" : "text-amber-500"}`,
											children: adsenseDiagnostics.hasRailSlot ? "READY" : "NOT SET"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Interstitial Slot ID" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono font-bold ${adsenseDiagnostics.hasInterstitialSlot ? "text-emerald-600" : "text-amber-500"}`,
											children: adsenseDiagnostics.hasInterstitialSlot ? "READY" : "FALLBACK"
										})]
									})
								]
							}),
							(!adsenseDiagnostics.hasFeedSlot || !adsenseDiagnostics.hasRailSlot || adsenseDiagnostics.isPreviewOrLocal) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-amber-300/80 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 shrink-0 mt-0.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: t(`Why AdSense Ads May Not Show Yet (${adsenseDiagnostics.host || "localhost"})`, `AdSense বিজ্ঞাপন কেন এখনো দেখাচ্ছে না (${adsenseDiagnostics.host || "localhost"})`)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "list-disc pl-4 text-[11px] leading-relaxed space-y-0.5",
										children: [(!adsenseDiagnostics.hasFeedSlot || !adsenseDiagnostics.hasRailSlot) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("Missing Display Ad Unit Slot IDs: In Google AdSense -> Ads -> By ad unit -> Display ads, create units for Feed & Right Rail, then paste their 10-digit Slot IDs below and click Save Monetization Settings.", "স্লট আইডি দেওয়া হয়নি: Google AdSense -> Ads -> By ad unit -> Display ads থেকে ফিড ও রাইট রেইলের জন্য অ্যাড ইউনিট তৈরি করে নিচের ঘরগুলোতে ১০-সংখ্যার Slot ID বসিয়ে সংরক্ষণ করুন।") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("AdSense Site Approval: Ensure hsc-os.ai.studio is added & verified as \"Ready\" inside AdSense -> Sites (preview/localhost iframes do not serve live paid Google ads and automatically fall back to Sponsor/Affiliate cards).", "ডোমেইন অনুমোদন: AdSense -> Sites সেকশনে আপনার ডোমেইন \"Ready\" থাকতে হবে। প্রিভিউ/লোকালহোস্ট লিংকে Google পেইড অ্যাড দেয় না—তাই ব্যাকআপ হিসেবে স্পন্সর/অ্যাফিলিয়েট কার্ড ও প্রো প্যাক চালু রাখা হয়েছে।") })]
									})]
								})]
							}),
							adsenseDiagnostics.adsTxtLine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-[11px] font-mono",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: adsenseDiagnostics.adsTxtLine
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: async () => {
										try {
											await navigator.clipboard.writeText(adsenseDiagnostics.adsTxtLine);
											setCopiedAdsTxt(true);
											window.setTimeout(() => setCopiedAdsTxt(false), 1800);
										} catch {}
									},
									className: "text-violet-600 dark:text-violet-400 font-sans font-semibold hover:underline shrink-0",
									children: copiedAdsTxt ? "Copied!" : "Copy /ads.txt line"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "h-4 w-4 text-emerald-500" }), t("Pro Membership TrxID Verification Queue", "প্রো সদস্য পেমেন্ট যাচাই তালিকা")]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-mono text-zinc-500",
								children: [
									pendingOrders.length,
									" ",
									t("pending", "অপেক্ষমান")
								]
							})]
						}), orders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500",
							children: t("No Pro subscription orders received yet.", "এখনো কোনো প্রো সাবস্ক্রিপশন অর্ডার আসেনি।")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2.5",
							children: orders.slice(0, 20).map((ord) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-bold text-zinc-950 dark:text-zinc-50",
										children: [
											ord.user_name,
											" · ",
											ord.plan_id === "season" ? "Season (180d)" : "Monthly (30d)",
											" · ৳",
											ord.amount_bdt
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-[11px] text-zinc-500",
										children: [
											ord.payment_method,
											" · ",
											ord.sender_number,
											" · TrxID: ",
											ord.trx_id,
											" ·",
											" ",
											formatRelativeTime(ord.created_at)
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-2",
									children: ord.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: reviewingOrderId === ord.id,
										onClick: () => void handleReviewOrder(ord, "approved"),
										className: "inline-flex items-center gap-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 px-3 py-1.5 text-xs font-semibold text-white",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), t("Approve & Grant Pro", "অনুমোদন ও প্রো দিন")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: reviewingOrderId === ord.id,
										onClick: () => void handleReviewOrder(ord, "rejected"),
										className: "inline-flex items-center gap-1 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 px-3 py-1.5 text-xs font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5" }), t("Reject", "বাতিল")]
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `rounded-md px-2.5 py-1 text-[11px] font-bold uppercase ${ord.status === "approved" ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300" : "bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300"}`,
										children: ord.status
									})
								})]
							}, ord.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSavePayoutVault,
						className: "rounded-2xl border border-amber-300/70 dark:border-amber-800/60 bg-amber-50/40 dark:bg-amber-950/15 p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4 text-amber-600 dark:text-amber-400" }), t("Hidden Receiving Wallet Vault (Admin-Only)", "গোপন পেমেন্ট নম্বর ভল্ট (শুধু অ্যাডমিন)")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500 mt-0.5",
									children: t("Students never see raw numbers—only masked badges like 018••••4505.", "শিক্ষার্থীরা কখনো আসল নম্বর দেখবে না—শুধু মাস্ক করা নম্বর দেখানো হবে।")
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowRawSecrets((v) => !v),
									className: "inline-flex items-center gap-1 rounded-xl border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 text-[11px] font-semibold",
									children: [showRawSecrets ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), showRawSecrets ? t("Mask Numbers", "লুকান") : t("Reveal Numbers", "দেখুন")]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-[11px] font-semibold text-zinc-500 mb-1",
										children: [
											"bKash Number (",
											maskWalletNumber(secretBkash || payoutSecrets?.bkash_number || ""),
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showRawSecrets ? "text" : "password",
										value: secretBkash,
										onChange: (e) => setSecretBkash(e.target.value),
										placeholder: "01XXXXXXXXX",
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-[11px] font-semibold text-zinc-500 mb-1",
										children: [
											"Nagad Number (",
											maskWalletNumber(secretNagad || payoutSecrets?.nagad_number || "") || settings.nagad_masked,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showRawSecrets ? "text" : "password",
										value: secretNagad,
										onChange: (e) => setSecretNagad(e.target.value),
										placeholder: "01XXXXXXXXX",
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-semibold text-zinc-500 mb-1",
										children: "Rocket Number (Optional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showRawSecrets ? "text" : "password",
										value: secretRocket,
										onChange: (e) => setSecretRocket(e.target.value),
										placeholder: "Optional",
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: savingSecrets,
									className: "rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-60 px-4 py-2 text-xs font-semibold text-white",
									children: savingSecrets ? t("Updating Vault...", "আপডেট হচ্ছে...") : t("Save Hidden Wallet Vault", "গোপন ভল্ট সংরক্ষণ করুন")
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSaveSettings,
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "h-4 w-4 text-violet-500" }), t("AdSense, Hosted Payment Links & Pricing", "AdSense, হোস্টেড লিংক ও মূল্য সেটিংস")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-2 text-xs font-semibold cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: cfgAdsEnabled,
											onChange: (e) => setCfgAdsEnabled(e.target.checked),
											className: "rounded border-zinc-300 text-violet-600 focus:ring-violet-500"
										}), t("Enable Ads for Free Users", "বিজ্ঞাপন চালু রাখুন")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex items-center gap-2 text-xs font-semibold cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: cfgInterstitialEnabled,
											onChange: (e) => setCfgInterstitialEnabled(e.target.checked),
											className: "rounded border-zinc-300 text-violet-600 focus:ring-violet-500"
										}), t("Enable Interstitial Spotlights", "ইন্টারস্টিশিয়াল চালু রাখুন")]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-semibold text-zinc-500 mb-1",
										children: "Google AdSense Publisher ID"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: cfgAdsenseClient,
										onChange: (e) => setCfgAdsenseClient(e.target.value),
										placeholder: "ca-pub-1234567890123456",
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-semibold text-zinc-500 mb-1",
										children: "Feed Ad Slot ID"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: cfgSlotFeed,
										onChange: (e) => setCfgSlotFeed(e.target.value),
										placeholder: "1234567890",
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-semibold text-zinc-500 mb-1",
										children: "Right Rail Ad Slot ID"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: cfgSlotRail,
										onChange: (e) => setCfgSlotRail(e.target.value),
										placeholder: "0987654321",
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-semibold text-zinc-500 mb-1",
										children: "Interstitial Ad Slot ID"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: cfgSlotInterstitial,
										onChange: (e) => setCfgSlotInterstitial(e.target.value),
										placeholder: "Optional web unit ID",
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-semibold text-zinc-500 mb-1",
											children: "Hosted bKash Payment Link (https://...)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "url",
											value: cfgHostedBkash,
											onChange: (e) => setCfgHostedBkash(e.target.value),
											placeholder: "https://shop.bkash.com/your-link (optional)",
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-semibold text-zinc-500 mb-1",
											children: "Hosted Nagad Payment Link (https://...)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "url",
											value: cfgHostedNagad,
											onChange: (e) => setCfgHostedNagad(e.target.value),
											placeholder: "https://... (optional)",
											className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-semibold text-zinc-500 mb-1",
										children: t("Monthly Price (BDT)", "মাসিক মূল্য (টাকা)")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 1,
										value: cfgMonthlyBdt,
										onChange: (e) => setCfgMonthlyBdt(e.target.value),
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-semibold text-zinc-500 mb-1",
										children: t("Season Price (BDT)", "সিজন মূল্য (টাকা)")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 1,
										value: cfgSeasonBdt,
										onChange: (e) => setCfgSeasonBdt(e.target.value),
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[11px] font-semibold text-zinc-500 mb-1",
										children: t("Reward Pass Hours", "ফ্রি পাস সময় (ঘণ্টা)")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 1,
										max: 168,
										value: cfgRewardHours,
										onChange: (e) => setCfgRewardHours(e.target.value),
										className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5 text-emerald-500" }), t("Automatic Ad Sync & Auto-Controller", "স্বয়ংক্রিয় বিজ্ঞাপন সিঙ্ক ও অটো-কন্ট্রোল")]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-zinc-500",
											children: t(`${activeAds.length} active ad(s) synced · AdSense Auto Ads ${cfgAdsenseAutoAds ? "ON" : "OFF"}`, `${activeAds.length}টি সক্রিয় বিজ্ঞাপন সিঙ্কড · AdSense অটো অ্যাড ${cfgAdsenseAutoAds ? "চালু" : "বন্ধ"}`)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex items-center gap-2 text-xs font-semibold cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: cfgAutoSyncEnabled,
													onChange: (e) => setCfgAutoSyncEnabled(e.target.checked),
													className: "rounded border-zinc-300 text-violet-600 focus:ring-violet-500"
												}), t("Auto-Sync & Rotate Available Ads", "উপলব্ধ বিজ্ঞাপন অটো-সিঙ্ক ও রোটেট করুন")]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex items-center gap-2 text-xs font-semibold cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: cfgAdsenseAutoAds,
													onChange: (e) => setCfgAdsenseAutoAds(e.target.checked),
													className: "rounded border-zinc-300 text-violet-600 focus:ring-violet-500"
												}), t("Google AdSense Auto Ads", "Google AdSense অটো অ্যাডস")]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex items-center gap-2 text-xs font-semibold cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: cfgAutoHideUnfilled,
													onChange: (e) => setCfgAutoHideUnfilled(e.target.checked),
													className: "rounded border-zinc-300 text-violet-600 focus:ring-violet-500"
												}), t("Auto-Hide Unfilled Slots", "ফাঁকা অ্যাড স্লট অটো-লুকান")]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-semibold text-zinc-500 mb-1",
												children: t("Priority Mode", "প্রায়োরিটি মোড")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: cfgSourceMode,
												onChange: (e) => setCfgSourceMode(e.target.value),
												className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "auto",
														children: t("Auto (Best Available + Fallback)", "অটো (সেরা উপলব্ধ + ফলব্যাক)")
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "adsense_first",
														children: t("AdSense First (Sponsor Fallback)", "AdSense আগে (স্পন্সর ফলব্যাক)")
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "sponsors_first",
														children: t("Sponsors First (AdSense Fallback)", "স্পন্সর আগে (AdSense ফলব্যাক)")
													})
												]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-semibold text-zinc-500 mb-1",
												children: t("Auto-Rotate Interval (sec)", "অটো-রোটেশন সময় (সেকেন্ড)")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 15,
												max: 300,
												value: cfgRotationSeconds,
												onChange: (e) => setCfgRotationSeconds(e.target.value),
												className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "sm:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-semibold text-zinc-500 mb-1",
													children: t("Optional External JSON Ad Feed URL (https://...)", "ঐচ্ছিক রিমোট JSON অ্যাড ফিড লিংক (https://...)")
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "url",
														value: cfgAdFeedUrl,
														onChange: (e) => setCfgAdFeedUrl(e.target.value),
														placeholder: "https://example.com/hsc-ads.json (optional)",
														className: "flex-1 min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: testingFeed,
														onClick: () => void handleTestRemoteFeed(),
														className: "shrink-0 rounded-xl border border-zinc-300 dark:border-zinc-700 px-3 py-2 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900 disabled:opacity-50",
														children: testingFeed ? "..." : t("Test Sync", "সিঙ্ক পরীক্ষা")
													})]
												})]
											})
										]
									}),
									feedTestResult && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-sky-700 dark:text-sky-300 font-medium",
										children: feedTestResult
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: savingSettings,
									className: "rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 px-5 py-2 text-xs font-semibold text-white transition-colors",
									children: savingSettings ? t("Saving...", "সংরক্ষণ হচ্ছে...") : t("Save Monetization Settings", "সেটিংস সংরক্ষণ করুন")
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 text-violet-500" }), t("Create Sponsor, Affiliate or Video Spotlight Ad", "নতুন স্পন্সর / ভিডিও স্পটলাইট যোগ করুন")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: seedingStarterAds,
									onClick: () => void handleSeedStarterAds(),
									className: "inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/70 disabled:opacity-60",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), seedingStarterAds ? t("Loading Starter Pack...", "চালু হচ্ছে...") : t("Load Ready HSC Sponsor & Affiliate Pack", "রেডি HSC স্পন্সর প্যাক লোড করুন")]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleCreateAd,
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: adSponsor,
										onChange: (e) => setAdSponsor(e.target.value),
										placeholder: t("Sponsor / Store Name (e.g. Rokomari)", "স্পন্সর নাম (যেমন: রকমারি)"),
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: adTitle,
										onChange: (e) => setAdTitle(e.target.value),
										placeholder: t("Headline (e.g. HSC Test Paper 25% Off)", "শিরোনাম (যেমন: টেস্ট পেপারে ২৫% ছাড়)"),
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "url",
										required: true,
										value: adCtaUrl,
										onChange: (e) => setAdCtaUrl(e.target.value),
										placeholder: "CTA URL (https://...)",
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: adDesc,
										onChange: (e) => setAdDesc(e.target.value),
										placeholder: t("Short pitch or offer details", "সংক্ষিপ্ত বিবরণ বা অফারের তথ্য"),
										className: "sm:col-span-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: adCtaLabel,
										onChange: (e) => setAdCtaLabel(e.target.value),
										placeholder: t("CTA Button (e.g. Claim Discount)", "বাটন টেক্সট (যেমন: অর্ডার করুন)"),
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "url",
										value: adVideoUrl,
										onChange: (e) => setAdVideoUrl(e.target.value),
										placeholder: "Optional MP4/YouTube URL (https://...)",
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: adPlacement,
										onChange: (e) => setAdPlacement(e.target.value),
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "feed",
												children: t("Placement: Study Feed", "প্লেসমেন্ট: স্টাডি ফিড")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "rail",
												children: t("Placement: Right Rail", "প্লেসমেন্ট: ডান সাইডবার")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "games",
												children: t("Placement: Break Arena", "প্লেসমেন্ট: ব্রেক এরিনা")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "formulas",
												children: t("Placement: Formula Vault", "প্লেসমেন্ট: সূত্র ভাণ্ডার")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "interstitial",
												children: t("Placement: Interstitial Spotlight", "প্লেসমেন্ট: ইন্টারস্টিশিয়াল স্পটলাইট")
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: adCategory,
										onChange: (e) => setAdCategory(e.target.value),
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "Sponsor",
												children: "Sponsor"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "Video Spotlight",
												children: "Video Spotlight"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "Affiliate",
												children: "Affiliate"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "Course",
												children: "Course"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2 sm:col-span-2 lg:col-span-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: adPriceBadge,
												onChange: (e) => setAdPriceBadge(e.target.value),
												placeholder: t("Badge (20% OFF)", "ব্যাজ (যেমন: 20% OFF)"),
												className: "flex-1 min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 0,
												value: adCpmBdt,
												onChange: (e) => setAdCpmBdt(e.target.value),
												placeholder: "CPM ৳",
												title: t("Estimated CPM in BDT per 1,000 impressions", "প্রতি ১,০০০ ইমপ্রেশনে সম্ভাব্য টাকা"),
												className: "w-28 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-2 text-xs font-mono"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "submit",
												disabled: creatingAd,
												className: "inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:opacity-90 disabled:opacity-60 px-4 py-2 text-xs font-semibold shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), creatingAd ? t("Publishing...", "প্রকাশ হচ্ছে...") : t("Publish Live Ad", "লাইভ বিজ্ঞাপন প্রকাশ করুন")]
											})
										]
									})
								]
							}),
							ads.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2.5",
								children: ads.map((ad) => {
									const isRemote = isRemoteSyncedAd(ad);
									const adCtr = ad.impressions > 0 ? (ad.clicks / ad.impressions * 100).toFixed(1) : "0.0";
									const adEstBdt = (ad.impressions / 1e3 * (ad.estimated_cpm_bdt || 0)).toFixed(2);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1 space-y-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 flex-wrap",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase ${ad.active ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"}`,
														children: isRemote ? t("Auto Feed", "অটো ফিড") : ad.active ? t("Active", "সক্রিয়") : t("Paused", "স্থগিত")
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[11px] font-semibold text-violet-600 dark:text-violet-400",
														children: [
															ad.category,
															" · ",
															ad.placement
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate",
														children: [
															ad.title,
															" (",
															ad.sponsor_name,
															")"
														]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-mono text-zinc-500",
												children: isRemote ? t("Synced automatically from external JSON ad feed", "রিমোট JSON অ্যাড ফিড থেকে স্বয়ংক্রিয়ভাবে সিঙ্ক হয়েছে") : `${ad.impressions} views · ${ad.clicks} clicks · ${adCtr}% CTR · Est. ৳${adEstBdt}`
											})]
										}), !isRemote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void toggleSponsorAdActive(currentUser, ad.id, !ad.active),
												className: "inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-[11px] font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900",
												children: ad.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-3 w-3" }), t("Pause", "বিরতি")] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3 w-3" }), t("Resume", "চালু")] })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void deleteSponsorAd(currentUser, ad.id),
												"aria-label": t("Delete campaign", "বিজ্ঞাপন মুছুন"),
												className: "rounded-lg border border-rose-200 dark:border-rose-900/50 p-1.5 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
											})]
										})]
									}, ad.id);
								})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SponsorInterstitialModal, {
				open: spotlightOpen,
				onClose: () => setSpotlightOpen(false),
				onRewardEarned: handleSpotlightReward,
				rewardLabelEn: spotlightMode === "preview" ? "Close Preview" : spotlightMode === "ai_pack" ? "Unlock Pro AI Mock & PDF Packs" : `Claim ${settings.rewarded_pass_hours}h Ad-Free Pass`,
				rewardLabelBn: spotlightMode === "preview" ? "প্রিভিউ বন্ধ করুন" : spotlightMode === "ai_pack" ? "প্রো AI প্যাক আনলক করুন" : `${settings.rewarded_pass_hours} ঘণ্টার প্রো পাস সংগ্রহ করুন`,
				settings,
				ads,
				appLang,
				preferredAd: spotlightAdTarget,
				isPro: hasPro,
				allowPreview: spotlightMode === "preview"
			})
		]
	});
}
export { MonetizationView };
