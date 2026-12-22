import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { r as require_react_dom, t as require_jsx_runtime } from "./vendor-react-z6YE1BKX.js";
import { Kt as Flag, Y as Play, an as Download, kn as Check, l as Volume2, nr as require_react, r as X, rt as Pause } from "./vendor-icons-CWXogtao.js";
import { n as downloadCloudMedia } from "./media-N37ZP69A.js";
import { n as useResolvedMedia, t as CloudImg } from "./CloudMedia-a7qZpTLE.js";
import { b as formatDuration, submitReport } from "./store-BKbQSNTh.js";
import { b as Avatar } from "./AuthenticatedApp-G8CYgsgp.js";
// src/components/AudioPlayer.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function AudioPlayer({ src, duration = 0, compact = false }) {
	const audioRef = (0, import_react.useRef)(null);
	const resolvedSrc = useResolvedMedia(src);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [currentTime, setCurrentTime] = (0, import_react.useState)(0);
	const [totalDuration, setTotalDuration] = (0, import_react.useState)(duration);
	(0, import_react.useEffect)(() => {
		const el = audioRef.current;
		if (!el) return;
		const onTime = () => setCurrentTime(el.currentTime || 0);
		const onMeta = () => {
			if (Number.isFinite(el.duration) && el.duration > 0) setTotalDuration(el.duration);
		};
		const onEnded = () => {
			setPlaying(false);
			setCurrentTime(0);
		};
		el.addEventListener("timeupdate", onTime);
		el.addEventListener("loadedmetadata", onMeta);
		el.addEventListener("ended", onEnded);
		return () => {
			el.removeEventListener("timeupdate", onTime);
			el.removeEventListener("loadedmetadata", onMeta);
			el.removeEventListener("ended", onEnded);
		};
	}, [resolvedSrc]);
	const togglePlay = () => {
		const el = audioRef.current;
		if (!el || !resolvedSrc) return;
		if (playing) {
			el.pause();
			setPlaying(false);
		} else el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
	};
	const progress = totalDuration > 0 ? Math.min(100, currentTime / totalDuration * 100) : 0;
	const handleSeek = (e) => {
		const el = audioRef.current;
		if (!el || totalDuration <= 0) return;
		const nextTime = Number(e.target.value) / 100 * totalDuration;
		el.currentTime = nextTime;
		setCurrentTime(nextTime);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 ${compact ? "px-3 py-2" : "px-3.5 py-2.5"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				ref: audioRef,
				src: resolvedSrc || void 0,
				preload: "metadata"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: togglePlay,
				disabled: !resolvedSrc,
				"aria-label": playing ? "Pause voice note" : "Play voice note",
				className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500",
				children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 translate-x-0.5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 mb-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 font-medium text-zinc-700 dark:text-zinc-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5 text-violet-500" }), resolvedSrc ? "Voice Note" : "Loading voice..."]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono tabular-nums",
						children: formatDuration(playing ? currentTime : totalDuration)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min: 0,
					max: 100,
					value: progress,
					onChange: handleSeek,
					"aria-label": "Voice note playback progress",
					className: "w-full h-1.5 accent-violet-600 cursor-pointer bg-zinc-200 dark:bg-zinc-800 rounded-full"
				})]
			})
		]
	});
}
// src/components/PhotoPreviewModal.tsx
var import_react_dom = require_react_dom();
function PhotoPreviewModal({ src, alt = "Photo preview", caption, authorName, authorAvatar, metaLabel, filenameBase = "hsc-ultimate-photo", onClose }) {
	const [downloading, setDownloading] = (0, import_react.useState)(false);
	const [downloaded, setDownloaded] = (0, import_react.useState)(false);
	const [downloadError, setDownloadError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			window.removeEventListener("keydown", onKeyDown);
			document.body.style.overflow = prevOverflow;
		};
	}, [onClose]);
	const handleDownload = async () => {
		setDownloading(true);
		setDownloadError("");
		try {
			await downloadCloudMedia(src, filenameBase);
			setDownloaded(true);
			window.setTimeout(() => setDownloaded(false), 2500);
		} catch (err) {
			setDownloadError(err instanceof Error ? err.message : "Download failed.");
		} finally {
			setDownloading(false);
		}
	};
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": alt,
		onClick: onClose,
		className: "fixed inset-0 z-50 flex flex-col bg-black/95 text-white backdrop-blur-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onClick: (e) => e.stopPropagation(),
				className: "flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-black/60",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [authorName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						name: authorName,
						src: authorAvatar,
						size: "sm"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold truncate",
							children: authorName || "HSC ULTIMATE OS"
						}), metaLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-zinc-400 truncate",
							children: metaLabel
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleDownload,
						disabled: downloading,
						className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50 transition-colors whitespace-nowrap",
						children: downloaded ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saved" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: downloading ? "Saving..." : "Download" })] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close photo preview",
						className: "flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/15 transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 min-h-0 flex items-center justify-center p-3 sm:p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "relative flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudImg, {
						src,
						alt,
						loading: "eager",
						className: "max-h-[82dvh] max-w-[95vw] w-auto h-auto rounded-lg object-contain shadow-2xl select-none"
					})
				})
			}),
			(caption || downloadError) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onClick: (e) => e.stopPropagation(),
				className: "px-4 py-3 border-t border-white/10 bg-black/60 text-center space-y-1",
				children: [caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs sm:text-sm text-zinc-200 max-w-2xl mx-auto",
					children: caption
				}), downloadError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-red-400",
					children: downloadError
				})]
			})
		]
	}), document.body);
}
// src/components/ReportModal.tsx
var REASONS = [
	"Suspected fake gender or impersonation in Girls/Boys group",
	"Harassment or bullying",
	"Spam or unwanted promotion",
	"Inappropriate or offensive media",
	"Impersonation or fake academic profile",
	"Other rule violation"
];
function ReportModal({ currentUser, targetType, targetId, targetParentId, targetPreview, initialReason, onClose, onSubmitted }) {
	const [reason, setReason] = (0, import_react.useState)(initialReason && REASONS.includes(initialReason) ? initialReason : REASONS[0]);
	const [details, setDetails] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const handleSubmit = async (e) => {
		e.preventDefault();
		setSubmitting(true);
		setError("");
		try {
			await submitReport(currentUser, {
				targetType,
				targetId,
				targetParentId,
				targetPreview,
				reason,
				details
			});
			onSubmitted();
			onClose();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to submit report.");
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-4 w-4 text-violet-600 dark:text-violet-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-semibold text-zinc-950 dark:text-zinc-50",
						children: "Report Content"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close report dialog",
					className: "flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5",
						children: "Reason for reporting"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: reason,
						onChange: (e) => setReason(e.target.value),
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 focus:border-violet-500 focus:outline-none",
						children: REASONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: r,
							children: r
						}, r))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5",
						children: "Additional context (optional)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 3,
						value: details,
						onChange: (e) => setDetails(e.target.value),
						placeholder: "Help Platform Admins review this report...",
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none"
					})] }),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-red-600 dark:text-red-400",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-end gap-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "rounded-xl px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: submitting,
							className: "rounded-xl bg-violet-600 px-4 py-2 text-xs font-medium text-white hover:bg-violet-500 disabled:opacity-50",
							children: submitting ? "Submitting..." : "Submit Report"
						})]
					})
				]
			})]
		})
	});
}
export { PhotoPreviewModal as n, AudioPlayer as r, ReportModal as t };
