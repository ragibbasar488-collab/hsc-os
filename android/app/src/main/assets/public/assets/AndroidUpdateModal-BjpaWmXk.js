const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/esm-CdzZij1b.js","assets/dist-DDUhNgTv.js","assets/preload-helper-BhofnfyO.js"])))=>i.map(i=>d[i]);
import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, G as RefreshCw, I as ShieldAlert, k as Sparkles, r as X, rn as Download, tn as ExternalLink, xn as CircleCheck } from "./vendor-icons-De2CYVDd.js";
import { a as resolveApiUrl, i as isNativeCapacitor, t as getAndroidApkDownloadUrl } from "./runtimeOrigin-CH949Rt2.js";
import { t as require_jsx_runtime } from "./vendor-react-kUd8QWqy.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
// src/components/AndroidUpdateModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var DISMISS_STORAGE_KEY = "hsc_os_dismissed_apk_version_code";
function compareSemver(a, b) {
	const pa = a.replace(/^v/i, "").split(".").map((n) => Number.parseInt(n, 10) || 0);
	const pb = b.replace(/^v/i, "").split(".").map((n) => Number.parseInt(n, 10) || 0);
	const len = Math.max(pa.length, pb.length, 3);
	for (let i = 0; i < len; i++) {
		const va = pa[i] ?? 0;
		const vb = pb[i] ?? 0;
		if (va > vb) return 1;
		if (va < vb) return -1;
	}
	return 0;
}
function formatApkMb(bytes) {
	if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return null;
	return `${(bytes / 1048576).toFixed(1)} MB`;
}
function AndroidUpdateModal({ isBn = false, manualCheckTick = 0, onVisibilityChange }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [installed, setInstalled] = (0, import_react.useState)(null);
	const [release, setRelease] = (0, import_react.useState)(null);
	const [upToDateBanner, setUpToDateBanner] = (0, import_react.useState)(false);
	const setDialogOpen = (0, import_react.useCallback)((next) => {
		setOpen(next);
		onVisibilityChange?.(next);
	}, [onVisibilityChange]);
	const runUpdateCheck = (0, import_react.useCallback)(async (isManual, signal) => {
		if (!isNativeCapacitor()) return;
		try {
			const { App: CapApp } = await __vitePreload(async () => {
				const { App: CapApp } = await import("./esm-CdzZij1b.js");
				return { App: CapApp };
			}, __vite__mapDeps([0,1,2]));
			const info = await CapApp.getInfo();
			const installedVersion = (info.version || "1.0.0").trim();
			const installedCode = Math.max(1, Number.parseInt(String(info.build || "1"), 10) || 1);
			setInstalled({
				versionName: installedVersion,
				versionCode: installedCode
			});
			const resp = await fetch(resolveApiUrl("/api/app/apk-info"), {
				cache: "no-store",
				signal
			});
			if (!resp.ok) return;
			const meta = await resp.json();
			const latestCode = Math.max(1, Number(meta.latestVersionCode || 1));
			const latestName = (meta.latestVersionName || "1.0.0").trim();
			const minCode = Math.max(1, Number(meta.minVersionCode || 1));
			const mustUpdate = Boolean(meta.forceUpdate) || installedCode < minCode;
			if (!(latestCode > installedCode || compareSemver(latestName, installedVersion) > 0) && !mustUpdate) {
				if (isManual) {
					setUpToDateBanner(true);
					window.setTimeout(() => setUpToDateBanner(false), 3800);
				}
				return;
			}
			if (!isManual && !mustUpdate) try {
				if (Number.parseInt(window.localStorage.getItem(DISMISS_STORAGE_KEY) || "0", 10) >= latestCode) return;
			} catch {}
			setRelease(meta);
			setDialogOpen(true);
		} catch {}
	}, [setDialogOpen]);
	(0, import_react.useEffect)(() => {
		if (!isNativeCapacitor()) return;
		const controller = new AbortController();
		const timer = window.setTimeout(() => {
			runUpdateCheck(false, controller.signal);
		}, 1800);
		return () => {
			window.clearTimeout(timer);
			controller.abort();
		};
	}, [runUpdateCheck]);
	(0, import_react.useEffect)(() => {
		if (manualCheckTick <= 0 || !isNativeCapacitor()) return;
		const controller = new AbortController();
		runUpdateCheck(true, controller.signal);
		return () => controller.abort();
	}, [manualCheckTick, runUpdateCheck]);
	const handleDismiss = (0, import_react.useCallback)(() => {
		if (release?.forceUpdate || installed && release?.minVersionCode && installed.versionCode < release.minVersionCode) return;
		if (release?.latestVersionCode) try {
			window.localStorage.setItem(DISMISS_STORAGE_KEY, String(release.latestVersionCode));
		} catch {}
		setDialogOpen(false);
	}, [
		installed,
		release,
		setDialogOpen
	]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onBack = (ev) => {
			if (!(Boolean(release?.forceUpdate) || Boolean(installed && release?.minVersionCode && installed.versionCode < release.minVersionCode))) {
				ev.preventDefault();
				handleDismiss();
			}
		};
		const onKeyDown = (ev) => {
			if (ev.key === "Escape") handleDismiss();
		};
		window.addEventListener("hsc-os-back", onBack);
		window.addEventListener("keydown", onKeyDown);
		return () => {
			window.removeEventListener("hsc-os-back", onBack);
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [
		open,
		release,
		installed,
		handleDismiss
	]);
	if (!isNativeCapacitor()) return null;
	const mandatory = Boolean(release?.forceUpdate) || Boolean(installed && release?.minVersionCode && installed.versionCode < release.minVersionCode);
	const downloadHref = getAndroidApkDownloadUrl();
	const sizeLabel = formatApkMb(release?.apkSizeBytes ?? release?.localSizeBytes);
	const notesText = isBn ? release?.releaseNotesBn || release?.releaseNotes : release?.releaseNotes;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [upToDateBanner && !open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		className: "fixed bottom-20 left-1/2 -translate-x-1/2 z-50 rounded-xl border border-emerald-500/40 bg-zinc-950/95 text-emerald-300 px-4 py-2 text-xs font-semibold shadow-xl flex items-center gap-2 whitespace-nowrap",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? `আপনার অ্যাপটি আপ-টু-ডেট আছে (v${installed?.versionName || "1.0.0"})` : `Your app is up to date (v${installed?.versionName || "1.0.0"})` })]
	}), open && release && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "android-update-modal-title",
		onClick: mandatory ? void 0 : handleDismiss,
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "panel-enter w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-11 w-11 rounded-xl bg-violet-600/15 border border-violet-500/30 flex items-center justify-center shrink-0",
							children: mandatory ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-5 w-5 text-amber-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-5 w-5 text-violet-500" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "android-update-modal-title",
								className: "font-display text-base sm:text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50",
								children: isBn ? "নতুন Android আপডেট পাওয়া গেছে!" : "New App Update Available!"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums mt-0.5",
								children: [
									"v",
									installed?.versionName || "1.0.0",
									" (#",
									installed?.versionCode || 1,
									") →",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-emerald-600 dark:text-emerald-400",
										children: [
											"v",
											release.latestVersionName || "1.0.0",
											" (#",
											release.latestVersionCode || 1,
											")"
										]
									}),
									sizeLabel ? ` · ${sizeLabel}` : ""
								]
							})]
						})]
					}), !mandatory && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleDismiss,
						"aria-label": isBn ? "বন্ধ করুন" : "Close",
						className: "h-8 w-8 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				notesText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-3.5 space-y-1.5 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "এই আপডেটে যা থাকছে:" : "What’s new in this release:" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-zinc-600 dark:text-zinc-300 leading-relaxed whitespace-pre-line",
						children: notesText
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 pt-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: downloadHref,
							target: "_blank",
							rel: "noopener noreferrer",
							download: "hsc-ultimate-os.apk",
							className: "btn-press w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-violet-600/20 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "আপডেট ডাউনলোড ও ইনস্টল (.apk)" : "Download & Install Update (.apk)" })]
						}),
						release.releasePageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: release.releasePageUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-400 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "রিলিজ নোটস দেখুন" : "View Release Notes" })]
						}),
						!mandatory && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleDismiss,
							className: "w-full rounded-xl py-2 text-xs font-medium text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200",
							children: isBn ? "পরে মনে করাবেন" : "Remind Me Later"
						})
					]
				})
			]
		})
	})] });
}
export { AndroidUpdateModal };
