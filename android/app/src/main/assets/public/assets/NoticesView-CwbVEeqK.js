import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, J as Plus, S as Trash2, X as Pin, Z as PinOff, jt as ImagePlus, mt as Megaphone, r as X } from "./vendor-icons-De2CYVDd.js";
import { S as formatRelativeTime, createNotice, deleteNotice, subscribeToNotices, toggleNoticePin } from "./store-DV9NYwFW.js";
import { s as uploadCloudMedia } from "./media-BBloaUh1.js";
import { t as CloudImg } from "./CloudMedia-BO1fDw8i.js";
import { t as LinkifiedText } from "./LinkifiedText-X9M0-EXb.js";
import { t as require_jsx_runtime } from "./vendor-react-kUd8QWqy.js";
// src/components/NoticesView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"All",
	"Academic Update",
	"Exam & Routine",
	"Study Resources",
	"General Notice"
];
function NoticesView({ currentUser }) {
	const [allNotices, setAllNotices] = (0, import_react.useState)([]);
	const [category, setCategory] = (0, import_react.useState)("All");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [showComposer, setShowComposer] = (0, import_react.useState)(false);
	const [title, setTitle] = (0, import_react.useState)("");
	const [content, setContent] = (0, import_react.useState)("");
	const [newCategory, setNewCategory] = (0, import_react.useState)("Academic Update");
	const [pinned, setPinned] = (0, import_react.useState)(false);
	const [imageUrl, setImageUrl] = (0, import_react.useState)("");
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setLoading(true);
		const unsub = subscribeToNotices((list) => {
			setAllNotices(list);
			setLoading(false);
		}, (err) => {
			setError(err.message || "Failed to load official notices.");
			setLoading(false);
		});
		return () => unsub();
	}, []);
	const notices = category === "All" ? allNotices : allNotices.filter((n) => n.category === category);
	const handleImageUpload = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setUploading(true);
		try {
			const res = await uploadCloudMedia(file, "image");
			setImageUrl(res.url);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Upload failed.");
		} finally {
			setUploading(false);
		}
	};
	const handlePublish = async (e) => {
		e.preventDefault();
		if (!title.trim() || !content.trim()) return;
		setSaving(true);
		setError("");
		try {
			await createNotice(currentUser, {
				title: title.trim(),
				content: content.trim(),
				category: newCategory,
				pinned,
				imageUrl
			});
			setTitle("");
			setContent("");
			setPinned(false);
			setImageUrl("");
			setShowComposer(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to publish notice.");
		} finally {
			setSaving(false);
		}
	};
	const handleTogglePin = async (notice) => {
		try {
			await toggleNoticePin(notice.id, !notice.pinned);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to update notice.");
		}
	};
	const handleDelete = async (noticeId) => {
		try {
			await deleteNotice(noticeId);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to delete notice.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 sm:p-6 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-bold tracking-tight",
					children: "Academic Announcements"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
					children: "Board exam routines, curriculum circulars, study resource updates, and platform announcements."
				})] }), currentUser.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setShowComposer((v) => !v),
					className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors whitespace-nowrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showComposer ? "Close Form" : "Publish Notice" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-1.5 overflow-x-auto pb-1",
				children: CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setCategory(cat),
					className: `rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${category === cat ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"}`,
					children: cat
				}, cat))
			}),
			currentUser.role === "admin" && showComposer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handlePublish,
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
								children: "Notice Title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: title,
								onChange: (e) => setTitle(e.target.value),
								placeholder: "e.g. HSC Physics Model Test Routine Updated",
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
							children: "Category"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: newCategory,
							onChange: (e) => setNewCategory(e.target.value),
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none",
							children: CATEGORIES.filter((c) => c !== "All").map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: cat,
								children: cat
							}, cat))
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1",
						children: "Details"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 4,
						required: true,
						value: content,
						onChange: (e) => setContent(e.target.value),
						placeholder: "Write clear instructions, timings, or venue details...",
						className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
					})] }),
					imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative inline-block rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudImg, {
							src: imageUrl,
							alt: "Notice banner",
							className: "max-h-40 object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setImageUrl(""),
							className: "absolute top-1.5 right-1.5 h-7 w-7 rounded-full bg-black/70 text-white flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-medium hover:border-violet-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-4 w-4 text-violet-500" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploading ? "Uploading..." : "Attach Image" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*",
										onChange: handleImageUpload,
										className: "sr-only"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex items-center gap-2 text-xs font-medium cursor-pointer select-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: pinned,
									onChange: (e) => setPinned(e.target.checked),
									className: "h-4 w-4 rounded accent-violet-600"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pin to top of Feed & Notices" })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: saving || uploading,
							className: "rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
							children: saving ? "Publishing..." : "Publish Official Notice"
						})]
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-red-600 dark:text-red-400",
				children: error
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-zinc-500 py-8 text-center",
				children: "Loading announcements..."
			}) : notices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-zinc-200 dark:border-zinc-800 p-10 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-6 w-6 text-zinc-400 mx-auto mb-2" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: "No notices in this category yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 mt-1",
						children: "Academic updates and platform announcements will appear here."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: notices.map((notice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: `rounded-2xl border p-5 transition-colors ${notice.pinned ? "border-violet-500/40 bg-violet-50/40 dark:bg-violet-950/15" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-1.5",
									children: [
										notice.pinned && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 font-semibold text-violet-600 dark:text-violet-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "h-3.5 w-3.5" }), "Pinned"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-zinc-700 dark:text-zinc-300",
											children: notice.category
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["By ", notice.author_name] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
											className: "tabular-nums",
											children: formatRelativeTime(notice.created_at)
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-bold text-zinc-950 dark:text-zinc-50",
									children: notice.title
								})]
							}), currentUser.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleTogglePin(notice),
									title: notice.pinned ? "Unpin notice" : "Pin notice",
									className: "flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-violet-600",
									children: notice.pinned ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleDelete(notice.id),
									title: "Delete notice",
									className: "flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-red-500",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap break-words",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkifiedText, { text: notice.content })
						}),
						notice.image_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudImg, {
								src: notice.image_url,
								alt: notice.title,
								className: "max-h-80 w-full object-cover"
							})
						})
					]
				}, notice.id))
			})
		]
	});
}
export { NoticesView };
