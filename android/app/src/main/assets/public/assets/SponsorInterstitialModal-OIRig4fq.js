import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { C as Timer, Sn as CircleCheck, T as Tag, Y as Play, er as require_react, k as Sparkles, mt as Megaphone, nn as ExternalLink, r as X, u as Video } from "./vendor-icons-C6qVTjxy.js";
import { _ as resolveAdSenseSlotForPlacement, f as isAdSenseEligibleRuntime, g as pickSyncedSponsorAd, h as isValidAdsenseSlot, m as isValidAdsenseClient, p as isRemoteSyncedAd, u as ensureAdSenseScript } from "./index-DZ-qv9IQ.js";
import { n as tLabel } from "./i18n-c7EZ4Py2.js";
import { recordSponsorClick, recordSponsorImpression } from "./store-Bcuag_c5.js";
import { t as require_jsx_runtime } from "./vendor-react-Z2ZykQbU.js";
// src/components/SponsorInterstitialModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var BREAK_SECONDS = 10;
function SponsorInterstitialModal({ open, onClose, onRewardEarned, rewardLabelEn = "Claim Reward", rewardLabelBn = "পুরস্কার সংগ্রহ করুন", settings, ads, appLang, preferredAd = null, isPro = false, allowPreview = false }) {
	const t = (en, bn) => tLabel(appLang, en, bn);
	const [secondsLeft, setSecondsLeft] = (0, import_react.useState)(BREAK_SECONDS);
	const [claiming, setClaiming] = (0, import_react.useState)(false);
	const [claimed, setClaimed] = (0, import_react.useState)(false);
	const [rotationOffset, setRotationOffset] = (0, import_react.useState)(0);
	const [adsenseUnfilled, setAdsenseUnfilled] = (0, import_react.useState)(false);
	const insRef = (0, import_react.useRef)(null);
	const pushedAdsenseRef = (0, import_react.useRef)(false);
	const adsenseClient = settings.adsense_client_id.trim();
	const interstitialSlot = resolveAdSenseSlotForPlacement(settings, "interstitial");
	const hasValidAdsense = isAdSenseEligibleRuntime() && isValidAdsenseClient(adsenseClient) && isValidAdsenseSlot(interstitialSlot);
	const pickedSponsor = (0, import_react.useMemo)(() => preferredAd || pickSyncedSponsorAd(ads, "interstitial", rotationOffset), [
		preferredAd,
		ads,
		rotationOffset
	]);
	const spotlightAd = hasValidAdsense && !adsenseUnfilled && !preferredAd && (settings.ad_source_mode === "adsense_first" || settings.ad_source_mode === "auto" && !pickedSponsor) ? null : pickedSponsor;
	const blockedForPro = isPro && !allowPreview;
	(0, import_react.useEffect)(() => {
		if (!open || blockedForPro) return;
		setSecondsLeft(BREAK_SECONDS);
		setClaimed(false);
		setClaiming(false);
		setAdsenseUnfilled(false);
		pushedAdsenseRef.current = false;
		setRotationOffset((prev) => prev + 1);
	}, [open, blockedForPro]);
	(0, import_react.useEffect)(() => {
		if (!open || blockedForPro || !spotlightAd || isRemoteSyncedAd(spotlightAd)) return;
		recordSponsorImpression(spotlightAd.id);
	}, [
		open,
		blockedForPro,
		spotlightAd?.id
	]);
	(0, import_react.useEffect)(() => {
		if (!open || blockedForPro || secondsLeft <= 0) return;
		const id = window.setTimeout(() => {
			setSecondsLeft((prev) => Math.max(0, prev - 1));
		}, 1e3);
		return () => window.clearTimeout(id);
	}, [
		open,
		blockedForPro,
		secondsLeft
	]);
	(0, import_react.useEffect)(() => {
		if (!open || blockedForPro || spotlightAd || !hasValidAdsense) return;
		ensureAdSenseScript(adsenseClient);
		const insEl = insRef.current;
		if (!insEl) return;
		const checkStatus = () => {
			if (insEl.getAttribute("data-ad-status") === "unfilled" && settings.auto_sync_enabled) setAdsenseUnfilled(true);
		};
		const observer = new MutationObserver(checkStatus);
		observer.observe(insEl, {
			attributes: true,
			attributeFilter: ["data-ad-status"]
		});
		if (!insEl.dataset.adsbygoogleStatus && !pushedAdsenseRef.current) try {
			const q = window.adsbygoogle = window.adsbygoogle || [];
			q.pauseAdRequests = 0;
			q.push({});
			pushedAdsenseRef.current = true;
		} catch {
			if (settings.auto_sync_enabled) setAdsenseUnfilled(true);
		}
		const fallbackTimer = window.setTimeout(() => {
			if (insEl.getAttribute("data-ad-status") !== "filled" && settings.auto_sync_enabled) setAdsenseUnfilled(true);
		}, 3200);
		return () => {
			observer.disconnect();
			window.clearTimeout(fallbackTimer);
		};
	}, [
		open,
		blockedForPro,
		spotlightAd,
		hasValidAdsense,
		adsenseClient,
		interstitialSlot,
		settings.auto_sync_enabled
	]);
	if (!open || blockedForPro) return null;
	const isDirectVideoFile = Boolean(spotlightAd?.video_url && /\.(mp4|webm|ogg)(\?|$)/i.test(spotlightAd.video_url));
	const progressPct = Math.round((BREAK_SECONDS - secondsLeft) / BREAK_SECONDS * 100);
	const handleClaim = async () => {
		if (secondsLeft > 0 || claiming || claimed) return;
		setClaiming(true);
		try {
			await onRewardEarned?.();
			setClaimed(true);
		} finally {
			setClaiming(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": t("Sponsor Spotlight & Web Interstitial", "স্পন্সর স্পটলাইট ও ইন্টারস্টিশিয়াল"),
		className: "fixed inset-0 z-50 bg-zinc-950/75 backdrop-blur-sm flex items-center justify-center p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 rounded-md bg-amber-100 dark:bg-amber-950/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300",
							children: [spotlightAd?.video_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-3 w-3" }), spotlightAd ? t("Paid Sponsor Spotlight", "পেইড স্পন্সর স্পটলাইট") : hasValidAdsense && !adsenseUnfilled ? t("AdSense Web Interstitial", "AdSense ওয়েব ইন্টারস্টিশিয়াল") : t("HSC Reward Break", "HSC রিওয়ার্ড বিরতি")]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs font-bold tabular-nums text-zinc-600 dark:text-zinc-300",
							children: secondsLeft > 0 ? t(`${secondsLeft}s remaining`, `${secondsLeft} সেকেন্ড বাকি`) : t("Ready", "সম্পন্ন")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": t("Close spotlight", "স্পটলাইট বন্ধ করুন"),
						className: "h-8 w-8 rounded-lg border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-1.5 w-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full bg-violet-600 transition-all duration-700",
						style: { width: `${progressPct}%` }
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 space-y-4",
					children: [spotlightAd ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400",
									children: [
										spotlightAd.sponsor_name,
										" · ",
										spotlightAd.category
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-bold text-zinc-950 dark:text-zinc-50 mt-0.5",
									children: spotlightAd.title
								})] }), spotlightAd.price_badge && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-3.5 w-3.5" }), spotlightAd.price_badge]
								})]
							}),
							spotlightAd.video_url ? isDirectVideoFile ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: spotlightAd.video_url,
								controls: true,
								autoPlay: true,
								muted: true,
								playsInline: true,
								className: "w-full max-h-60 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-black object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 p-4 flex items-center justify-between gap-3 text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-10 w-10 rounded-xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 text-violet-300" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold truncate",
											children: t("Sponsor Video Feature", "স্পন্সর ভিডিও স্পটলাইট")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-zinc-400 truncate",
											children: spotlightAd.video_url
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: spotlightAd.video_url,
									target: "_blank",
									rel: "noopener noreferrer",
									onClick: () => {
										if (!isRemoteSyncedAd(spotlightAd)) recordSponsorClick(spotlightAd.id);
									},
									className: "shrink-0 inline-flex items-center gap-1 rounded-lg bg-violet-600 hover:bg-violet-500 px-3 py-1.5 text-xs font-semibold text-white",
									children: [t("Watch Video", "ভিডিও দেখুন"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
								})]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs leading-relaxed text-zinc-600 dark:text-zinc-300",
								children: spotlightAd.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-2 pt-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: spotlightAd.cta_url,
									target: "_blank",
									rel: "noopener noreferrer",
									onClick: () => {
										if (!isRemoteSyncedAd(spotlightAd)) recordSponsorClick(spotlightAd.id);
									},
									className: "inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-4 py-2 text-xs font-semibold hover:opacity-90",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: spotlightAd.cta_label || t("Visit Sponsor", "স্পন্সর দেখুন") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" })]
								})
							})
						]
					}) : hasValidAdsense && !adsenseUnfilled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3 min-h-[220px] flex flex-col justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-semibold uppercase tracking-wider text-zinc-500",
								children: t("Google AdSense Interstitial Slot", "Google AdSense ইন্টারস্টিশিয়াল স্লট")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ins", {
								ref: insRef,
								className: "adsbygoogle block min-h-[160px] w-full overflow-hidden rounded-lg",
								"data-ad-client": adsenseClient,
								"data-ad-slot": interstitialSlot,
								"data-ad-format": "auto",
								"data-full-width-responsive": "true"
							}, `${adsenseClient}:${interstitialSlot}`)]
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-5 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), t("HSC Focus & Reward Break", "HSC ফোকাস ও রিওয়ার্ড বিরতি")]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-base font-bold text-zinc-950 dark:text-zinc-50",
								children: t("Stay sharp—your HSC Pro study reward unlocks in a few seconds.", "আর মাত্র কয়েক সেকেন্ড—আপনার HSC প্রো স্টাডি পুরস্কার আনলক হচ্ছে।")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed",
								children: t("Enjoy AI-generated mock tests, downloadable PDF revision packs, and an ad-free workspace.", "AI মক টেস্ট, ডাউনলোডযোগ্য PDF নোটস এবং বিজ্ঞাপন-মুক্ত স্টাডি স্পেস উপভোগ করুন।")
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-200 dark:border-zinc-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] text-zinc-500 inline-flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-3.5 w-3.5 text-amber-500" }), secondsLeft > 0 ? t(`Reward unlocks in ${secondsLeft}s`, `${secondsLeft} সেকেন্ড পর আনলক হবে`) : t("Spotlight break completed", "স্পটলাইট বিরতি সম্পন্ন হয়েছে")]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [onRewardEarned && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: secondsLeft > 0 || claiming || claimed,
								onClick: () => void handleClaim(),
								className: `inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${claimed ? "bg-emerald-600 text-white" : secondsLeft > 0 ? "bg-zinc-200 dark:bg-zinc-800 text-zinc-500 cursor-not-allowed" : "bg-violet-600 hover:bg-violet-700 text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), claimed ? t("Unlocked!", "আনলক হয়েছে!") : claiming ? t("Activating...", "চালু হচ্ছে...") : t(rewardLabelEn, rewardLabelBn)]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900",
								children: t("Close", "বন্ধ করুন")
							})]
						})]
					})]
				})
			]
		})
	});
}
export { SponsorInterstitialModal };
