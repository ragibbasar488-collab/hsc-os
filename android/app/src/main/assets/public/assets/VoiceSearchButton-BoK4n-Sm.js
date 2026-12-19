import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, O as Square, dt as MicOff, ut as Mic } from "./vendor-icons-De2CYVDd.js";
import { t as require_jsx_runtime } from "./vendor-react-kUd8QWqy.js";
// src/hooks/useVoiceSearch.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function getSpeechRecognitionCtor() {
	if (typeof window === "undefined") return null;
	const w = window;
	return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}
function cleanVoiceTranscript(raw) {
	return raw.replace(/\s+/g, " ").trim().replace(/[।.!?]+$/g, "").trim();
}
function useVoiceSearch({ appLang = "en", onTranscript, onFinalTranscript }) {
	const bn = appLang === "bn";
	const [isSupported] = (0, import_react.useState)(() => Boolean(getSpeechRecognitionCtor()));
	const [isListening, setIsListening] = (0, import_react.useState)(false);
	const [interimText, setInterimText] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [speechLang, setSpeechLang] = (0, import_react.useState)(appLang === "bn" ? "bn-BD" : "en-US");
	const recognitionRef = (0, import_react.useRef)(null);
	const errorTimerRef = (0, import_react.useRef)(null);
	const onTranscriptRef = (0, import_react.useRef)(onTranscript);
	const onFinalTranscriptRef = (0, import_react.useRef)(onFinalTranscript);
	const bnRef = (0, import_react.useRef)(bn);
	(0, import_react.useEffect)(() => {
		onTranscriptRef.current = onTranscript;
	}, [onTranscript]);
	(0, import_react.useEffect)(() => {
		onFinalTranscriptRef.current = onFinalTranscript;
	}, [onFinalTranscript]);
	(0, import_react.useEffect)(() => {
		bnRef.current = bn;
	}, [bn]);
	(0, import_react.useEffect)(() => {
		setSpeechLang(appLang === "bn" ? "bn-BD" : "en-US");
	}, [appLang]);
	const scheduleErrorClear = (0, import_react.useCallback)(() => {
		if (errorTimerRef.current !== null) window.clearTimeout(errorTimerRef.current);
		errorTimerRef.current = window.setTimeout(() => {
			setError("");
			errorTimerRef.current = null;
		}, 3600);
	}, []);
	const clearError = (0, import_react.useCallback)(() => {
		if (errorTimerRef.current !== null) {
			window.clearTimeout(errorTimerRef.current);
			errorTimerRef.current = null;
		}
		setError("");
	}, []);
	const showGentleError = (0, import_react.useCallback)((msg) => {
		setError(msg);
		scheduleErrorClear();
	}, [scheduleErrorClear]);
	const stop = (0, import_react.useCallback)(() => {
		const rec = recognitionRef.current;
		if (rec) try {
			rec.stop();
		} catch {}
		setIsListening(false);
	}, []);
	const abortQuietly = (0, import_react.useCallback)(() => {
		const rec = recognitionRef.current;
		if (rec) {
			rec.onstart = null;
			rec.onresult = null;
			rec.onerror = null;
			rec.onend = null;
			try {
				rec.abort();
			} catch {}
			recognitionRef.current = null;
		}
		setIsListening(false);
		setInterimText("");
	}, []);
	(0, import_react.useEffect)(() => {
		return () => {
			if (errorTimerRef.current !== null) window.clearTimeout(errorTimerRef.current);
			abortQuietly();
		};
	}, [abortQuietly]);
	const start = (0, import_react.useCallback)(() => {
		clearError();
		const Ctor = getSpeechRecognitionCtor();
		if (!Ctor) {
			showGentleError(bnRef.current ? "এই ব্রাউজারে ভয়েস সার্চ সাপোর্ট করে না।" : "Voice search is not supported in this browser.");
			return;
		}
		abortQuietly();
		try {
			const recognition = new Ctor();
			recognition.lang = speechLang;
			recognition.continuous = false;
			recognition.interimResults = true;
			recognition.maxAlternatives = 1;
			recognition.onstart = () => {
				setIsListening(true);
				setInterimText("");
			};
			recognition.onresult = (event) => {
				let finalChunk = "";
				let interimChunk = "";
				for (let i = 0; i < event.results.length; i++) {
					const result = event.results[i];
					const text = result?.[0]?.transcript || "";
					if (result.isFinal) finalChunk += `${text} `;
					else interimChunk += `${text} `;
				}
				const combined = cleanVoiceTranscript(`${finalChunk} ${interimChunk}`);
				const cleanedFinal = cleanVoiceTranscript(finalChunk);
				setInterimText(combined);
				if (combined) onTranscriptRef.current(combined, Boolean(cleanedFinal && !interimChunk.trim()));
				if (cleanedFinal && !interimChunk.trim()) onFinalTranscriptRef.current?.(cleanedFinal);
			};
			recognition.onerror = (event) => {
				const code = event.error || "";
				setIsListening(false);
				setInterimText("");
				if (code === "aborted") return;
				const isBnNow = bnRef.current;
				if (code === "not-allowed" || code === "service-not-allowed") showGentleError(isBnNow ? "মাইক্রোফোনের অনুমতি দিন, তারপর আবার চেষ্টা করুন।" : "Allow microphone permission and try again.");
				else if (code === "no-speech") showGentleError(isBnNow ? "কোনো কথা শোনা যায়নি — আবার মাইকে ট্যাপ করুন।" : "No speech detected — tap the mic to try again.");
				else if (code === "audio-capture") showGentleError(isBnNow ? "মাইক্রোফোন পাওয়া যায়নি।" : "No microphone was found on this device.");
				else if (code === "network") showGentleError(isBnNow ? "ইন্টারনেট সংযোগ ছাড়া ভয়েস সার্চ কাজ করছে না।" : "Voice search needs an active internet connection.");
				else showGentleError(isBnNow ? "ভয়েস ইনপুট চালু করা যায়নি। টাইপ করে খুঁজুন।" : "Could not start voice input. You can keep typing.");
			};
			recognition.onend = () => {
				if (recognitionRef.current === recognition) recognitionRef.current = null;
				setIsListening(false);
				setInterimText("");
			};
			recognitionRef.current = recognition;
			recognition.start();
		} catch {
			recognitionRef.current = null;
			setIsListening(false);
			showGentleError(bnRef.current ? "ভয়েস সার্চ শুরু করা যায়নি।" : "Could not start voice search right now.");
		}
	}, [
		abortQuietly,
		clearError,
		showGentleError,
		speechLang
	]);
	const toggle = (0, import_react.useCallback)(() => {
		if (isListening) stop();
		else start();
	}, [
		isListening,
		start,
		stop
	]);
	return {
		isSupported,
		isListening,
		interimText,
		error,
		speechLang,
		setSpeechLang,
		toggleSpeechLang: (0, import_react.useCallback)(() => {
			setSpeechLang((prev) => prev === "bn-BD" ? "en-US" : "bn-BD");
		}, []),
		start,
		stop,
		toggle,
		clearError
	};
}
// src/components/VoiceSearchButton.tsx
var import_jsx_runtime = require_jsx_runtime();
function VoiceSearchButton({ appLang = "en", onTranscript, onFinalTranscript, size = "sm", showLangChip = false, className = "" }) {
	const bn = appLang === "bn";
	const voice = useVoiceSearch({
		appLang,
		onTranscript,
		onFinalTranscript
	});
	if (!voice.isSupported) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		title: bn ? "এই ব্রাউজারে ভয়েস সার্চ সাপোর্ট করে না" : "Voice search is unavailable in this browser",
		className: `inline-flex items-center justify-center rounded-lg text-zinc-300 dark:text-zinc-600 cursor-not-allowed ${size === "md" ? "h-8 w-8" : "h-7 w-7"} ${className}`,
		"aria-label": bn ? "ভয়েস সার্চ সাপোর্ট করে না" : "Voice search unavailable",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "h-3.5 w-3.5" })
	});
	const label = voice.isListening ? bn ? "ভয়েস সার্চ বন্ধ করুন" : "Stop voice search" : bn ? `ভয়েস সার্চ (${voice.speechLang === "bn-BD" ? "বাংলা" : "EN"})` : `Voice search (${voice.speechLang === "bn-BD" ? "BN" : "EN"})`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative inline-flex items-center gap-1 ${className}`,
		children: [
			showLangChip && !voice.isListening && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: voice.toggleSpeechLang,
				title: bn ? "ভয়েস ভাষা পরিবর্তন করুন (বাংলা / English)" : "Switch voice recognition language (EN / BN)",
				className: "rounded-md px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-zinc-500 hover:bg-zinc-200/80 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer",
				children: voice.speechLang === "bn-BD" ? "BN" : "EN"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: voice.toggle,
				"aria-label": label,
				"aria-pressed": voice.isListening,
				title: label,
				className: `relative inline-flex items-center justify-center rounded-lg transition-all cursor-pointer ${size === "md" ? "h-8 w-8" : "h-7 w-7"} ${voice.isListening ? "bg-rose-500 text-white shadow-sm shadow-rose-500/40" : "text-zinc-500 hover:text-violet-600 dark:hover:text-violet-300 hover:bg-violet-500/10"}`,
				children: [voice.isListening && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "absolute inset-0 rounded-lg bg-rose-500/50 animate-ping"
				}), voice.isListening ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "relative h-3 w-3 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "relative h-3.5 w-3.5" })]
			}),
			(voice.isListening || voice.error) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				"aria-live": "polite",
				className: `pointer-events-none absolute right-0 top-full z-40 mt-1.5 w-max max-w-[230px] rounded-xl border px-2.5 py-1.5 text-[11px] font-medium shadow-lg backdrop-blur-sm ${voice.error ? "border-amber-300/80 dark:border-amber-700/70 bg-amber-50/95 dark:bg-amber-950/95 text-amber-900 dark:text-amber-100" : "border-rose-300/70 dark:border-rose-800/70 bg-white/95 dark:bg-zinc-950/95 text-zinc-800 dark:text-zinc-100"}`,
				children: voice.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: voice.error }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: voice.interimText ? `“${voice.interimText}”` : bn ? `শুনছি (${voice.speechLang === "bn-BD" ? "বাংলা" : "EN"})...` : `Listening (${voice.speechLang === "bn-BD" ? "BN" : "EN"})...`
					})]
				})
			})
		]
	});
}
export { VoiceSearchButton as t };
