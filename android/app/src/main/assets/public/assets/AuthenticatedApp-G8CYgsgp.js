const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-C354wRhh.js","assets/rolldown-runtime-SbdDWaPq.js","assets/vendor-react-z6YE1BKX.js","assets/vendor-icons-CWXogtao.js","assets/runtimeOrigin-CH949Rt2.js","assets/dist-DDUhNgTv.js","assets/preload-helper-BhofnfyO.js","assets/index-LcS0Lb8L.css","assets/FeedView-CR2LzhSD.js","assets/media-N37ZP69A.js","assets/vendor-firebase-CjferwRg.js","assets/store-BKbQSNTh.js","assets/firebase-4J11JDfE.js","assets/perfDiagnostics-Bf71KH0J.js","assets/ReportModal-BPfXNvz4.js","assets/CloudMedia-a7qZpTLE.js","assets/PostCard-248FfMmS.js","assets/LinkifiedText-bck5hFpV.js","assets/VoiceRecorder-Biqmx9yn.js","assets/MessagingView-HOq5PMx4.js","assets/FilePreviewModal-CJR-aKZd.js","assets/LiveSelfieVerifyModal-DER1sq-b.js","assets/i18n-DEWcNuYc.js","assets/NoticesView-SqLfK6k0.js","assets/PollsView-ctQgNG-V.js","assets/ResourceLibraryView-275Kx8wJ.js","assets/VoiceSearchButton-dvohhKQV.js","assets/AcademicHubView-B_W4Bi9O.js","assets/BoardCountdownStreakWidget-DT0oPTWq.js","assets/hscFormulas-D2_T9Edx.js","assets/printSheet-BU3u6MCo.js","assets/jspdf.es.min-ux_yNMw-.js","assets/RichMathText-BKatLBFZ.js","assets/vendor-katex-B8Cz2Td3.js","assets/vendor-katex-Lf3QXAXY.css","assets/offlineQuizDb-BucXdL1t.js","assets/GamingZoneView-CJw75Gvy.js","assets/DirectoryView-C0jbYuWn.js","assets/ProfileView-CYO4DEHm.js","assets/AdminDashboardView-CDV8zUGC.js","assets/FormulaVaultView-CyxnHDIN.js","assets/AiStudioView-VaD-IRHe.js","assets/ThreeLabView-PfZP75UH.js","assets/vendor-three-CJdhWnVI.js","assets/CampusMapView-DELgdUCS.js","assets/MonetizationView-BjAXX9vC.js","assets/SponsorInterstitialModal-ByrRJsVz.js","assets/BoardResultPortal-DU1k1ABy.js","assets/AuthGate-DTy0NeuF.js","assets/BiometricLockGate-B9LRpJKn.js","assets/CallOverlayModal-BhS3zE77.js","assets/FacebookNotificationPanel-x1C8TUMc.js","assets/StudyCommandPalette-DB7AgiO-.js","assets/DownloadAppModal-BG5KRj7y.js","assets/usePWAInstall-CCH7xyzv.js","assets/AndroidUpdateModal-CYFu7YGn.js"])))=>i.map(i=>d[i]);
import { n as __exportAll, r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { D as onAuthStateChanged, M as signOut } from "./vendor-firebase-CjferwRg.js";
import { A as Smartphone, B as Search, Bn as BookOpen, Dt as LayoutGrid, E as Sun, F as ShieldCheck, Gn as BellOff, Ht as Gamepad2, Ln as Box, Mt as House, Qt as FileCheck2, Un as Bell, Wn as BellRing, X as Pin, Yn as Atom, _t as MapPin, a as WifiOff, an as Download, cn as Crown, ct as Moon, f as Users, jn as ChartColumn, k as Sparkles, mt as Megaphone, nr as require_react, p as User, pt as MessageCircle, qn as BadgeCheck, r as X, vt as LogOut, w as Target, zt as GraduationCap } from "./vendor-icons-CWXogtao.js";
import { r as require_react_dom, t as require_jsx_runtime } from "./vendor-react-z6YE1BKX.js";
import { C as getInitials, E as isValidHscBatch, T as isValidDateOfBirth, activateRewardedProPass, addCallIceCandidate, createCallSession, d as detectInAppBrowser, f as enableDevicePushNotifications, g as syncExistingPushSubscription, h as sendTestPushToSelf, isProPassActive, m as registerPushServiceWorker, n as canCallPeer, p as isRunningInIframe, s as isValidGender, subscribeToApprovedStudents, subscribeToCallIceCandidates, subscribeToCallSession, subscribeToDmThreads, subscribeToFriendships, subscribeToIncomingCalls, subscribeToMonetizationSettings, subscribeToMyProPass, subscribeToNewBatchMessagesSignal, subscribeToNewPostsSignal, subscribeToNotices, subscribeToPolls, subscribeToProOrders, subscribeToSponsorAds, subscribeToUserBlocks, subscribeToUserBookmarks, syncAuthenticatedUser, u as clearFormulaVaultApiCache, updateCallSession, updateLastSeenHeartbeat, w as isOfficialAcademicGroup } from "./store-BKbQSNTh.js";
import { n as useResolvedMedia } from "./CloudMedia-a7qZpTLE.js";
import { d as fetchRemoteSyncedAds, h as isValidAdsenseSlot, l as SponsorAdBanner, m as isValidAdsenseClient, t as ErrorBoundary, v as syncAdSenseEngine, y as DEFAULT_MONETIZATION_SETTINGS } from "./index-C354wRhh.js";
import { i as recordMountTiming, r as recordHydrationTiming } from "./perfDiagnostics-Bf71KH0J.js";
import { n as HSC_FORMULAS } from "./hscFormulas-D2_T9Edx.js";
import { t as usePWAInstall } from "./usePWAInstall-CCH7xyzv.js";
import { firebaseAuth, persistenceReady, testConnection } from "./firebase-4J11JDfE.js";
import { i as isNativeCapacitor } from "./runtimeOrigin-CH949Rt2.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
// src/components/AdminVerifiedBadge.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PERMANENT_ADMIN_EMAIL = "ragibbasar488@gmail.com";
function isPermanentAdminAccount(userLike) {
	if (!userLike) return false;
	if (userLike.is_permanent_admin) return true;
	return (userLike.email || "").trim().toLowerCase() === PERMANENT_ADMIN_EMAIL;
}
function isConfirmedAdminAccount(userLike) {
	if (!userLike || userLike.role !== "admin") return false;
	if (!userLike.status) return true;
	return userLike.status === "approved";
}
var AdminVerifiedBadge = ({ variant = "pill", isPermanent = false, appLang = "en", compactMobile = false, active = false, onClick, className = "" }) => {
	const isBn = appLang === "bn";
	const title = isPermanent ? isBn ? "স্থায়ী ভেরিফাইড ফাউন্ডার অ্যাডমিন — HSC ULTIMATE OS" : "Permanent Verified Founder Admin — HSC ULTIMATE OS" : isBn ? "নিশ্চিতকৃত ভেরিফাইড অ্যাডমিন — HSC ULTIMATE OS" : "Confirmed Verified Admin — HSC ULTIMATE OS";
	if (variant === "header") {
		const label = isPermanent ? isBn ? "ভেরিফাইড অ্যাডমিন" : "Verified Admin" : isBn ? "অ্যাডমিন" : "Admin";
		const shortLabel = isBn ? "অ্যাডমিন" : "Admin";
		const surfaceClasses = isPermanent ? active ? "border-emerald-500 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-sm shadow-emerald-600/25 ring-1 ring-amber-300/60" : "border-emerald-500/45 bg-gradient-to-r from-emerald-50 via-teal-50/90 to-amber-50/70 text-emerald-950 hover:border-emerald-500 dark:from-emerald-950/90 dark:via-teal-950/80 dark:to-amber-950/50 dark:text-emerald-100 dark:border-emerald-500/45" : active ? "border-indigo-500 bg-gradient-to-r from-indigo-600 via-sky-600 to-indigo-700 text-white shadow-sm shadow-indigo-600/25" : "border-indigo-500/45 bg-gradient-to-r from-indigo-50 via-sky-50/85 to-indigo-50 text-indigo-950 hover:border-indigo-500 dark:from-indigo-950/90 dark:via-sky-950/75 dark:to-indigo-950/85 dark:text-indigo-100 dark:border-indigo-500/45";
		const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: `relative inline-flex h-5 w-5 items-center justify-center rounded-md border shrink-0 ${isPermanent ? active ? "bg-white/15 text-amber-200 border-white/25" : "bg-emerald-600 text-white border-emerald-500 dark:bg-emerald-500/25 dark:text-emerald-300 dark:border-emerald-400/40" : active ? "bg-white/15 text-sky-100 border-white/25" : "bg-indigo-600 text-white border-indigo-500 dark:bg-indigo-500/25 dark:text-indigo-300 dark:border-indigo-400/40"}`,
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full ring-1 ring-white dark:ring-zinc-950 ${isPermanent ? "bg-amber-400" : "bg-sky-400"}` })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-1.5 min-w-0 leading-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[11px] font-bold tracking-tight whitespace-nowrap",
				children: compactMobile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sm:hidden",
					children: shortLabel
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden sm:inline",
					children: label
				})] }) : label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
				className: `h-3.5 w-3.5 shrink-0 ${active ? "text-amber-200" : isPermanent ? "text-emerald-600 dark:text-emerald-300" : "text-indigo-600 dark:text-indigo-300"}`,
				"aria-hidden": "true"
			})]
		})] });
		const baseHeaderClass = `inline-flex items-center gap-1.5 h-8 rounded-lg border px-2 shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${surfaceClasses} ${className}`;
		if (onClick) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick,
			title,
			"aria-label": title,
			"aria-current": active ? "page" : void 0,
			className: baseHeaderClass,
			children: content
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			title,
			"aria-label": title,
			className: baseHeaderClass,
			children: content
		});
	}
	if (variant === "compact") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		title,
		"aria-label": title,
		className: `inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold tracking-tight whitespace-nowrap shrink-0 border ${isPermanent ? "bg-gradient-to-r from-emerald-50 to-amber-50/70 text-emerald-800 border-emerald-300/80 dark:from-emerald-950/75 dark:to-amber-950/40 dark:text-emerald-200 dark:border-emerald-700/70" : "bg-gradient-to-r from-indigo-50 to-sky-50/70 text-indigo-800 border-indigo-300/80 dark:from-indigo-950/75 dark:to-sky-950/40 dark:text-indigo-200 dark:border-indigo-700/70"} ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
			className: "w-3 h-3 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isPermanent ? isBn ? "ভেরিফাইড অ্যাডমিন" : "Verified Admin" : "Admin" })]
	});
	if (variant === "full") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		title,
		"aria-label": title,
		className: `inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold whitespace-nowrap shrink-0 border shadow-xs ${isPermanent ? "bg-gradient-to-r from-emerald-600 to-teal-700 text-white border-emerald-500 ring-1 ring-amber-300/40 dark:from-emerald-500/25 dark:to-teal-500/20 dark:text-emerald-100 dark:border-emerald-500/50" : "bg-gradient-to-r from-indigo-600 to-sky-700 text-white border-indigo-500 dark:from-indigo-500/25 dark:to-sky-500/20 dark:text-indigo-100 dark:border-indigo-500/50"} ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
				className: "w-3.5 h-3.5 shrink-0",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isPermanent ? isBn ? "স্থায়ী ভেরিফাইড অ্যাডমিন" : "Permanent Verified Admin" : isBn ? "ভেরিফাইড অ্যাডমিন" : "Verified Admin" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
				className: "w-3.5 h-3.5 shrink-0 opacity-90",
				"aria-hidden": "true"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		title,
		"aria-label": title,
		className: `inline-flex items-center gap-1.5 rounded-lg px-2 py-0.5 text-[11px] font-bold whitespace-nowrap shrink-0 border ${isPermanent ? "bg-gradient-to-r from-emerald-50 to-amber-50/80 text-emerald-800 border-emerald-300/80 dark:from-emerald-950/75 dark:to-amber-950/40 dark:text-emerald-200 dark:border-emerald-700/70" : "bg-gradient-to-r from-indigo-50 to-sky-50/80 text-indigo-800 border-indigo-300/80 dark:from-indigo-950/75 dark:to-sky-950/40 dark:text-indigo-200 dark:border-indigo-700/70"} ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
			className: "w-3.5 h-3.5 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isPermanent ? isBn ? "ভেরিফাইড অ্যাডমিন" : "Verified Admin" : "Admin" })]
	});
};
// src/components/Avatar.tsx
var SIZE_CLASSES = {
	xs: "w-7 h-7 text-[11px]",
	sm: "w-9 h-9 text-xs",
	md: "w-10 h-10 text-sm",
	lg: "w-14 h-14 text-base",
	xl: "w-20 h-20 text-xl"
};
var Avatar = (0, import_react.memo)(function Avatar({ name, src, size = "md", online, onClick }) {
	const [imgError, setImgError] = (0, import_react.useState)(false);
	const resolvedSrc = useResolvedMedia(src);
	const showImage = Boolean(resolvedSrc) && !imgError;
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative inline-flex shrink-0 items-center justify-center rounded-full font-display font-semibold select-none overflow-hidden border border-zinc-200 dark:border-zinc-800 ${showImage ? "bg-zinc-100 dark:bg-zinc-900" : "bg-zinc-900 text-white dark:bg-violet-600/20 dark:text-violet-200"} ${SIZE_CLASSES[size]}`,
		children: [showImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: resolvedSrc,
			alt: name,
			loading: "lazy",
			decoding: "async",
			referrerPolicy: "no-referrer",
			onError: () => setImgError(true),
			className: "h-full w-full object-cover"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getInitials(name) }), online && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			title: "Online now",
			className: "absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-violet-500 ring-2 ring-white dark:ring-zinc-950"
		})]
	});
	if (onClick) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: "rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 transition-transform active:scale-95",
		children: content
	});
	return content;
});
// src/components/NotificationCenter.tsx
var import_react_dom = require_react_dom();
function NotificationToasts({ items, onDismiss, onSelect }) {
	if (items.length === 0) return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-live": "polite",
		className: "fixed top-14 md:top-4 left-3 right-3 md:left-auto md:right-4 md:w-88 z-50 flex flex-col gap-2 pointer-events-none",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-auto rounded-2xl border border-violet-500/40 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md shadow-xl p-3.5 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-200",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onSelect(item),
				className: "flex flex-1 items-start gap-2.5 text-left min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white mt-0.5",
					children: item.kind === "post" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }) : item.kind === "dm" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2 mt-0.5",
						children: item.body
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => onDismiss(item.id),
				"aria-label": "Dismiss notification",
				className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-700 dark:hover:text-zinc-200",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
			})]
		}, item.id))
	}), document.body);
}
function playNotificationChime() {
	try {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return;
		const ctx = new AudioCtx();
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(660, now);
		osc.frequency.setValueAtTime(880, now + .08);
		gain.gain.setValueAtTime(.05, now);
		gain.gain.exponentialRampToValueAtTime(.001, now + .24);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(now);
		osc.stop(now + .25);
		window.setTimeout(() => {
			ctx.close().catch(() => {});
		}, 350);
	} catch {}
}
function showDeviceNotification(title, body, tag, onClick, routeData) {
	if (typeof window === "undefined" || !("Notification" in window)) return;
	if (Notification.permission !== "granted") return;
	const options = {
		body,
		icon: "/pwa-192x192.png",
		badge: "/pwa-192x192.png",
		tag,
		renotify: true,
		vibrate: [
			160,
			80,
			160
		],
		data: {
			url: "/",
			tab: routeData?.tab || "feed",
			peerId: routeData?.peerId || ""
		}
	};
	if ("serviceWorker" in navigator) {
		navigator.serviceWorker.getRegistration().then((reg) => reg || navigator.serviceWorker.ready).then((reg) => {
			if (reg && typeof reg.showNotification === "function") return reg.showNotification(title, options);
			throw new Error("No active service worker registration");
		}).catch(() => {
			try {
				const notif = new Notification(title, options);
				notif.onclick = () => {
					window.focus();
					onClick?.();
					notif.close();
				};
			} catch {}
		});
		return;
	}
	try {
		const notif = new Notification(title, options);
		notif.onclick = () => {
			window.focus();
			onClick?.();
			notif.close();
		};
	} catch {}
}
// src/components/ReadingProgressBar.tsx
function ReadingProgressBar({ active, viewKey }) {
	const [progress, setProgress] = (0, import_react.useState)(0);
	const [isLongContent, setIsLongContent] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!active) {
			setProgress(0);
			setIsLongContent(false);
			return;
		}
		let rafId = 0;
		const measure = () => {
			rafId = 0;
			const doc = document.documentElement;
			const scrollHeight = Math.max(doc.scrollHeight, document.body?.scrollHeight || 0);
			const maxScroll = Math.max(0, scrollHeight - window.innerHeight);
			if (maxScroll <= 96) {
				setIsLongContent(false);
				setProgress(0);
				return;
			}
			const scrollTop = window.scrollY || doc.scrollTop || 0;
			const pct = Math.min(100, Math.max(0, scrollTop / maxScroll * 100));
			setIsLongContent(true);
			setProgress(pct);
		};
		const scheduleMeasure = () => {
			if (rafId) return;
			rafId = window.requestAnimationFrame(measure);
		};
		measure();
		window.addEventListener("scroll", scheduleMeasure, { passive: true });
		window.addEventListener("resize", scheduleMeasure, { passive: true });
		const observer = typeof ResizeObserver !== "undefined" && document.body ? new ResizeObserver(scheduleMeasure) : null;
		if (observer && document.body) observer.observe(document.body);
		return () => {
			if (rafId) window.cancelAnimationFrame(rafId);
			window.removeEventListener("scroll", scheduleMeasure);
			window.removeEventListener("resize", scheduleMeasure);
			observer?.disconnect();
		};
	}, [active, viewKey]);
	const visible = active && isLongContent && progress > .5;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "progressbar",
		"aria-label": "Reading progress",
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-valuenow": Math.round(progress),
		"aria-hidden": !visible,
		className: `fixed top-0 left-0 right-0 z-40 h-[3px] pointer-events-none transition-opacity duration-200 bg-zinc-200/40 dark:bg-zinc-800/50 ${visible ? "opacity-100" : "opacity-0"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-full w-full origin-left bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 transition-transform duration-75 ease-out will-change-transform",
			style: { transform: `scaleX(${progress / 100})` }
		})
	});
}
// src/data/hscPdfPacks.ts
var HSC_CURATED_PDF_PACKS = [
	{
		id: "pack-phy-formula-master",
		title: "HSC Physics 1st & 2nd Paper Complete Formula & CQ Revision Sheet",
		titleBn: "HSC পদার্থবিজ্ঞান ১ম ও ২য় পত্র সম্পূর্ণ সূত্র ও সৃজনশীল রিভিশন শিট",
		subject: "Physics",
		subjectBn: "পদার্থবিজ্ঞান",
		stream: "Science",
		paper: "1st & 2nd Paper Combined",
		paperBn: "১ম ও ২য় পত্র সম্মিলিত",
		edition: "NCTB HSC 2026-2027 Edition",
		pagesCount: 18,
		highlights: [
			"Vectors, Projectile, Rotational Dynamics, Gravitation & SHM rapid solver patterns",
			"Thermodynamics Carnot cycles, Kirchhoff circuits, Young interference & Modern Physics",
			"Board CQ (c) and (d) mathematical verification checklists"
		],
		highlightsBn: [
			"ভেক্টর, প্রাস, ঘূর্ণন গতি, মহাকর্ষ ও সরল ছন্দিত স্পন্দনের দ্রুত সমাধান কৌশল",
			"তাপগতিবিদ্যা, কার্নো ইঞ্জিন, কির্শফের সূত্র, ব্যতিচার ও আধুনিক পদার্থবিজ্ঞান",
			"বোর্ড সৃজনশীল (গ) ও (ঘ) প্রশ্নের গাণিতিক প্রমাণ চেকলিস্ট"
		],
		sections: [{
			heading: "Physics 1st Paper: Vectors, Kinematics & Newtonian Mechanics",
			keyPoints: [
				"Separate horizontal (vx = v0 cos theta) and vertical (vy = v0 sin theta - gt) projectile velocity components cleanly.",
				"For river-boat shortest distance, steer upstream at cos(alpha) = -u/v so net drift x = 0.",
				"Use conservation of angular momentum L1 = L2 (I1*w1 = I2*w2) whenever no external torque acts."
			],
			formulas: [
				"R = sqrt(P^2 + Q^2 + 2PQ cos(alpha))",
				"H = (v0^2 sin^2(theta)) / (2g),   Range = (v0^2 sin(2*theta)) / g",
				"tan(theta_bank) = v^2 / (r * g)"
			],
			examTip: "Always convert km/h to m/s by multiplying 1000/3600 (or / 3.6) before plugging into banking or collision equations."
		}, {
			heading: "Physics 2nd Paper: Thermodynamics, Electricity & Optics",
			keyPoints: [
				"Distinguish isothermal work W = nRT ln(V2/V1) from adiabatic work W = nR(T1 - T2)/(gamma - 1).",
				"Apply Kirchhoff junction rule sum(I) = 0 and loop rule sum(Delta V) = 0 with consistent sign conventions.",
				"In YDSE interference, bright fringe condition is path difference Delta x = n * lambda."
			],
			formulas: [
				"eta = (1 - T2/T1) x 100%,   Delta S = m*s*ln(T2/T1) + m*Lf/T",
				"F = k*q1*q2 / r^2,   P/Q = R/S (Balanced Bridge)",
				"beta = (lambda * D) / (2 * a),   h*f = phi0 + (1/2)m*v_max^2"
			],
			examTip: "Kelvin conversion T(K) = C + 273 is mandatory in Carnot and Entropy problems."
		}],
		sectionsBn: [{
			heading: "পদার্থবিজ্ঞান ১ম পত্র: ভেক্টর, গতিবিদ্যা ও নিউটনীয় বলবিদ্যা",
			keyPoints: [
				"নদী-নৌকা ন্যূনতম দূরত্বে পারাপারের জন্য স্রোতের বিপরীতে cos(alpha) = -u/v কোণে নৌকা চালাতে হয়।",
				"প্রাসের অনুভূমিক বেগ সর্বদা ধ্রুব থাকে এবং সর্বোচ্চ উচ্চতায় উল্লম্ব বেগ শূন্য হয়।",
				"বাহ্যিক টর্ক শূন্য হলে কৌণিক ভরবেগ I1*w1 = I2*w2 সংরক্ষিত থাকে।"
			],
			formulas: [
				"R = sqrt(P^2 + Q^2 + 2PQ cos(alpha))",
				"H = (v0^2 sin^2(theta)) / (2g)",
				"tan(theta) = v^2 / (r * g)"
			],
			examTip: "অঙ্ক করার আগে বেগকে km/h থেকে m/s এবং সময়কে সেকেন্ড এককে রূপান্তর করে নিন।"
		}]
	},
	{
		id: "pack-chem-organic-master",
		title: "HSC Chemistry Named Reactions, Buffer pH & Electrochemistry Guide",
		titleBn: "HSC রসায়ন জৈব বিক্রিয়া, বাফার pH ও তড়িৎ রসায়ন মাস্টার গাইড",
		subject: "Chemistry",
		subjectBn: "রসায়ন",
		stream: "Science",
		paper: "1st & 2nd Paper Combined",
		paperBn: "১ম ও ২য় পত্র",
		edition: "NCTB HSC 2026-2027 Edition",
		pagesCount: 16,
		highlights: [
			"SN1 vs SN2 mechanisms, Aldol condensation, Cannizzaro & Haloform reactions",
			"Solubility product (Ksp) precipitation decision rules & Henderson-Hasselbalch pH",
			"Oxidation-reduction titration & Faraday electrolysis numerical shortcuts"
		],
		highlightsBn: [
			"SN1 ও SN2 কৌশল, অ্যালডল ঘনীভবন, ক্যানিজারো ও হ্যালোফর্ম বিক্রিয়া",
			"দ্রাব্যতা গুণফল (Ksp) ও আয়নিক গুণফল (Kip) তুলনার নিয়ম",
			"জারণ-বিজারণ টাইট্রেশন ও ফ্যারাডের তড়িৎ বিশ্লেষণ অঙ্কের সহজ কৌশল"
		],
		sections: [{
			heading: "Chemistry 1st Paper: Equilibrium, Ksp & Buffer Solutions",
			keyPoints: [
				"Precipitation occurs only when Ionic Product (Kip) > Solubility Product (Ksp).",
				"Acidic buffer pH = pKa + log([Salt]/[Acid]); basic buffer pOH = pKb + log([Salt]/[Base]).",
				"According to Le Chatelier principle, higher pressure shifts gaseous equilibrium toward fewer moles."
			],
			formulas: [
				"Kp = Kc * (RT)^(Delta n)",
				"pH + pOH = 14 (at 25 deg C)",
				"Kw = [H+][OH-] = 1.0 x 10^-14"
			],
			examTip: "Compare Kip vs Ksp explicitly in the final line of Qualitative Chemistry (d) CQ answers."
		}, {
			heading: "Chemistry 2nd Paper: Organic Chemistry & Electrochemistry",
			keyPoints: [
				"Aldehydes with alpha-H undergo Aldol condensation in dilute NaOH; those without alpha-H (HCHO, C6H5CHO) undergo Cannizzaro reaction in conc. NaOH.",
				"Lucas reagent (anhydrous ZnCl2 + conc. HCl) differentiates 3 deg (instant), 2 deg (5-10 min), and 1 deg (only on heating) alcohols.",
				"Spontaneous galvanic cell requires positive E0_cell = E0_cathode(red) - E0_anode(red) > 0."
			],
			formulas: ["W = (M * I * t) / (n * F)", "E_cell = E0_cell - (0.0591 / n) * log10(Q)"],
			examTip: "Show partial charges and arrow electron movement in organic mechanism questions."
		}],
		sectionsBn: [{
			heading: "রসায়ন ১ম ও ২য় পত্র: সাম্যাবস্থা, বাফার ও জৈব রসায়ন",
			keyPoints: [
				"আয়নিক গুণফল Kip > দ্রাব্যতা গুণফল Ksp হলে তবেই লবণের অধঃক্ষেপ পড়বে।",
				"আলফা-হাইড্রোজেন যুক্ত অ্যালডিহাইড লঘু ক্ষারে অ্যালডল এবং আলফা-H বিহীন অ্যালডিহাইড গাঢ় ক্ষারে ক্যানিজারো বিক্রিয়া দেয়।",
				"তড়িৎ কোষের স্বতঃস্ফূর্ত বিক্রিয়ার জন্য E0_cell-এর মান ধনাত্মক (> 0) হতে হবে।"
			],
			formulas: ["Kp = Kc * (RT)^(Delta n)", "W = (M * I * t) / (n * F)"],
			examTip: "জৈব রসায়নের রূপান্তর (Conversion) প্রশ্নে প্রভাবক ও তাপমাত্রা পরিষ্কারভাবে লিখুন।"
		}]
	},
	{
		id: "pack-math-calculus-conics",
		title: "HSC Higher Math Calculus, Matrices & Conics Formula Compendium",
		titleBn: "HSC উচ্চতর গণিত ক্যালকুলাস, ম্যাট্রিক্স ও কণিক সূত্র সংকলন",
		subject: "Higher Math",
		subjectBn: "উচ্চতর গণিত",
		stream: "Science",
		paper: "1st & 2nd Paper Combined",
		paperBn: "১ম ও ২য় পত্র",
		edition: "NCTB HSC 2026-2027 Edition",
		pagesCount: 15,
		highlights: [
			"Complete Differentiation & Integration standard pairs + LIATE rule",
			"Straight Lines, Circle tangents, Complex Numbers & Polynomial root relations",
			"Parabola, Ellipse & Hyperbola foci, latus rectum & directrix reference table"
		],
		highlightsBn: [
			"অন্তরীকরণ ও যোগজীকরণের পূর্ণাঙ্গ সূত্র এবং LIATE নিয়ম",
			"সরলরেখা, বৃত্তের স্পর্শক, জটিল সংখ্যা ও বহুপদীর মূল-সহগ সম্পর্ক",
			"পরাবৃত্ত, উপবৃত্ত ও অধিবৃত্তের উপকেন্দ্র, উপকেন্দ্রিক লম্ব ও নিয়ামক সারণি"
		],
		sections: [{
			heading: "Calculus & Analytical Geometry (1st Paper)",
			keyPoints: [
				"At local maximum/minimum, f'(x) = 0; f\"(x) < 0 gives maximum, f\"(x) > 0 gives minimum.",
				"Two lines a1x+b1y+c1=0 and a2x+b2y+c2=0 are perpendicular when a1*a2 + b1*b2 = 0.",
				"Use the substitution integral f'(x)/f(x) dx = ln|f(x)| + C to save MCQ time."
			],
			formulas: [
				"int(1 / (x^2 + a^2)) dx = (1/a) arctan(x/a) + C",
				"d/dx(tan^-1 x) = 1 / (1 + x^2)",
				"Equation of tangent to x^2+y^2=a^2 with slope m: y = mx +- a*sqrt(1+m^2)"
			]
		}, {
			heading: "Complex Numbers & Conics (2nd Paper)",
			keyPoints: ["Roots of cubic ax^3+bx^2+cx+d=0 satisfy sum = -b/a, pairwise sum = c/a, product = -d/a.", "For parabola y^2 = 4ax: vertex (0,0), focus (a,0), directrix x = -a, latus rectum = 4a."],
			formulas: ["1 + omega + omega^2 = 0,   omega^3 = 1", "e_hyperbola = sqrt(1 + b^2/a^2)"]
		}]
	},
	{
		id: "pack-ict-digital-c-sql",
		title: "HSC ICT Complete Digital Logic, HTML5, C Programming & SQL Workbook",
		titleBn: "HSC ICT ডিজিটাল লজিক, HTML5, C প্রোগ্রামিং ও SQL ওয়ার্কবুক",
		subject: "HSC ICT",
		subjectBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		stream: "Common",
		paper: "Compulsory Single Paper (Code 275)",
		paperBn: "আবশ্যিক একক পত্র (কোড ২৭৫)",
		edition: "NCTB HSC 2026-2027 Edition",
		pagesCount: 14,
		highlights: [
			"2s complement binary arithmetic & Universal Gate (NAND/NOR) truth tables",
			"Board-ready HTML table rowspan/colspan templates",
			"C programming flowcharts, series sums & SQL SELECT/JOIN clauses"
		],
		highlightsBn: [
			"২-এর পরিপূরক বাইনারি বিয়োগ ও সর্বজনীন গেট (NAND/NOR) রূপান্তর",
			"বোর্ড পরীক্ষার উপযোগী HTML টেবিল rowspan/colspan টেমপ্লেট",
			"C প্রোগ্রামিং ফ্লোচার্ট, ধারা যোগফল ও SQL SELECT কুয়েরি গাইড"
		],
		sections: [{
			heading: "Ch 3 & 4: Number Conversion, Logic Gates & HTML5",
			keyPoints: ["Convert subtraction A - B into addition A + (-B) using 8-bit 2s complement: invert bits + add 1.", "In HTML, <ol type=\"A\"> starts uppercase alphabetic list, and <a href=\"url\"> creates hyperlinks."],
			formulas: ["Half Adder: S = A XOR B,   C = A . B", "(A + B)' = A' . B',   (A . B)' = A' + B'"],
			examTip: "Draw neat truth tables with all 2^n input rows clearly aligned before writing Boolean simplification."
		}, {
			heading: "Ch 5 & 6: C Programming & Relational Database (SQL)",
			keyPoints: ["Difference between while (entry-controlled) and do-while (executes at least once) loops.", "Primary Key must be UNIQUE and NOT NULL; Foreign Key links child table to parent table."],
			formulas: ["SELECT Name, GPA FROM Students WHERE Stream = \"Science\" ORDER BY GPA DESC;"]
		}]
	},
	{
		id: "pack-commerce-accounting-fin",
		title: "HSC Accounting Financial Statements, Depreciation & Capital Budgeting Pack",
		titleBn: "HSC হিসাববিজ্ঞান আর্থিক বিবরণী, অবচয় ও মূলধন বাজেটিং প্যাক",
		subject: "Accounting & Finance",
		subjectBn: "হিসাববিজ্ঞান ও ফিন্যান্স",
		stream: "Commerce",
		paper: "Accounting 1st & 2nd Paper",
		paperBn: "হিসাববিজ্ঞান ১ম ও ২য় পত্র",
		edition: "NCTB HSC 2026-2027 Edition",
		pagesCount: 12,
		highlights: [
			"Income Statement & Statement of Financial Position adjustments checklist",
			"Bank Reconciliation Statement & Straight-Line / Reducing Balance depreciation",
			"NPV, Payback Period & ARR capital budgeting decision models"
		],
		highlightsBn: [
			"আয় বিবরণী ও আর্থিক অবস্থার বিবরণীর সমন্বয় এন্ট্রি চেকলিস্ট",
			"ব্যাংক সমন্বয় বিবরণী ও সরলরৈখিক/ক্রমহ্রাসমান জের অবচয় পদ্ধতি",
			"NPV, পরিশোধকাল (Payback) ও গড় মুনাফার হার (ARR) নির্ণয়"
		],
		sections: [{
			heading: "Financial Statements & Bank Reconciliation",
			keyPoints: ["Adjust closing stock, outstanding expenses, prepaid expenses, and provision for doubtful debts on both statements.", "Unpresented cheques are added back or deducted consistently depending on cash-book vs passbook starting balance."],
			formulas: ["Net Sales = Gross Sales - Returns - Trade Discount", "Annual Depreciation (SLM) = (Cost - Salvage Value) / Useful Life"]
		}]
	},
	{
		id: "pack-english-bangla-compulsory",
		title: "HSC Bangla & English Grammar, Modifiers & Formal Writing Blueprint",
		titleBn: "HSC বাংলা ও ইংরেজি ব্যাকরণ, মডিফায়ার ও নির্মিতি ব্লুপ্রিন্ট",
		subject: "Bangla & English",
		subjectBn: "বাংলা ও ইংরেজি",
		stream: "Common",
		paper: "Compulsory 1st & 2nd Papers",
		paperBn: "আবশ্যিক ১ম ও ২য় পত্র",
		edition: "NCTB HSC 2026-2027 Edition",
		pagesCount: 14,
		highlights: [
			"English 2nd Paper: Modifiers, Sentence Connectors, Right Form of Verbs & Narration rules",
			"English 1st Paper: Flowchart box formatting & summary condensation strategy",
			"Bangla 2nd Paper: প্রমিত বানান, সমাস, উপসর্গ ও আবেদনপত্র/প্রতিবেদন কাঠামো"
		],
		highlightsBn: [
			"ইংরেজি ২য় পত্র: Modifiers, Connectors, Right Form of Verbs ও Narration",
			"ইংরেজি ১ম পত্র: ফ্লোচার্ট লেখার নিয়ম ও Summary সংকোচন কৌশল",
			"বাংলা ২য় পত্র: প্রমিত বানান রীতি, সমাস, উপসর্গ ও প্রতিবেদন কাঠামো"
		],
		sections: [{
			heading: "English 2nd Paper Board Scoring Strategy",
			keyPoints: ["For Modifiers, read the exact bracket cue: \"pre-modify the noun\" (use adjective/noun-adjective) vs \"post-modify with an infinitive\" (to + V1).", "For Flowcharts in English 1st Paper, keep all 6 boxes concise noun/gerund/infinitive phrases inside numbered boxes."],
			formulas: ["No sooner had + S + V3 ... than + S + V2", "Scarcely/Hardly had + S + V3 ... when + S + V2"],
			examTip: "Never exceed 1/3rd of the passage length in Summary Writing and avoid copying full sentences verbatim."
		}]
	}
];
// src/data/hscPracticalPdfs.ts
var HSC_PRACTICAL_PDFS = [
	{
		id: "phy-spherometer-radius",
		subject: "Physics",
		subjectBn: "পদার্থবিজ্ঞান",
		paper: "Physics 1st Paper · Experiment 01",
		paperBn: "পদার্থবিজ্ঞান ১ম পত্র · পরীক্ষণ ০১",
		code: "PHY-101",
		title: "Determination of Radius of Curvature of a Convex Lens using Spherometer",
		titleBn: "স্ফেরোমিটারের সাহায্যে উত্তল লেন্সের বক্রতার ব্যাসার্ধ নির্ণয়",
		apparatus: [
			"Spherometer (Least Count 0.01 mm)",
			"Optically flat glass plate",
			"Convex lens / Watch glass",
			"Millimeter graph paper & scale"
		],
		apparatusBn: [
			"স্ফেরোমিটার (লঘিষ্ঠ গণন ০.০১ মিমি)",
			"সমতল কাচ পাত",
			"উত্তল লেন্স / ওয়াচ গ্লাস",
			"মিলিমিটার গ্রাফ পেপার ও স্কেল"
		],
		theory: "A spherometer measures the vertical sagitta h of a spherical surface over an equilateral base of side d formed by its three outer legs. Using the intersecting chords theorem, radius R is derived from d and h.",
		theoryBn: "স্ফেরোমিটারের তিনটি বহিস্থ পা দ্বারা গঠিত সমবাহু ত্রিভুজের বাহু d এবং কেন্দ্রীয় স্ক্রুর উল্লম্ব উচ্চতা h মেপে উত্তল তলের বক্রতার ব্যাসার্ধ R নির্ণয় করা হয়।",
		formula: "R = (d^2 / 6h) + (h / 2)",
		procedureSteps: [
			"Determine the pitch of the spherometer by rotating the circular scale 5 full turns and dividing linear distance by 5.",
			"Calculate Least Count (LC = Pitch / 100) and inspect for zero error on the flat glass plate.",
			"Place the spherometer on the convex lens so all 3 legs touch firmly, then lower the central screw until its tip just meets its reflection.",
			"Record linear scale reading (LSR) and circular scale division (CSD) across at least 3 trials, then subtract flat-plate reading to find h.",
			"Press the three legs gently onto paper to measure equilateral triangle side lengths d1, d2, d3 and compute mean d."
		],
		procedureStepsBn: [
			"বৃত্তাকার স্কেলকে ৫ বার পূর্ণ ঘুরিয়ে রৈখিক স্কেলের সরণ থেকে পিচ এবং পিচকে ১০০ দিয়ে ভাগ করে লঘিষ্ঠ গণন (LC) নির্ণয় করুন।",
			"সমতল কাচ পাতে স্ফেরোমিটার বসিয়ে শূন্য ত্রুটি ও সমতল পাঠ রেকর্ড করুন।",
			"উত্তল লেন্সের ওপর স্ফেরোমিটারের তিনটি পা স্থাপন করে মধ্যবর্তী স্ক্রু নামান যতক্ষণ না অগ্রভাগ তার প্রতিবিম্ব স্পর্শ করে।",
			"কমপক্ষে ৩ বার রৈখিক ও বৃত্তাকার স্কেলের পাঠ নিয়ে সমতল পাঠের সাথে বিয়োগ করে উচ্চতা h বের করুন।",
			"কাগজে তিনটি পায়ের ছাপ দিয়ে বাহুর দৈর্ঘ্য d1, d2, d3 মেপে গড় d এবং R হিসাব করুন।"
		],
		observationSummary: "Example trial: Pitch = 0.5 mm, LC = 0.005 mm (or 1 mm / 100 = 0.01 mm), Mean d = 3.82 cm, Mean h = 0.145 cm -> R approx 16.84 cm.",
		observationSummaryBn: "নমুনা পাঠ: পিচ = ১ মিমি, LC = ০.০১ মিমি, গড় d = ৩.৮২ সেমি, গড় h = ০.১৪৫ সেমি -> R প্রায় ১৬.৮৪ সেমি।",
		precautions: [
			"Rotate the central screw in one direction only to avoid backlash error.",
			"Do not apply excessive torque once the central tip touches its glass reflection.",
			"Ensure the base glass plate is dust-free and horizontal."
		],
		precautionsBn: [
			"পিছট ত্রুটি (Backlash error) এড়াতে স্ক্রু একই দিকে ঘোরান।",
			"কাচের প্রতিবিম্ব স্পর্শ করার পর স্ক্রুতে অতিরিক্ত চাপ দেবেন না।",
			"সমতল কাচ পাত পরিষ্কার ও অনুভূমিক রাখুন।"
		],
		vivaQuestions: [{
			q: "What is Least Count of a standard 100-division spherometer with 1 mm pitch?",
			qBn: "১ মিমি পিচ ও ১০০ ভাগবিশিষ্ট স্ফেরোমিটারের লঘিষ্ঠ গণন কত?",
			a: "LC = Pitch / Total circular divisions = 1 mm / 100 = 0.01 mm = 0.001 cm.",
			aBn: "LC = পিচ / বৃত্তাকার ভাগসংখ্যা = ১ মিমি / ১০০ = ০.০১ মিমি = ০.০০১ সেমি।"
		}, {
			q: "Why is this error-prone if the screw turns backwards?",
			qBn: "স্ক্রু উল্টোদিকে ঘোরালে কী ত্রুটি দেখা দেয়?",
			a: "Backlash error occurs due to worn threading play when reversing rotation direction.",
			aBn: "প্যাঁচ ঢিলা থাকার কারণে পিছট ত্রুটি (Backlash error) সৃষ্টি হয়।"
		}]
	},
	{
		id: "phy-meter-bridge",
		subject: "Physics",
		subjectBn: "পদার্থবিজ্ঞান",
		paper: "Physics 2nd Paper · Experiment 02",
		paperBn: "পদার্থবিজ্ঞান ২য় পত্র · পরীক্ষণ ০২",
		code: "PHY-202",
		title: "Determination of Specific Resistance of a Wire using Meter Bridge",
		titleBn: "মিটার ব্রিজের সাহায্যে তারের আপেক্ষিক রোধ নির্ণয়",
		apparatus: [
			"Meter Bridge (100 cm constantan wire)",
			"Resistance box (1 to 100 Ohm)",
			"Center-zero Galvanometer & Jockey",
			"2V DC Power Supply / Dry Cell, Screw Gauge, Unknown Resistance Wire"
		],
		apparatusBn: [
			"মিটার ব্রিজ (১০০ সেমি কনস্ট্যানটান তার)",
			"রোধ বাক্স (১–১০০ ওহম)",
			"গ্যালভানোমিটার ও জকি",
			"২ ভোল্ট ডিসি কোষ, স্ক্রু গজ, অজানা রোধের তার"
		],
		theory: "The Meter Bridge works on the balanced Wheatstone Bridge principle. At the null deflection point l cm from the left end, ratio of unknown resistance X to known resistance R equals ratio of wire lengths l to (100 - l).",
		theoryBn: "মিটার ব্রিজ সুষম হুইটস্টোন ব্রিজের নীতিতে কাজ করে। বাম প্রান্ত থেকে l সেমি দূরে শূন্য বিক্ষেপ পাওয়া গেলে অজানা রোধ X নির্ণয় করে স্ক্রু গজ দিয়ে তারের ব্যাসার্ধ r মেপে আপেক্ষিক রোধ rho বের করা যায়।",
		formula: "X = R * l / (100 - l),   rho = (X * pi * r^2) / L",
		procedureSteps: [
			"Connect unknown wire X in the left gap and known resistance box R in the right gap; tighten all brass binding screws.",
			"Insert battery key and tap the jockey lightly near 0 cm and 100 cm to confirm opposite galvanometer deflections.",
			"Adjust R so the null point l falls between 35 cm and 65 cm to minimize end errors.",
			"Swap X and R positions to eliminate end-resistance errors and compute mean X.",
			"Measure wire length L with a meter scale and wire diameter d in 5 perpendicular places using a screw gauge to calculate r = d/2 and rho."
		],
		procedureStepsBn: [
			"বাম ফাঁকে অজানা তার X ও ডান ফাঁকে রোধ বাক্স R যুক্ত করে সব স্ক্রু শক্ত করে আঁটুন।",
			"তারের দুই প্রান্তে জকি স্পর্শ করে গ্যালভানোমিটারে বিপরীতমুখী বিক্ষেপ নিশ্চিত করুন।",
			"প্রান্তীয় ত্রুটি কমাতে R এমনভাবে নিন যেন নিস্পন্দ বিন্দু l ৩৫–৬৫ সেমির মধ্যে থাকে।",
			"X ও R-এর স্থান অদলবদল করে পাঠ নিন এবং গড় X নির্ণয় করুন।",
			"মিটার স্কেলে তারের দৈর্ঘ্য L এবং স্ক্রু গজ দিয়ে ব্যাসার্ধ r মেপে আপেক্ষিক রোধ rho নির্ণয় করুন।"
		],
		observationSummary: "Sample: R = 4 Ohm, Mean null length l = 52.4 cm -> X = 4.40 Ohm; L = 100 cm, r = 0.025 cm -> rho approx 8.6e-7 Ohm·m.",
		observationSummaryBn: "নমুনা: R = ৪ ওহম, গড় l = ৫২.৪ সেমি -> X = ৪.৪০ ওহম; দৈর্ঘ্য L = ১০০ সেমি ও r = ০.০২৫ সেমি হলে rho প্রায় ৮.৬×১০^-৭ ওহম·মিটার।",
		precautions: ["Do not slide or scrape the jockey sharply across the bridge wire as it alters cross-section uniformity.", "Keep current switched on only while taking readings to avoid Joule heating change in resistance."],
		precautionsBn: ["ব্রিজ তারের ওপর জকি ঘষবেন না; এতে তারের প্রস্থচ্ছেদ অসম হয়ে যেতে পারে।", "তাপমাত্রা বৃদ্ধি এড়াতে কেবল পাঠ নেওয়ার সময় তড়িৎ প্রবাহ চালু রাখুন।"],
		vivaQuestions: [{
			q: "Why should the null point ideally lie near the middle (40-60 cm)?",
			qBn: "নিস্পন্দ বিন্দু কেন ৪০–৬০ সেমির মধ্যে রাখা উত্তম?",
			a: "Percentage error in l/(100-l) is minimum near 50 cm and end-contact resistances cancel best.",
			aBn: "মাঝামাঝি স্থানে শতকরা ত্রুটি এবং প্রান্তীয় রোধজনিত ত্রুটি সর্বনিম্ন থাকে।"
		}]
	},
	{
		id: "chem-oxalic-kmno4",
		subject: "Chemistry",
		subjectBn: "রসায়ন",
		paper: "Chemistry 2nd Paper · Experiment 01",
		paperBn: "রসায়ন ২য় পত্র · পরীক্ষণ ০১",
		code: "CHEM-201",
		title: "Standardization of KMnO4 Solution using Standard Oxalic Acid (Redox Titration)",
		titleBn: "প্রমাণ অক্সালিক এসিড দ্রবণ দ্বারা KMnO4 দ্রবণের ঘনমাত্রা নির্ণয়",
		apparatus: [
			"50 mL Burette & Burette Stand",
			"10 mL or 25 mL Volumetric Pipette",
			"Conical Flask, Measuring Cylinder, Thermometer & Tripod Burner",
			"0.05 M Standard Oxalic Acid, Unknown KMnO4, Dilute H2SO4 (2 M)"
		],
		apparatusBn: [
			"৫০ মি.লি. ব্যুরেট ও স্ট্যান্ড",
			"১০ বা ২৫ মি.লি. পিপেট",
			"কনিক্যাল ফ্লাস্ক, বুনসেন বার্নার ও থার্মোমিটার",
			"০.০৫ M প্রমাণ অক্সালিক এসিড, অজানা KMnO4 ও লঘু H2SO4"
		],
		theory: "In acidic medium (dilute H2SO4) at 60-70 deg C, purple permanganate ions (MnO4-) oxidize oxalate ions (C2O4^2-) to CO2 and reduce to colorless Mn2+. KMnO4 acts as a self-indicator at the faint persistent pink endpoint.",
		theoryBn: "লঘু H2SO4-এর উপস্থিতিতে ৬০–৭০°C তাপমাত্রায় বেগুনি রঙের KMnO4 অক্সালেট আয়নকে CO2-তে জারিত করে নিজে বর্ণহীন Mn2+-এ পরিণত হয়। এখানে KMnO4 নিজেই স্ব-নির্দেশক হিসেবে কাজ করে।",
		formula: "2 MnO4- + 5 C2O4^2- + 16 H+ -> 2 Mn2+ + 10 CO2 + 8 H2O  =>  2 * V1 * S1 = 5 * V2 * S2 (or V_KMnO4 * S_KMnO4 / 2 = V_acid * S_acid / 5)",
		procedureSteps: [
			"Rinse the burette with unknown KMnO4 and fill to zero; note upper meniscus because KMnO4 is dark purple.",
			"Pipette 10 mL of standard oxalic acid (e.g., 0.05 M) into a clean conical flask and add 10 mL dilute H2SO4.",
			"Heat the conical flask mixture gently to 60-70 deg C (just comfortable to touch below boiling).",
			"Titrate hot against KMnO4 drop-by-drop until a permanent pale pink tint remains for 30 seconds.",
			"Repeat 3 times to achieve concordant burette readings within +-0.1 mL."
		],
		procedureStepsBn: [
			"ব্যুরেটে অজানা KMnO4 নিয়ে গাঢ় রঙের কারণে ওপরের মেনিস্কাস থেকে পাঠ নিন।",
			"কনিক্যাল ফ্লাস্কে পিপেট দিয়ে ১০ মি.লি. প্রমাণ অক্সালিক এসিড ও ১০ মি.লি. লঘু H2SO4 মেশান।",
			"মিশ্রণটিকে ৬০–৭০°C তাপমাত্রায় উত্তপ্ত করুন (ফোটাবেন না)।",
			"উত্তপ্ত অবস্থায় ফোঁটায় ফোঁটায় KMnO4 যোগ করুন যতক্ষণ না ৩০ সেকেন্ড স্থায়ী হালকা গোলাপি রঙ আসে।",
			"পরপর তিনটি অভিন্ন পাঠ (Concordant reading) নিয়ে KMnO4-এর মোলারিটি নির্ণয় করুন।"
		],
		observationSummary: "2 mol KMnO4 reacts with 5 mol H2C2O4 -> (V_KMnO4 * M_KMnO4) / 2 = (V_acid * M_acid) / 5.",
		observationSummaryBn: "২ মোল KMnO4-এর সাথে ৫ মোল অক্সালিক এসিড বিক্রিয়া করে -> (V_KMnO4 * M_KMnO4)/2 = (V_acid * M_acid)/5।",
		precautions: ["Never use HCl or HNO3 instead of H2SO4 (HCl oxidizes to Cl2; HNO3 is itself an oxidizing agent).", "Do not overheat above 80 deg C or oxalic acid decomposes prematurely."],
		precautionsBn: ["H2SO4-এর পরিবর্তে কখনোই HCl বা HNO3 ব্যবহার করবেন না।", "৮০°C-এর বেশি উত্তপ্ত করলে অক্সালিক এসিড বিয়োজিত হয়ে যেতে পারে।"],
		vivaQuestions: [{
			q: "Why is the solution heated to 60-70 deg C during KMnO4 vs Oxalic Acid titration?",
			qBn: "অক্সালিক এসিড টাইট্রেশনে দ্রবণ ৬০–৭০°C-এ গরম করা হয় কেন?",
			a: "At room temperature the reaction between MnO4- and C2O4^2- is slow; heating provides activation energy until Mn2+ catalyzes it.",
			aBn: "কক্ষ তাপমাত্রায় বিক্রিয়া ধীর হয়; Mn2+ প্রভাবক তৈরি না হওয়া পর্যন্ত বিক্রিয়া সচল করতে তাপ দেওয়া হয়।"
		}, {
			q: "What acts as the indicator in this titration?",
			qBn: "এই টাইট্রেশনে নির্দেশক হিসেবে কী ব্যবহৃত হয়?",
			a: "No external indicator is needed; KMnO4 acts as a self-indicator.",
			aBn: "কোনো বাহ্যিক নির্দেশক লাগে না; KMnO4 নিজেই স্ব-নির্দেশক।"
		}]
	},
	{
		id: "chem-salt-wet-analysis",
		subject: "Chemistry",
		subjectBn: "রসায়ন",
		paper: "Chemistry 1st Paper · Experiment 02",
		paperBn: "রসায়ন ১ম পত্র · পরীক্ষণ ০২",
		code: "CHEM-102",
		title: "Qualitative Wet Analysis of Basic (Cation) and Acidic (Anion) Radicals",
		titleBn: "অজানা অজৈব লবণের ক্ষারীয় ও অম্লীয় মূলক শনাক্তকরণ",
		apparatus: ["Test tubes, Test-tube holder, Glass rod, Bunsen burner", "Nessler Reagent, Potassium Ferrocyanide K4[Fe(CN)6], NH4OH, BaCl2, AgNO3"],
		apparatusBn: ["টেস্টটিউব, হোল্ডার, কাচদণ্ড, স্পিরিট ল্যাম্প বা বার্নার", "নেসলার বিকারক, পটাশিয়াম ফেরোসায়ানাইড, NH4OH, BaCl2, AgNO3"],
		theory: "Specific reagent ions form characteristic colored precipitates or complexes with target cations (Cu2+, Fe2+, Fe3+, Zn2+, Ca2+, NH4+) and anions (Cl-, SO4^2-, CO3^2-).",
		theoryBn: "বিশেষ বিকারকের সাথে লবণের জলীয় দ্রবণ বিক্রিয়া করে নির্দিষ্ট রঙের অধঃক্ষেপ বা জটিল যৌগ তৈরি করে, যা দ্বারা ক্যাটায়ন ও অ্যানায়ন শনাক্ত করা হয়।",
		formula: "Cu2+ + K4[Fe(CN)6] -> Cu2[Fe(CN)6] (Chocolate Brown) | SO4^2- + BaCl2 -> BaSO4 (White)",
		procedureSteps: [
			"Prepare a clear stock solution of the supplied inorganic salt in distilled water.",
			"Test NH4+ by warming with NaOH and adding Nessler reagent (brown precipitate confirms NH4+).",
			"Add K4[Fe(CN)6] to portions of stock solution: chocolate brown -> Cu2+, Prussian blue -> Fe3+, white -> Zn2+.",
			"For anions, add AgNO3 + dilute HNO3: curdy white precipitate soluble in NH4OH indicates Cl-.",
			"Add BaCl2 solution: white precipitate insoluble in conc. HCl confirms SO4^2-."
		],
		procedureStepsBn: [
			"পাতিত পানিতে প্রদত্ত লবণের স্বচ্ছ মূল দ্রবণ তৈরি করুন।",
			"NaOH-সহ তাপ দিয়ে নেসলার বিকারক যোগ করলে বাদামি অধঃক্ষেপ NH4+ নিশ্চিত করে।",
			"K4[Fe(CN)6] যোগে লালচে বাদামি অধঃক্ষেপ Cu2+, গাঢ় নীল Fe3+ এবং সাদা অধঃক্ষেপ Zn2+ নির্দেশ করে।",
			"AgNO3 যোগে NH4OH-এ দ্রবণীয় দইয়ের মতো সাদা অধঃক্ষেপ Cl- শনাক্ত করে।",
			"BaCl2 যোগে গাঢ় HCl-এ অদ্রবণীয় সাদা অধঃক্ষেপ SO4^2- নিশ্চিত করে।"
		],
		observationSummary: "Record reagent added, immediate color/precipitate change, solubility test, and confirmatory ionic equation.",
		observationSummaryBn: "বিকারকের নাম, অধঃক্ষেপের রঙ, দ্রবণীয়তা ও সমর্থনমূলক আয়নিক সমীকরণ খাতায় উল্লেখ করতে হয়।",
		precautions: ["Use clean test tubes rinsed with distilled water to avoid chloride contamination from tap water.", "Handle concentrated acids and ammonia away from face inside fume ventilation."],
		precautionsBn: ["ট্যাপের পানির ক্লোরাইড এড়াতে পাতিত পানিতে ধোয়া পরিষ্কার টেস্টটিউব ব্যবহার করুন।", "গাঢ় এসিড ও অ্যামোনিয়া সতর্কতার সাথে ব্যবহার করুন।"],
		vivaQuestions: [{
			q: "What is the composition of Nessler reagent?",
			qBn: "নেসলার বিকারকের রাসায়নিক গঠন কী?",
			a: "Alkaline solution of potassium tetraiodomercurate(II), K2[HgI4] + KOH.",
			aBn: "ক্ষারীয় পটাশিয়াম টেট্রাআয়োডোমারকিউরেট (II), K2[HgI4] + KOH।"
		}]
	},
	{
		id: "bio-monocot-dicot",
		subject: "Biology",
		subjectBn: "জীববিজ্ঞান",
		paper: "Biology 1st Paper · Botany Lab",
		paperBn: "জীববিজ্ঞান ১ম পত্র · উদ্ভিদবিজ্ঞান ব্যবহারিক",
		code: "BIO-101",
		title: "Microscopic Identification of Monocot Root vs Monocot Stem Transverse Section",
		titleBn: "একবীজপত্রী উদ্ভিদের মূল ও কাণ্ডের প্রস্থচ্ছেদ শনাক্তকরণ",
		apparatus: [
			"Compound Light Microscope (10x / 40x)",
			"Clean glass slides, coverslip, watch glass, brush & safranin stain",
			"Fresh young root (e.g., Colocasia/Maize) and monocot stem (Maize/Grass)"
		],
		apparatusBn: [
			"যৌগিক অণুবীক্ষণ যন্ত্র (১০x / ৪০x)",
			"স্লাইড, কভারস্লিপ, ওয়াচ গ্লাস, তুলি ও স্যাফ্রানিন রঞ্জক",
			"একবীজপত্রী মূল (কচু/ভুট্টা) ও কাণ্ডের নমুনা"
		],
		theory: "Monocot roots show radial vascular bundles with exarch xylem and >6 xylem strands plus a large pith. Monocot stems show scattered closed collateral vascular bundles (Y-shaped xylem) within uniform ground tissue.",
		theoryBn: "একবীজপত্রী মূলে অরীয় ভাস্কুলার বান্ডল (জাইলেম এক্সার্ক ও ৬টির বেশি) এবং কেন্দ্রে বড় মজ্জা থাকে। একবীজপত্রী কাণ্ডে বদ্ধ সমপার্শ্বীয় ভাস্কুলার বান্ডল ভিত্তি কলায় ছড়ানো থাকে।",
		formula: "Monocot Root: Radial + Exarch (>6 bundles) | Monocot Stem: Scattered Collateral Closed (No Cambium)",
		procedureSteps: [
			"Cut thin transverse sections of the specimen using a sharp razor blade into water.",
			"Transfer the thinnest section using a camel-hair brush into safranin stain for 1-2 minutes.",
			"Wash excess stain, mount with a drop of glycerin, and place the coverslip gently avoiding air bubbles.",
			"Observe epidermis/epiblema, cortex, endodermis (Casparian strips in root), and xylem/phloem arrangement under 10x then 40x.",
			"Draw a labeled anatomical diagram showing diagnostic characters."
		],
		procedureStepsBn: [
			"ধারালো ব্লেড দিয়ে নমুনার পাতলা প্রস্থচ্ছেদ কেটে পানিতে রাখুন।",
			"সবচেয়ে পাতলা সেকশনটি স্যাফ্রানিনে ১–২ মিনিট রঞ্জিত করুন।",
			"অতিরিক্ত রঙ ধুয়ে এক ফোঁটা গ্লিসারিনসহ বুদবুদ ছাড়া কভারস্লিপ বসান।",
			"অণুবীক্ষণ যন্ত্রে এপিডার্মিস, কর্টেক্স, পরিচক্র ও ভাস্কুলার বান্ডলের বিন্যাস পর্যবেক্ষণ করুন।",
			"শনাক্তকারী বৈশিষ্ট্যসহ চিহ্নিত চিত্র অঙ্কন করুন।"
		],
		observationSummary: "Root key marker: Unicellular root hairs + radial xylem (>6 arcs). Stem key marker: Cuticle + scattered skull-shaped vascular bundles with water cavity.",
		observationSummaryBn: "মূলের বৈশিষ্ট্য: এককোষী মূলরোম ও ৬টির বেশি অরীয় জাইলেম। কাণ্ডের বৈশিষ্ট্য: কিউটিকলযুক্ত ত্বক ও ছড়ানো বদ্ধ ভাস্কুলার বান্ডল।",
		precautions: ["Keep blade and specimen wet while sectioning.", "Ensure zero trapped air bubbles beneath the coverslip."],
		precautionsBn: ["প্রস্থচ্ছেদ কাটার সময় ব্লেড ও নমুনা ভেজা রাখুন।", "কভারস্লিপের নিচে যেন বায়ু বুদবুদ না থাকে।"],
		vivaQuestions: [{
			q: "Why is secondary growth absent in monocot stems?",
			qBn: "একবীজপত্রী উদ্ভিদের কাণ্ডে গৌণ বৃদ্ধি ঘটে না কেন?",
			a: "Because vascular bundles are closed (cambium is absent between xylem and phloem).",
			aBn: "জাইলেম ও ফ্লোয়েমের মাঝে ক্যাম্বিয়াম না থাকায় ভাস্কুলার বান্ডল বদ্ধ প্রকৃতির হয়।"
		}]
	},
	{
		id: "ict-html-c-sql",
		subject: "ICT",
		subjectBn: "তথ্য ও যোগাযোগ প্রযুক্তি",
		paper: "HSC ICT · Practical Sheet 01",
		paperBn: "HSC ICT · ব্যবহারিক ০১",
		code: "ICT-501",
		title: "Webpage Table Construction in HTML5 & Prime/Factorial Loop in C Programming",
		titleBn: "HTML5 টেবিল ডিজাইন ও C প্রোগ্রামিংয়ে লুপ ব্যবহার",
		apparatus: ["Text Editor (VS Code / Notepad++) & Web Browser", "GCC / Code::Blocks C Compiler"],
		apparatusBn: ["টেক্সট এডিটর (VS Code / Notepad++) ও ওয়েব ব্রাউজার", "GCC / Code::Blocks সি কম্পাইলার"],
		theory: "HTML uses <table>, <tr>, <th>, <td> with rowspan/colspan attributes to represent tabular college results; C uses for/while loops with modulo (%) to evaluate series sums or prime checks.",
		theoryBn: "HTML-এ rowspan ও colspan ব্যবহার করে জটিল টেবিল তৈরি এবং C প্রোগ্রামে for লুপ ও মডুলো অপারেটর (%) দিয়ে মৌলিক সংখ্যা বা ধারা যোগফল নির্ণয়।",
		formula: "<table border=\"1\">...</table>   |   for(i=2; i<=n/2; i++) if(n%i==0) flag=1;",
		procedureSteps: [
			"Write valid HTML5 skeleton <!DOCTYPE html>, <html>, <head>, <body> and build a merged-cell routine using rowspan and colspan.",
			"Save as result_table.html and verify visual alignment in any modern browser.",
			"Open C IDE, include <stdio.h>, declare integer variables n, i, fact=1, read input via scanf(\"%d\", &n).",
			"Run for(i=1; i<=n; i++) { fact *= i; } and display result using printf.",
			"Compile and verify boundary cases (e.g., n = 0 -> 0! = 1)."
		],
		procedureStepsBn: [
			"সঠিক HTML5 কাঠামোয় rowspan ও colspan ব্যবহার করে একটি রেজাল্ট টেবিল তৈরি করুন।",
			"ফাইলটি .html এক্সটেনশনে সেভ করে ব্রাউজারে আউটপুট পরীক্ষা করুন।",
			"C কম্পাইলারে <stdio.h> যুক্ত করে ফ্যাক্টোরিয়াল বা মৌলিক সংখ্যা যাচাইয়ের প্রোগ্রাম লিখুন।",
			"n = 0 এবং ধনাত্মক পূর্ণসংখ্যার জন্য প্রোগ্রাম রান করে আউটপুট নিশ্চিত করুন।"
		],
		observationSummary: "Output tested cleanly on GCC C compiler and HTML5 browser DOM inspector without syntax warnings.",
		observationSummaryBn: "HTML5 ব্রাউজার ও GCC কম্পাইলারে কোনো সিনট্যাক্স ত্রুটি ছাড়াই সঠিক আউটপুট পাওয়া গেছে।",
		precautions: ["Always close paired HTML tags properly in LIFO order.", "Use & before non-pointer scalar variables inside scanf()."],
		precautionsBn: ["HTML-এর জোড়া ট্যাগগুলো সঠিক ক্রমে বন্ধ করুন।", "C প্রোগ্রামে scanf()-এর ভেতরে ভ্যারিয়েবলের আগে & চিহ্ন দিন।"],
		vivaQuestions: [{
			q: "What is the difference between rowspan and colspan in HTML tables?",
			qBn: "HTML টেবিলে rowspan ও colspan-এর পার্থক্য কী?",
			a: "rowspan merges vertical cells across multiple rows, whereas colspan merges horizontal cells across multiple columns.",
			aBn: "rowspan একাধিক সারি এবং colspan একাধিক কলাম একত্রিত করে।"
		}]
	},
	{
		id: "math-conics-trace",
		subject: "Higher Math",
		subjectBn: "উচ্চতর গণিত",
		paper: "Higher Math 2nd Paper · Practical 01",
		paperBn: "উচ্চতর গণিত ২য় পত্র · ব্যবহারিক ০১",
		code: "HM-201",
		title: "Graph Plotting of Ellipse (x^2/a^2 + y^2/b^2 = 1) & Finding Eccentricity and Foci",
		titleBn: "উপবৃত্তের লেখচিত্র অঙ্কন এবং উৎকেন্দ্রিকতা ও উপকেন্দ্র নির্ণয়",
		apparatus: ["Millimeter Graph Paper, Sharp Pencil, French Curve & Scientific Calculator", "Geometry Box (Compass, Ruler)"],
		apparatusBn: ["মিলিমিটার গ্রাফ পেপার, পেন্সিল, ফ্রেঞ্চ কার্ভ ও সায়েন্টিফিক ক্যালকুলেটর", "জ্যামিতি বক্স (কম্পাস, স্কেল)"],
		theory: "For ellipse x^2/a^2 + y^2/b^2 = 1 (a > b), each x in [-a, a] yields symmetric y = +- (b/a) * sqrt(a^2 - x^2), forming a closed conic with e = sqrt(1 - b^2/a^2).",
		theoryBn: "উপবৃত্ত x^2/a^2 + y^2/b^2 = 1 (a > b)-এর প্রতিসম বিন্দুসমূহ (-a <= x <= a) গ্রাফে বসিয়ে বক্ররেখা অঙ্কন এবং উৎকেন্দ্রিকতা e ও উপকেন্দ্র (+-ae, 0) নির্ণয়।",
		formula: "y = +- (b/a) sqrt(a^2 - x^2),   e = sqrt(1 - b^2/a^2),   Foci = (+-ae, 0)",
		procedureSteps: [
			"Given e.g. x^2/25 + y^2/9 = 1, identify semi-major axis a = 5 and semi-minor axis b = 3.",
			"Calculate eccentricity e = sqrt(1 - 9/25) = 4/5 = 0.8 and mark foci (+-4, 0) and directrices x = +-25/4.",
			"Compute a table of (x, y) pairs for x = 0, +-1, +-2, +-3, +-4, +-5.",
			"Choose an appropriate grid scale on graph paper, plot all points, and join with a smooth French curve."
		],
		procedureStepsBn: [
			"প্রদত্ত সমীকরণ x^2/25 + y^2/9 = 1 থেকে a = 5 ও b = 3 চিহ্নিত করুন।",
			"e = sqrt(1 - 9/25) = 0.8, উপকেন্দ্র (+-4, 0) ও নিয়ামক রেখা x = +-6.25 নির্ণয় করুন।",
			"x = 0 থেকে +-5 পর্যন্ত y-এর জোড়া মান সারণিবদ্ধ করুন।",
			"উপযুক্ত স্কেল ধরে গ্রাফ পেপারে বিন্দু বসিয়ে মসৃণ বক্ররেখা আঁকুন।"
		],
		observationSummary: "For a=5, b=3: Vertices (+-5,0), Co-vertices (0,+-3), Foci (+-4,0), Latus rectum = 2b^2/a = 3.6 units.",
		observationSummaryBn: "a=5, b=3 হলে শীর্ষবিন্দু (+-5,0), উপকেন্দ্র (+-4,0) এবং উপকেন্দ্রিক লম্বের দৈর্ঘ্য ৩.৬ একক।",
		precautions: ["State both x-axis and y-axis scales clearly in the top-right corner of the graph sheet.", "Use smooth freehand/French curve joining instead of straight line segments."],
		precautionsBn: ["গ্রাফ পেপারের ডান কোণে X ও Y অক্ষের স্কেল অবশ্যই উল্লেখ করুন।", "বিন্দুগুলো সরলরেখার বদলে মসৃণ বক্ররেখায় যুক্ত করুন।"],
		vivaQuestions: [{
			q: "What happens to an ellipse as eccentricity e approaches 0?",
			qBn: "উৎকেন্দ্রিকতা e-এর মান শূন্যের কাছাকাছি গেলে উপবৃত্ত কী আকার ধারণ করে?",
			a: "Both foci merge at the center and the ellipse becomes a circle (a = b, e = 0).",
			aBn: "উপকেন্দ্র দুটি কেন্দ্রে মিলে যায় এবং উপবৃত্তটি বৃত্তে (a = b, e = 0) পরিণত হয়।"
		}]
	}
];
// src/lib/mistakeLinks.ts
var LAST_ACTIVITY_KEY = "hsc_os_last_activity_v1";
var FOCUS_FORMULA_QUERY_KEY = "hsc_os_focus_formula_q";
var STOP_WORDS = /* @__PURE__ */ new Set([
	"the",
	"and",
	"for",
	"with",
	"from",
	"that",
	"this",
	"what",
	"which",
	"when",
	"where",
	"does",
	"will",
	"have",
	"into",
	"about",
	"than",
	"then",
	"been",
	"both",
	"such",
	"only",
	"also",
	"equal",
	"value",
	"given",
	"find",
	"unit",
	"rate",
	"hsc",
	"paper",
	"chapter",
	"following",
	"correct",
	"between",
	"called",
	"known",
	"used"
]);
function normalizeSubjectHint(raw) {
	const s = raw.toLowerCase();
	if (s.includes("phys")) return "physics";
	if (s.includes("chem")) return "chemistry";
	if (s.includes("math")) return "math";
	if (s.includes("bio")) return "biology";
	if (s.includes("ict")) return "ict";
	if (s.includes("econ")) return "economics";
	if (s.includes("acc")) return "accounting";
	if (s.includes("fin")) return "finance";
	if (s.includes("bangla") || s.includes("বাংলা")) return "bangla";
	if (s.includes("eng")) return "english";
	return s;
}
function tokenizeText(text) {
	return text.toLowerCase().replace(/[^a-z0-9\u0980-\u09ff\s]/g, " ").split(/\s+/).filter((tok) => tok.length >= 3 && !STOP_WORDS.has(tok));
}
function findRelatedFormulas(params) {
	const { subject, question, explanation = "", limit = 2 } = params;
	const subHint = normalizeSubjectHint(subject);
	const queryTokens = Array.from(new Set(tokenizeText(`${question} ${explanation}`)));
	const qLower = `${question} ${explanation}`.toLowerCase();
	const scored = [];
	for (const entry of HSC_FORMULAS) {
		const entrySub = normalizeSubjectHint(entry.subject);
		const sameSubject = subHint && entrySub && (entrySub.includes(subHint) || subHint.includes(entrySub));
		let score = sameSubject ? 4 : 0;
		const hay = `${entry.title} ${entry.banglaTitle || ""} ${entry.chapter} ${entry.variables} ${entry.formula} ${entry.boardTip}`.toLowerCase();
		const titleLower = entry.title.toLowerCase();
		for (const tok of queryTokens) if (titleLower.includes(tok)) score += 5;
		else if (entry.chapter.toLowerCase().includes(tok)) score += 3;
		else if (hay.includes(tok)) score += 1.5;
		for (const [kw, idHint] of [
			["projectile", "phy-proj-range"],
			["প্রাস", "phy-proj-range"],
			["vector", "phy-vec-resultant"],
			["ভেক্টর", "phy-vec-resultant"],
			["torque", "phy-rot-inertia"],
			["moment of inertia", "phy-rot-inertia"],
			["টর্ক", "phy-rot-inertia"],
			["work", "phy-work-energy"],
			["power", "phy-work-energy"],
			["কাজ", "phy-work-energy"],
			["escape velocity", "phy-grav-escape"],
			["মুক্তিবেগ", "phy-grav-escape"],
			["pendulum", "phy-shm"],
			["সরল দোলক", "phy-shm"],
			["carnot", "phy-carnot"],
			["কার্নো", "phy-carnot"],
			["ohm", "phy-ohm"],
			["kirchhoff", "phy-kirchhoff"],
			["ph ", "chem-ph"],
			["henderson", "chem-buffer"],
			["buffer", "chem-buffer"],
			["boyle", "chem-ideal-gas"],
			["charles", "chem-ideal-gas"],
			["faraday", "chem-faraday"],
			["nernst", "chem-nernst"],
			["molarity", "chem-molarity"],
			["matrix", "math-matrix"],
			["quadratic", "math-quadratic"],
			["derivative", "math-diff"],
			["integral", "math-int"],
			["de morgan", "ict-demorgan"],
			["boolean", "ict-boolean"],
			["binary", "ict-number"],
			["logic gate", "ict-boolean"],
			["gdp", "hum-gdp"],
			["elasticity", "hum-elasticity"],
			["break-even", "com-breakeven"],
			["depreciation", "com-depreciation"]
		]) if (qLower.includes(kw) && entry.id.includes(idHint)) score += 9;
		if (score >= 7 || sameSubject && score >= 5.5) scored.push({
			entry,
			score
		});
	}
	scored.sort((a, b) => b.score - a.score);
	return scored.slice(0, limit).map(({ entry }) => ({
		id: entry.id,
		title: entry.title,
		banglaTitle: entry.banglaTitle,
		subject: entry.subject,
		chapter: entry.chapter,
		formula: entry.formula
	}));
}
function findRelatedResources(params) {
	const { subject, question, limit = 1 } = params;
	const subHint = normalizeSubjectHint(subject);
	const qTokens = tokenizeText(`${subject} ${question}`);
	const results = [];
	for (const pack of HSC_CURATED_PDF_PACKS) {
		const packText = `${pack.title} ${pack.titleBn} ${pack.subject} ${pack.paper} ${pack.highlights.join(" ")} ${pack.sections.map((s) => s.heading).join(" ")}`.toLowerCase();
		let score = pack.subject.toLowerCase().includes(subHint) ? 4 : 0;
		for (const tok of qTokens) if (packText.includes(tok)) score += 2;
		if (score >= 4) results.push({
			score,
			link: {
				id: pack.id,
				kind: "pdf_pack",
				title: pack.title,
				subtitle: pack.subject
			}
		});
	}
	for (const prac of HSC_PRACTICAL_PDFS) {
		const pText = `${prac.title} ${prac.titleBn} ${prac.subject} ${prac.theory} ${prac.formula}`.toLowerCase();
		let score = prac.subject.toLowerCase().includes(subHint) ? 3 : 0;
		for (const tok of qTokens) if (pText.includes(tok)) score += 2;
		if (score >= 4) results.push({
			score,
			link: {
				id: prac.id,
				kind: "practical",
				title: prac.title,
				subtitle: prac.subject
			}
		});
	}
	results.sort((a, b) => b.score - a.score);
	return results.slice(0, limit).map((r) => r.link);
}
function navigateToFormula(query) {
	if (typeof window === "undefined") return;
	try {
		window.sessionStorage.setItem(FOCUS_FORMULA_QUERY_KEY, query);
	} catch {}
	window.dispatchEvent(new CustomEvent("hsc-os-open-formula", { detail: { query } }));
}
var FOCUS_RESOURCE_KIND_KEY = "hsc_os_focus_resource_kind";
function navigateToResourceSection(kind) {
	if (typeof window === "undefined") return;
	try {
		window.sessionStorage.setItem(FOCUS_RESOURCE_KIND_KEY, kind);
	} catch {}
	window.dispatchEvent(new CustomEvent("hsc-os-open-resources", { detail: { kind } }));
}
function recordLastStudyActivity(activity) {
	if (typeof window === "undefined") return;
	const payload = {
		...activity,
		updatedAt: Date.now()
	};
	try {
		window.localStorage.setItem(LAST_ACTIVITY_KEY, JSON.stringify(payload));
	} catch {}
}
function readLastStudyActivity() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(LAST_ACTIVITY_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed.tab !== "string" || typeof parsed.labelEn !== "string") return null;
		return parsed;
	} catch {
		return null;
	}
}
/**
* Best-effort conversion of plain HSC formula strings to KaTeX LaTeX so students
* see textbook-crisp equations in Formula Vault without risking broken rendering.
*/
function formulaStringToLatex(raw) {
	let out = raw.trim();
	out = out.replace(/Δ/g, "\\Delta ").replace(/Delta\s+/g, "\\Delta ").replace(/\balpha\b/g, "\\alpha ").replace(/\bbeta\b/g, "\\beta ").replace(/\bgamma\b/g, "\\gamma ").replace(/\btheta\b/g, "\\theta ").replace(/\bomega\b/g, "\\omega ").replace(/\blambda\b/g, "\\lambda ").replace(/\bsigma\b/g, "\\sigma ").replace(/\bmu\b/g, "\\mu ").replace(/\btau\b/g, "\\tau ").replace(/\bpi\b/g, "\\pi ").replace(/\brho\b/g, "\\rho ").replace(/\bphi\b/g, "\\phi ").replace(/·/g, "\\cdot ").replace(/×/g, "\\times ").replace(/\s\*\s/g, " \\cdot ").replace(/\s x \s/g, " \\times ").replace(/\s±\s/g, " \\pm ").replace(/≥/g, "\\ge ").replace(/≤/g, "\\le ").replace(/≠/g, "\\ne ").replace(/√\(([^)]+)\)/g, "\\sqrt{$1}").replace(/sqrt\(([^)]+)\)/g, "\\sqrt{$1}").replace(/sin\^2\(([^)]+)\)/g, "\\sin^2($1)").replace(/cos\^2\(([^)]+)\)/g, "\\cos^2($1)").replace(/\bsin\(/g, "\\sin(").replace(/\bcos\(/g, "\\cos(").replace(/\btan\(/g, "\\tan(").replace(/\blog\(/g, "\\log(").replace(/\bln\(/g, "\\ln(").replace(/\(1\/2\)/g, "\\frac{1}{2}").replace(/\(([a-zA-Z0-9^_+\-*/\s\\]+)\)\s*\/\s*\(([a-zA-Z0-9^_+\-*/\s\\]+)\)/g, "\\frac{$1}{$2}");
	return out;
}
function triggerAcademicBackupDownload(payload) {
	const json = JSON.stringify(payload, null, 2);
	const blob = new Blob([json], { type: "application/json;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	const dateStamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	a.href = url;
	a.download = `hsc-ultimate-os-backup-${dateStamp}.json`;
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
	window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function parseAcademicBackupJson(raw) {
	const parsed = JSON.parse(raw);
	if (!parsed || typeof parsed !== "object") throw new Error("Invalid backup file format.");
	const chapters = Array.isArray(parsed.chapters) ? parsed.chapters.filter((c) => Boolean(c) && typeof c.id === "string" && typeof c.subject === "string" && typeof c.title === "string" && typeof c.done === "boolean") : [];
	const tasks = Array.isArray(parsed.tasks) ? parsed.tasks.filter((t) => Boolean(t) && typeof t.id === "string" && typeof t.title === "string" && typeof t.done === "boolean") : [];
	if (chapters.length === 0 && tasks.length === 0) throw new Error("Backup file contains no valid chapters or tasks.");
	return {
		schema: "hsc_os_academic_backup_v1",
		exportedAt: typeof parsed.exportedAt === "string" ? parsed.exportedAt : (/* @__PURE__ */ new Date()).toISOString(),
		userId: typeof parsed.userId === "string" ? parsed.userId : "",
		chapters,
		tasks
	};
}
// src/lib/adPacer.ts
var HIGH_INTENSITY_WINDOW_MS = 12e3;
var HIGH_INTENSITY_EVENT_LIMIT = 6;
var DEFAULT_CALM_DELAY_MS = 2500;
var DEFAULT_COOLDOWN_MS = 18e4;
var SESSION_KEY = "hsc_os_last_interstitial_at";
function isUserTypingInInput() {
	if (typeof document === "undefined") return false;
	const el = document.activeElement;
	if (!el) return false;
	const tag = el.tagName;
	if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
	if (el.isContentEditable) return true;
	return false;
}
function canPassCooldown(cooldownMs) {
	try {
		const lastShown = Number(window.sessionStorage.getItem(SESSION_KEY) || "0");
		return Date.now() - lastShown >= cooldownMs;
	} catch {
		return true;
	}
}
function markInterstitialShown() {
	try {
		window.sessionStorage.setItem(SESSION_KEY, String(Date.now()));
	} catch {}
}
/**
* Activity-intensity ad-pacing engine:
* - Observes pointer clicks, keystrokes, typing focus, and scrolling bursts.
* - Accumulates navigation transition interest across eligible study tabs.
* - Instead of interrupting mid-scroll, mid-typing, or rapid interaction bursts,
*   waits for a natural content break (calm idle period >= calmDelayMs and no focused form input).
*/
function useActivityAdPacer({ enabled, hasEligibleAd, activeTab, eligibleTabs, calmDelayMs = DEFAULT_CALM_DELAY_MS, cooldownMs = DEFAULT_COOLDOWN_MS, onShowInterstitial }) {
	const prevTabRef = (0, import_react.useRef)(activeTab);
	const transitionScoreRef = (0, import_react.useRef)(0);
	const pendingBreakRef = (0, import_react.useRef)(false);
	const lastInteractionAtRef = (0, import_react.useRef)(Date.now());
	const eventTimestampsRef = (0, import_react.useRef)([]);
	const settleTimerRef = (0, import_react.useRef)(null);
	const onShowRef = (0, import_react.useRef)(onShowInterstitial);
	onShowRef.current = onShowInterstitial;
	const activeTabRef = (0, import_react.useRef)(activeTab);
	activeTabRef.current = activeTab;
	const enabledRef = (0, import_react.useRef)(enabled && hasEligibleAd);
	enabledRef.current = enabled && hasEligibleAd;
	const scheduleEvaluation = (0, import_react.useRef)(() => {});
	(0, import_react.useEffect)(() => {
		const clearSettleTimer = () => {
			if (settleTimerRef.current !== null) {
				window.clearTimeout(settleTimerRef.current);
				settleTimerRef.current = null;
			}
		};
		const tryDispatch = () => {
			clearSettleTimer();
			if (!enabledRef.current || !pendingBreakRef.current) return;
			if (!eligibleTabs.has(activeTabRef.current)) return;
			const now = Date.now();
			eventTimestampsRef.current = eventTimestampsRef.current.filter((ts) => now - ts <= HIGH_INTENSITY_WINDOW_MS);
			const quietDuration = now - lastInteractionAtRef.current;
			const highBurst = eventTimestampsRef.current.length >= HIGH_INTENSITY_EVENT_LIMIT;
			const typing = isUserTypingInInput();
			if (typing || highBurst || quietDuration < calmDelayMs) {
				const waitMs = Math.max(900, calmDelayMs - quietDuration + (highBurst ? 1400 : 0) + (typing ? 2e3 : 0));
				settleTimerRef.current = window.setTimeout(tryDispatch, waitMs);
				return;
			}
			if (!canPassCooldown(cooldownMs)) {
				pendingBreakRef.current = false;
				transitionScoreRef.current = 0;
				return;
			}
			pendingBreakRef.current = false;
			transitionScoreRef.current = 0;
			markInterstitialShown();
			onShowRef.current();
		};
		scheduleEvaluation.current = () => {
			clearSettleTimer();
			if (!enabledRef.current || !pendingBreakRef.current) return;
			const initialWait = Date.now() - lastInteractionAtRef.current >= calmDelayMs && !isUserTypingInInput() ? 700 : calmDelayMs;
			settleTimerRef.current = window.setTimeout(tryDispatch, initialWait);
		};
		const recordActivity = (weight = 1) => {
			const now = Date.now();
			lastInteractionAtRef.current = now;
			const next = eventTimestampsRef.current.filter((ts) => now - ts <= HIGH_INTENSITY_WINDOW_MS);
			for (let i = 0; i < weight; i += 1) next.push(now);
			eventTimestampsRef.current = next.slice(-24);
			if (pendingBreakRef.current) scheduleEvaluation.current();
		};
		const onPointerOrKey = () => recordActivity(1);
		let lastScrollTick = 0;
		const onScroll = () => {
			const now = Date.now();
			if (now - lastScrollTick < 650) return;
			lastScrollTick = now;
			recordActivity(1);
		};
		window.addEventListener("pointerdown", onPointerOrKey, { passive: true });
		window.addEventListener("keydown", onPointerOrKey, { passive: true });
		window.addEventListener("scroll", onScroll, {
			passive: true,
			capture: true
		});
		return () => {
			clearSettleTimer();
			window.removeEventListener("pointerdown", onPointerOrKey);
			window.removeEventListener("keydown", onPointerOrKey);
			window.removeEventListener("scroll", onScroll, true);
		};
	}, [
		calmDelayMs,
		cooldownMs,
		eligibleTabs
	]);
	(0, import_react.useEffect)(() => {
		if (prevTabRef.current === activeTab) return;
		prevTabRef.current = activeTab;
		if (!enabled || !hasEligibleAd) {
			pendingBreakRef.current = false;
			return;
		}
		if (!eligibleTabs.has(activeTab)) return;
		if (!canPassCooldown(cooldownMs)) return;
		transitionScoreRef.current += 1;
		if (transitionScoreRef.current < 3) return;
		pendingBreakRef.current = true;
		scheduleEvaluation.current();
	}, [
		activeTab,
		enabled,
		hasEligibleAd,
		eligibleTabs,
		cooldownMs
	]);
}
// src/lib/webauthn.ts
var STORAGE_PREFIX = "hsc_os_bio_cred_";
function storageKey(uid) {
	return `${STORAGE_PREFIX}${uid}`;
}
function bufferToBase64Url(buf) {
	const bytes = new Uint8Array(buf);
	let binary = "";
	for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
	return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function base64UrlToUint8Array(b64Url) {
	const normalized = b64Url.replace(/-/g, "+").replace(/_/g, "/");
	const pad = (4 - normalized.length % 4) % 4;
	const binary = atob(normalized + "=".repeat(pad));
	const buf = new ArrayBuffer(binary.length);
	const out = new Uint8Array(buf);
	for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
	return out;
}
function isWebAuthnSupported() {
	return typeof window !== "undefined" && typeof window.PublicKeyCredential !== "undefined" && typeof navigator !== "undefined" && Boolean(navigator.credentials?.create) && Boolean(navigator.credentials?.get);
}
async function checkPlatformBiometricAvailable() {
	if (!isWebAuthnSupported()) return false;
	try {
		if (typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable === "function") return await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
		return false;
	} catch {
		return false;
	}
}
function getBiometricCredential(uid) {
	if (typeof window === "undefined" || !uid) return null;
	try {
		const raw = window.localStorage.getItem(storageKey(uid));
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed.credentialIdB64Url) return null;
		return {
			credentialIdB64Url: parsed.credentialIdB64Url,
			label: parsed.label || "Fingerprint / Platform Biometric",
			enrolledAt: parsed.enrolledAt || (/* @__PURE__ */ new Date()).toISOString()
		};
	} catch {
		return null;
	}
}
function isBiometricLockEnabled(uid) {
	return Boolean(getBiometricCredential(uid));
}
function removeBiometricCredential(uid) {
	if (typeof window === "undefined" || !uid) return;
	try {
		window.localStorage.removeItem(storageKey(uid));
	} catch {}
}
function formatWebAuthnError(err, lang) {
	const name = err?.name || "";
	const message = err instanceof Error ? err.message : String(err || "");
	if (name === "NotAllowedError") {
		if (/permissions policy|publickey-credentials/i.test(message)) return lang === "bn" ? "এম্বেডেড প্রিভিউ ফ্রেমে বায়োমেট্রিক অনুমতি সীমিত। নতুন ব্রাউজার ট্যাবে অ্যাপটি খুলে চেষ্টা করুন।" : "Biometric prompt is restricted inside an embedded preview frame. Open the app directly in a browser tab to enroll or unlock.";
		return lang === "bn" ? "বায়োমেট্রিক যাচাই বাতিল করা হয়েছে বা সময় শেষ হয়েছে।" : "Biometric verification was cancelled or timed out.";
	}
	if (name === "SecurityError") return lang === "bn" ? "নিরাপদ HTTPS বা লোকালহোস্ট ডোমেইন ছাড়া WebAuthn কাজ করে না।" : "WebAuthn requires a secure origin (HTTPS or localhost) outside restricted frames.";
	if (name === "NotSupportedError" || name === "InvalidStateError") return lang === "bn" ? "এই ডিভাইস বা ব্রাউজারে বিল্ট-ইন ফিঙ্গারপ্রিন্ট / পাসকি সমর্থিত নয়।" : "Built-in fingerprint or platform biometric authenticator is not available on this device.";
	return message || (lang === "bn" ? "বায়োমেট্রিক যাচাই সম্পন্ন হয়নি।" : "Biometric verification failed.");
}
async function registerBiometricCredential(uid, displayName, email, lang = "en") {
	if (!isWebAuthnSupported()) throw new Error(lang === "bn" ? "এই ব্রাউজারে WebAuthn বায়োমেট্রিক সমর্থিত নয়।" : "WebAuthn biometric authentication is not supported in this browser.");
	const challenge = new Uint8Array(/* @__PURE__ */ new ArrayBuffer(32));
	window.crypto.getRandomValues(challenge);
	const userIdBytes = new TextEncoder().encode(uid.slice(0, 64));
	try {
		const credential = await navigator.credentials.create({ publicKey: {
			challenge,
			rp: {
				name: "HSC ULTIMATE OS",
				id: window.location.hostname
			},
			user: {
				id: userIdBytes,
				name: email || uid,
				displayName: displayName || "HSC Student"
			},
			pubKeyCredParams: [{
				type: "public-key",
				alg: -7
			}, {
				type: "public-key",
				alg: -257
			}],
			authenticatorSelection: {
				authenticatorAttachment: "platform",
				userVerification: "required",
				residentKey: "preferred"
			},
			timeout: 6e4,
			attestation: "none"
		} });
		if (!credential) throw new Error(lang === "bn" ? "বায়োমেট্রিক ক্রেডেনশিয়াল তৈরি হয়নি।" : "No biometric credential returned.");
		const record = {
			credentialIdB64Url: bufferToBase64Url(credential.rawId),
			label: lang === "bn" ? "ডিভাইস ফিঙ্গারপ্রিন্ট / বায়োমেট্রিক" : "Device Fingerprint / Biometrics",
			enrolledAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		window.localStorage.setItem(storageKey(uid), JSON.stringify(record));
		return record;
	} catch (err) {
		throw new Error(formatWebAuthnError(err, lang));
	}
}
async function verifyBiometricCredential(uid, lang = "en") {
	const stored = getBiometricCredential(uid);
	if (!stored) throw new Error(lang === "bn" ? "কোনো বায়োমেট্রিক লক সেট করা নেই।" : "No biometric lock enrolled for this account.");
	if (!isWebAuthnSupported()) throw new Error(lang === "bn" ? "এই ব্রাউজারে WebAuthn সমর্থিত নয়।" : "WebAuthn biometric authentication is not supported in this browser.");
	const challenge = new Uint8Array(/* @__PURE__ */ new ArrayBuffer(32));
	window.crypto.getRandomValues(challenge);
	const rawIdBytes = base64UrlToUint8Array(stored.credentialIdB64Url);
	try {
		if (!await navigator.credentials.get({ publicKey: {
			challenge,
			allowCredentials: [{
				type: "public-key",
				id: rawIdBytes
			}],
			userVerification: "required",
			timeout: 6e4
		} })) throw new Error(lang === "bn" ? "যাচাই ব্যর্থ হয়েছে।" : "Biometric verification failed.");
		return true;
	} catch (err) {
		throw new Error(formatWebAuthnError(err, lang));
	}
}
// src/lib/webrtc.ts
var WEBRTC_CONFIG = { iceServers: [
	{ urls: "stun:stun.l.google.com:19302" },
	{ urls: "stun:stun1.l.google.com:19302" },
	{ urls: "stun:stun2.l.google.com:19302" }
] };
async function acquireCallMedia(callType) {
	if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) throw new Error("Camera and microphone calling is not supported in this browser.");
	try {
		return await navigator.mediaDevices.getUserMedia({
			audio: true,
			video: callType === "video" ? {
				facingMode: "user",
				width: { ideal: 640 },
				height: { ideal: 480 }
			} : false
		});
	} catch (err) {
		const name = err?.name || "";
		if (name === "NotAllowedError" || name === "PermissionDeniedError") throw new Error(callType === "video" ? "Please allow camera and microphone permissions to start a video call." : "Please allow microphone permission to start a voice call.");
		if (name === "NotFoundError" || name === "DevicesNotFoundError") throw new Error(callType === "video" ? "No camera or microphone detected on this device." : "No microphone detected on this device.");
		throw new Error(err instanceof Error ? err.message : "Could not access microphone/camera for this call.");
	}
}
function stopMediaStream(stream) {
	if (!stream) return;
	for (const track of stream.getTracks()) try {
		track.stop();
	} catch {}
}
function startCallTone(kind) {
	if (typeof window === "undefined") return () => {};
	const AudioCtx = window.AudioContext || window.webkitAudioContext;
	if (!AudioCtx) return () => {};
	let ctx = null;
	let stopped = false;
	const playPulse = () => {
		if (stopped) return;
		try {
			if (!ctx) ctx = new AudioCtx();
			if (ctx.state === "suspended") ctx.resume();
			const now = ctx.currentTime;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(kind === "incoming" ? 587.33 : 440, now);
			if (kind === "incoming") osc.frequency.setValueAtTime(783.99, now + .16);
			gain.gain.setValueAtTime(1e-4, now);
			gain.gain.exponentialRampToValueAtTime(.06, now + .03);
			gain.gain.exponentialRampToValueAtTime(1e-4, now + (kind === "incoming" ? .38 : .25));
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(now);
			osc.stop(now + (kind === "incoming" ? .4 : .28));
		} catch {}
	};
	playPulse();
	const intervalId = window.setInterval(playPulse, kind === "incoming" ? 1800 : 2200);
	return () => {
		stopped = true;
		window.clearInterval(intervalId);
		if (ctx) {
			ctx.close().catch(() => {});
			ctx = null;
		}
	};
}
// src/AuthenticatedApp.tsx
var AuthenticatedApp_exports = /* @__PURE__ */ __exportAll({ default: () => AuthenticatedApp });
var PublicSeoPortal = (0, import_react.lazy)(() => __vitePreload(() => import("./index-C354wRhh.js").then((n) => n.c).then((m) => ({ default: m.PublicSeoPortal })), __vite__mapDeps([0,1,2,3,4,5,6,7])));
var loadFeedView = () => __vitePreload(() => import("./FeedView-CR2LzhSD.js").then((m) => ({ default: m.FeedView })), __vite__mapDeps([8,1,3,9,10,11,4,5,12,0,2,6,7,13,14,15,16,17,18]));
var loadMessagingView = () => __vitePreload(() => import("./MessagingView-HOq5PMx4.js").then((m) => ({ default: m.MessagingView })), __vite__mapDeps([19,1,3,11,10,4,5,12,0,2,6,7,9,13,14,15,20,17,21,22,18]));
var loadNoticesView = () => __vitePreload(() => import("./NoticesView-SqLfK6k0.js").then((m) => ({ default: m.NoticesView })), __vite__mapDeps([23,1,3,11,10,4,5,12,0,2,6,7,9,13,15,17]));
var loadPollsView = () => __vitePreload(() => import("./PollsView-ctQgNG-V.js").then((m) => ({ default: m.PollsView })), __vite__mapDeps([24,1,3,11,10,4,5,12,0,2,6,7]));
var loadResourceLibraryView = () => __vitePreload(() => import("./ResourceLibraryView-275Kx8wJ.js").then((m) => ({ default: m.ResourceLibraryView })), __vite__mapDeps([25,1,3,11,10,4,5,12,0,2,6,7,22,13,9,20,26]));
var loadAcademicHubView = () => __vitePreload(() => import("./AcademicHubView-B_W4Bi9O.js").then((m) => ({ default: m.AcademicHubView })), __vite__mapDeps([27,1,3,11,10,4,5,12,0,2,6,7,22,13,28,29,30,31,32,33,34,26,35]));
var loadGamingZoneView = () => __vitePreload(() => import("./GamingZoneView-CJw75Gvy.js").then((m) => ({ default: m.GamingZoneView })), __vite__mapDeps([36,1,3,11,10,4,5,12,0,2,6,7,22,13,29]));
var loadDirectoryView = () => __vitePreload(() => import("./DirectoryView-C0jbYuWn.js").then((m) => ({ default: m.DirectoryView })), __vite__mapDeps([37,1,3,11,10,4,5,12,0,2,6,7]));
var loadProfileView = () => __vitePreload(() => import("./ProfileView-CYO4DEHm.js").then((m) => ({ default: m.ProfileView })), __vite__mapDeps([38,1,3,11,10,4,5,12,0,2,6,7,9,13,21,16,14,15,17]));
var loadAdminDashboardView = () => __vitePreload(() => import("./AdminDashboardView-CDV8zUGC.js").then((m) => ({ default: m.AdminDashboardView })), __vite__mapDeps([39,1,3,0,2,4,5,6,7,11,10,12,9,13]));
var loadFormulaVaultView = () => __vitePreload(() => import("./FormulaVaultView-CyxnHDIN.js").then((m) => ({ default: m.FormulaVaultView })), __vite__mapDeps([40,1,3,22,12,10,13,4,5,29,11,0,2,6,7,32,33,34,26]));
var loadAiStudioView = () => __vitePreload(() => import("./AiStudioView-VaD-IRHe.js").then((m) => ({ default: m.AiStudioView })), __vite__mapDeps([41,1,3,22,12,10,13,4,5,2,32,33,34,26,30,11,0,6,7]));
var loadThreeLabView = () => __vitePreload(() => import("./ThreeLabView-PfZP75UH.js").then((m) => ({ default: m.ThreeLabView })), __vite__mapDeps([42,1,3,43,2]));
var loadCampusMapView = () => __vitePreload(() => import("./CampusMapView-DELgdUCS.js").then((m) => ({ default: m.CampusMapView })), __vite__mapDeps([44,1,3,2]));
var loadMonetizationView = () => __vitePreload(() => import("./MonetizationView-BjAXX9vC.js").then((m) => ({ default: m.MonetizationView })), __vite__mapDeps([45,1,3,0,2,4,5,6,7,11,10,12,22,13,46]));
var loadBoardResultPortal = () => __vitePreload(() => import("./BoardResultPortal-DU1k1ABy.js").then((m) => ({ default: m.BoardResultPortal })), __vite__mapDeps([47,1,3,13,4,5,2,6]));
var FeedView = (0, import_react.lazy)(loadFeedView);
var MessagingView = (0, import_react.lazy)(loadMessagingView);
var NoticesView = (0, import_react.lazy)(loadNoticesView);
var PollsView = (0, import_react.lazy)(loadPollsView);
var ResourceLibraryView = (0, import_react.lazy)(loadResourceLibraryView);
var AcademicHubView = (0, import_react.lazy)(loadAcademicHubView);
var GamingZoneView = (0, import_react.lazy)(loadGamingZoneView);
var DirectoryView = (0, import_react.lazy)(loadDirectoryView);
var ProfileView = (0, import_react.lazy)(loadProfileView);
var AdminDashboardView = (0, import_react.lazy)(loadAdminDashboardView);
var FormulaVaultView = (0, import_react.lazy)(loadFormulaVaultView);
var AiStudioView = (0, import_react.lazy)(loadAiStudioView);
var ThreeLabView = (0, import_react.lazy)(loadThreeLabView);
var CampusMapView = (0, import_react.lazy)(loadCampusMapView);
var MonetizationView = (0, import_react.lazy)(loadMonetizationView);
var BoardResultPortal = (0, import_react.lazy)(loadBoardResultPortal);
var AuthGate = (0, import_react.lazy)(() => __vitePreload(() => import("./AuthGate-DTy0NeuF.js").then((m) => ({ default: m.AuthGate })), __vite__mapDeps([48,1,10,3,11,4,5,12,0,2,6,7,9,13])));
var BiometricLockGate = (0, import_react.lazy)(() => __vitePreload(() => import("./BiometricLockGate-B9LRpJKn.js").then((m) => ({ default: m.BiometricLockGate })), __vite__mapDeps([49,1,3,2])));
var BoardCountdownStreakWidget = (0, import_react.lazy)(() => __vitePreload(() => import("./BoardCountdownStreakWidget-DT0oPTWq.js").then((m) => ({ default: m.BoardCountdownStreakWidget })), __vite__mapDeps([28,1,3,22,12,10,13,4,5,11,0,2,6,7])));
var CallOverlayModal = (0, import_react.lazy)(() => __vitePreload(() => import("./CallOverlayModal-BhS3zE77.js").then((m) => ({ default: m.CallOverlayModal })), __vite__mapDeps([50,1,3,2])));
var FacebookNotificationPanel = (0, import_react.lazy)(() => __vitePreload(() => import("./FacebookNotificationPanel-x1C8TUMc.js").then((m) => ({ default: m.FacebookNotificationPanel })), __vite__mapDeps([51,1,3,11,10,4,5,12,0,2,6,7])));
var SponsorInterstitialModal = (0, import_react.lazy)(() => __vitePreload(() => import("./SponsorInterstitialModal-ByrRJsVz.js").then((m) => ({ default: m.SponsorInterstitialModal })), __vite__mapDeps([46,1,3,0,2,4,5,6,7,22,12,10,13,11])));
var StudyCommandPalette = (0, import_react.lazy)(() => __vitePreload(() => import("./StudyCommandPalette-DB7AgiO-.js").then((m) => ({ default: m.StudyCommandPalette })), __vite__mapDeps([52,1,3,29,22,12,10,13,4,5,26,2])));
var DownloadAppModal = (0, import_react.lazy)(() => __vitePreload(() => import("./DownloadAppModal-BG5KRj7y.js").then((m) => ({ default: m.DownloadAppModal })), __vite__mapDeps([53,1,3,54,4,5,2])));
var AndroidUpdateModal = (0, import_react.lazy)(() => __vitePreload(() => import("./AndroidUpdateModal-CYFu7YGn.js").then((m) => ({ default: m.AndroidUpdateModal })), __vite__mapDeps([55,1,3,4,5,2,6])));
var TAB_PREFETCH_LOADERS = {
	feed: loadFeedView,
	messages: loadMessagingView,
	notices: loadNoticesView,
	polls: loadPollsView,
	resources: loadResourceLibraryView,
	hub: loadAcademicHubView,
	formulas: loadFormulaVaultView,
	results: loadBoardResultPortal,
	"ai-studio": loadAiStudioView,
	lab3d: loadThreeLabView,
	"campus-map": loadCampusMapView,
	games: loadGamingZoneView,
	monetize: loadMonetizationView,
	directory: loadDirectoryView,
	profile: loadProfileView,
	admin: loadAdminDashboardView
};
var prefetchedTabs = /* @__PURE__ */ new Set();
function prefetchTab(tab) {
	if (prefetchedTabs.has(tab)) return;
	prefetchedTabs.add(tab);
	TAB_PREFETCH_LOADERS[tab]().catch(() => {
		prefetchedTabs.delete(tab);
	});
}
var VALID_TABS = /* @__PURE__ */ new Set([
	"feed",
	"messages",
	"notices",
	"polls",
	"resources",
	"hub",
	"formulas",
	"results",
	"ai-studio",
	"lab3d",
	"campus-map",
	"games",
	"monetize",
	"directory",
	"profile",
	"admin"
]);
function readInitialRoute() {
	if (typeof window === "undefined") return {
		tab: "feed",
		peerId: null
	};
	const params = new URLSearchParams(window.location.search);
	const rawTabParam = params.get("tab");
	const peer = params.get("peer");
	let tab = "feed";
	if (rawTabParam === "memories") tab = "resources";
	else if (rawTabParam && VALID_TABS.has(rawTabParam)) tab = rawTabParam;
	if (rawTabParam || peer) window.history.replaceState({}, "", window.location.pathname);
	return {
		tab,
		peerId: peer || null
	};
}
function AuthenticatedApp({ initialAuthScreenMode = null, darkMode: externalDarkMode, onToggleDark: externalToggleDark, onBackToPublic, backgroundProbeOnly = false, onDetectedSignedOut, onDetectedSignedIn }) {
	const [internalDarkMode, setInternalDarkMode] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return true;
		try {
			return window.localStorage.getItem("hsc_os_theme") !== "light";
		} catch {
			return true;
		}
	});
	const darkMode = externalDarkMode ?? internalDarkMode;
	const toggleDarkMode = (0, import_react.useCallback)(() => {
		if (externalToggleDark) externalToggleDark();
		else setInternalDarkMode((d) => {
			const next = !d;
			try {
				window.localStorage.setItem("hsc_os_theme", next ? "dark" : "light");
			} catch {}
			return next;
		});
	}, [externalToggleDark]);
	const [appLang, setAppLang] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return "en";
		return window.localStorage.getItem("hsc_os_lang") === "bn" ? "bn" : "en";
	});
	const handleChangeLang = (0, import_react.useCallback)((next) => {
		setAppLang(next);
		try {
			window.localStorage.setItem("hsc_os_lang", next);
		} catch {}
	}, []);
	const bn = appLang === "bn";
	(0, import_react.useEffect)(() => {
		if (typeof document !== "undefined") document.documentElement.lang = bn ? "bn" : "en";
	}, [bn]);
	const [booting, setBooting] = (0, import_react.useState)(true);
	const [currentUser, setCurrentUser] = (0, import_react.useState)(null);
	const [isOffline, setIsOffline] = (0, import_react.useState)(typeof navigator !== "undefined" ? !navigator.onLine : false);
	const initialRoute = (0, import_react.useMemo)(() => readInitialRoute(), []);
	const [activeTab, setActiveTab] = (0, import_react.useState)(initialRoute.tab);
	const tabSwitchStartRef = (0, import_react.useRef)(typeof performance !== "undefined" ? performance.now() : Date.now());
	const bootStartRef = (0, import_react.useRef)(typeof performance !== "undefined" ? performance.now() : Date.now());
	const [profileUserId, setProfileUserId] = (0, import_react.useState)(null);
	const [dmPeerId, setDmPeerId] = (0, import_react.useState)(initialRoute.peerId);
	const [spotlightOpen, setSpotlightOpen] = (0, import_react.useState)(false);
	const [mobileMoreOpen, setMobileMoreOpen] = (0, import_react.useState)(false);
	const [focusMode, setFocusMode] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return false;
		return window.localStorage.getItem("hsc_os_focus_mode") === "1";
	});
	const [biometricEnrolled, setBiometricEnrolled] = (0, import_react.useState)(false);
	const [biometricUnlocked, setBiometricUnlocked] = (0, import_react.useState)(false);
	const [labTarget, setLabTarget] = (0, import_react.useState)({
		module: "biology",
		bioModel: "DNA",
		nonce: 0
	});
	const [authScreenMode, setAuthScreenMode] = (0, import_react.useState)(() => {
		if (initialAuthScreenMode) return initialAuthScreenMode;
		if (typeof window === "undefined") return null;
		const path = window.location.pathname.toLowerCase();
		if (path === "/login") return "login";
		if (path === "/signup" || path === "/register") return "register";
		return null;
	});
	(0, import_react.useEffect)(() => {
		if (initialAuthScreenMode) setAuthScreenMode(initialAuthScreenMode);
	}, [initialAuthScreenMode]);
	(0, import_react.useEffect)(() => {
		if (!booting) {
			const elapsed = (typeof performance !== "undefined" ? performance.now() : Date.now()) - bootStartRef.current;
			recordHydrationTiming(elapsed);
		}
	}, [booting]);
	(0, import_react.useEffect)(() => {
		const started = tabSwitchStartRef.current;
		const rafId = window.requestAnimationFrame(() => {
			const elapsed = (typeof performance !== "undefined" ? performance.now() : Date.now()) - started;
			recordMountTiming(activeTab, elapsed);
		});
		return () => {
			window.cancelAnimationFrame(rafId);
			tabSwitchStartRef.current = typeof performance !== "undefined" ? performance.now() : Date.now();
		};
	}, [activeTab]);
	(0, import_react.useEffect)(() => {
		if (!currentUser || backgroundProbeOnly || typeof window === "undefined") return;
		const w = window;
		if (typeof w.requestIdleCallback === "function") {
			const idleId = w.requestIdleCallback(() => prefetchTab("hub"), { timeout: 1800 });
			return () => w.cancelIdleCallback?.(idleId);
		}
		const timer = window.setTimeout(() => prefetchTab("hub"), 1200);
		return () => window.clearTimeout(timer);
	}, [currentUser, backgroundProbeOnly]);
	const [pinnedNotices, setPinnedNotices] = (0, import_react.useState)([]);
	const [allNotices, setAllNotices] = (0, import_react.useState)([]);
	const [featuredPoll, setFeaturedPoll] = (0, import_react.useState)(null);
	const [approvedPeers, setApprovedPeers] = (0, import_react.useState)([]);
	const [onlineUserIds, setOnlineUserIds] = (0, import_react.useState)([]);
	const [bookmarks, setBookmarks] = (0, import_react.useState)([]);
	const [monetizationSettings, setMonetizationSettings] = (0, import_react.useState)(DEFAULT_MONETIZATION_SETTINGS);
	const [sponsorAds, setSponsorAds] = (0, import_react.useState)([]);
	const [remoteSyncedAds, setRemoteSyncedAds] = (0, import_react.useState)([]);
	const [remoteAdsLoading, setRemoteAdsLoading] = (0, import_react.useState)(false);
	const [myProPass, setMyProPass] = (0, import_react.useState)(null);
	const [proOrders, setProOrders] = (0, import_react.useState)([]);
	const [friendships, setFriendships] = (0, import_react.useState)([]);
	const [userBlocks, setUserBlocks] = (0, import_react.useState)([]);
	const [incomingCalls, setIncomingCalls] = (0, import_react.useState)([]);
	const [activeCall, setActiveCall] = (0, import_react.useState)(null);
	const [localStream, setLocalStream] = (0, import_react.useState)(null);
	const [remoteStream, setRemoteStream] = (0, import_react.useState)(null);
	const [callStateLabel, setCallStateLabel] = (0, import_react.useState)("Connecting...");
	const [callDurationSec, setCallDurationSec] = (0, import_react.useState)(0);
	const [micMuted, setMicMuted] = (0, import_react.useState)(false);
	const [camEnabled, setCamEnabled] = (0, import_react.useState)(true);
	const [callError, setCallError] = (0, import_react.useState)("");
	const [toasts, setToasts] = (0, import_react.useState)([]);
	const [dmThreadsMap, setDmThreadsMap] = (0, import_react.useState)({});
	const [recentNotifEvents, setRecentNotifEvents] = (0, import_react.useState)([]);
	const [readNotifIds, setReadNotifIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [unreadDmCount, setUnreadDmCount] = (0, import_react.useState)(0);
	const [alertsSound, setAlertsSound] = (0, import_react.useState)(true);
	const [notifPermission, setNotifPermission] = (0, import_react.useState)(() => typeof window !== "undefined" && "Notification" in window ? Notification.permission : "unsupported");
	const [enablingPush, setEnablingPush] = (0, import_react.useState)(false);
	const [testingPush, setTestingPush] = (0, import_react.useState)(false);
	const [pushNotice, setPushNotice] = (0, import_react.useState)(null);
	const [bannerDismissed, setBannerDismissed] = (0, import_react.useState)(() => typeof window !== "undefined" && window.sessionStorage.getItem("hsc_os_push_banner_dismissed") === "1");
	const [mapsQuotaExceeded, setMapsQuotaExceeded] = (0, import_react.useState)(false);
	const [downloadAppOpen, setDownloadAppOpen] = (0, import_react.useState)(false);
	const [androidUpdateCheckTick, setAndroidUpdateCheckTick] = (0, import_react.useState)(0);
	const isNativeApp = isNativeCapacitor();
	const { canInstall, isInstalled, isIOS, promptInstall } = usePWAInstall();
	const inAppBrowser = (0, import_react.useMemo)(() => detectInAppBrowser(), []);
	const activeTabRef = (0, import_react.useRef)(activeTab);
	activeTabRef.current = activeTab;
	const dmPeerIdRef = (0, import_react.useRef)(dmPeerId);
	dmPeerIdRef.current = dmPeerId;
	const alertsSoundRef = (0, import_react.useRef)(alertsSound);
	alertsSoundRef.current = alertsSound;
	const focusModeRef = (0, import_react.useRef)(focusMode);
	focusModeRef.current = focusMode;
	const approvedPeersRef = (0, import_react.useRef)([]);
	approvedPeersRef.current = approvedPeers;
	const pcRef = (0, import_react.useRef)(null);
	const localStreamRef = (0, import_react.useRef)(null);
	const remoteStreamRef = (0, import_react.useRef)(null);
	const activeCallRef = (0, import_react.useRef)(null);
	activeCallRef.current = activeCall;
	const pendingRemoteCandidatesRef = (0, import_react.useRef)([]);
	const stopToneRef = (0, import_react.useRef)(null);
	const callSessionUnsubRef = (0, import_react.useRef)(null);
	const remoteIceUnsubRef = (0, import_react.useRef)(null);
	const ringTimeoutRef = (0, import_react.useRef)(null);
	const answerAppliedRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		if (darkMode) root.classList.add("dark");
		else root.classList.remove("dark");
	}, [darkMode]);
	(0, import_react.useEffect)(() => {
		const onOnline = () => setIsOffline(false);
		const onOffline = () => setIsOffline(true);
		window.addEventListener("online", onOnline);
		window.addEventListener("offline", onOffline);
		return () => {
			window.removeEventListener("online", onOnline);
			window.removeEventListener("offline", onOffline);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const onQuotaExceeded = () => setMapsQuotaExceeded(true);
		window.addEventListener("gmp-quota-exceeded", onQuotaExceeded);
		return () => {
			window.removeEventListener("gmp-quota-exceeded", onQuotaExceeded);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const onKeyDown = (e) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setSpotlightOpen((prev) => !prev);
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, []);
	const refreshAuthStatus = (0, import_react.useCallback)(async () => {
		const fbUser = firebaseAuth.currentUser;
		if (!fbUser) {
			setCurrentUser(null);
			setBooting(false);
			return;
		}
		try {
			const synced = await syncAuthenticatedUser(fbUser);
			setCurrentUser(synced);
		} catch (err) {
			console.warn("Auth sync notice:", err);
		} finally {
			setBooting(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		let active = true;
		let unsubscribeAuth;
		let authSubscribed = false;
		const finishBoot = () => {
			if (active) setBooting(false);
		};
		const bootFailsafe = window.setTimeout(() => {
			if (!active) return;
			setBooting(false);
		}, 3500);
		const startAuthListener = () => {
			if (!active || authSubscribed) return;
			authSubscribed = true;
			unsubscribeAuth = onAuthStateChanged(firebaseAuth, async (fbUser) => {
				if (!active) return;
				if (!fbUser) {
					try {
						window.localStorage.removeItem("hsc_os_auth_hint");
					} catch {}
					setCurrentUser(null);
					finishBoot();
					onDetectedSignedOut?.();
					return;
				}
				try {
					window.localStorage.setItem("hsc_os_auth_hint", "1");
				} catch {}
				testConnection();
				try {
					const synced = await syncAuthenticatedUser(fbUser);
					if (active) {
						setCurrentUser(synced);
						onDetectedSignedIn?.();
					}
				} catch (err) {
					console.warn("Initial Firebase profile sync deferred:", err);
				} finally {
					finishBoot();
				}
			});
		};
		const persistenceCap = window.setTimeout(startAuthListener, 1500);
		persistenceReady.finally(() => {
			window.clearTimeout(persistenceCap);
			startAuthListener();
		});
		return () => {
			active = false;
			window.clearTimeout(bootFailsafe);
			window.clearTimeout(persistenceCap);
			unsubscribeAuth?.();
		};
	}, [onDetectedSignedIn, onDetectedSignedOut]);
	const isFullyReady = Boolean(currentUser && currentUser.status === "approved" && currentUser.profile_completed === 1 && Boolean(currentUser.full_name?.trim()) && isValidDateOfBirth(currentUser.date_of_birth) && isValidHscBatch(currentUser.hsc_batch) && Boolean(currentUser.college_name?.trim()) && isOfficialAcademicGroup(currentUser.section) && isValidGender(currentUser.gender));
	const toggleFocusMode = (0, import_react.useCallback)(() => {
		setFocusMode((prev) => {
			const next = !prev;
			try {
				window.localStorage.setItem("hsc_os_focus_mode", next ? "1" : "0");
			} catch {}
			if (next) setToasts([]);
			return next;
		});
	}, []);
	(0, import_react.useEffect)(() => {
		if (focusMode && (activeTab === "feed" || activeTab === "games" || activeTab === "polls" || activeTab === "directory")) setActiveTab("hub");
	}, [focusMode, activeTab]);
	(0, import_react.useEffect)(() => {
		const onOpenFormula = () => {
			setMobileMoreOpen(false);
			setActiveTab("formulas");
		};
		const onOpenResources = () => {
			setMobileMoreOpen(false);
			setActiveTab("resources");
		};
		window.addEventListener("hsc-os-open-formula", onOpenFormula);
		window.addEventListener("hsc-os-open-resources", onOpenResources);
		return () => {
			window.removeEventListener("hsc-os-open-formula", onOpenFormula);
			window.removeEventListener("hsc-os-open-resources", onOpenResources);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!mobileMoreOpen) return;
		const onKey = (e) => {
			if (e.key === "Escape") setMobileMoreOpen(false);
		};
		const onBack = () => setMobileMoreOpen(false);
		window.addEventListener("keydown", onKey);
		window.addEventListener("hsc-os-back", onBack);
		return () => {
			window.removeEventListener("keydown", onKey);
			window.removeEventListener("hsc-os-back", onBack);
		};
	}, [mobileMoreOpen]);
	(0, import_react.useEffect)(() => {
		const entry = {
			formulas: {
				labelEn: "Formula Vault & Mock Lab",
				labelBn: "সূত্র ভাণ্ডার ও মক ল্যাব"
			},
			resources: {
				labelEn: "Resource Library & PDFs",
				labelBn: "রিসোর্স লাইব্রেরি ও PDF"
			},
			"ai-studio": {
				labelEn: "AI Study Studio",
				labelBn: "AI স্টাডি স্টুডিও"
			},
			lab3d: {
				labelEn: "3D Science Lab",
				labelBn: "3D বিজ্ঞান ল্যাব"
			},
			results: {
				labelEn: "Board Results Portal",
				labelBn: "বোর্ড রেজাল্ট পোর্টাল"
			},
			"campus-map": {
				labelEn: "Campus Map",
				labelBn: "ক্যাম্পাস ম্যাপ"
			}
		}[activeTab];
		if (entry) recordLastStudyActivity({
			tab: activeTab,
			labelEn: entry.labelEn,
			labelBn: entry.labelBn
		});
	}, [activeTab]);
	(0, import_react.useEffect)(() => {
		if (!currentUser?.id) {
			setBiometricEnrolled(false);
			setBiometricUnlocked(false);
			setReadNotifIds(/* @__PURE__ */ new Set());
			return;
		}
		setBiometricEnrolled(isBiometricLockEnabled(currentUser.id));
		setBiometricUnlocked(false);
		try {
			const raw = window.localStorage.getItem(`hsc_os_read_notifs_${currentUser.id}`);
			const parsed = raw ? JSON.parse(raw) : [];
			setReadNotifIds(new Set(Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : []));
		} catch {
			setReadNotifIds(/* @__PURE__ */ new Set());
		}
	}, [currentUser?.id]);
	const refreshBiometricStatus = (0, import_react.useCallback)(() => {
		if (!currentUser?.id) return;
		const enrolled = isBiometricLockEnabled(currentUser.id);
		setBiometricEnrolled(enrolled);
		if (enrolled) setBiometricUnlocked(true);
	}, [currentUser?.id]);
	const openProfile = (0, import_react.useCallback)((userId) => {
		setProfileUserId(userId);
		setActiveTab("profile");
	}, []);
	const openDirectMessage = (0, import_react.useCallback)((userId) => {
		setDmPeerId(userId);
		setActiveTab("messages");
	}, []);
	const dismissToast = (0, import_react.useCallback)((id) => {
		setToasts((prev) => prev.filter((t) => t.id !== id));
	}, []);
	const appendNotifEvent = (0, import_react.useCallback)((entry) => {
		setRecentNotifEvents((prev) => {
			if (prev.some((item) => item.id === entry.id)) return prev;
			return [entry, ...prev].slice(0, 40);
		});
	}, []);
	const pushPopupNotification = (0, import_react.useCallback)((item, onOpen) => {
		if (focusModeRef.current) return;
		setToasts((prev) => {
			if (prev.some((t) => t.id === item.id)) return prev;
			return [item, ...prev].slice(0, 3);
		});
		if (alertsSoundRef.current) playNotificationChime();
		const routeData = item.kind === "post" ? { tab: "feed" } : item.kind === "notice" ? { tab: "notices" } : {
			tab: "messages",
			peerId: item.peerId || ""
		};
		showDeviceNotification(item.title, item.body, item.id, onOpen, routeData);
		window.setTimeout(() => {
			setToasts((prev) => prev.filter((t) => t.id !== item.id));
		}, 6500);
	}, []);
	(0, import_react.useEffect)(() => {
		if (isNativeApp) return;
		registerPushServiceWorker();
		if (!("serviceWorker" in navigator)) return;
		const handleSwMessage = (event) => {
			const data = event.data;
			if (data?.type !== "HSC_OS_NOTIFICATION_CLICK") return;
			const targetTab = data.tab;
			if (targetTab && VALID_TABS.has(targetTab)) {
				setDmPeerId(data.peerId || null);
				setActiveTab(targetTab);
			}
		};
		navigator.serviceWorker.addEventListener("message", handleSwMessage);
		return () => {
			navigator.serviceWorker.removeEventListener("message", handleSwMessage);
		};
	}, [isNativeApp]);
	(0, import_react.useEffect)(() => {
		if (!isFullyReady || !currentUser || isNativeApp) return;
		if (typeof window !== "undefined" && "Notification" in window) setNotifPermission(Notification.permission);
		syncExistingPushSubscription();
	}, [
		isFullyReady,
		currentUser?.id,
		isNativeApp
	]);
	(0, import_react.useEffect)(() => {
		if (!isFullyReady || !currentUser) return;
		let noticesInit = false;
		const seenNoticeIds = /* @__PURE__ */ new Set();
		const unsubNotices = subscribeToNotices((all) => {
			setAllNotices(all.slice(0, 15));
			setPinnedNotices(all.filter((n) => n.pinned));
			if (!noticesInit) {
				all.forEach((n) => seenNoticeIds.add(n.id));
				noticesInit = true;
				return;
			}
			for (const notice of all) {
				if (seenNoticeIds.has(notice.id)) continue;
				seenNoticeIds.add(notice.id);
				if (notice.author_id === currentUser.id) continue;
				pushPopupNotification({
					id: `notice_${notice.id}`,
					kind: "notice",
					title: `Notice: ${notice.title}`,
					body: notice.content.trim() || notice.category
				}, () => setActiveTab("notices"));
			}
		});
		const unsubPolls = subscribeToPolls(currentUser.id, (all) => {
			const openPoll = all.find((p) => !p.is_expired) || all[0] || null;
			setFeaturedPoll(openPoll);
		});
		const unsubStudents = subscribeToApprovedStudents((students) => {
			setApprovedPeers(students);
			const nextOnline = students.filter((s) => s.is_online).map((s) => s.id).sort();
			setOnlineUserIds((prev) => {
				if (prev.length === nextOnline.length && prev.every((id, i) => id === nextOnline[i])) return prev;
				return nextOnline;
			});
		});
		const unsubPostAlerts = subscribeToNewPostsSignal(currentUser.id, (post) => {
			const body = post.content.trim() || (post.hasImage ? "Shared a study photo in the feed" : "Shared a new voice note");
			appendNotifEvent({
				id: `post_${post.id}`,
				category: "post",
				title: `${post.authorName} posted in HSC Study Feed`,
				body,
				createdAt: (/* @__PURE__ */ new Date()).toISOString(),
				actorName: post.authorName,
				targetTab: "feed"
			});
			pushPopupNotification({
				id: `post_${post.id}`,
				kind: "post",
				title: `${post.authorName} posted in HSC Study Feed`,
				body
			}, () => setActiveTab("feed"));
		});
		const unsubBatchAlerts = subscribeToNewBatchMessagesSignal(currentUser.id, (msg) => {
			const body = msg.content.trim() || (msg.attachmentName ? `Shared file: ${msg.attachmentName}` : msg.hasVoice ? "Sent a voice message" : "Sent a photo");
			appendNotifEvent({
				id: `bmsg_${msg.id}`,
				category: "batch",
				title: `${msg.senderName} · HSC Group Chat`,
				body,
				createdAt: (/* @__PURE__ */ new Date()).toISOString(),
				actorName: msg.senderName,
				targetTab: "messages"
			});
			if (activeTabRef.current === "messages" && !dmPeerIdRef.current && document.visibilityState === "visible") return;
			pushPopupNotification({
				id: `bmsg_${msg.id}`,
				kind: "batch",
				title: `${msg.senderName} · HSC Group Chat`,
				body
			}, () => {
				setDmPeerId(null);
				setActiveTab("messages");
			});
		});
		let dmInit = false;
		const prevDmTimestamps = /* @__PURE__ */ new Map();
		const unsubDmAlerts = subscribeToDmThreads(currentUser.id, (threads) => {
			setDmThreadsMap(threads);
			let totalUnread = 0;
			for (const [peerId, meta] of Object.entries(threads)) {
				totalUnread += meta.unread_count || 0;
				const last = meta.last_message;
				const lastAt = last?.created_at || "";
				if (!dmInit) {
					if (lastAt) prevDmTimestamps.set(peerId, lastAt);
					continue;
				}
				const prevAt = prevDmTimestamps.get(peerId) || "";
				if (last && lastAt && lastAt !== prevAt) {
					prevDmTimestamps.set(peerId, lastAt);
					if (last.sender_id && last.sender_id !== currentUser.id) {
						const peerName = approvedPeersRef.current.find((p) => p.id === peerId)?.full_name || "Classmate";
						const body = last.content.trim() || (last.attachment_name ? `Sent you a file: ${last.attachment_name}` : last.voice_url ? "Sent you a voice message" : "Sent you a photo");
						appendNotifEvent({
							id: `dm_${peerId}_${lastAt}`,
							category: "dm",
							title: `New message from ${peerName}`,
							body,
							createdAt: lastAt,
							actorName: peerName,
							peerId,
							targetTab: "messages"
						});
						if (!(activeTabRef.current === "messages" && dmPeerIdRef.current === peerId && document.visibilityState === "visible")) pushPopupNotification({
							id: `dm_${peerId}_${lastAt}`,
							kind: "dm",
							title: `New message from ${peerName}`,
							body,
							peerId
						}, () => openDirectMessage(peerId));
					}
				}
			}
			dmInit = true;
			setUnreadDmCount(totalUnread);
		});
		const unsubBookmarks = subscribeToUserBookmarks(currentUser.id, setBookmarks);
		const unsubMonetizeCfg = subscribeToMonetizationSettings(setMonetizationSettings);
		const unsubSponsorAds = subscribeToSponsorAds(setSponsorAds);
		const unsubMyProPass = subscribeToMyProPass(currentUser.id, setMyProPass);
		const unsubProOrders = subscribeToProOrders(currentUser, setProOrders);
		const unsubFriendships = subscribeToFriendships(currentUser.id, setFriendships);
		const unsubUserBlocks = subscribeToUserBlocks(currentUser.id, setUserBlocks);
		const unsubIncomingCalls = subscribeToIncomingCalls(currentUser.id, setIncomingCalls);
		updateLastSeenHeartbeat(currentUser.id);
		const heartbeat = window.setInterval(() => {
			updateLastSeenHeartbeat(currentUser.id);
		}, 45e3);
		return () => {
			unsubNotices();
			unsubPolls();
			unsubStudents();
			unsubPostAlerts();
			unsubBatchAlerts();
			unsubDmAlerts();
			unsubBookmarks();
			unsubMonetizeCfg();
			unsubSponsorAds();
			unsubMyProPass();
			unsubProOrders();
			unsubFriendships();
			unsubUserBlocks();
			unsubIncomingCalls();
			window.clearInterval(heartbeat);
		};
	}, [
		isFullyReady,
		currentUser?.id,
		currentUser?.role,
		openDirectMessage,
		pushPopupNotification,
		appendNotifEvent
	]);
	const handleEnableDeviceAlerts = async () => {
		setEnablingPush(true);
		setPushNotice(null);
		try {
			const result = await enableDevicePushNotifications();
			setNotifPermission(result.permission);
			setPushNotice(result.message);
			if (result.ok) setAlertsSound(true);
		} finally {
			setEnablingPush(false);
		}
	};
	const handleTestPush = async () => {
		setTestingPush(true);
		try {
			const res = await sendTestPushToSelf();
			setPushNotice(res.message);
		} finally {
			setTestingPush(false);
		}
	};
	const handleToggleNotifications = async () => {
		if (notifPermission !== "granted") {
			await handleEnableDeviceAlerts();
			return;
		}
		setAlertsSound((v) => !v);
	};
	const parseSdpInit = (0, import_react.useCallback)((raw, fallbackType) => {
		try {
			const parsed = JSON.parse(raw);
			if (parsed && typeof parsed.sdp === "string" && parsed.sdp.length > 0) return {
				type: parsed.type || fallbackType,
				sdp: parsed.sdp
			};
		} catch {}
		return {
			type: fallbackType,
			sdp: raw
		};
	}, []);
	const cleanupCallResources = (0, import_react.useCallback)(() => {
		if (ringTimeoutRef.current !== null) {
			window.clearTimeout(ringTimeoutRef.current);
			ringTimeoutRef.current = null;
		}
		stopToneRef.current?.();
		stopToneRef.current = null;
		callSessionUnsubRef.current?.();
		callSessionUnsubRef.current = null;
		remoteIceUnsubRef.current?.();
		remoteIceUnsubRef.current = null;
		if (pcRef.current) {
			try {
				pcRef.current.ontrack = null;
				pcRef.current.onicecandidate = null;
				pcRef.current.onconnectionstatechange = null;
				pcRef.current.close();
			} catch {}
			pcRef.current = null;
		}
		stopMediaStream(localStreamRef.current);
		stopMediaStream(remoteStreamRef.current);
		localStreamRef.current = null;
		remoteStreamRef.current = null;
		pendingRemoteCandidatesRef.current = [];
		answerAppliedRef.current = false;
		setLocalStream(null);
		setRemoteStream(null);
		setActiveCall(null);
		setCallDurationSec(0);
		setMicMuted(false);
		setCamEnabled(true);
		setCallStateLabel("Connecting...");
	}, []);
	(0, import_react.useEffect)(() => {
		return () => {
			cleanupCallResources();
		};
	}, [cleanupCallResources]);
	(0, import_react.useEffect)(() => {
		if (!activeCall && incomingCalls.length > 0 && !focusModeRef.current && alertsSoundRef.current) {
			const stopIncomingTone = startCallTone("incoming");
			return () => {
				stopIncomingTone();
			};
		}
	}, [activeCall, incomingCalls.length]);
	(0, import_react.useEffect)(() => {
		if (!activeCall || activeCall.status !== "active") {
			setCallDurationSec(0);
			return;
		}
		const timer = window.setInterval(() => {
			setCallDurationSec((s) => s + 1);
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [activeCall?.id, activeCall?.status]);
	const flushPendingRemoteCandidates = (0, import_react.useCallback)(async (pc) => {
		const queue = pendingRemoteCandidatesRef.current;
		if (queue.length === 0 || !pc.remoteDescription) return;
		pendingRemoteCandidatesRef.current = [];
		for (const cand of queue) try {
			await pc.addIceCandidate(new RTCIceCandidate(cand));
		} catch {}
	}, []);
	const attachCallSessionWatcher = (0, import_react.useCallback)((callId, pc, isCaller) => {
		callSessionUnsubRef.current?.();
		callSessionUnsubRef.current = subscribeToCallSession(callId, async (session) => {
			if (!session) {
				cleanupCallResources();
				return;
			}
			setActiveCall(session);
			if (session.status === "active") {
				stopToneRef.current?.();
				stopToneRef.current = null;
				if (ringTimeoutRef.current !== null) {
					window.clearTimeout(ringTimeoutRef.current);
					ringTimeoutRef.current = null;
				}
				setCallStateLabel("Connected");
				if (isCaller && session.answer_sdp && !answerAppliedRef.current) {
					answerAppliedRef.current = true;
					try {
						await pc.setRemoteDescription(parseSdpInit(session.answer_sdp, "answer"));
						await flushPendingRemoteCandidates(pc);
					} catch (err) {
						setCallError(err instanceof Error ? err.message : "Failed to finalize call connection.");
					}
				}
			} else if (session.status === "ringing") setCallStateLabel(isCaller ? "Ringing..." : "Connecting...");
			else cleanupCallResources();
		});
		remoteIceUnsubRef.current?.();
		remoteIceUnsubRef.current = subscribeToCallIceCandidates(callId, isCaller ? "callee" : "caller", async (cand) => {
			const init = {
				candidate: cand.candidate,
				sdpMid: cand.sdp_mid,
				sdpMLineIndex: cand.sdp_mline_index
			};
			if (!pc.remoteDescription) {
				pendingRemoteCandidatesRef.current.push(init);
				return;
			}
			try {
				await pc.addIceCandidate(new RTCIceCandidate(init));
			} catch {}
		});
	}, [
		cleanupCallResources,
		flushPendingRemoteCandidates,
		parseSdpInit
	]);
	const handleStartCall = (0, import_react.useCallback)(async (peer, callType) => {
		if (!currentUser) return;
		if (activeCallRef.current) {
			setCallError("Finish your current call before starting another one.");
			return;
		}
		const permissionCheck = canCallPeer(currentUser, peer, friendships, userBlocks);
		if (!permissionCheck.allowed) {
			setCallError(permissionCheck.reason);
			pushPopupNotification({
				id: `call_guard_${peer.id}_${Date.now()}`,
				kind: "dm",
				title: "Call Unavailable",
				body: permissionCheck.reason,
				peerId: peer.id
			}, () => openDirectMessage(peer.id));
			return;
		}
		setCallError("");
		let createdSession = null;
		try {
			const stream = await acquireCallMedia(callType);
			localStreamRef.current = stream;
			setLocalStream(stream);
			setMicMuted(false);
			setCamEnabled(callType === "video");
			const incomingRemote = new MediaStream();
			remoteStreamRef.current = incomingRemote;
			setRemoteStream(incomingRemote);
			const pc = new RTCPeerConnection(WEBRTC_CONFIG);
			pcRef.current = pc;
			stream.getTracks().forEach((track) => {
				pc.addTrack(track, stream);
			});
			pc.ontrack = (event) => {
				const sourceTracks = event.streams && event.streams[0] ? event.streams[0].getTracks() : event.track ? [event.track] : [];
				let added = false;
				for (const t of sourceTracks) if (!incomingRemote.getTracks().some((existing) => existing.id === t.id)) {
					incomingRemote.addTrack(t);
					added = true;
				}
				if (added) setRemoteStream(new MediaStream(incomingRemote.getTracks()));
			};
			pc.onconnectionstatechange = () => {
				if (pc.connectionState === "connected") setCallStateLabel("Connected");
				else if (pc.connectionState === "failed") setCallError("Connection lost during the call.");
			};
			let sessionId = null;
			const localCandidatesQueue = [];
			pc.onicecandidate = (event) => {
				if (!event.candidate) return;
				const init = event.candidate.toJSON();
				if (sessionId) addCallIceCandidate(sessionId, "caller", currentUser.id, init);
				else localCandidatesQueue.push(init);
			};
			const offer = await pc.createOffer({
				offerToReceiveAudio: true,
				offerToReceiveVideo: callType === "video"
			});
			await pc.setLocalDescription(offer);
			createdSession = await createCallSession(currentUser, peer, callType, JSON.stringify({
				type: offer.type,
				sdp: offer.sdp
			}));
			sessionId = createdSession.id;
			setActiveCall(createdSession);
			setCallStateLabel("Ringing...");
			if (alertsSoundRef.current && !focusModeRef.current) stopToneRef.current = startCallTone("outgoing");
			for (const queued of localCandidatesQueue) addCallIceCandidate(createdSession.id, "caller", currentUser.id, queued);
			attachCallSessionWatcher(createdSession.id, pc, true);
			const targetCallId = createdSession.id;
			ringTimeoutRef.current = window.setTimeout(() => {
				const cur = activeCallRef.current;
				if (cur && cur.id === targetCallId && cur.status === "ringing") updateCallSession(targetCallId, {
					status: "missed",
					ended_at: (/* @__PURE__ */ new Date()).toISOString()
				}).catch(() => {});
			}, 45e3);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Unable to start call.";
			if (createdSession) updateCallSession(createdSession.id, {
				status: "ended",
				ended_at: (/* @__PURE__ */ new Date()).toISOString()
			}).catch(() => {});
			cleanupCallResources();
			setCallError(msg);
			pushPopupNotification({
				id: `call_err_${Date.now()}`,
				kind: "dm",
				title: "Call Failed",
				body: msg,
				peerId: peer.id
			}, () => openDirectMessage(peer.id));
		}
	}, [
		attachCallSessionWatcher,
		cleanupCallResources,
		currentUser,
		friendships,
		openDirectMessage,
		pushPopupNotification,
		userBlocks
	]);
	const handleAcceptIncomingCall = (0, import_react.useCallback)(async (call) => {
		if (!currentUser || activeCallRef.current) return;
		setCallError("");
		try {
			const stream = await acquireCallMedia(call.call_type);
			localStreamRef.current = stream;
			setLocalStream(stream);
			setMicMuted(false);
			setCamEnabled(call.call_type === "video");
			const incomingRemote = new MediaStream();
			remoteStreamRef.current = incomingRemote;
			setRemoteStream(incomingRemote);
			const pc = new RTCPeerConnection(WEBRTC_CONFIG);
			pcRef.current = pc;
			stream.getTracks().forEach((track) => {
				pc.addTrack(track, stream);
			});
			pc.ontrack = (event) => {
				const sourceTracks = event.streams && event.streams[0] ? event.streams[0].getTracks() : event.track ? [event.track] : [];
				let added = false;
				for (const t of sourceTracks) if (!incomingRemote.getTracks().some((existing) => existing.id === t.id)) {
					incomingRemote.addTrack(t);
					added = true;
				}
				if (added) setRemoteStream(new MediaStream(incomingRemote.getTracks()));
			};
			pc.onconnectionstatechange = () => {
				if (pc.connectionState === "connected") setCallStateLabel("Connected");
				else if (pc.connectionState === "failed") setCallError("Connection lost during the call.");
			};
			pc.onicecandidate = (event) => {
				if (!event.candidate) return;
				addCallIceCandidate(call.id, "callee", currentUser.id, event.candidate.toJSON());
			};
			attachCallSessionWatcher(call.id, pc, false);
			await pc.setRemoteDescription(parseSdpInit(call.offer_sdp, "offer"));
			await flushPendingRemoteCandidates(pc);
			const answer = await pc.createAnswer();
			await pc.setLocalDescription(answer);
			const ts = (/* @__PURE__ */ new Date()).toISOString();
			setActiveCall({
				...call,
				status: "active",
				answered_at: ts
			});
			setCallStateLabel("Connected");
			await updateCallSession(call.id, {
				status: "active",
				answer_sdp: JSON.stringify({
					type: answer.type,
					sdp: answer.sdp
				}),
				answered_at: ts
			});
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Unable to answer call.";
			cleanupCallResources();
			setCallError(msg);
		}
	}, [
		attachCallSessionWatcher,
		cleanupCallResources,
		currentUser,
		flushPendingRemoteCandidates,
		parseSdpInit
	]);
	const handleDeclineIncomingCall = (0, import_react.useCallback)(async (call) => {
		setCallError("");
		try {
			await updateCallSession(call.id, {
				status: "declined",
				ended_at: (/* @__PURE__ */ new Date()).toISOString()
			});
		} catch {}
	}, []);
	const handleEndCall = (0, import_react.useCallback)(async () => {
		const cur = activeCallRef.current;
		cleanupCallResources();
		if (!cur) return;
		const nextStatus = cur.status === "ringing" && cur.caller_id === currentUser?.id ? "missed" : "ended";
		await updateCallSession(cur.id, {
			status: nextStatus,
			ended_at: (/* @__PURE__ */ new Date()).toISOString()
		}).catch(() => {});
	}, [cleanupCallResources, currentUser?.id]);
	const handleToggleMic = (0, import_react.useCallback)(() => {
		const stream = localStreamRef.current;
		if (!stream) return;
		setMicMuted((prev) => {
			const next = !prev;
			stream.getAudioTracks().forEach((t) => {
				t.enabled = !next;
			});
			return next;
		});
	}, []);
	const handleToggleCam = (0, import_react.useCallback)(() => {
		const stream = localStreamRef.current;
		if (!stream) return;
		setCamEnabled((prev) => {
			const next = !prev;
			stream.getVideoTracks().forEach((t) => {
				t.enabled = next;
			});
			return next;
		});
	}, []);
	const handleLogout = async () => {
		cleanupCallResources();
		clearFormulaVaultApiCache();
		try {
			window.localStorage.removeItem("hsc_os_auth_hint");
		} catch {}
		await signOut(firebaseAuth).catch(() => {});
		setCurrentUser(null);
		setAuthScreenMode(null);
		setActiveTab("feed");
		setProfileUserId(null);
		setDmPeerId(null);
		setToasts([]);
		setAllNotices([]);
		setDmThreadsMap({});
		setRecentNotifEvents([]);
		setReadNotifIds(/* @__PURE__ */ new Set());
		setUnreadDmCount(0);
		setBookmarks([]);
		setFriendships([]);
		setUserBlocks([]);
		setIncomingCalls([]);
		setCallError("");
		setMyProPass(null);
		setProOrders([]);
		setBiometricEnrolled(false);
		setBiometricUnlocked(false);
	};
	const hasProPass = (0, import_react.useMemo)(() => isProPassActive(myProPass), [myProPass]);
	const [interstitialOpen, setInterstitialOpen] = (0, import_react.useState)(false);
	const [interstitialAd, setInterstitialAd] = (0, import_react.useState)(null);
	const mergedAds = (0, import_react.useMemo)(() => {
		if (remoteSyncedAds.length === 0) return sponsorAds;
		const seen = new Set(sponsorAds.map((a) => a.id));
		return [...sponsorAds, ...remoteSyncedAds.filter((a) => !seen.has(a.id))];
	}, [sponsorAds, remoteSyncedAds]);
	(0, import_react.useEffect)(() => {
		const feedUrl = monetizationSettings.ad_feed_url.trim();
		if (!isFullyReady || !monetizationSettings.ads_enabled || !monetizationSettings.auto_sync_enabled || !feedUrl) {
			setRemoteSyncedAds([]);
			setRemoteAdsLoading(false);
			return;
		}
		let cancelled = false;
		const runSync = (initial = false) => {
			if (initial) setRemoteAdsLoading(true);
			fetchRemoteSyncedAds().then((res) => {
				if (!cancelled) setRemoteSyncedAds(res.ads);
			}).catch(() => {}).finally(() => {
				if (!cancelled) setRemoteAdsLoading(false);
			});
		};
		runSync(true);
		const timer = window.setInterval(() => runSync(false), 18e4);
		return () => {
			cancelled = true;
			window.clearInterval(timer);
		};
	}, [
		isFullyReady,
		monetizationSettings.ads_enabled,
		monetizationSettings.auto_sync_enabled,
		monetizationSettings.ad_feed_url
	]);
	(0, import_react.useEffect)(() => {
		const adsEngineReady = isFullyReady || !currentUser && !authScreenMode;
		if (!adsEngineReady || hasProPass || !monetizationSettings.ads_enabled || !isFullyReady) setInterstitialOpen(false);
		syncAdSenseEngine({
			isReady: adsEngineReady,
			isPro: hasProPass,
			settings: monetizationSettings
		});
	}, [
		isFullyReady,
		currentUser,
		authScreenMode,
		hasProPass,
		monetizationSettings
	]);
	const interstitialEligibleTabs = (0, import_react.useMemo)(() => /* @__PURE__ */ new Set([
		"formulas",
		"games",
		"resources",
		"hub",
		"notices",
		"polls"
	]), []);
	const hasEligibleInterstitialAd = (0, import_react.useMemo)(() => {
		const hasAdsenseInterstitial = isValidAdsenseClient(monetizationSettings.adsense_client_id) && isValidAdsenseSlot(monetizationSettings.adsense_slot_interstitial || monetizationSettings.adsense_slot_feed);
		const hasInterstitialSponsor = mergedAds.some((a) => a.active && (monetizationSettings.auto_sync_enabled || a.placement === "interstitial" || a.category === "Video Spotlight"));
		return hasAdsenseInterstitial || hasInterstitialSponsor;
	}, [monetizationSettings, mergedAds]);
	const triggerPacedInterstitial = (0, import_react.useCallback)(() => {
		setInterstitialAd(null);
		setInterstitialOpen(true);
	}, []);
	useActivityAdPacer({
		enabled: isFullyReady && !hasProPass && !focusMode && monetizationSettings.ads_enabled && monetizationSettings.interstitial_enabled,
		hasEligibleAd: hasEligibleInterstitialAd,
		activeTab,
		eligibleTabs: interstitialEligibleTabs,
		calmDelayMs: 2500,
		cooldownMs: 18e4,
		onShowInterstitial: triggerPacedInterstitial
	});
	const handleOpenWatchBreak = (0, import_react.useCallback)((ad) => {
		if (hasProPass || !monetizationSettings.ads_enabled) return;
		setInterstitialAd(ad);
		setInterstitialOpen(true);
	}, [hasProPass, monetizationSettings.ads_enabled]);
	const onlinePeers = (0, import_react.useMemo)(() => approvedPeers.filter((p) => onlineUserIds.includes(p.id)), [approvedPeers, onlineUserIds]);
	const bookmarkedPostIds = (0, import_react.useMemo)(() => new Set(bookmarks.filter((b) => b.item_type === "post").map((b) => b.item_id)), [bookmarks]);
	const bookmarkedResourceIds = (0, import_react.useMemo)(() => new Set(bookmarks.filter((b) => b.item_type === "resource").map((b) => b.item_id)), [bookmarks]);
	const facebookNotifications = (0, import_react.useMemo)(() => {
		if (!currentUser) return [];
		const byId = /* @__PURE__ */ new Map();
		const peerNameLookup = (id) => approvedPeers.find((p) => p.id === id)?.full_name || "Classmate";
		for (const call of incomingCalls) {
			if (call.status !== "ringing") continue;
			const id = `call_${call.id}`;
			byId.set(id, {
				id,
				category: "call",
				title: `${call.caller_name || peerNameLookup(call.caller_id)} is calling (${call.call_type})`,
				body: bn ? "অডিও বা ভিডিও কল রিসিভ করুন" : "Incoming audio/video call request",
				createdAt: call.started_at || call.updated_at,
				actorName: call.caller_name,
				peerId: call.caller_id,
				targetTab: "messages",
				isRead: readNotifIds.has(id)
			});
		}
		for (const f of friendships) {
			if (f.status !== "pending" || f.recipient_id !== currentUser.id) continue;
			const id = `fr_${f.id}`;
			const requesterName = peerNameLookup(f.requester_id);
			byId.set(id, {
				id,
				category: "friend_request",
				title: bn ? `${requesterName} আপনাকে ফ্রেন্ড রিকোয়েস্ট পাঠিয়েছেন` : `${requesterName} sent you a friend request`,
				body: bn ? "কল করতে চাইলে রিকোয়েস্ট গ্রহণ করুন" : "Accept friend request to enable audio & video calls",
				createdAt: f.updated_at || f.created_at,
				actorName: requesterName,
				peerId: f.requester_id,
				targetTab: "messages",
				isRead: readNotifIds.has(id)
			});
		}
		for (const [peerId, meta] of Object.entries(dmThreadsMap)) {
			const last = meta.last_message;
			if (!last || !last.sender_id || last.sender_id === currentUser.id) continue;
			const lastAt = last.created_at || "";
			const id = `dm_${peerId}_${lastAt || "latest"}`;
			if (byId.has(id)) continue;
			const peerName = peerNameLookup(peerId);
			const body = last.content.trim() || (last.attachment_name ? `Shared file: ${last.attachment_name}` : last.voice_url ? "Sent a voice message" : "Sent a photo");
			byId.set(id, {
				id,
				category: "dm",
				title: bn ? `${peerName} নতুন মেসেজ দিয়েছেন` : `Message from ${peerName}`,
				body,
				createdAt: lastAt,
				actorName: peerName,
				peerId,
				targetTab: "messages",
				isRead: meta.unread_count === 0 && readNotifIds.has(id) ? true : readNotifIds.has(id)
			});
		}
		for (const ev of recentNotifEvents) {
			if (byId.has(ev.id)) continue;
			byId.set(ev.id, {
				...ev,
				isRead: readNotifIds.has(ev.id)
			});
		}
		for (const notice of allNotices) {
			if (notice.author_id === currentUser.id && !notice.pinned) continue;
			const id = `notice_${notice.id}`;
			if (byId.has(id)) continue;
			byId.set(id, {
				id,
				category: "notice",
				title: notice.title,
				body: notice.content.trim() || notice.category,
				createdAt: notice.created_at,
				actorName: notice.author_name,
				targetTab: "notices",
				isRead: readNotifIds.has(id)
			});
		}
		return Array.from(byId.values()).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")).slice(0, 40);
	}, [
		currentUser,
		approvedPeers,
		incomingCalls,
		friendships,
		dmThreadsMap,
		recentNotifEvents,
		allNotices,
		readNotifIds,
		bn
	]);
	const persistReadNotifIds = (0, import_react.useCallback)((nextSet) => {
		if (!currentUser?.id) return;
		try {
			const latestIds = Array.from(nextSet).slice(-150);
			window.localStorage.setItem(`hsc_os_read_notifs_${currentUser.id}`, JSON.stringify(latestIds));
		} catch {}
	}, [currentUser?.id]);
	const handleMarkNotificationRead = (0, import_react.useCallback)((id) => {
		setReadNotifIds((prev) => {
			if (prev.has(id)) return prev;
			const next = new Set(prev);
			next.add(id);
			persistReadNotifIds(next);
			return next;
		});
	}, [persistReadNotifIds]);
	const handleMarkAllNotificationsRead = (0, import_react.useCallback)(() => {
		setReadNotifIds((prev) => {
			const next = new Set(prev);
			for (const item of facebookNotifications) next.add(item.id);
			persistReadNotifIds(next);
			return next;
		});
	}, [facebookNotifications, persistReadNotifIds]);
	const handleSelectFacebookNotification = (0, import_react.useCallback)((item) => {
		handleMarkNotificationRead(item.id);
		if (item.targetTab === "notices") setActiveTab("notices");
		else if (item.targetTab === "feed") setActiveTab(focusMode ? "hub" : "feed");
		else if (item.targetTab === "profile") {
			if (item.peerId) openProfile(item.peerId);
			else setActiveTab("profile");
		} else {
			if (item.peerId) setDmPeerId(item.peerId);
			else setDmPeerId(null);
			setActiveTab("messages");
		}
	}, [
		handleMarkNotificationRead,
		focusMode,
		openProfile
	]);
	const backHandlerStateRef = (0, import_react.useRef)({
		isFullyReady,
		authScreenMode,
		spotlightOpen,
		downloadAppOpen,
		interstitialOpen,
		activeTab,
		dmPeerId,
		profileUserId,
		currentUserId: currentUser?.id || null,
		focusMode
	});
	backHandlerStateRef.current = {
		isFullyReady,
		authScreenMode,
		spotlightOpen,
		downloadAppOpen,
		interstitialOpen,
		activeTab,
		dmPeerId,
		profileUserId,
		currentUserId: currentUser?.id || null,
		focusMode
	};
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined" || backgroundProbeOnly) return;
		const handleHardwareBack = (event) => {
			const s = backHandlerStateRef.current;
			if (!s.isFullyReady) {
				if (s.authScreenMode) {
					event.preventDefault();
					setAuthScreenMode(null);
					onBackToPublic?.();
				}
				return;
			}
			if (s.spotlightOpen) {
				event.preventDefault();
				setSpotlightOpen(false);
				return;
			}
			if (s.downloadAppOpen) {
				event.preventDefault();
				setDownloadAppOpen(false);
				return;
			}
			if (s.interstitialOpen) {
				event.preventDefault();
				setInterstitialOpen(false);
				return;
			}
			if (s.activeTab === "messages" && s.dmPeerId) {
				event.preventDefault();
				setDmPeerId(null);
				return;
			}
			if (s.activeTab === "profile" && s.profileUserId && s.profileUserId !== s.currentUserId) {
				event.preventDefault();
				setProfileUserId(null);
				return;
			}
			const homeTab = s.focusMode ? "hub" : "feed";
			if (s.activeTab !== homeTab) {
				event.preventDefault();
				setActiveTab(homeTab);
			}
		};
		window.addEventListener("hsc-os-back", handleHardwareBack);
		return () => {
			window.removeEventListener("hsc-os-back", handleHardwareBack);
		};
	}, [backgroundProbeOnly, onBackToPublic]);
	if (backgroundProbeOnly) return null;
	if (booting) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-white dark:bg-zinc-950 flex items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3 text-sm text-zinc-500",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/hsc-logo.svg",
				alt: "HSC ULTIMATE OS",
				className: "h-9 w-9 rounded-xl object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display font-semibold",
				children: "Loading HSC ULTIMATE OS..."
			})]
		})
	});
	if (!isFullyReady) {
		if (!currentUser && !authScreenMode) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-screen bg-white dark:bg-zinc-950" }),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicSeoPortal, {
				darkMode,
				onToggleDark: toggleDarkMode,
				onOpenAuth: (nextMode) => setAuthScreenMode(nextMode || "login")
			})
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-screen bg-white dark:bg-zinc-950 flex items-center justify-center text-sm text-zinc-500",
				children: "Loading authentication..."
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthGate, {
				currentUser,
				darkMode,
				onToggleDark: toggleDarkMode,
				onAuthenticated: (user) => {
					try {
						window.localStorage.setItem("hsc_os_auth_hint", "1");
					} catch {}
					setCurrentUser(user);
				},
				onRefreshStatus: refreshAuthStatus,
				onLogout: handleLogout,
				initialMode: authScreenMode || "login",
				onBackToPublic: !currentUser ? () => {
					setAuthScreenMode(null);
					onBackToPublic?.();
				} : void 0
			})
		});
	}
	const navItems = [
		{
			id: "feed",
			label: bn ? "স্টাডি ফিড" : "Study Feed",
			icon: House,
			group: "study"
		},
		{
			id: "hub",
			label: bn ? "একাডেমিক হাব" : "Academic Hub",
			icon: GraduationCap,
			group: "study"
		},
		{
			id: "formulas",
			label: bn ? "সূত্র ভাণ্ডার" : "Formula Vault",
			icon: Atom,
			group: "study"
		},
		{
			id: "resources",
			label: bn ? "রিসোর্স লাইব্রেরি" : "Resources",
			icon: BookOpen,
			group: "study"
		},
		{
			id: "ai-studio",
			label: bn ? "AI স্টাডি স্টুডিও" : "AI Study Studio",
			icon: Sparkles,
			group: "labs"
		},
		{
			id: "results",
			label: bn ? "বোর্ড রেজাল্ট" : "Board Results",
			icon: FileCheck2,
			group: "labs"
		},
		{
			id: "lab3d",
			label: bn ? "3D বিজ্ঞান ল্যাব" : "3D Science Lab",
			icon: Box,
			group: "labs"
		},
		{
			id: "campus-map",
			label: bn ? "ক্যাম্পাস ম্যাপ" : "Campus Map",
			icon: MapPin,
			group: "labs"
		},
		{
			id: "games",
			label: bn ? "ব্রেক এরিনা" : "Break Arena",
			icon: Gamepad2,
			group: "labs"
		},
		{
			id: "messages",
			label: bn ? "মেসেজ" : "Messages",
			icon: MessageCircle,
			group: "community"
		},
		{
			id: "notices",
			label: bn ? "নোটিশ বোর্ড" : "Notices",
			icon: Megaphone,
			group: "community"
		},
		{
			id: "polls",
			label: bn ? "পোলস" : "Polls",
			icon: ChartColumn,
			group: "community"
		},
		{
			id: "directory",
			label: bn ? "শিক্ষার্থী তালিকা" : "Students",
			icon: Users,
			group: "community"
		},
		{
			id: "monetize",
			label: bn ? "প্রো, সাপোর্ট ও আয়" : "Pro, Support & Earn",
			icon: Crown,
			group: "community"
		},
		{
			id: "profile",
			label: bn ? "প্রোফাইল" : "Profile",
			icon: User,
			group: "community"
		},
		...currentUser?.role === "admin" ? [{
			id: "admin",
			label: bn ? "অ্যাডমিন" : "Admin",
			icon: ShieldCheck,
			group: "community",
			adminOnly: true
		}] : []
	];
	const navGroupLabels = {
		study: bn ? "মূল পড়াশোনা" : "Study Workspace",
		labs: bn ? "ল্যাব, রেজাল্ট ও AI" : "AI, Labs & Results",
		community: bn ? "কমিউনিটি ও অ্যাকাউন্ট" : "Community & Account"
	};
	const visibleNavItems = focusMode ? navItems.filter((item) => item.id !== "feed" && item.id !== "games" && item.id !== "polls" && item.id !== "directory") : navItems;
	const groupedNavSections = [
		"study",
		"labs",
		"community"
	].map((group) => ({
		group,
		label: navGroupLabels[group],
		items: visibleNavItems.filter((item) => item.group === group)
	})).filter((section) => section.items.length > 0);
	const mobileTabIds = focusMode ? [
		"hub",
		"formulas",
		"ai-studio",
		"resources"
	] : [
		"hub",
		"formulas",
		"resources",
		"messages"
	];
	const mobileTabs = mobileTabIds.map((id) => visibleNavItems.find((n) => n.id === id)).filter((item) => Boolean(item));
	const requiresBiometricUnlock = Boolean(currentUser && biometricEnrolled && !biometricUnlocked);
	const wideWorkspace = activeTab === "messages" || activeTab === "admin" || activeTab === "resources" || activeTab === "hub" || activeTab === "formulas" || activeTab === "results" || activeTab === "ai-studio" || activeTab === "lab3d" || activeTab === "campus-map" || activeTab === "games" || activeTab === "monetize";
	const alertsLabel = notifPermission !== "granted" ? bn ? "নোটিফিকেশন চালু করুন" : "Enable Phone Bar Alerts" : alertsSound ? bn ? "নোটিফিকেশন চালু" : "Phone Bar Alerts On" : bn ? "নোটিফিকেশন মিউট" : "Phone Bar (Muted)";
	const showDeviceAlertBanner = !isNativeApp && (Boolean(pushNotice) || notifPermission !== "granted" && notifPermission !== "unsupported" && !bannerDismissed);
	const pageHeadingMap = {
		feed: bn ? "স্টাডি ফিড" : "Study Feed",
		messages: bn ? "গ্রুপ চ্যাট ও ডাইরেক্ট মেসেজ" : "Group Chat & Direct Messages",
		hub: bn ? "একাডেমিক হাব — অধ্যায়, টাস্ক ও ফোকাস টাইমার" : "Academic Hub — Chapters, Tasks & Focus Timer",
		formulas: bn ? "সূত্র ভাণ্ডার, বিজ্ঞান ক্যালকুলেটর, পর্যায় সারণি ও GPA" : "Formula Vault, Periodic Table & GPA Calculator",
		results: bn ? "অফিসিয়াল HSC ও SSC বোর্ড রেজাল্ট ও মার্কশিট" : "Official HSC & SSC Board Results & Marksheet",
		"ai-studio": bn ? "AI স্টাডি স্টুডিও — লাইভ টিউটর ও সলভার" : "AI Study Studio — Live Tutor, Solver & Focus",
		lab3d: bn ? "3D বিজ্ঞান ও ভেক্টর ল্যাব" : "3D Science & Vector Lab",
		"campus-map": bn ? "বাংলাদেশ ক্যাম্পাস, লাইব্রেরি ও কেন্দ্র ম্যাপ" : "Bangladesh Campus, Library & Exam Center Map",
		resources: bn ? "HSC রিসোর্স ও ফ্ল্যাশকার্ড লাইব্রেরি" : "HSC Resource Library",
		notices: bn ? "একাডেমিক নোটিশ" : "Academic Notices",
		polls: bn ? "শিক্ষার্থী পোলস" : "Student Polls",
		games: bn ? "স্টাডি ব্রেক এরিনা" : "Study Break Arena",
		monetize: bn ? "HSC প্রো, স্পন্সর ও আয় কেন্দ্র" : "HSC Pro, Sponsors & Earn Studio",
		directory: bn ? "HSC শিক্ষার্থী তালিকা" : "HSC Student Directory",
		profile: bn ? "শিক্ষার্থী প্রোফাইল" : "Student Profile",
		admin: bn ? "অ্যাডমিন মডারেশন কনসোল" : "Admin Moderation Console"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 flex flex-col",
		children: [
			mapsQuotaExceeded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Google Maps Platform quota reached. If you are the app owner, visit",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "underline font-semibold text-amber-950 hover:text-amber-800",
						children: "maps developer site"
					}),
					" ",
					"for instructions to update your account."
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 flex flex-col md:flex-row",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#workspace-main",
						className: "sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-lg",
						children: bn ? "ওয়ার্কস্পেসে যান" : "Skip to workspace"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingProgressBar, {
						active: activeTab === "notices" || activeTab === "hub",
						viewKey: activeTab
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationToasts, {
						items: toasts,
						onDismiss: dismissToast,
						onSelect: (item) => {
							dismissToast(item.id);
							if (item.kind === "post") setActiveTab("feed");
							else if (item.kind === "notice") setActiveTab("notices");
							else if (item.kind === "dm" && item.peerId) openDirectMessage(item.peerId);
							else {
								setDmPeerId(null);
								setActiveTab("messages");
							}
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "hidden md:flex md:w-60 lg:w-64 shrink-0 flex-col justify-between border-r border-zinc-200 dark:border-zinc-800 sticky top-0 h-screen p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5 overflow-y-auto pr-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between px-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setActiveTab(focusMode ? "hub" : "feed"),
									className: "flex items-center gap-2.5 text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/hsc-logo.svg",
										alt: "HSC ULTIMATE OS",
										className: "h-9 w-9 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-base font-bold tracking-tight block leading-none",
										children: "HSC ULTIMATE OS"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-zinc-500 dark:text-zinc-400",
										children: bn ? "বাংলাদেশ HSC প্ল্যাটফর্ম" : "Bangladesh HSC Platform"
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: toggleDarkMode,
									"aria-label": "Toggle light or dark mode",
									className: "flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900",
									children: darkMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								className: "space-y-4",
								children: groupedNavSections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "px-3.5 text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500",
										children: section.label
									}), section.items.map((item) => {
										const Icon = item.icon;
										const isActive = activeTab === item.id && (item.id !== "profile" || profileUserId === null || profileUserId === currentUser?.id);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onMouseEnter: () => prefetchTab(item.id),
											onFocus: () => prefetchTab(item.id),
											onTouchStart: () => prefetchTab(item.id),
											onClick: () => {
												if (item.id === "profile" && currentUser) setProfileUserId(currentUser.id);
												if (item.id === "messages") setDmPeerId(null);
												setActiveTab(item.id);
											},
											className: `btn-press w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${isActive ? "bg-violet-600 text-white shadow-sm shadow-violet-600/20" : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-3 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: item.label
												})]
											}), item.id === "messages" && unreadDmCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-md tabular-nums ${isActive ? "bg-white/20 text-white" : "bg-violet-600 text-white"}`,
												children: unreadDmCount
											})]
										}, item.id);
									})]
								}, section.group))
							})]
						}), currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleToggleNotifications,
										className: "flex-1 flex items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-2 min-w-0",
											children: [alertsSound ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-3.5 w-3.5 shrink-0 text-violet-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-3.5 w-3.5 shrink-0 text-zinc-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: alertsLabel
											})]
										}), notifPermission === "granted" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-2 w-2 shrink-0 rounded-full bg-emerald-500",
											"aria-hidden": "true"
										})]
									}), notifPermission === "granted" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: testingPush,
										onClick: handleTestPush,
										title: "Send a real background test push to this device",
										className: "shrink-0 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-2 text-[11px] font-semibold text-violet-600 dark:text-violet-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 disabled:opacity-60",
										children: testingPush ? "..." : "Test"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openProfile(currentUser.id),
									className: "w-full flex items-center gap-2.5 rounded-xl p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-left transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
										name: currentUser.full_name,
										src: currentUser.avatar_url,
										size: "sm",
										online: true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold truncate",
												children: currentUser.full_name
											}), currentUser.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminVerifiedBadge, {
												variant: "compact",
												isPermanent: isPermanentAdminAccount(currentUser),
												appLang
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-zinc-500 truncate",
											children: [
												currentUser.section,
												" · ",
												currentUser.role
											]
										})]
									})]
								}),
								!isNativeApp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setDownloadAppOpen(true),
									className: "w-full flex items-center justify-between gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: bn ? "Android অ্যাপ ডাউনলোড" : "Download Android App"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 shrink-0" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleLogout,
									className: "w-full flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "সাইন আউট" : "Sign Out" })]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "md:hidden sticky top-0 z-30 h-13 px-3 border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveTab(focusMode ? "hub" : "feed"),
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/hsc-logo.svg",
								alt: "HSC ULTIMATE OS",
								className: "h-7 w-7 rounded-lg object-cover shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-sm font-bold tracking-tight truncate",
								children: "HSC ULTIMATE OS"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-0.5 shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: toggleFocusMode,
									"aria-label": bn ? "ফোকাস মোড" : "Focus Mode",
									title: bn ? "ফোকাস মোড চালু/বন্ধ" : "Toggle Focus Mode",
									className: `h-8 px-2 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${focusMode ? "border-emerald-500 bg-emerald-600 text-white" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: focusMode ? bn ? "ফোকাস" : "Focus" : bn ? "ফোকাস" : "Focus" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSpotlightOpen(true),
									"aria-label": bn ? "দ্রুত খুঁজুন" : "Quick Search",
									className: "h-9 w-9 flex items-center justify-center rounded-xl text-zinc-600 dark:text-zinc-300",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleChangeLang(bn ? "en" : "bn"),
									"aria-label": bn ? "Switch to English" : "বাংলা মোডে পরিবর্তন করুন",
									className: "h-8 px-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-[11px] font-semibold text-violet-600 dark:text-violet-400 hover:bg-zinc-100 dark:hover:bg-zinc-900",
									children: bn ? "EN" : "বাংলা"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
									fallback: null,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacebookNotificationPanel, {
										items: facebookNotifications,
										bn,
										focusMode,
										alertsSound,
										notifPermission,
										onToggleSound: () => setAlertsSound((v) => !v),
										onEnablePush: () => void handleEnableDeviceAlerts(),
										onMarkRead: handleMarkNotificationRead,
										onMarkAllRead: handleMarkAllNotificationsRead,
										onSelectNotification: handleSelectFacebookNotification
									})
								}),
								!focusMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setActiveTab("games"),
									"aria-label": "Study Break Arena",
									className: `h-9 w-9 flex items-center justify-center rounded-xl ${activeTab === "games" ? "text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/40" : "text-zinc-600 dark:text-zinc-300"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { className: "h-4 w-4" })
								}),
								isConfirmedAdminAccount(currentUser) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminVerifiedBadge, {
									variant: "header",
									compactMobile: true,
									isPermanent: isPermanentAdminAccount(currentUser),
									appLang,
									active: activeTab === "admin",
									onClick: () => setActiveTab("admin")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: toggleDarkMode,
									"aria-label": "Toggle theme",
									className: "h-9 w-9 flex items-center justify-center rounded-xl text-zinc-600 dark:text-zinc-300",
									children: darkMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4" })
								}),
								currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									name: currentUser.full_name,
									src: currentUser.avatar_url,
									size: "xs",
									onClick: () => openProfile(currentUser.id)
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
						id: "workspace-main",
						tabIndex: -1,
						className: "flex-1 min-w-0 pb-20 md:pb-0 flex justify-center focus:outline-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `w-full min-h-screen md:border-x border-zinc-200 dark:border-zinc-800 ${wideWorkspace ? "max-w-5xl" : "max-w-2xl"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "hidden md:flex items-center justify-between gap-3 px-6 h-14 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-20 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-sm font-bold truncate",
										children: pageHeadingMap[activeTab]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 shrink-0",
										children: [
											isConfirmedAdminAccount(currentUser) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminVerifiedBadge, {
												variant: "header",
												isPermanent: isPermanentAdminAccount(currentUser),
												appLang,
												active: activeTab === "admin",
												onClick: () => setActiveTab("admin")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
												fallback: null,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacebookNotificationPanel, {
													items: facebookNotifications,
													bn,
													focusMode,
													alertsSound,
													notifPermission,
													onToggleSound: () => setAlertsSound((v) => !v),
													onEnablePush: () => void handleEnableDeviceAlerts(),
													onMarkRead: handleMarkNotificationRead,
													onMarkAllRead: handleMarkAllNotificationsRead,
													onSelectNotification: handleSelectFacebookNotification
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: toggleFocusMode,
												"aria-pressed": focusMode,
												className: `btn-press inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${focusMode ? "border-emerald-500 bg-emerald-600 text-white" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-emerald-500"}`,
												children: [focusMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-3.5 w-3.5 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: focusMode ? bn ? "ফোকাস মোড চালু" : "Focus ON" : bn ? "ফোকাস মোড" : "Focus Mode" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setSpotlightOpen(true),
												className: "btn-press inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-500 hover:border-violet-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3.5 w-3.5 text-violet-500" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "দ্রুত খুঁজুন..." : "Study Spotlight..." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
														className: "rounded bg-zinc-200/80 dark:bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px]",
														children: "⌘K"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												role: "group",
												"aria-label": bn ? "ভাষা মোড" : "Language mode",
												className: "inline-flex rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5 text-[11px] font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => handleChangeLang("en"),
													className: `rounded-md px-2 py-0.5 whitespace-nowrap transition-colors ${!bn ? "bg-violet-600 text-white" : "text-zinc-600 dark:text-zinc-400"}`,
													children: "EN"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => handleChangeLang("bn"),
													className: `rounded-md px-2 py-0.5 whitespace-nowrap transition-colors ${bn ? "bg-violet-600 text-white" : "text-zinc-600 dark:text-zinc-400"}`,
													children: "বাংলা"
												})]
											}),
											isOffline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs inline-flex items-center gap-1.5 whitespace-nowrap text-amber-600 dark:text-amber-400 font-medium",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "h-3.5 w-3.5" }), bn ? "অফলাইন — ইন্টারনেট নেই" : "Offline — changes will not sync until reconnected"]
											})
										]
									})]
								}),
								focusMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-b border-emerald-500/30 bg-emerald-50/90 dark:bg-emerald-950/35 px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-900 dark:text-emerald-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-2 font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "h-3.5 w-3.5 shrink-0" }), bn ? "ডিপ ফোকাস মোড সক্রিয় — নোটিফিকেশন মিউট এবং স্টাডি ফিড, পোল, তালিকা ও গেমস ট্যাব লুকানো আছে।" : "Deep Focus Mode active — incoming alerts are muted and Study Feed, Polls, Directory & Games are hidden."]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: toggleFocusMode,
										className: "rounded-lg border border-emerald-500/40 px-2.5 py-0.5 text-[11px] font-semibold hover:bg-emerald-500/15",
										children: bn ? "ফোকাস বন্ধ করুন" : "Exit Focus"
									})]
								}),
								isOffline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-b border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/40 px-4 py-2.5 flex items-center gap-2 text-xs text-amber-800 dark:text-amber-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "You are currently offline. Live feed, chat, and file uploads require an active internet connection." })]
								}),
								showDeviceAlertBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border-b border-violet-200 dark:border-violet-800/60 bg-violet-50/90 dark:bg-violet-950/35 px-4 py-3 flex flex-wrap items-center justify-between gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2.5 min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-semibold text-zinc-900 dark:text-zinc-100",
													children: pushNotice || (inAppBrowser ? `Opened inside ${inAppBrowser}. Tap menu (⋮) -> Open in Chrome or Safari to get phone notification bar alerts.` : "Turn on Device Notification Bar alerts to get pop-ups even when the app is closed.")
												}),
												isIOS && !isInstalled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5",
													children: "On iPhone/iPad Safari: tap Share, choose Add to Home Screen, then open the app to enable alerts."
												}),
												isRunningInIframe() && notifPermission !== "granted" && !pushNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-zinc-600 dark:text-zinc-400 mt-0.5",
													children: "If prompted inside preview doesn't stick, open HSC ULTIMATE OS directly in your browser tab and tap Allow."
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [
											notifPermission !== "granted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: enablingPush,
												onClick: handleEnableDeviceAlerts,
												className: "rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 px-3 py-1.5 text-xs font-semibold text-white transition-colors",
												children: enablingPush ? "Enabling..." : "Enable Alerts"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: testingPush,
												onClick: handleTestPush,
												className: "rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 px-3 py-1.5 text-xs font-semibold text-white transition-colors",
												children: testingPush ? "Testing..." : "Test Push"
											}),
											canInstall && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void promptInstall(),
												className: "inline-flex items-center gap-1 rounded-xl border border-violet-300 dark:border-violet-700 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), "Install App"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Dismiss notification banner",
												onClick: () => {
													setPushNotice(null);
													setBannerDismissed(true);
													window.sessionStorage.setItem("hsc_os_push_banner_dismissed", "1");
												},
												className: "flex h-7 w-7 items-center justify-center rounded-lg text-zinc-500 hover:bg-violet-100 dark:hover:bg-violet-900/40",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
									fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-5 sm:p-6 space-y-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "h-24 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4 flex flex-col justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-36 rounded bg-zinc-200 dark:bg-zinc-800" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid sm:grid-cols-2 gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40" })]
										})]
									}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "tab-reveal",
										children: [
											activeTab === "feed" && currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "px-4 sm:px-6 pt-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SponsorAdBanner, {
														placement: "feed",
														settings: monetizationSettings,
														ads: mergedAds,
														isPro: hasProPass,
														appLang,
														onOpenMonetize: () => setActiveTab("monetize"),
														onWatchSpotlight: handleOpenWatchBreak,
														adsLoading: remoteAdsLoading,
														compact: true
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeedView, {
													currentUser,
													onlineUserIds,
													pinnedNotices,
													bookmarkedPostIds,
													onViewProfile: openProfile,
													onOpenNotices: () => setActiveTab("notices")
												})]
											}),
											activeTab === "messages" && currentUser && (requiresBiometricUnlock ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiometricLockGate, {
												userId: currentUser.id,
												studentName: currentUser.full_name,
												areaLabelEn: "Messages & Group Chat",
												areaLabelBn: "মেসেজ ও গ্রুপ চ্যাট",
												appLang,
												onUnlocked: () => setBiometricUnlocked(true),
												onReturnToStudy: () => setActiveTab("hub")
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessagingView, {
												currentUser,
												onlineUserIds,
												initialPeerId: dmPeerId,
												appLang,
												friendships,
												userBlocks,
												onViewProfile: openProfile,
												onStartCall: handleStartCall,
												onProfileUpdated: (u) => setCurrentUser(u)
											})),
											activeTab === "notices" && currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoticesView, { currentUser }),
											activeTab === "polls" && currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PollsView, { currentUser }),
											activeTab === "resources" && currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "px-4 sm:px-6 pt-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SponsorAdBanner, {
														placement: "feed",
														settings: monetizationSettings,
														ads: mergedAds,
														isPro: hasProPass,
														appLang,
														onOpenMonetize: () => setActiveTab("monetize"),
														onWatchSpotlight: handleOpenWatchBreak,
														adsLoading: remoteAdsLoading,
														compact: true
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResourceLibraryView, {
													currentUser,
													bookmarkedResourceIds,
													isPro: hasProPass || currentUser.role === "admin",
													appLang,
													onOpenMonetize: () => setActiveTab("monetize")
												})]
											}),
											activeTab === "hub" && currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AcademicHubView, {
												currentUser,
												appLang,
												isPro: hasProPass || currentUser.role === "admin",
												onOpenMonetize: () => setActiveTab("monetize"),
												onNavigateTab: (tab) => setActiveTab(tab)
											}),
											activeTab === "formulas" && currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "px-4 sm:px-6 pt-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SponsorAdBanner, {
														placement: "formulas",
														settings: monetizationSettings,
														ads: mergedAds,
														isPro: hasProPass,
														appLang,
														onOpenMonetize: () => setActiveTab("monetize"),
														onWatchSpotlight: handleOpenWatchBreak,
														adsLoading: remoteAdsLoading,
														compact: true
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormulaVaultView, {
													currentUser,
													appLang,
													onChangeLang: handleChangeLang
												})]
											}),
											activeTab === "results" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "p-4 sm:p-6 max-w-5xl mx-auto",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoardResultPortal, {
													isBn: bn,
													defaultExam: "hsc"
												})
											}),
											activeTab === "ai-studio" && currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiStudioView, {
												currentUser,
												appLang,
												onChangeLang: handleChangeLang
											}),
											activeTab === "lab3d" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThreeLabView, {
												appLang,
												initialModule: labTarget.module,
												initialBioModel: labTarget.bioModel
											}, labTarget.nonce),
											activeTab === "campus-map" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CampusMapView, {}),
											activeTab === "games" && currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "px-4 sm:px-6 pt-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SponsorAdBanner, {
														placement: "games",
														settings: monetizationSettings,
														ads: mergedAds,
														isPro: hasProPass,
														appLang,
														onOpenMonetize: () => setActiveTab("monetize"),
														onWatchSpotlight: handleOpenWatchBreak,
														adsLoading: remoteAdsLoading,
														compact: true
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GamingZoneView, {
													currentUser,
													appLang,
													onViewProfile: openProfile
												})]
											}),
											activeTab === "monetize" && currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonetizationView, {
												currentUser,
												appLang,
												settings: monetizationSettings,
												ads: mergedAds,
												myProPass,
												orders: proOrders
											}),
											activeTab === "directory" && currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirectoryView, {
												currentUser,
												onlineUserIds,
												friendships,
												userBlocks,
												onViewProfile: openProfile,
												onMessageUser: openDirectMessage,
												onStartCall: handleStartCall
											}),
											activeTab === "profile" && currentUser && ((profileUserId === null || profileUserId === currentUser.id) && requiresBiometricUnlock ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiometricLockGate, {
												userId: currentUser.id,
												studentName: currentUser.full_name,
												areaLabelEn: "Student Profile",
												areaLabelBn: "শিক্ষার্থী প্রোফাইল",
												appLang,
												onUnlocked: () => setBiometricUnlocked(true),
												onReturnToStudy: () => setActiveTab("hub")
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileView, {
													profileUserId: profileUserId ?? currentUser.id,
													currentUser,
													onlineUserIds,
													bookmarks,
													bookmarkedPostIds,
													appLang,
													friendships,
													userBlocks,
													onStartCall: handleStartCall,
													onProfileUpdated: (u) => setCurrentUser(u),
													onViewProfile: openProfile,
													onMessageUser: openDirectMessage,
													onBiometricChanged: refreshBiometricStatus,
													onLockNow: () => setBiometricUnlocked(false)
												}), (profileUserId === null || profileUserId === currentUser.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "px-6 pb-8 md:hidden space-y-2.5",
													children: [isNativeApp ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setAndroidUpdateCheckTick((n) => n + 1),
														className: "w-full inline-flex items-center justify-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/10 py-2.5 text-xs font-semibold text-violet-700 dark:text-violet-300",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "অ্যাপ আপডেট যাচাই করুন" : "Check for App Update" })]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setDownloadAppOpen(true),
														className: "w-full inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "Android অ্যাপ ডাউনলোড (.apk)" : "Download Android App (.apk)" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: handleLogout,
														className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 py-2.5 text-xs font-medium text-zinc-600 dark:text-zinc-400",
														children: "Sign Out of HSC ULTIMATE OS"
													})]
												})]
											})),
											activeTab === "admin" && currentUser?.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDashboardView, {
												currentUser,
												onNavigateTab: (t) => setActiveTab(t)
											})
										]
									}, activeTab)
								}) })
							]
						})
					}),
					!wideWorkspace && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "hidden xl:block w-80 shrink-0 p-5 space-y-6 sticky top-0 h-screen overflow-y-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2 bg-zinc-50/70 dark:bg-zinc-900/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
											children: bn ? "একাডেমিক বিভাগ" : "Academic Track"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4 text-violet-500" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
										children: currentUser?.section || "Science"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-zinc-500 dark:text-zinc-400",
										children: bn ? "বাংলাদেশ HSC স্টুডেন্ট ওয়ার্কস্পেস — বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা।" : "Bangladesh HSC Student Workspace — Science, Arts / Humanities & Commerce."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setActiveTab("hub"),
										className: "mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline",
										children: bn ? "একাডেমিক হাব খুলুন" : "Open Academic Hub"
									})
								]
							}),
							currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
								fallback: null,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BoardCountdownStreakWidget, {
									currentUser,
									appLang,
									compact: true,
									onOpenHub: () => setActiveTab("hub")
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SponsorAdBanner, {
								placement: "rail",
								settings: monetizationSettings,
								ads: mergedAds,
								isPro: hasProPass,
								appLang,
								onOpenMonetize: () => setActiveTab("monetize"),
								onWatchSpotlight: handleOpenWatchBreak,
								adsLoading: remoteAdsLoading,
								compact: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xs font-bold uppercase tracking-wide text-zinc-500",
										children: bn ? "গুরুত্বপূর্ণ নোটিশ" : "Pinned Notices"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setActiveTab("notices"),
										className: "text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline",
										children: bn ? "সব দেখুন" : "All"
									})]
								}), pinnedNotices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500",
									children: bn ? "এই মুহূর্তে পিন করা কোনো নোটিশ নেই।" : "No pinned announcements right now."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-3",
									children: pinnedNotices.slice(0, 2).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setActiveTab("notices"),
										className: "w-full text-left group",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-violet-600 dark:text-violet-400 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "h-3 w-3" }), n.category]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-zinc-900 dark:text-zinc-100 group-hover:underline mt-0.5 line-clamp-2",
											children: n.title
										})]
									}, n.id))
								})]
							}),
							featuredPoll && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-xs font-bold uppercase tracking-wide text-zinc-500",
											children: bn ? "শিক্ষার্থী পোল" : "Student Poll"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setActiveTab("polls"),
											className: "text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline",
											children: bn ? "ভোট দিন" : "Vote"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-zinc-950 dark:text-zinc-50",
										children: featuredPoll.question
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-mono text-[11px] text-zinc-500 tabular-nums",
										children: [
											featuredPoll.total_votes,
											" ",
											bn ? "ভোট পড়েছে" : "votes cast"
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xs font-bold uppercase tracking-wide text-zinc-500",
										children: bn ? `অনলাইনে আছেন (${onlinePeers.length})` : `Online Now (${onlinePeers.length})`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setActiveTab("directory"),
										className: "text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline",
										children: bn ? "তালিকা" : "Directory"
									})]
								}), onlinePeers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-zinc-500",
									children: "No other classmates online right now."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2.5",
									children: onlinePeers.slice(0, 8).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => openProfile(p.id),
											className: "flex items-center gap-2 min-w-0 text-left hover:underline",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
												name: p.full_name,
												src: p.avatar_url,
												size: "xs",
												online: true
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-medium truncate",
												children: p.full_name
											})]
										}), p.id !== currentUser?.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => openDirectMessage(p.id),
											className: "text-[11px] text-violet-600 dark:text-violet-400 hover:underline shrink-0",
											children: "DM"
										})]
									}, p.id))
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md pb-safe",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-5 h-16 items-center",
							children: [mobileTabs.map((item) => {
								const Icon = item.icon;
								const isActive = activeTab === item.id && !mobileMoreOpen;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onMouseEnter: () => prefetchTab(item.id),
									onFocus: () => prefetchTab(item.id),
									onTouchStart: () => prefetchTab(item.id),
									onClick: () => {
										setMobileMoreOpen(false);
										if (item.id === "messages") setDmPeerId(null);
										setActiveTab(item.id);
									},
									className: `relative flex flex-col items-center justify-center min-h-[44px] gap-0.5 transition-colors cursor-pointer ${isActive ? "text-violet-600 dark:text-violet-400" : "text-zinc-500 dark:text-zinc-400"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" }), item.id === "messages" && unreadDmCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute -top-1 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-violet-600 text-[10px] font-mono font-bold text-white flex items-center justify-center",
											children: unreadDmCount > 9 ? "9+" : unreadDmCount
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-medium tracking-tight truncate max-w-full px-1",
										children: item.label
									})]
								}, item.id);
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setMobileMoreOpen((v) => !v),
								"aria-expanded": mobileMoreOpen,
								"aria-label": bn ? "আরও মডিউল দেখুন" : "More modules",
								className: `relative flex flex-col items-center justify-center min-h-[44px] gap-0.5 transition-colors cursor-pointer ${mobileMoreOpen || !mobileTabIds.includes(activeTab) ? "text-violet-600 dark:text-violet-400" : "text-zinc-500 dark:text-zinc-400"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-medium tracking-tight truncate max-w-full px-1",
									children: bn ? "আরও" : "More"
								})]
							})]
						})
					}),
					mobileMoreOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "md:hidden fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end",
						role: "dialog",
						"aria-modal": "true",
						"aria-label": bn ? "সকল মডিউল" : "Explore Modules",
						onClick: () => setMobileMoreOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-h-[78vh] overflow-y-auto rounded-t-3xl border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 pb-8 space-y-5 shadow-2xl",
							onClick: (e) => e.stopPropagation(),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
										children: bn ? "সব মডিউল ও টুলস" : "Explore All Modules"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-500",
										children: focusMode ? bn ? "ফোকাস মোড চালু — ডিস্ট্র্যাকশন লুকানো আছে" : "Focus Mode is active — distractions hidden" : bn ? "একাডেমিক, AI ল্যাব ও কমিউনিটি" : "Academic, AI Labs, Community & Account"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setMobileMoreOpen(false),
										"aria-label": bn ? "বন্ধ করুন" : "Close menu",
										className: "flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
									})]
								}),
								groupedNavSections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500",
										children: section.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-2",
										children: section.items.map((item) => {
											const Icon = item.icon;
											const isActive = activeTab === item.id;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													if (item.id === "profile" && currentUser) setProfileUserId(currentUser.id);
													if (item.id === "messages") setDmPeerId(null);
													setActiveTab(item.id);
													setMobileMoreOpen(false);
												},
												className: `flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-center transition-colors ${isActive ? "border-violet-500 bg-violet-600/10 text-violet-700 dark:text-violet-300 font-semibold" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 text-zinc-700 dark:text-zinc-300"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] leading-tight line-clamp-1",
													children: item.label
												})]
											}, item.id);
										})
									})]
								}, section.group)),
								!isNativeApp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setMobileMoreOpen(false);
										setDownloadAppOpen(true);
									},
									className: "w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "Android অ্যাপ ডাউনলোড (.apk)" : "Download Android App (.apk)" })]
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
				fallback: null,
				children: [
					currentUser && !hasProPass && monetizationSettings.ads_enabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SponsorInterstitialModal, {
						open: interstitialOpen,
						onClose: () => setInterstitialOpen(false),
						onRewardEarned: async () => {
							await activateRewardedProPass(currentUser.id, monetizationSettings.rewarded_pass_hours);
							setInterstitialOpen(false);
						},
						rewardLabelEn: `Unlock ${monetizationSettings.rewarded_pass_hours}h Ad-Free Pro Pass`,
						rewardLabelBn: `${monetizationSettings.rewarded_pass_hours} ঘণ্টার প্রো পাস চালু করুন`,
						settings: monetizationSettings,
						ads: mergedAds,
						appLang,
						preferredAd: interstitialAd,
						isPro: hasProPass
					}),
					currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudyCommandPalette, {
						open: spotlightOpen,
						appLang,
						onClose: () => setSpotlightOpen(false),
						onNavigateTab: (tab) => setActiveTab(tab),
						onOpenLabModel: (module, bioModel) => {
							setLabTarget((prev) => ({
								module,
								bioModel,
								nonce: prev.nonce + 1
							}));
							setActiveTab("lab3d");
						}
					}),
					currentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallOverlayModal, {
						currentUser,
						incomingCall: activeCall ? null : incomingCalls[0] || null,
						activeCall,
						localStream,
						remoteStream,
						callStateLabel,
						callDurationSec,
						micMuted,
						camEnabled,
						callError,
						onAcceptIncoming: (call) => void handleAcceptIncomingCall(call),
						onDeclineIncoming: (call) => void handleDeclineIncomingCall(call),
						onEndCall: () => void handleEndCall(),
						onToggleMic: handleToggleMic,
						onToggleCam: handleToggleCam
					}),
					!isNativeApp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadAppModal, {
						open: downloadAppOpen,
						onClose: () => setDownloadAppOpen(false),
						isBn: bn
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AndroidUpdateModal, {
						isBn: bn,
						manualCheckTick: androidUpdateCheckTick
					})
				]
			})
		]
	});
}
export { isPermanentAdminAccount as S, triggerAcademicBackupDownload as _, registerBiometricCredential as a, Avatar as b, FOCUS_FORMULA_QUERY_KEY as c, findRelatedResources as d, AuthenticatedApp as default, formulaStringToLatex as f, readLastStudyActivity as g, parseAcademicBackupJson as h, isWebAuthnSupported as i, FOCUS_RESOURCE_KIND_KEY as l, navigateToResourceSection as m, checkPlatformBiometricAvailable as n, removeBiometricCredential as o, navigateToFormula as p, getBiometricCredential as r, verifyBiometricCredential as s, AuthenticatedApp_exports as t, findRelatedFormulas as u, HSC_PRACTICAL_PDFS as v, AdminVerifiedBadge as x, HSC_CURATED_PDF_PACKS as y };
