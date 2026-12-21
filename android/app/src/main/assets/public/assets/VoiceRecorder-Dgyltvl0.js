import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { O as Square, S as Trash2, tr as require_react, ut as Mic, v as Upload } from "./vendor-icons-D8IG7mMx.js";
import { b as formatDuration } from "./store-CslJW0zv.js";
import { s as uploadCloudMedia } from "./media-DaTynSQM.js";
import { t as require_jsx_runtime } from "./vendor-react-a1lueAoP.js";
// src/components/VoiceRecorder.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var MAX_RECORDING_SECONDS = 90;
function VoiceRecorder({ onUploaded, onError, compact = false }) {
	const [recording, setRecording] = (0, import_react.useState)(false);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [elapsed, setElapsed] = (0, import_react.useState)(0);
	const [previewBlob, setPreviewBlob] = (0, import_react.useState)(null);
	const [previewUrl, setPreviewUrl] = (0, import_react.useState)(null);
	const mediaRecorderRef = (0, import_react.useRef)(null);
	const chunksRef = (0, import_react.useRef)([]);
	const timerRef = (0, import_react.useRef)(null);
	const streamRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		return () => {
			if (timerRef.current) clearInterval(timerRef.current);
			if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
			if (previewUrl) URL.revokeObjectURL(previewUrl);
		};
	}, [previewUrl]);
	const stopRecording = () => {
		if (timerRef.current) {
			clearInterval(timerRef.current);
			timerRef.current = null;
		}
		if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") mediaRecorderRef.current.stop();
		setRecording(false);
	};
	const startRecording = async () => {
		if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
			onError?.("Voice recording is not supported in this browser.");
			return;
		}
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			streamRef.current = stream;
			const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "";
			const options = { audioBitsPerSecond: 24e3 };
			if (mimeType) options.mimeType = mimeType;
			const recorder = new MediaRecorder(stream, options);
			mediaRecorderRef.current = recorder;
			chunksRef.current = [];
			setElapsed(0);
			setPreviewBlob(null);
			if (previewUrl) {
				URL.revokeObjectURL(previewUrl);
				setPreviewUrl(null);
			}
			recorder.ondataavailable = (e) => {
				if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
			};
			recorder.onstop = () => {
				const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
				setPreviewBlob(blob);
				setPreviewUrl(URL.createObjectURL(blob));
				stream.getTracks().forEach((t) => t.stop());
				streamRef.current = null;
			};
			recorder.start();
			setRecording(true);
			timerRef.current = setInterval(() => {
				setElapsed((prev) => {
					const next = prev + 1;
					if (next >= MAX_RECORDING_SECONDS) stopRecording();
					return next;
				});
			}, 1e3);
		} catch {
			onError?.("Microphone permission denied. Enable microphone access to record voice notes.");
		}
	};
	const discardRecording = () => {
		if (previewUrl) URL.revokeObjectURL(previewUrl);
		setPreviewBlob(null);
		setPreviewUrl(null);
		setElapsed(0);
	};
	const attachRecording = async () => {
		if (!previewBlob) return;
		setUploading(true);
		try {
			onUploaded({
				url: (await uploadCloudMedia(previewBlob, "audio")).url,
				duration: elapsed
			});
			discardRecording();
		} catch (err) {
			onError?.(err instanceof Error ? err.message : "Failed to upload voice note.");
		} finally {
			setUploading(false);
		}
	};
	if (recording) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "inline-flex items-center gap-2.5 rounded-xl border border-violet-500/40 bg-violet-50 dark:bg-violet-950/30 px-3 py-1.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs font-medium text-violet-700 dark:text-violet-300",
				children: "Recording"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-xs font-semibold tabular-nums text-zinc-900 dark:text-zinc-100",
				children: formatDuration(elapsed)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: stopRecording,
				className: "inline-flex items-center gap-1 rounded-lg bg-violet-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-violet-500 whitespace-nowrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3 w-3 fill-current" }), "Stop"]
			})
		]
	});
	if (previewBlob && previewUrl) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				src: previewUrl,
				controls: true,
				className: "h-8 max-w-[200px]"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400",
				children: formatDuration(elapsed)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: attachRecording,
				disabled: uploading,
				className: "inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-violet-500 disabled:opacity-50 whitespace-nowrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }), uploading ? "Saving..." : "Attach Voice"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: discardRecording,
				disabled: uploading,
				"aria-label": "Discard voice note",
				className: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: startRecording,
		title: "Record voice note",
		className: `inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap shrink-0 ${compact ? "h-10 w-10" : "min-h-[40px] px-3 py-2 text-xs font-medium"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-4 w-4" }), !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Voice Note" })]
	});
}
export { VoiceRecorder as t };
