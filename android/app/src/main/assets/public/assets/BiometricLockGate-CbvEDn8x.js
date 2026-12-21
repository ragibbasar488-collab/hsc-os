import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { F as ShieldCheck, Kt as Fingerprint, bt as Lock, er as require_react } from "./vendor-icons-C6qVTjxy.js";
import { s as verifyBiometricCredential } from "./AuthenticatedApp-Di2xbwlM.js";
import { t as require_jsx_runtime } from "./vendor-react-Z2ZykQbU.js";
// src/components/BiometricLockGate.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function BiometricLockGate({ userId, studentName, areaLabelEn, areaLabelBn, appLang, onUnlocked, onReturnToStudy }) {
	const bn = appLang === "bn";
	const [verifying, setVerifying] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const handleVerify = async () => {
		setVerifying(true);
		setError("");
		try {
			await verifyBiometricCredential(userId, appLang);
			onUnlocked();
		} catch (err) {
			setError(err instanceof Error ? err.message : bn ? "বায়োমেট্রিক যাচাই ব্যর্থ হয়েছে।" : "Biometric verification failed.");
		} finally {
			setVerifying(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "p-6 sm:p-10 min-h-[420px] flex items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/60 p-6 sm:p-7 space-y-5 text-center shadow-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600/15 text-violet-600 dark:text-violet-400 border border-violet-500/25",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { className: "h-7 w-7" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "বায়োমেট্রিক সুরক্ষা চালু" : "Biometric Security Lock" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold text-zinc-950 dark:text-zinc-50",
							children: bn ? `${areaLabelBn} আনলক করুন` : `Unlock ${areaLabelEn}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed",
							children: bn ? `${studentName}, আপনার প্রোফাইল ও মেসেজ সুরক্ষিত রাখতে ডিভাইসের ফিঙ্গারপ্রিন্ট / ফেস আইডি দিয়ে যাচাই করুন।` : `${studentName}, verify with your device fingerprint, Face ID, or passkey to access private profile & messages.`
						})
					]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300 text-left",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: verifying,
						onClick: () => void handleVerify(),
						className: "w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-4 py-2.5 text-xs font-semibold text-white transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), verifying ? bn ? "বায়োমেট্রিক যাচাই চলছে..." : "Verifying Biometrics..." : bn ? "ফিঙ্গারপ্রিন্ট / বায়োমেট্রিক দিয়ে খুলুন" : "Unlock with Fingerprint / Biometrics"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onReturnToStudy,
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors",
						children: bn ? "একাডেমিক হাবে ফিরে যান" : "Return to Academic Hub"
					})]
				})
			]
		})
	});
}
export { BiometricLockGate };
