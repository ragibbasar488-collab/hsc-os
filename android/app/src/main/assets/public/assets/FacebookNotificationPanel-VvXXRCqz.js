import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, Bn as Bell, Hn as BellOff, On as CheckCheck, Vn as BellRing, c as VolumeX, et as PhoneIncoming, f as Users, g as UserPlus, k as Sparkles, l as Volume2, mt as Megaphone, pt as MessageCircle, r as X } from "./vendor-icons-De2CYVDd.js";
import { S as formatRelativeTime } from "./store-CCz4pg09.js";
import { t as require_jsx_runtime } from "./vendor-react-kUd8QWqy.js";
// src/components/FacebookNotificationPanel.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function NotificationCategoryIcon({ category }) {
	switch (category) {
		case "notice": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-4 w-4" })
		});
		case "post": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-400",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" })
		});
		case "friend_request": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "h-4 w-4" })
		});
		case "call": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneIncoming, { className: "h-4 w-4" })
		});
		case "batch": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" })
		});
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" })
		});
	}
}
function FacebookNotificationPanel({ items, bn, focusMode, alertsSound, notifPermission, onToggleSound, onEnablePush, onMarkRead, onMarkAllRead, onSelectNotification }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const rootRef = (0, import_react.useRef)(null);
	const unreadCount = (0, import_react.useMemo)(() => items.reduce((acc, item) => item.isRead ? acc : acc + 1, 0), [items]);
	const visibleItems = (0, import_react.useMemo)(() => filter === "unread" ? items.filter((i) => !i.isRead) : items, [items, filter]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onPointerDown = (e) => {
			if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
		};
		const onKeyDown = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		document.addEventListener("mousedown", onPointerDown);
		window.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("mousedown", onPointerDown);
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: rootRef,
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setOpen((v) => !v),
			"aria-expanded": open,
			"aria-haspopup": "dialog",
			"aria-label": bn ? "নোটিফিকেশন প্যানেল" : "Notifications panel",
			title: bn ? "সব নোটিফিকেশন দেখুন" : "View Notifications",
			className: `btn-press relative flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${open ? "border-violet-500 bg-violet-600 text-white" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-violet-400"}`,
			children: [focusMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "h-4 w-4 text-emerald-500" }) : unreadCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4" }), unreadCount > 0 && !focusMode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white font-mono text-[10px] font-bold tabular-nums flex items-center justify-center shadow-sm",
				children: unreadCount > 99 ? "99+" : unreadCount
			})]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-label": bn ? "নোটিফিকেশন তালিকা" : "Notifications",
			className: "panel-enter fixed md:absolute right-3 left-3 md:left-auto md:right-0 top-14 md:top-11 md:w-96 z-50 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50",
							children: bn ? "নোটিফিকেশন" : "Notifications"
						}), unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-[11px] font-bold text-violet-600 dark:text-violet-400 tabular-nums",
							children: [
								"(",
								unreadCount,
								")"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onToggleSound,
								title: alertsSound ? "Mute alert chime" : "Enable alert chime",
								className: "h-8 w-8 flex items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900",
								children: alertsSound ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3.5 w-3.5" })
							}),
							unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onMarkAllRead,
								className: "inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-violet-600 dark:text-violet-400 hover:bg-violet-500/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "সব পঠিত" : "Mark all read" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setOpen(false),
								"aria-label": "Close notifications",
								className: "h-8 w-8 flex items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-2 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2 bg-zinc-50/70 dark:bg-zinc-900/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-0.5 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setFilter("all"),
							className: `rounded-lg px-3 py-1 font-semibold transition-colors ${filter === "all" ? "bg-violet-600 text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
							children: bn ? "সবগুলো" : "All"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setFilter("unread"),
							className: `rounded-lg px-3 py-1 font-semibold transition-colors ${filter === "unread" ? "bg-violet-600 text-white" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
							children: bn ? `অপঠিত (${unreadCount})` : `Unread (${unreadCount})`
						})]
					}), notifPermission === "default" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onEnablePush,
						className: "text-[11px] font-semibold text-violet-600 dark:text-violet-400 hover:underline",
						children: bn ? "ডিভাইস অ্যালার্ট চালু" : "Enable Push"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-h-[24rem] overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-900",
					children: [focusMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-2.5 bg-emerald-50/70 dark:bg-emerald-950/30 text-[11px] text-emerald-800 dark:text-emerald-200 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "ফোকাস মোড চালু থাকায় লাইভ পপআপ মিউট করা হয়েছে।" : "Focus Mode is ON — popup chimes & banners are muted." })]
					}), visibleItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-8 text-center space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-6 w-6 text-zinc-400 mx-auto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-zinc-700 dark:text-zinc-200",
								children: filter === "unread" ? bn ? "কোনো অপঠিত নোটিফিকেশন নেই" : "You are all caught up" : bn ? "এখনো কোনো নোটিফিকেশন আসেনি" : "No notifications yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-500",
								children: bn ? "নতুন নোটিশ, ফিড পোস্ট, মেসেজ, ফ্রেন্ড রিকোয়েস্ট ও কল এখানে দেখা যাবে।" : "Notices, feed activity, messages, friend requests, and calls appear here."
							})
						]
					}) : visibleItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							onMarkRead(item.id);
							setOpen(false);
							onSelectNotification(item);
						},
						className: `w-full px-4 py-3 flex items-start gap-3 text-left transition-colors hover:bg-zinc-100/80 dark:hover:bg-zinc-900/70 ${!item.isRead ? "bg-violet-500/8 dark:bg-violet-500/10" : ""}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationCategoryIcon, { category: item.category }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xs leading-snug ${!item.isRead ? "font-bold text-zinc-950 dark:text-zinc-50" : "font-medium text-zinc-700 dark:text-zinc-300"}`,
										children: item.title
									}),
									item.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-zinc-600 dark:text-zinc-400 line-clamp-2 mt-0.5",
										children: item.body
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-400 mt-1 font-mono tabular-nums",
										children: item.createdAt ? formatRelativeTime(item.createdAt) : "Just now"
									})
								]
							}),
							!item.isRead && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-label": "Unread",
								className: "mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-violet-600"
							})
						]
					}, item.id))]
				})
			]
		})]
	});
}
export { FacebookNotificationPanel };
