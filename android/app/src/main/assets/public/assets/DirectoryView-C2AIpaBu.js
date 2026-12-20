import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, B as Search, F as ShieldCheck, P as ShieldOff, Q as Phone, _ as UserCheck, bt as Lock, ft as MessageSquare, g as UserPlus, u as Video } from "./vendor-icons-De2CYVDd.js";
import { D as normalizeAcademicGroup, _ as BATCH_SECTIONS, a as getFriendRelation, blockUser, i as getBlockRelation, n as canCallPeer, o as isAdminAccount, r as formatGenderLabel, removeFriendship, respondToFriendRequest, s as isValidGender, sendFriendRequest, subscribeToApprovedStudents, t as canBlockPeer, unblockUser } from "./store-CCz4pg09.js";
import { S as isPermanentAdminAccount, b as Avatar, x as AdminVerifiedBadge } from "./AuthenticatedApp-6XadUIw2.js";
import { t as require_jsx_runtime } from "./vendor-react-kUd8QWqy.js";
// src/components/DirectoryView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function DirectoryView({ currentUser, onlineUserIds, friendships = [], userBlocks = [], onViewProfile, onMessageUser, onStartCall }) {
	const [allStudents, setAllStudents] = (0, import_react.useState)([]);
	const [section, setSection] = (0, import_react.useState)("All");
	const [query, setQuery] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [busyUid, setBusyUid] = (0, import_react.useState)(null);
	const [actionError, setActionError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setLoading(true);
		const unsub = subscribeToApprovedStudents((list) => {
			setAllStudents(list);
			setLoading(false);
		});
		return () => unsub();
	}, []);
	const students = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return allStudents.filter((s) => {
			const normalized = normalizeAcademicGroup(s.section);
			if (section !== "All" && normalized !== section) return false;
			if (!q) return true;
			return s.full_name.toLowerCase().includes(q) || s.nickname.toLowerCase().includes(q) || normalized.toLowerCase().includes(q);
		});
	}, [
		allStudents,
		section,
		query
	]);
	const handleFriendAction = async (target, action) => {
		setBusyUid(target.id);
		setActionError("");
		try {
			const rel = getFriendRelation(currentUser.id, target.id, friendships);
			if (action === "send") await sendFriendRequest(currentUser, target);
			else if (action === "accept" && rel.friendship) await respondToFriendRequest(rel.friendship.id, currentUser.id, "accepted");
			else if (action === "cancel" && rel.friendship) await removeFriendship(rel.friendship.id);
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Action failed.");
		} finally {
			setBusyUid(null);
		}
	};
	const handleToggleBlock = async (target) => {
		setBusyUid(target.id);
		setActionError("");
		try {
			if (getBlockRelation(currentUser.id, target.id, userBlocks).blockedByMe) await unblockUser(currentUser.id, target.id);
			else if (canBlockPeer(currentUser, target)) await blockUser(currentUser, target);
		} catch (err) {
			setActionError(err instanceof Error ? err.message : "Could not update block status.");
		} finally {
			setBusyUid(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 sm:p-6 space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl font-bold tracking-tight",
				children: "Bangladesh HSC Student Directory"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
				children: "Send friend requests to unlock voice & video calls. Direct messages stay open unless blocked. Admins can call anyone and cannot be blocked."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-zinc-400 absolute left-3.5 top-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					value: query,
					onChange: (e) => setQuery(e.target.value),
					placeholder: "Search by name, nickname, or academic group...",
					className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-10 pr-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-1.5 overflow-x-auto pb-1",
				children: ["All", ...BATCH_SECTIONS].map((sec) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSection(sec),
					className: `rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${section === sec ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"}`,
					children: sec
				}, sec))
			}),
			actionError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-3.5 py-2 text-xs text-red-600 dark:text-red-400",
				children: actionError
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-zinc-500 py-8 text-center",
				children: "Loading students..."
			}) : students.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-zinc-500 py-8 text-center",
				children: "No students match this filter."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800",
				children: students.map((s) => {
					const isOnline = onlineUserIds.includes(s.id);
					const displayGroup = normalizeAcademicGroup(s.section) || "HSC Student";
					const isSelf = s.id === currentUser.id;
					const targetIsAdmin = isAdminAccount(s);
					const friendRel = getFriendRelation(currentUser.id, s.id, friendships);
					const blockRel = getBlockRelation(currentUser.id, s.id, userBlocks);
					const callGate = canCallPeer(currentUser, s, friendships, userBlocks);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-3.5 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onViewProfile(s.id),
							className: "flex items-center gap-3 min-w-0 text-left group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								name: s.full_name,
								src: s.avatar_url,
								size: "md",
								online: isOnline
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 group-hover:underline truncate",
										children: s.full_name
									}), targetIsAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminVerifiedBadge, {
										variant: "compact",
										isPermanent: isPermanentAdminAccount(s)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-zinc-500 dark:text-zinc-400 truncate",
									children: [
										s.nickname ? `@${s.nickname} · ` : "",
										displayGroup,
										isValidGender(s.gender) ? ` · ${formatGenderLabel(s.gender)}` : ""
									]
								})]
							})]
						}), !isSelf && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5 shrink-0",
							children: [
								!blockRel.anyBlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: friendRel.status === "none" || friendRel.status === "declined" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: busyUid === s.id,
									onClick: () => void handleFriendAction(s, "send"),
									className: "inline-flex items-center gap-1 rounded-xl border border-violet-300 dark:border-violet-800 px-2.5 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/30 disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Friend" })]
								}) : friendRel.status === "pending_sent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: busyUid === s.id,
									onClick: () => void handleFriendAction(s, "cancel"),
									className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs text-zinc-500 hover:text-red-500 disabled:opacity-50",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Requested" })
								}) : friendRel.status === "pending_received" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: busyUid === s.id,
									onClick: () => void handleFriendAction(s, "accept"),
									className: "inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Accept" })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 rounded-xl bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Friends" })]
								}) }),
								onStartCall && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: !callGate.allowed,
									title: callGate.allowed ? "Voice Call" : callGate.reason,
									onClick: () => onStartCall(s, "audio"),
									className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:border-emerald-500 hover:text-emerald-600 disabled:opacity-40",
									"aria-label": `Voice call ${s.full_name}`,
									children: !callGate.allowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3.5 w-3.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: !callGate.allowed,
									title: callGate.allowed ? "Video Call" : callGate.reason,
									onClick: () => onStartCall(s, "video"),
									className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:border-violet-500 hover:text-violet-600 disabled:opacity-40",
									"aria-label": `Video call ${s.full_name}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-3.5 w-3.5" })
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: blockRel.anyBlocked,
									onClick: () => onMessageUser(s.id),
									className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 disabled:opacity-40",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Message" })]
								}),
								targetIsAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									title: "Platform Admins cannot be blocked",
									className: "inline-flex items-center gap-1 rounded-xl border border-violet-300/60 dark:border-violet-800/70 px-2 py-1.5 text-[11px] font-medium text-violet-600 dark:text-violet-300",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" })
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: busyUid === s.id,
									onClick: () => void handleToggleBlock(s),
									title: blockRel.blockedByMe ? "Unblock user" : "Block user",
									className: `inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-medium disabled:opacity-50 ${blockRel.blockedByMe ? "border-amber-400 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-red-400 hover:text-red-500"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldOff, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: blockRel.blockedByMe ? "Unblock" : "Block" })]
								})
							]
						})]
					}, s.id);
				})
			})
		]
	});
}
export { DirectoryView };
