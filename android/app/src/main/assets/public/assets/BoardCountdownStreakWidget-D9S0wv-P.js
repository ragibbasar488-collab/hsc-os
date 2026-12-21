import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { D as Star, F as ShieldCheck, Mn as Calendar, R as Settings2, Sn as CircleCheck, Wt as Flame, ht as Medal, qn as Award, sn as Crown, t as Zap, tr as require_react, w as Target, y as Trophy } from "./vendor-icons-D8IG7mMx.js";
import { n as tLabel } from "./i18n-B57dnCNP.js";
import { checkinStudyStreak, subscribeToMockTestScores, subscribeToStudyStreaks, updateExamTarget } from "./store-CslJW0zv.js";
import { b as Avatar } from "./AuthenticatedApp-D4Kfhqaw.js";
import { t as require_jsx_runtime } from "./vendor-react-a1lueAoP.js";
// src/lib/milestoneBadges.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var ACADEMIC_MILESTONE_BADGES = [
	{
		id: "streak_30",
		category: "streak",
		name: "30-Day Titan",
		nameBn: "৩০-দিন টাইটান",
		shortLabel: "30d Titan",
		shortLabelBn: "৩০দিন",
		description: "Maintain a 30-day daily study streak.",
		descriptionBn: "টানা ৩০ দিন দৈনিক স্টাডি স্ট্রিক বজায় রাখুন।",
		threshold: 30,
		unitLabel: "days",
		unitLabelBn: "দিন",
		priority: 100,
		icon: "crown",
		pillClass: "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/30",
		cardClass: "border-fuchsia-500/40 bg-fuchsia-500/10"
	},
	{
		id: "streak_14",
		category: "streak",
		name: "14-Day Legend",
		nameBn: "১৪-দিন লিজেন্ড",
		shortLabel: "14d Legend",
		shortLabelBn: "১৪দিন",
		description: "Maintain a 14-day daily study streak.",
		descriptionBn: "টানা ১৪ দিন দৈনিক স্টাডি স্ট্রিক বজায় রাখুন।",
		threshold: 14,
		unitLabel: "days",
		unitLabelBn: "দিন",
		priority: 85,
		icon: "star",
		pillClass: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",
		cardClass: "border-rose-500/40 bg-rose-500/10"
	},
	{
		id: "streak_7",
		category: "streak",
		name: "7-Day Warrior",
		nameBn: "৭-দিন ওয়ারিয়র",
		shortLabel: "7d Warrior",
		shortLabelBn: "৭দিন",
		description: "Maintain a full 7-day study streak.",
		descriptionBn: "সপ্তাহজুড়ে ৭ দিন দৈনিক স্টাডি স্ট্রিক ধরে রাখুন।",
		threshold: 7,
		unitLabel: "days",
		unitLabelBn: "দিন",
		priority: 70,
		icon: "flame",
		pillClass: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
		cardClass: "border-amber-500/40 bg-amber-500/10"
	},
	{
		id: "streak_3",
		category: "streak",
		name: "3-Day Spark",
		nameBn: "৩-দিন স্পার্ক",
		shortLabel: "3d Spark",
		shortLabelBn: "৩দিন",
		description: "Reach a 3-day consecutive study streak.",
		descriptionBn: "টানা ৩ দিন দৈনিক স্টাডি চেক-ইন সম্পন্ন করুন।",
		threshold: 3,
		unitLabel: "days",
		unitLabelBn: "দিন",
		priority: 50,
		icon: "flame",
		pillClass: "bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30",
		cardClass: "border-orange-500/40 bg-orange-500/10"
	},
	{
		id: "mock_15",
		category: "mock",
		name: "Mock Master",
		nameBn: "মক মাস্টার",
		shortLabel: "15+ Mocks",
		shortLabelBn: "১৫+ মক",
		description: "Complete 15 timed HSC Pro mock tests.",
		descriptionBn: "মোট ১৫টি টাইমড HSC প্রো মক টেস্ট সম্পন্ন করুন।",
		threshold: 15,
		unitLabel: "tests",
		unitLabelBn: "টেস্ট",
		priority: 95,
		icon: "trophy",
		pillClass: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
		cardClass: "border-amber-500/40 bg-amber-500/10"
	},
	{
		id: "mock_90",
		category: "mock",
		name: "90% Sharpshooter",
		nameBn: "৯০% শার্পশুটার",
		shortLabel: "90%+ Ace",
		shortLabelBn: "৯০%+ স্কোর",
		description: "Score 90% or higher accuracy in any mock test.",
		descriptionBn: "যেকোনো মক টেস্টে ৯০% বা তার বেশি সঠিকতা অর্জন করুন।",
		threshold: 90,
		unitLabel: "% acc",
		unitLabelBn: "% সঠিক",
		priority: 90,
		icon: "target",
		pillClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
		cardClass: "border-emerald-500/40 bg-emerald-500/10"
	},
	{
		id: "mock_5",
		category: "mock",
		name: "Quiz Challenger",
		nameBn: "কুইজ চ্যালেঞ্জার",
		shortLabel: "5+ Mocks",
		shortLabelBn: "৫+ মক",
		description: "Complete 5 timed HSC Pro mock tests.",
		descriptionBn: "মোট ৫টি টাইমড HSC প্রো মক টেস্ট সম্পন্ন করুন।",
		threshold: 5,
		unitLabel: "tests",
		unitLabelBn: "টেস্ট",
		priority: 65,
		icon: "zap",
		pillClass: "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
		cardClass: "border-violet-500/40 bg-violet-500/10"
	},
	{
		id: "mock_1",
		category: "mock",
		name: "First Mock",
		nameBn: "প্রথম মক",
		shortLabel: "1st Mock",
		shortLabelBn: "১ম মক",
		description: "Complete your first timed HSC mock test.",
		descriptionBn: "আপনার প্রথম টাইমড HSC মক টেস্ট সম্পন্ন করুন।",
		threshold: 1,
		unitLabel: "test",
		unitLabelBn: "টেস্ট",
		priority: 40,
		icon: "shield",
		pillClass: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
		cardClass: "border-sky-500/40 bg-sky-500/10"
	}
];
function computeStudentMilestones(uid, streaks, mockScores) {
	const streakRow = streaks.find((s) => s.uid === uid);
	const userMocks = mockScores.filter((m) => m.user_id === uid);
	const currentStreak = streakRow?.current_streak || 0;
	const longestStreak = streakRow?.longest_streak || 0;
	const effectiveStreak = Math.max(currentStreak, longestStreak);
	const totalMockTests = userMocks.reduce((sum, item) => sum + (item.attempts || 0), 0);
	const subjectsCompleted = userMocks.length;
	const bestAccuracy = userMocks.reduce((best, item) => Math.max(best, item.accuracy_pct || 0), 0);
	const progress = ACADEMIC_MILESTONE_BADGES.map((badge) => {
		let current = 0;
		if (badge.category === "streak") current = effectiveStreak;
		else if (badge.id === "mock_90") current = bestAccuracy;
		else current = totalMockTests;
		const unlocked = current >= badge.threshold;
		const pct = Math.min(100, Math.round(current / badge.threshold * 100));
		return {
			badge,
			unlocked,
			current,
			target: badge.threshold,
			pct
		};
	});
	return {
		uid,
		currentStreak,
		longestStreak,
		effectiveStreak,
		totalMockTests,
		subjectsCompleted,
		bestAccuracy,
		earned: progress.filter((item) => item.unlocked).map((item) => item.badge).sort((a, b) => b.priority - a.priority),
		progress
	};
}
function buildMilestoneMap(streaks, mockScores) {
	const uids = /* @__PURE__ */ new Set();
	for (const s of streaks) uids.add(s.uid);
	for (const m of mockScores) uids.add(m.user_id);
	const map = /* @__PURE__ */ new Map();
	for (const uid of uids) map.set(uid, computeStudentMilestones(uid, streaks, mockScores).earned);
	return map;
}
// src/components/MilestoneBadgePills.tsx
var import_jsx_runtime = require_jsx_runtime();
function renderMilestoneIcon(icon, className = "h-3 w-3") {
	switch (icon) {
		case "crown": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className });
		case "star": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className });
		case "flame": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className });
		case "trophy": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className });
		case "target": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className });
		case "zap": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className });
		case "award": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className });
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className });
	}
}
function MilestoneBadgePills({ badges, appLang = "en", maxVisible = 2 }) {
	if (!badges || badges.length === 0) return null;
	const isBn = appLang === "bn";
	const visible = badges.slice(0, maxVisible);
	const hiddenCount = Math.max(0, badges.length - visible.length);
	const allTooltip = badges.map((b) => isBn ? b.nameBn : b.name).join(" · ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex flex-wrap items-center gap-1 align-middle",
		title: allTooltip,
		children: [visible.map((badge) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			title: `${isBn ? badge.nameBn : badge.name} — ${isBn ? badge.descriptionBn : badge.description}`,
			className: `inline-flex items-center gap-0.5 rounded-md border px-1.5 py-0.5 text-[9.5px] font-bold leading-none ${badge.pillClass}`,
			children: [renderMilestoneIcon(badge.icon, "h-2.5 w-2.5 shrink-0"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? badge.shortLabelBn : badge.shortLabel })]
		}, badge.id)), hiddenCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			title: allTooltip,
			className: "inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 font-mono text-[9.5px] font-bold text-zinc-600 dark:text-zinc-300 leading-none",
			children: ["+", hiddenCount]
		})]
	});
}
// src/components/StreakLeaderboard.tsx
function StreakLeaderboard({ currentUser, appLang = "en", streaks: externalStreaks, mockScores: externalMockScores, loading: externalLoading }) {
	const t = (en, bn) => tLabel(appLang, en, bn);
	const [internalStreaks, setInternalStreaks] = (0, import_react.useState)([]);
	const [internalMockScores, setInternalMockScores] = (0, import_react.useState)([]);
	const [internalLoading, setInternalLoading] = (0, import_react.useState)(externalStreaks === void 0);
	(0, import_react.useEffect)(() => {
		if (externalStreaks !== void 0) {
			setInternalLoading(false);
			return;
		}
		setInternalLoading(true);
		const unsub = subscribeToStudyStreaks((list) => {
			setInternalStreaks(list);
			setInternalLoading(false);
		}, () => {
			setInternalLoading(false);
		});
		return () => unsub();
	}, [externalStreaks]);
	(0, import_react.useEffect)(() => {
		if (externalMockScores !== void 0) return;
		const unsub = subscribeToMockTestScores((list) => setInternalMockScores(list), () => {});
		return () => unsub();
	}, [externalMockScores]);
	const allStreaks = externalStreaks ?? internalStreaks;
	const allMockScores = externalMockScores ?? internalMockScores;
	const isLoading = externalLoading ?? internalLoading;
	const milestoneMap = (0, import_react.useMemo)(() => buildMilestoneMap(allStreaks, allMockScores), [allStreaks, allMockScores]);
	const rankedStreaks = (0, import_react.useMemo)(() => {
		return [...allStreaks].sort((a, b) => b.current_streak - a.current_streak || b.longest_streak - a.longest_streak || b.total_points - a.total_points);
	}, [allStreaks]);
	const topTen = (0, import_react.useMemo)(() => rankedStreaks.slice(0, 10), [rankedStreaks]);
	const myRankIndex = (0, import_react.useMemo)(() => rankedStreaks.findIndex((row) => row.uid === currentUser.id), [rankedStreaks, currentUser.id]);
	const myOutsideTopTen = myRankIndex >= 10 ? rankedStreaks[myRankIndex] : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-4 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-4 w-4 text-amber-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
					children: t("Streak Leaderboard — Top 10", "স্ট্রিক লিডারবোর্ড — সেরা ১০")
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-[11px] text-zinc-500 tabular-nums",
				children: t(`Showing top ${Math.min(10, topTen.length)} of ${rankedStreaks.length} learners`, `${rankedStreaks.length} শিক্ষার্থীর মধ্যে সেরা ${Math.min(10, topTen.length)} জন`)
			})]
		}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "p-6 text-center text-xs text-zinc-500",
			children: t("Loading streak leaderboard...", "স্ট্রিক লিডারবোর্ড লোড হচ্ছে...")
		}) : topTen.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "p-6 text-center text-xs text-zinc-500",
			children: t("Tap Daily Check-In to claim the #1 streak spot for your batch!", "ব্যাচের প্রথম স্থান দখল করতে আজই দৈনিক চেক-ইন করুন!")
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "divide-y divide-zinc-200 dark:divide-zinc-800",
			children: [topTen.map((row, idx) => {
				const isMe = row.uid === currentUser.id;
				const badges = milestoneMap.get(row.uid) || [];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `px-4 py-2.5 flex items-center justify-between gap-3 transition-colors ${isMe ? "bg-violet-50/70 dark:bg-violet-950/25" : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `w-6 flex items-center justify-center font-mono text-xs font-bold tabular-nums shrink-0 ${idx === 0 ? "text-amber-500" : idx === 1 ? "text-slate-400" : idx === 2 ? "text-amber-700 dark:text-amber-600" : "text-zinc-500"}`,
								"aria-label": `Rank ${idx + 1}`,
								children: idx < 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, { className: "h-4 w-4" }) : `#${idx + 1}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								name: row.user_name,
								src: row.user_avatar,
								size: "xs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-semibold text-zinc-950 dark:text-zinc-50 truncate",
										children: [row.user_name, isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-1.5 text-[10px] font-bold text-violet-600 dark:text-violet-400",
											children: t("(You)", "(আপনি)")
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MilestoneBadgePills, {
										badges,
										appLang,
										maxVisible: 2
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-zinc-500 truncate mt-0.5",
									children: [
										row.user_section || "HSC Student",
										" · ",
										t("Best", "সর্বোচ্চ"),
										" ",
										row.longest_streak,
										"d"
									]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 font-mono text-xs tabular-nums shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 rounded-lg bg-amber-500/10 px-2 py-1 font-bold text-amber-600 dark:text-amber-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tab-reveal inline-block tabular-nums",
									children: row.current_streak
								}, row.current_streak), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.current_streak === 1 ? t("day", "দিন") : t("days", "দিন") })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "hidden sm:inline text-zinc-500 text-[11px]",
							children: [row.total_points, " pts"]
						})]
					})]
				}, row.uid);
			}), myOutsideTopTen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-2.5 bg-violet-50/80 dark:bg-violet-950/30 flex items-center justify-between gap-3 border-t-2 border-violet-200 dark:border-violet-800",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "w-6 text-center font-mono text-xs font-bold text-violet-600 dark:text-violet-400 tabular-nums shrink-0",
							children: ["#", myRankIndex + 1]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: myOutsideTopTen.user_name,
							src: myOutsideTopTen.user_avatar,
							size: "xs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-semibold text-zinc-950 dark:text-zinc-50 truncate",
									children: [
										myOutsideTopTen.user_name,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold text-violet-600 dark:text-violet-400",
											children: t("(Your Rank)", "(আপনার অবস্থান)")
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MilestoneBadgePills, {
									badges: milestoneMap.get(myOutsideTopTen.uid) || [],
									appLang,
									maxVisible: 2
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-zinc-500 truncate mt-0.5",
								children: myOutsideTopTen.user_section || "HSC Student"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-3 font-mono text-xs tabular-nums shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 rounded-lg bg-amber-500/10 px-2 py-1 font-bold text-amber-600 dark:text-amber-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							myOutsideTopTen.current_streak,
							" ",
							myOutsideTopTen.current_streak === 1 ? t("day", "দিন") : t("days", "দিন")
						] })]
					})
				})]
			})]
		})]
	});
}
// src/components/BoardCountdownStreakWidget.tsx
var STREAK_CONFETTI_PARTICLES = [
	{
		x: -54,
		y: -44,
		rot: 210,
		delay: 0,
		colorClass: "bg-amber-400",
		shapeClass: "h-1.5 w-2 rounded-[1px]"
	},
	{
		x: -34,
		y: -62,
		rot: -165,
		delay: 30,
		colorClass: "bg-violet-500",
		shapeClass: "h-1.5 w-1.5 rounded-full"
	},
	{
		x: -8,
		y: -68,
		rot: 140,
		delay: 15,
		colorClass: "bg-emerald-400",
		shapeClass: "h-2 w-1 rounded-[1px]"
	},
	{
		x: 24,
		y: -64,
		rot: 250,
		delay: 45,
		colorClass: "bg-rose-400",
		shapeClass: "h-1.5 w-2 rounded-[1px]"
	},
	{
		x: 52,
		y: -48,
		rot: -220,
		delay: 20,
		colorClass: "bg-sky-400",
		shapeClass: "h-1.5 w-1.5 rounded-full"
	},
	{
		x: 66,
		y: -18,
		rot: 175,
		delay: 60,
		colorClass: "bg-amber-300",
		shapeClass: "h-2 w-1.5 rounded-[1px]"
	},
	{
		x: 58,
		y: 18,
		rot: -140,
		delay: 75,
		colorClass: "bg-emerald-500",
		shapeClass: "h-1.5 w-2 rounded-[1px]"
	},
	{
		x: 32,
		y: 36,
		rot: 195,
		delay: 40,
		colorClass: "bg-violet-400",
		shapeClass: "h-1.5 w-1.5 rounded-full"
	},
	{
		x: -24,
		y: 34,
		rot: -185,
		delay: 55,
		colorClass: "bg-rose-500",
		shapeClass: "h-2 w-1 rounded-[1px]"
	},
	{
		x: -58,
		y: 12,
		rot: 130,
		delay: 80,
		colorClass: "bg-sky-500",
		shapeClass: "h-1.5 w-2 rounded-[1px]"
	},
	{
		x: -64,
		y: -18,
		rot: -240,
		delay: 25,
		colorClass: "bg-emerald-300",
		shapeClass: "h-1.5 w-1.5 rounded-full"
	},
	{
		x: 10,
		y: -46,
		rot: 310,
		delay: 95,
		colorClass: "bg-amber-500",
		shapeClass: "h-2 w-1.5 rounded-[1px]"
	},
	{
		x: -18,
		y: -42,
		rot: -280,
		delay: 105,
		colorClass: "bg-fuchsia-400",
		shapeClass: "h-1.5 w-1.5 rounded-[1px]"
	},
	{
		x: 42,
		y: -28,
		rot: 155,
		delay: 90,
		colorClass: "bg-teal-400",
		shapeClass: "h-1.5 w-2 rounded-[1px]"
	}
];
var EXAM_PRESETS = [
	{
		name: "HSC Board Exam 2026",
		date: "2026-06-26"
	},
	{
		name: "HSC Board Exam 2027",
		date: "2027-06-30"
	},
	{
		name: "BUET / DU Admission Test",
		date: "2027-11-15"
	}
];
function getTodayDhakaKey() {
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
function BoardCountdownStreakWidget({ currentUser, appLang, compact = false, onOpenHub, externalStreaks, mockScores, taskStats }) {
	const t = (en, bn) => tLabel(appLang, en, bn);
	const [internalStreaks, setInternalStreaks] = (0, import_react.useState)([]);
	const streaks = externalStreaks ?? internalStreaks;
	const [hasLoadedStreaks, setHasLoadedStreaks] = (0, import_react.useState)(() => externalStreaks !== void 0 && externalStreaks.length > 0);
	const [nowMs, setNowMs] = (0, import_react.useState)(() => Date.now());
	const [checkingIn, setCheckingIn] = (0, import_react.useState)(false);
	const [editingTarget, setEditingTarget] = (0, import_react.useState)(false);
	const [targetName, setTargetName] = (0, import_react.useState)("HSC Board Exam 2027");
	const [targetDate, setTargetDate] = (0, import_react.useState)("2027-06-30");
	const [savingTarget, setSavingTarget] = (0, import_react.useState)(false);
	const [feedback, setFeedback] = (0, import_react.useState)("");
	const [syncedTaskStats, setSyncedTaskStats] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return {
			done: 0,
			total: 0
		};
		try {
			const raw = window.localStorage.getItem(`hsc-ultimate-academic-${currentUser.id}`);
			if (!raw) return {
				done: 0,
				total: 0
			};
			const parsed = JSON.parse(raw);
			const list = Array.isArray(parsed.tasks) ? parsed.tasks : [];
			return {
				done: list.filter((item) => Boolean(item?.done)).length,
				total: list.length
			};
		} catch {
			return {
				done: 0,
				total: 0
			};
		}
	});
	const [streakBurstKey, setStreakBurstKey] = (0, import_react.useState)(0);
	const [streakDelta, setStreakDelta] = (0, import_react.useState)(0);
	const [isCelebrating, setIsCelebrating] = (0, import_react.useState)(false);
	const [ringCompletedGlow, setRingCompletedGlow] = (0, import_react.useState)(false);
	const prevStreakRef = (0, import_react.useRef)(null);
	const prevTaskRatioRef = (0, import_react.useRef)(null);
	const celebrateTimerRef = (0, import_react.useRef)(null);
	const ringGlowTimerRef = (0, import_react.useRef)(null);
	const triggerStreakCelebration = (0, import_react.useCallback)((delta) => {
		setStreakDelta(Math.max(1, delta));
		setStreakBurstKey((k) => k + 1);
		setIsCelebrating(true);
		if (celebrateTimerRef.current !== null) window.clearTimeout(celebrateTimerRef.current);
		celebrateTimerRef.current = window.setTimeout(() => {
			setIsCelebrating(false);
			celebrateTimerRef.current = null;
		}, 1750);
	}, []);
	(0, import_react.useEffect)(() => {
		const unsub = externalStreaks === void 0 ? subscribeToStudyStreaks((list) => {
			setInternalStreaks(list);
			setHasLoadedStreaks(true);
		}) : () => {};
		const onTaskEvent = (ev) => {
			const custom = ev;
			if (custom.detail?.userId && custom.detail.userId !== currentUser.id) return;
			if (typeof custom.detail?.done === "number" && typeof custom.detail?.total === "number") setSyncedTaskStats({
				done: custom.detail.done,
				total: custom.detail.total
			});
		};
		window.addEventListener("hsc-study-tasks-updated", onTaskEvent);
		const timer = window.setInterval(() => setNowMs(Date.now()), 1e3);
		return () => {
			unsub();
			window.removeEventListener("hsc-study-tasks-updated", onTaskEvent);
			window.clearInterval(timer);
			if (celebrateTimerRef.current !== null) window.clearTimeout(celebrateTimerRef.current);
			if (ringGlowTimerRef.current !== null) window.clearTimeout(ringGlowTimerRef.current);
		};
	}, [externalStreaks, currentUser.id]);
	(0, import_react.useEffect)(() => {
		if (externalStreaks !== void 0 && externalStreaks.length > 0) setHasLoadedStreaks(true);
	}, [externalStreaks]);
	const myStreak = (0, import_react.useMemo)(() => streaks.find((s) => s.uid === currentUser.id) || null, [streaks, currentUser.id]);
	const currentStreakCount = myStreak?.current_streak ?? 0;
	(0, import_react.useEffect)(() => {
		if (prevStreakRef.current === null) {
			if (myStreak || hasLoadedStreaks) prevStreakRef.current = currentStreakCount;
			return;
		}
		if (currentStreakCount > prevStreakRef.current) {
			const delta = currentStreakCount - prevStreakRef.current;
			prevStreakRef.current = currentStreakCount;
			triggerStreakCelebration(delta);
		} else if (currentStreakCount !== prevStreakRef.current) prevStreakRef.current = currentStreakCount;
	}, [
		currentStreakCount,
		hasLoadedStreaks,
		myStreak,
		triggerStreakCelebration
	]);
	(0, import_react.useEffect)(() => {
		if (myStreak) {
			setTargetName(myStreak.target_exam_name || "HSC Board Exam 2027");
			setTargetDate(myStreak.target_exam_date || "2027-06-30");
		}
	}, [myStreak?.target_exam_name, myStreak?.target_exam_date]);
	const activeExamDate = myStreak?.target_exam_date || targetDate || "2027-06-30";
	const activeExamName = myStreak?.target_exam_name || targetName || "HSC Board Exam 2027";
	const countdown = (0, import_react.useMemo)(() => {
		const parsed = Date.parse(`${activeExamDate}T09:00:00+06:00`);
		const diff = Math.max(0, (Number.isFinite(parsed) ? parsed : Date.parse("2027-06-30T09:00:00+06:00")) - nowMs);
		const days = Math.floor(diff / 864e5);
		const hours = Math.floor(diff % 864e5 / 36e5);
		const minutes = Math.floor(diff % 36e5 / 6e4);
		const seconds = Math.floor(diff % 6e4 / 1e3);
		return {
			days: String(days),
			hours: String(hours).padStart(2, "0"),
			minutes: String(minutes).padStart(2, "0"),
			seconds: String(seconds).padStart(2, "0")
		};
	}, [activeExamDate, nowMs]);
	const todayKey = getTodayDhakaKey();
	const checkedToday = myStreak?.last_checkin_date === todayKey;
	const effectiveTasks = taskStats ?? syncedTaskStats;
	const hasTasks = effectiveTasks.total > 0;
	const ringProgress = hasTasks ? Math.max(0, Math.min(1, effectiveTasks.done / effectiveTasks.total)) : checkedToday ? 1 : .14;
	const ringPercent = Math.round(ringProgress * 100);
	const allTasksComplete = hasTasks && effectiveTasks.done >= effectiveTasks.total;
	(0, import_react.useEffect)(() => {
		if (prevTaskRatioRef.current === null) {
			prevTaskRatioRef.current = ringProgress;
			return;
		}
		if (ringProgress > prevTaskRatioRef.current && allTasksComplete) {
			setRingCompletedGlow(true);
			if (ringGlowTimerRef.current !== null) window.clearTimeout(ringGlowTimerRef.current);
			ringGlowTimerRef.current = window.setTimeout(() => {
				setRingCompletedGlow(false);
				ringGlowTimerRef.current = null;
			}, 1300);
		}
		prevTaskRatioRef.current = ringProgress;
	}, [ringProgress, allTasksComplete]);
	const handleCheckin = async () => {
		setCheckingIn(true);
		setFeedback("");
		try {
			const res = await checkinStudyStreak(currentUser, {
				targetExamName: activeExamName,
				targetExamDate: activeExamDate
			});
			if (!res.alreadyCheckedToday && prevStreakRef.current !== res.streak.current_streak) {
				const delta = Math.max(1, res.streak.current_streak - (prevStreakRef.current ?? 0));
				prevStreakRef.current = res.streak.current_streak;
				triggerStreakCelebration(delta);
			}
			setFeedback(res.alreadyCheckedToday ? t("Today’s check-in already logged!", "আজকের চেক-ইন আগেই সম্পন্ন হয়েছে!") : t(`Streak extended to ${res.streak.current_streak} days! (+25 pts)`, `আপনার স্ট্রিক ${res.streak.current_streak} দিনে উন্নীত হয়েছে! (+২৫ পয়েন্ট)`));
		} finally {
			setCheckingIn(false);
		}
	};
	const handleSaveTarget = async (e) => {
		e.preventDefault();
		setSavingTarget(true);
		try {
			await updateExamTarget(currentUser, targetName, targetDate);
			setEditingTarget(false);
		} finally {
			setSavingTarget(false);
		}
	};
	const spreadScale = compact ? .78 : 1;
	const ringSize = compact ? 36 : 46;
	const strokeWidth = compact ? 3.5 : 4;
	const ringRadius = (ringSize - strokeWidth) / 2;
	const ringCircumference = 2 * Math.PI * ringRadius;
	const ringDashOffset = ringCircumference * (1 - ringProgress);
	const ringStrokeColor = allTasksComplete || checkedToday ? "#10b981" : "#f59e0b";
	const streakCounterNode = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "relative inline-flex items-center gap-2 font-mono font-bold tabular-nums text-amber-600 dark:text-amber-400",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: `relative inline-flex items-center justify-center shrink-0 ${ringCompletedGlow ? "streak-ring-complete-glow" : ""}`,
				style: {
					width: ringSize,
					height: ringSize
				},
				title: hasTasks ? t(`Daily task goal: ${effectiveTasks.done}/${effectiveTasks.total} (${ringPercent}%)`, `দৈনিক টাস্ক অগ্রগতি: ${effectiveTasks.done}/${effectiveTasks.total} (${ringPercent}%)`) : checkedToday ? t("Today’s streak goal complete", "আজকের স্ট্রিক লক্ষ্য সম্পন্ন") : t("Complete tasks or check in today", "আজকের টাস্ক বা চেক-ইন সম্পন্ন করুন"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						width: ringSize,
						height: ringSize,
						viewBox: `0 0 ${ringSize} ${ringSize}`,
						className: "-rotate-90 pointer-events-none",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: ringSize / 2,
							cy: ringSize / 2,
							r: ringRadius,
							fill: "none",
							stroke: "currentColor",
							strokeWidth,
							className: "text-zinc-200 dark:text-zinc-800"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: ringSize / 2,
							cy: ringSize / 2,
							r: ringRadius,
							fill: "none",
							stroke: ringStrokeColor,
							strokeWidth,
							strokeLinecap: "round",
							strokeDasharray: ringCircumference,
							strokeDashoffset: ringDashOffset,
							className: "streak-progress-ring"
						})]
					}),
					isCelebrating && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "streak-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-amber-400/80 bg-amber-400/35 dark:border-amber-400/70 dark:bg-amber-500/30"
						}, `ring-outer-${streakBurstKey}`),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "streak-pulse-ring-delayed pointer-events-none absolute inset-0 rounded-full bg-emerald-400/35 dark:bg-emerald-400/25"
						}, `ring-inner-${streakBurstKey}`),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute left-1/2 top-1/2 z-20",
							children: STREAK_CONFETTI_PARTICLES.map((particle, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: {
									"--cx": `${Math.round(particle.x * spreadScale)}px`,
									"--cy": `${Math.round(particle.y * spreadScale)}px`,
									"--cr": `${particle.rot}deg`,
									"--cd": `${particle.delay}ms`
								},
								className: `streak-confetti-piece absolute -left-1 -top-1 block ${particle.shapeClass} ${particle.colorClass}`
							}, idx))
						}, `confetti-${streakBurstKey}`)
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `absolute inset-0 z-10 inline-flex items-center justify-center ${isCelebrating ? "streak-flame-pop" : ""}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: compact ? "h-3.5 w-3.5 text-amber-500" : "h-4 w-4 text-amber-500" })
					}, `flame-${streakBurstKey}`)
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex flex-col leading-tight",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "relative inline-flex items-center overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tab-reveal inline-block tabular-nums",
						children: compact ? `${currentStreakCount}d` : currentStreakCount
					}, currentStreakCount)
				}), hasTasks && !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[10px] font-medium text-zinc-500 dark:text-zinc-400 tabular-nums",
					children: [
						effectiveTasks.done,
						"/",
						effectiveTasks.total,
						" · ",
						ringPercent,
						"%"
					]
				})]
			}),
			isCelebrating && streakDelta > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				"aria-live": "polite",
				className: "tab-reveal pointer-events-none absolute -top-5 left-5 z-20 whitespace-nowrap font-mono text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400",
				children: [
					"+",
					streakDelta,
					"d"
				]
			}, `delta-${streakBurstKey}`)
		]
	});
	if (compact) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-white dark:bg-zinc-950",
		children: [
			isCelebrating && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-inset ring-amber-400/75 dark:ring-amber-500/65 transition-opacity duration-500"
			}, `compact-glow-${streakBurstKey}`),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1.5 truncate",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-3.5 w-3.5 shrink-0" }), activeExamName]
				}), onOpenHub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onOpenHub,
					className: "text-[11px] font-medium text-violet-600 dark:text-violet-400 hover:underline shrink-0",
					children: t("Details", "বিস্তারিত")
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-4 gap-1.5 text-center",
				children: [
					{
						v: countdown.days,
						l: t("Days", "দিন")
					},
					{
						v: countdown.hours,
						l: t("Hrs", "ঘণ্টা")
					},
					{
						v: countdown.minutes,
						l: t("Min", "মিঃ")
					},
					{
						v: countdown.seconds,
						l: t("Sec", "সেঃ")
					}
				].map((box, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 py-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-sm font-bold tabular-nums text-zinc-950 dark:text-zinc-50",
						children: box.v
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] text-zinc-500",
						children: box.l
					})]
				}, idx))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 pt-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 text-xs",
					children: [streakCounterNode, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-zinc-500 text-[11px]",
						children: t("streak", "স্ট্রিক")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: checkingIn || checkedToday,
					onClick: () => void handleCheckin(),
					className: `btn-press rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${checkedToday ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300" : "bg-violet-600 hover:bg-violet-700 text-white"}`,
					children: checkedToday ? t("Checked In", "চেক-ইন সম্পন্ন") : t("Check In +25", "চেক-ইন +২৫")
				})]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid grid-cols-1 lg:grid-cols-12 gap-4 items-start",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-4",
			children: [
				isCelebrating && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-inset ring-amber-400/75 dark:ring-amber-500/60 transition-opacity duration-500"
				}, `card-glow-${streakBurstKey}`),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-3.5 w-3.5" }), t("Board Exam Countdown", "বোর্ড পরীক্ষার কাউন্টডাউন")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50 mt-0.5",
							children: activeExamName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[11px] text-zinc-500",
							children: activeExamDate
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setEditingTarget((v) => !v),
						className: "inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "h-3 w-3" }), editingTarget ? t("Cancel", "বাতিল") : t("Target", "তারিখ বদলান")]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-4 gap-2 text-center",
					children: [
						{
							v: countdown.days,
							l: t("Days", "দিন")
						},
						{
							v: countdown.hours,
							l: t("Hours", "ঘণ্টা")
						},
						{
							v: countdown.minutes,
							l: t("Minutes", "মিনিট")
						},
						{
							v: countdown.seconds,
							l: t("Seconds", "সেকেন্ড")
						}
					].map((box, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50",
							children: box.v
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] uppercase tracking-wider text-zinc-500 mt-0.5",
							children: box.l
						})]
					}, idx))
				}),
				editingTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSaveTarget,
					className: "space-y-2.5 pt-2 border-t border-zinc-200 dark:border-zinc-800",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: EXAM_PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setTargetName(p.name);
									setTargetDate(p.date);
								},
								className: "rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium hover:border-violet-500",
								children: p.name
							}, p.name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 80,
								required: true,
								value: targetName,
								onChange: (e) => setTargetName(e.target.value),
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								required: true,
								value: targetDate,
								onChange: (e) => setTargetDate(e.target.value),
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-mono"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: savingTarget,
							className: "rounded-xl bg-violet-600 hover:bg-violet-700 px-4 py-1.5 text-xs font-bold text-white",
							children: savingTarget ? "..." : t("Save Exam Date", "পরীক্ষার তারিখ সেভ করুন")
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 font-mono text-xs tabular-nums",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 font-bold text-amber-600 dark:text-amber-400",
							children: [streakCounterNode, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("day streak", "দিনের স্ট্রিক") })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-zinc-500",
							children: [
								t("Best:", "সর্বোচ্চ:"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-block tabular-nums",
									children: [myStreak?.longest_streak || 0, "d"]
								}, myStreak?.longest_streak || 0)
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: checkingIn || checkedToday,
						onClick: () => void handleCheckin(),
						className: `btn-press inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${checkedToday ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300" : "bg-violet-600 hover:bg-violet-700 text-white"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), checkedToday ? t("Checked In Today", "আজকের চেক-ইন সম্পন্ন") : t("Daily Check-In (+25 pts)", "দৈনিক চেক-ইন (+২৫ পয়েন্ট)")]
					})]
				}),
				feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "tab-reveal text-[11px] font-medium text-emerald-600 dark:text-emerald-400",
					children: feedback
				}, feedback)
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "lg:col-span-7",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StreakLeaderboard, {
				currentUser,
				appLang,
				streaks,
				mockScores
			})
		})]
	});
}
export { BoardCountdownStreakWidget, computeStudentMilestones as i, renderMilestoneIcon as n, buildMilestoneMap as r, MilestoneBadgePills as t };
