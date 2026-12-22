import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { X as Pin, jt as ImagePlus, mt as Megaphone, nr as require_react, r as X, z as Send } from "./vendor-icons-CWXogtao.js";
import { s as uploadCloudMedia } from "./media-N37ZP69A.js";
import { createPost, subscribeToFeedPosts } from "./store-BKbQSNTh.js";
import { r as AudioPlayer } from "./ReportModal-BPfXNvz4.js";
import { b as Avatar } from "./AuthenticatedApp-G8CYgsgp.js";
import { t as CloudImg } from "./CloudMedia-a7qZpTLE.js";
import { t as PostCard } from "./PostCard-248FfMmS.js";
import { t as VoiceRecorder } from "./VoiceRecorder-Biqmx9yn.js";
import { t as require_jsx_runtime } from "./vendor-react-z6YE1BKX.js";
// src/components/FeedView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function FeedView({ currentUser, onlineUserIds, pinnedNotices, bookmarkedPostIds, onViewProfile, onOpenNotices }) {
	const [posts, setPosts] = (0, import_react.useState)([]);
	const [visibleCount, setVisibleCount] = (0, import_react.useState)(12);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [content, setContent] = (0, import_react.useState)("");
	const [imageUrl, setImageUrl] = (0, import_react.useState)("");
	const [voiceUrl, setVoiceUrl] = (0, import_react.useState)("");
	const [voiceDuration, setVoiceDuration] = (0, import_react.useState)(0);
	const [uploadingPhoto, setUploadingPhoto] = (0, import_react.useState)(false);
	const [posting, setPosting] = (0, import_react.useState)(false);
	const [composerError, setComposerError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setLoading(true);
		setError("");
		const unsub = subscribeToFeedPosts(currentUser.id, null, (list) => {
			setPosts(list);
			setLoading(false);
		}, (err) => {
			setError(err.message || "Failed to load feed.");
			setLoading(false);
		});
		return () => unsub();
	}, [currentUser.id]);
	const handlePhotoUpload = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setUploadingPhoto(true);
		setComposerError("");
		try {
			const res = await uploadCloudMedia(file, "image");
			setImageUrl(res.url);
		} catch (err) {
			setComposerError(err instanceof Error ? err.message : "Photo upload failed.");
		} finally {
			setUploadingPhoto(false);
			e.target.value = "";
		}
	};
	const handleCreatePost = async (e) => {
		e.preventDefault();
		if (!content.trim() && !imageUrl && !voiceUrl) return;
		setPosting(true);
		setComposerError("");
		try {
			await createPost(currentUser, {
				content: content.trim(),
				imageUrl,
				voiceUrl,
				voiceDuration
			});
			setContent("");
			setImageUrl("");
			setVoiceUrl("");
			setVoiceDuration(0);
		} catch (err) {
			setComposerError(err instanceof Error ? err.message : "Could not publish post.");
		} finally {
			setPosting(false);
		}
	};
	const topPinned = pinnedNotices[0];
	const visiblePosts = posts.slice(0, visibleCount);
	const hasMore = visibleCount < posts.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "divide-y divide-zinc-200 dark:divide-zinc-800/80",
		children: [
			topPinned && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onOpenNotices,
				className: "w-full text-left px-4 sm:px-6 py-3.5 bg-violet-50/70 dark:bg-violet-950/20 hover:bg-violet-100/60 dark:hover:bg-violet-950/35 transition-colors flex items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs text-violet-700 dark:text-violet-300 font-medium",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pinned Notice" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: topPinned.category })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate mt-0.5",
							children: topPinned.title
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs font-medium text-violet-600 dark:text-violet-400 whitespace-nowrap shrink-0 mt-1 inline-flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-3.5 w-3.5" }), "View"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
				onSubmit: handleCreatePost,
				className: "p-4 sm:p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						name: currentUser.full_name,
						src: currentUser.avatar_url,
						size: "md"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 min-w-0 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								value: content,
								onChange: (e) => setContent(e.target.value),
								placeholder: `Share a study note, link, or question, ${currentUser.nickname || currentUser.full_name.split(" ")[0]}...`,
								className: "w-full resize-none bg-transparent text-[15px] text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none"
							}),
							imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative inline-block rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudImg, {
									src: imageUrl,
									alt: "Attachment preview",
									className: "max-h-60 object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setImageUrl(""),
									"aria-label": "Remove attached photo",
									className: "absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
								})]
							}),
							voiceUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, {
									src: voiceUrl,
									duration: voiceDuration,
									compact: true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setVoiceUrl("");
										setVoiceDuration(0);
									},
									"aria-label": "Remove voice note",
									className: "mt-1.5 text-xs text-zinc-500 hover:text-red-500",
									children: "Remove voice note"
								})]
							}),
							composerError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-red-600 dark:text-red-400",
								children: composerError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors whitespace-nowrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-4 w-4" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploadingPhoto ? "Uploading..." : "Photo" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "file",
												accept: "image/png,image/jpeg,image/webp,image/gif",
												onChange: handlePhotoUpload,
												disabled: uploadingPhoto,
												className: "sr-only"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceRecorder, {
										onUploaded: ({ url, duration }) => {
											setVoiceUrl(url);
											setVoiceDuration(duration);
										},
										onError: (msg) => setComposerError(msg)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: posting || uploadingPhoto || !content.trim() && !imageUrl && !voiceUrl,
									className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-40 transition-colors whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: posting ? "Posting..." : "Post" })]
								})]
							})
						]
					})]
				})
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-6 space-y-6",
				children: [
					1,
					2,
					3
				].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-800 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3.5 w-36 rounded bg-zinc-200 dark:bg-zinc-800" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" })
						]
					})]
				}, n))
			}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-8 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-red-600 dark:text-red-400",
					children: error
				})
			}) : posts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-10 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-base font-semibold text-zinc-900 dark:text-zinc-100",
					children: "The study feed is quiet"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-zinc-500 dark:text-zinc-400 mt-1",
					children: "Be the first HSC student to share a study note, helpful link, photo, or voice note above."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [visiblePosts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, {
				post,
				currentUser,
				onlineUserIds,
				bookmarked: bookmarkedPostIds.has(post.id),
				onViewProfile,
				onPostDeleted: (id) => setPosts((prev) => prev.filter((p) => p.id !== id)),
				onLikeUpdated: (id, liked, count) => setPosts((prev) => prev.map((p) => p.id === id ? {
					...p,
					liked_by_me: liked,
					likes_count: count
				} : p)),
				onShareUpdated: (id, count) => setPosts((prev) => prev.map((p) => p.id === id ? {
					...p,
					shares_count: count
				} : p)),
				onCommentsCountUpdated: (id, count) => setPosts((prev) => prev.map((p) => p.id === id ? {
					...p,
					comments_count: count
				} : p))
			}, post.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-6 text-center",
				children: hasMore ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setVisibleCount((n) => n + 12),
					className: "rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900",
					children: "Load More Posts"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-400",
					children: "You have reached the start of HSC study threads."
				})
			})] })
		]
	});
}
export { FeedView };
