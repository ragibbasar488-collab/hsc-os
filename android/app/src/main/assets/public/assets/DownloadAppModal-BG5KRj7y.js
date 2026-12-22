import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { A as Smartphone, Cn as CircleCheck, F as ShieldCheck, an as Download, nr as require_react, r as X } from "./vendor-icons-CWXogtao.js";
import { t as usePWAInstall } from "./usePWAInstall-CCH7xyzv.js";
import { a as resolveApiUrl, i as isNativeCapacitor, t as getAndroidApkDownloadUrl } from "./runtimeOrigin-CH949Rt2.js";
import { t as require_jsx_runtime } from "./vendor-react-z6YE1BKX.js";
// src/components/DownloadAppModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function formatMb(bytes) {
	if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return null;
	return `${(bytes / 1048576).toFixed(1)} MB`;
}
function DownloadAppModal({ open, onClose, isBn = false }) {
	const { canInstall, isIOS, isInstalled, promptInstall } = usePWAInstall();
	const [apkInfo, setApkInfo] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!open || isNativeCapacitor()) return;
		let active = true;
		const controller = new AbortController();
		fetch(resolveApiUrl("/api/app/apk-info"), { signal: controller.signal }).then((res) => res.ok ? res.json() : null).then((data) => {
			if (active && data) setApkInfo(data);
		}).catch(() => {});
		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => {
			active = false;
			controller.abort();
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [open, onClose]);
	if (!open || isNativeCapacitor()) return null;
	const downloadHref = getAndroidApkDownloadUrl();
	const sizeLabel = formatMb(apkInfo?.localSizeBytes);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "download-app-modal-title",
		onClick: onClose,
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/hsc-logo.svg",
							alt: "HSC Ultimate OS",
							width: 44,
							height: 44,
							className: "h-11 w-11 rounded-xl border border-zinc-200 dark:border-zinc-800 shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "download-app-modal-title",
								className: "font-display text-base sm:text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50",
								children: isBn ? "HSC Ultimate OS অ্যাপ ডাউনলোড" : "Download HSC Ultimate OS"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-zinc-600 dark:text-zinc-400",
								children: [isBn ? "অ্যান্ড্রয়েড অ্যাপ (.apk) — সরাসরি এই ওয়েবসাইট থেকে" : "Android App (.apk) · Direct download", sizeLabel ? ` · ${sizeLabel}` : ""]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": isBn ? "বন্ধ করুন" : "Close",
						className: "h-8 w-8 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: downloadHref,
						download: "hsc-ultimate-os.apk",
						className: "btn-press w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-violet-600/20 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "Android APK ডাউনলোড করুন" : "Download Android APK (.apk)" })]
					}), canInstall && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void promptInstall(),
						className: "btn-press w-full inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-100 hover:border-violet-500 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "ব্রাউজার অ্যাপ হিসেবে ইনস্টল করুন" : "Install Fast Web App (PWA)" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-3.5 space-y-2 text-xs text-zinc-700 dark:text-zinc-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-semibold text-zinc-950 dark:text-zinc-50 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-emerald-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "সহজ ৩ ধাপে Android ফোনে ইনস্টল:" : "How to install on Android (3 quick steps):" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "space-y-1.5 pl-4 list-decimal text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: isBn ? "উপরের \"Android APK ডাউনলোড করুন\" বাটনে ট্যাপ করে hsc-ultimate-os.apk ফাইলটি নামান।" : "Tap \"Download Android APK (.apk)\" above to save hsc-ultimate-os.apk." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: isBn ? "ডাউনলোড শেষ হলে ফাইলে ট্যাপ করুন এবং চাইলে \"Allow from this source\" চালু করে দিন।" : "Open the downloaded file and allow \"Install from this source\" if Android prompts once." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: isBn ? "Install-এ ট্যাপ করুন — অ্যাপ ওপেন করে সরাসরি পড়াশোনা শুরু করুন।" : "Tap Install and launch HSC Ultimate OS straight from your home screen." })
						]
					})]
				}),
				isIOS && !isInstalled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] text-zinc-600 dark:text-zinc-400 flex items-start gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-violet-500 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBn ? "iPhone বা iPad ব্যবহার করলে Safari-তে Share বাটন চাপুন এবং \"Add to Home Screen\" সিলেক্ট করুন।" : "On iPhone or iPad, tap Share in Safari and select \"Add to Home Screen\" to install the app." })]
				})
			]
		})
	});
}
export { DownloadAppModal };
