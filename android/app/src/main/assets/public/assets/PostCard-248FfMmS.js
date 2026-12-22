import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { Kt as Flag, L as Share2, Pt as Heart, Rn as Bookmark, S as Trash2, an as Download, gt as Maximize2, kn as Check, nr as require_react, pt as MessageCircle, z as Send } from "./vendor-icons-CWXogtao.js";
import { S as formatRelativeTime, addPostComment, deletePost, deletePostComment, fetchPostComments, incrementPostShare, togglePostBookmark, togglePostLike } from "./store-BKbQSNTh.js";
import { n as downloadCloudMedia } from "./media-N37ZP69A.js";
import { r as getPublicOrigin } from "./runtimeOrigin-CH949Rt2.js";
import { b as Avatar, x as AdminVerifiedBadge } from "./AuthenticatedApp-G8CYgsgp.js";
import { n as PhotoPreviewModal, r as AudioPlayer, t as ReportModal } from "./ReportModal-BPfXNvz4.js";
import { t as CloudImg } from "./CloudMedia-a7qZpTLE.js";
import { t as LinkifiedText } from "./LinkifiedText-bck5hFpV.js";
import { t as require_jsx_runtime } from "./vendor-react-z6YE1BKX.js";
// src/components/PostCard.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PostCard = (0, import_react.memo)(function PostCard({ post, currentUser, onlineUserIds, bookmarked = false, onViewProfile, onPostDeleted, onLikeUpdated, onShareUpdated, onCommentsCountUpdated }) {
	const [commentsOpen, setCommentsOpen] = (0, import_react.useState)(false);
	const [comments, setComments] = (0, import_react.useState)([]);
	const [loadingComments, setLoadingComments] = (0, import_react.useState)(false);
	const [commentText, setCommentText] = (0, import_react.useState)("");
	const [sendingComment, setSendingComment] = (0, import_react.useState)(false);
	const [copiedShare, setCopiedShare] = (0, import_react.useState)(false);
	const [previewOpen, setPreviewOpen] = (0, import_react.useState)(false);
	const [downloadingPhoto, setDownloadingPhoto] = (0, import_react.useState)(false);
	const [downloadedPhoto, setDownloadedPhoto] = (0, import_react.useState)(false);
	const [reportTarget, setReportTarget] = (0, import_react.useState)(null);
	const [reportBanner, setReportBanner] = (0, import_react.useState)("");
	const [actionError, setActionError] = (0, import_react.useState)("");
	const [togglingBookmark, setTogglingBookmark] = (0, import_react.useState)(false);
	const canDeletePost = post.user_id === currentUser.id || currentUser.role === "admin";
	const isOnline = onlineUserIds.includes(post.user_id);
	const handleQuickDownload = async (e) => {
		e.stopPropagation();
		if (!post.image_url || downloadingPhoto) return;
		setDownloadingPhoto(true);
		setActionError("");
		try {
			await downloadCloudMedia(post.image_url, `hsc-ultimate-${post.author_name}-${post.id.slice(-6)}`);
			setDownloadedPhoto(true);
			window.setTimeout(() => setDownloadedPhoto(false), 2200);
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Failed to save photo.");
		} finally {
			setDownloadingPhoto(false);
		}
	};
	const toggleComments = async () => {
		const next = !commentsOpen;
		setCommentsOpen(next);
		if (next) {
			setLoadingComments(true);
			try {
				const list = await fetchPostComments(post.id);
				setComments(list);
			} catch (err) {
				setActionError(err instanceof Error ? err.message : "Could not load comments.");
			} finally {
				setLoadingComments(false);
			}
		}
	};
	const handleLike = async () => {
		try {
			const res = await togglePostLike(post.id, currentUser.id);
			onLikeUpdated(post.id, res.liked, res.likes_count);
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Failed to update like.");
		}
	};
	const handleToggleBookmark = async () => {
		if (togglingBookmark) return;
		setTogglingBookmark(true);
		setActionError("");
		try {
			await togglePostBookmark(currentUser.id, post);
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Failed to update bookmark.");
		} finally {
			setTogglingBookmark(false);
		}
	};
	const handleShare = async () => {
		try {
			const shareUrl = `${getPublicOrigin()}/?post=${post.id}`;
			if (navigator.share) await navigator.share({
				title: `${post.author_name} on HSC ULTIMATE OS`,
				text: post.content || "Check out this HSC ULTIMATE OS study post",
				url: shareUrl
			}).catch(() => {});
			else if (navigator.clipboard) await navigator.clipboard.writeText(shareUrl);
			setCopiedShare(true);
			setTimeout(() => setCopiedShare(false), 2e3);
			const nextCount = await incrementPostShare(post.id);
			onShareUpdated(post.id, nextCount);
		} catch {}
	};
	const handleDeletePost = async () => {
		try {
			await deletePost(post.id);
			onPostDeleted(post.id);
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Could not delete post.");
		}
	};
	const handleAddComment = async (e) => {
		e.preventDefault();
		if (!commentText.trim()) return;
		setSendingComment(true);
		setActionError("");
		try {
			const res = await addPostComment(post.id, currentUser, commentText.trim());
			setComments((prev) => prev.some((c) => c.id === res.comment.id) ? prev : [...prev, res.comment]);
			setCommentText("");
			onCommentsCountUpdated(post.id, res.comments_count);
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Failed to post comment.");
		} finally {
			setSendingComment(false);
		}
	};
	const handleDeleteComment = async (commentId) => {
		try {
			const nextCount = await deletePostComment(post.id, commentId);
			setComments((prev) => prev.filter((c) => c.id !== commentId));
			onCommentsCountUpdated(post.id, nextCount);
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Failed to delete comment.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "border-b border-zinc-200 dark:border-zinc-800/80 py-5 px-4 sm:px-6 transition-colors",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						name: post.author_name,
						src: post.author_avatar,
						size: "md",
						online: isOnline,
						onClick: () => onViewProfile(post.user_id)
					}), commentsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-[1.5px] flex-1 bg-zinc-200 dark:bg-zinc-800 mt-2.5 rounded-full" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-x-2 gap-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => onViewProfile(post.user_id),
											className: "font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 hover:underline truncate",
											children: post.author_name
										}),
										post.author_role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminVerifiedBadge, { variant: "compact" }),
										post.author_nickname && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-zinc-500 dark:text-zinc-400 truncate",
											children: ["@", post.author_nickname]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: post.author_section || "HSC Student" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
											className: "tabular-nums",
											children: formatRelativeTime(post.created_at)
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 shrink-0",
								children: [canDeletePost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleDeletePost,
									title: "Delete post",
									"aria-label": "Delete post",
									className: "flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-red-500 transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setReportTarget({
										type: "post",
										id: post.id,
										preview: post.content || "[Media post]"
									}),
									title: "Report post",
									"aria-label": "Report post",
									className: "flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-violet-500 transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-4 w-4" })
								})]
							})]
						}),
						post.content && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2.5 text-[15px] leading-relaxed text-zinc-900 dark:text-zinc-100 whitespace-pre-wrap break-words",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkifiedText, { text: post.content })
						}),
						post.image_url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "group relative mt-3 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPreviewOpen(true),
								"aria-label": "View post photo full screen",
								className: "block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudImg, {
									src: post.image_url,
									alt: `Post media by ${post.author_name}`,
									className: "max-h-[460px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute bottom-2.5 right-2.5 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleQuickDownload,
									disabled: downloadingPhoto,
									title: "Download photo to device",
									"aria-label": "Download photo to device",
									className: "inline-flex h-8 items-center gap-1 rounded-lg bg-black/70 px-2.5 text-[11px] font-medium text-white backdrop-blur-sm hover:bg-black/90 transition-colors",
									children: downloadedPhoto ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saved" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: downloadingPhoto ? "Saving..." : "Save" })] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPreviewOpen(true),
									title: "Full screen preview",
									"aria-label": "Full screen preview",
									className: "flex h-8 w-8 items-center justify-center rounded-lg bg-black/70 text-white backdrop-blur-sm hover:bg-black/90 transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "h-3.5 w-3.5" })
								})]
							})]
						}),
						post.voice_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioPlayer, {
								src: post.voice_url,
								duration: post.voice_duration
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex items-center gap-1 -ml-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleLike,
									className: `inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors ${post.liked_by_me ? "text-violet-600 dark:text-violet-400" : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `h-4 w-4 ${post.liked_by_me ? "fill-current" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono tabular-nums",
										children: post.likes_count
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: toggleComments,
									className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono tabular-nums",
										children: post.comments_count
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleShare,
									className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors",
									children: copiedShare ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-violet-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-violet-600 dark:text-violet-400",
										children: "Copied"
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono tabular-nums",
										children: post.shares_count
									})] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleToggleBookmark,
									disabled: togglingBookmark,
									title: bookmarked ? "Remove bookmark" : "Save to bookmarks",
									"aria-label": bookmarked ? "Remove bookmark" : "Save post to bookmarks",
									"aria-pressed": bookmarked,
									className: `ml-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-50 ${bookmarked ? "text-violet-600 dark:text-violet-400 bg-violet-500/10" : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: `h-4 w-4 ${bookmarked ? "fill-current" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: bookmarked ? "Saved" : "Save"
									})]
								})
							]
						}),
						reportBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-violet-600 dark:text-violet-400",
							children: reportBanner
						}),
						actionError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-red-600 dark:text-red-400",
							children: actionError
						}),
						commentsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 space-y-3 pt-3 border-t border-zinc-100 dark:border-zinc-900",
							children: [loadingComments ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-500",
								children: "Loading replies..."
							}) : comments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-500",
								children: "No replies yet. Start the thread below."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: comments.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
										name: c.author_name,
										src: c.author_avatar,
										size: "xs",
										onClick: () => onViewProfile(c.user_id)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-1.5 text-xs",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => onViewProfile(c.user_id),
														className: "font-semibold text-zinc-900 dark:text-zinc-100 hover:underline",
														children: c.author_name
													}),
													c.author_role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminVerifiedBadge, { variant: "compact" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-zinc-400",
														children: "·"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-zinc-500 tabular-nums",
														children: formatRelativeTime(c.created_at)
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1",
												children: [(c.user_id === currentUser.id || currentUser.role === "admin") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => handleDeleteComment(c.id),
													"aria-label": "Delete reply",
													className: "p-1 text-zinc-400 hover:text-red-500",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setReportTarget({
														type: "comment",
														id: c.id,
														parentId: post.id,
														preview: c.content
													}),
													"aria-label": "Report reply",
													className: "p-1 text-zinc-400 hover:text-violet-500",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-3.5 w-3.5" })
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-zinc-800 dark:text-zinc-200 mt-0.5 break-words",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkifiedText, { text: c.content })
										})]
									})]
								}, c.id))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleAddComment,
								className: "flex items-center gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: commentText,
									onChange: (e) => setCommentText(e.target.value),
									placeholder: "Reply to thread...",
									className: "flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: sendingComment || !commentText.trim(),
									"aria-label": "Post reply",
									className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-40 transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" })
								})]
							})]
						})
					]
				})]
			}),
			previewOpen && post.image_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoPreviewModal, {
				src: post.image_url,
				alt: `Post photo by ${post.author_name}`,
				caption: post.content,
				authorName: post.author_name,
				authorAvatar: post.author_avatar,
				metaLabel: `${post.author_section || "HSC Student"} · ${formatRelativeTime(post.created_at)}`,
				filenameBase: `hsc-ultimate-${post.author_name}-${post.id.slice(-6)}`,
				onClose: () => setPreviewOpen(false)
			}),
			reportTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportModal, {
				currentUser,
				targetType: reportTarget.type,
				targetId: reportTarget.id,
				targetParentId: reportTarget.parentId,
				targetPreview: reportTarget.preview,
				onClose: () => setReportTarget(null),
				onSubmitted: () => {
					setReportBanner("Report sent to Platform Admins.");
					setTimeout(() => setReportBanner(""), 4e3);
				}
			})
		]
	});
});
export { PostCard as t };
