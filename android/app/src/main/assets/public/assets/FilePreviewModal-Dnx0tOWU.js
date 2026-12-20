import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, Ct as LoaderCircle, Jt as FileText, r as X, rn as Download, tn as ExternalLink } from "./vendor-icons-De2CYVDd.js";
import { i as getFileTypeBadge, n as downloadCloudMedia, r as fetchAuthenticatedFileUrl } from "./media-CJfqAecw.js";
import { t as require_jsx_runtime } from "./vendor-react-kUd8QWqy.js";
// src/components/FilePreviewModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function formatFileSize(bytes) {
	if (!bytes || bytes <= 0) return "";
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / 1048576).toFixed(2)} MB`;
}
var FilePreviewModal = ({ url, name, mimeType = "", size, onClose }) => {
	const [resolvedUrl, setResolvedUrl] = (0, import_react.useState)("");
	const [textContent, setTextContent] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [downloading, setDownloading] = (0, import_react.useState)(false);
	const badge = getFileTypeBadge(mimeType, name);
	const lowerMime = mimeType.toLowerCase();
	const ext = (name.split(".").pop() || "").toLowerCase();
	const isImage = lowerMime.startsWith("image/") || [
		"jpg",
		"jpeg",
		"png",
		"webp"
	].includes(ext);
	const isPdf = lowerMime === "application/pdf" || ext === "pdf";
	const isText = lowerMime === "text/plain" || ext === "txt";
	(0, import_react.useEffect)(() => {
		let active = true;
		let objectUrlToRevoke = "";
		const load = async () => {
			setLoading(true);
			setError(null);
			setTextContent(null);
			try {
				const fetchedUrl = url.startsWith("/api/files/") ? await fetchAuthenticatedFileUrl(url) : url;
				if (!active) {
					if (fetchedUrl.startsWith("blob:")) URL.revokeObjectURL(fetchedUrl);
					return;
				}
				if (fetchedUrl.startsWith("blob:")) objectUrlToRevoke = fetchedUrl;
				setResolvedUrl(fetchedUrl);
				if (isText && fetchedUrl) {
					const rawText = await (await fetch(fetchedUrl)).text();
					if (active) setTextContent(rawText.slice(0, 12e4));
				}
			} catch (err) {
				if (active) setError(err instanceof Error ? err.message : "Could not load protected attachment.");
			} finally {
				if (active) setLoading(false);
			}
		};
		load();
		return () => {
			active = false;
			if (objectUrlToRevoke) URL.revokeObjectURL(objectUrlToRevoke);
		};
	}, [url, isText]);
	(0, import_react.useEffect)(() => {
		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [onClose]);
	const handleDownload = async () => {
		setDownloading(true);
		try {
			await downloadCloudMedia(url, "hsc-attachment", name);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Download failed.");
		} finally {
			setDownloading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 backdrop-blur-xs p-3 sm:p-6",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `File preview: ${name}`,
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/90",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-flex items-center rounded-md bg-indigo-50 dark:bg-indigo-950/70 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shrink-0",
						children: badge
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate",
							children: name
						}), size ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums",
							children: formatFileSize(size)
						}) : null]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleDownload,
						disabled: downloading,
						className: "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer",
						children: [downloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Download" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close preview",
						className: "inline-flex items-center justify-center w-8 h-8 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 shrink-0 cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 min-h-[280px] overflow-auto bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center p-4",
				children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-2 text-zinc-600 dark:text-zinc-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-6 h-6 animate-spin text-indigo-600 dark:text-indigo-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium",
						children: "Verifying access & loading file…"
					})]
				}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md text-center space-y-2 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-red-700 dark:text-red-300",
						children: "Preview unavailable"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-red-600 dark:text-red-400",
						children: error
					})]
				}) : isImage && resolvedUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: resolvedUrl,
					alt: name,
					className: "max-w-full max-h-[74vh] rounded-lg object-contain shadow-sm"
				}) : isPdf && resolvedUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					src: resolvedUrl,
					title: name,
					className: "w-full h-[74vh] rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white"
				}) : isText && textContent !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "w-full max-h-[74vh] overflow-auto rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 text-xs font-mono text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap break-words",
					children: textContent
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center space-y-3 p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-10 h-10 mx-auto text-zinc-400" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-medium text-zinc-700 dark:text-zinc-300",
							children: [
								"Inline browser preview is not supported for this document type (",
								badge,
								")."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleDownload,
							className: "inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Download to View" })]
						})
					]
				})
			})]
		})
	});
};
export { FilePreviewModal as t };
