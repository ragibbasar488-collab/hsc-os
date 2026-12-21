import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { F as ShieldCheck, Gn as BadgeCheck, Gt as Flag, I as ShieldAlert, In as Bookmark, Kt as Fingerprint, P as ShieldOff, Q as Phone, S as Trash2, _ as UserCheck, bt as Lock, er as require_react, ft as MessageSquare, g as UserPlus, h as UserMinus, in as Download, jn as Camera, nn as ExternalLink, nt as PenLine, r as X, u as Video, v as Upload } from "./vendor-icons-C6qVTjxy.js";
import { D as normalizeAcademicGroup, E as isValidHscBatch, S as formatRelativeTime, T as isValidDateOfBirth, _ as BATCH_SECTIONS, a as getFriendRelation, blockUser, fetchPostsByIds, fetchStudentProfile, i as getBlockRelation, k as validateSafeAttachmentUrl, n as canCallPeer, o as isAdminAccount, r as formatGenderLabel, removeBookmark, removeFriendship, respondToFriendRequest, s as isValidGender, saveProfileData, sendFriendRequest, subscribeToFeedPosts, t as canBlockPeer, unblockUser, v as HSC_BATCH_OPTIONS, w as isOfficialAcademicGroup, x as formatFileSize } from "./store-Bcuag_c5.js";
import { a as isInlinePreviewableFile, i as getFileTypeBadge, n as downloadCloudMedia, s as uploadCloudMedia } from "./media-CcNjVRcq.js";
import { S as isPermanentAdminAccount, a as registerBiometricCredential, b as Avatar, i as isWebAuthnSupported, n as checkPlatformBiometricAvailable, o as removeBiometricCredential, r as getBiometricCredential, s as verifyBiometricCredential, x as AdminVerifiedBadge } from "./AuthenticatedApp-Di2xbwlM.js";
import { t as LiveSelfieVerifyModal } from "./LiveSelfieVerifyModal-KmW50U2f.js";
import { t as PostCard } from "./PostCard-Dby2No-T.js";
import { t as ReportModal } from "./ReportModal-YpBKdVuE.js";
import { t as require_jsx_runtime } from "./vendor-react-Z2ZykQbU.js";
// src/components/ProfileView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function ProfileView({ profileUserId, currentUser, onlineUserIds, bookmarks, bookmarkedPostIds, appLang = "en", friendships = [], userBlocks = [], onStartCall, onProfileUpdated, onViewProfile, onMessageUser, onBiometricChanged, onLockNow }) {
	const [student, setStudent] = (0, import_react.useState)(null);
	const [posts, setPosts] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [profileTab, setProfileTab] = (0, import_react.useState)("posts");
	const [bookmarkFilter, setBookmarkFilter] = (0, import_react.useState)("all");
	const [savedPostsMap, setSavedPostsMap] = (0, import_react.useState)({});
	const [loadingSavedPosts, setLoadingSavedPosts] = (0, import_react.useState)(false);
	const bn = appLang === "bn";
	const [bioCredential, setBioCredential] = (0, import_react.useState)(() => getBiometricCredential(currentUser.id));
	const [bioSupported, setBioSupported] = (0, import_react.useState)(() => isWebAuthnSupported());
	const [bioBusy, setBioBusy] = (0, import_react.useState)(false);
	const [bioMessage, setBioMessage] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setBioCredential(getBiometricCredential(currentUser.id));
		let active = true;
		checkPlatformBiometricAvailable().then((avail) => {
			if (active) setBioSupported(isWebAuthnSupported() && avail);
		});
		return () => {
			active = false;
		};
	}, [currentUser.id]);
	const handleEnrollBiometric = async () => {
		setBioBusy(true);
		setBioMessage(null);
		try {
			const cred = await registerBiometricCredential(currentUser.id, currentUser.full_name, currentUser.email, appLang);
			setBioCredential(cred);
			onBiometricChanged?.();
			setBioMessage({
				kind: "ok",
				text: bn ? "ফিঙ্গারপ্রিন্ট / বায়োমেট্রিক লক সক্রিয় হয়েছে। প্রোফাইল ও মেসেজ সুরক্ষিত থাকবে।" : "Biometric secondary lock enabled for your Profile and Messages."
			});
		} catch (err) {
			setBioMessage({
				kind: "err",
				text: err instanceof Error ? err.message : "Could not enable biometric lock."
			});
		} finally {
			setBioBusy(false);
		}
	};
	const handleDisableBiometric = async () => {
		setBioBusy(true);
		setBioMessage(null);
		try {
			await verifyBiometricCredential(currentUser.id, appLang);
			removeBiometricCredential(currentUser.id);
			setBioCredential(null);
			onBiometricChanged?.();
			setBioMessage({
				kind: "ok",
				text: bn ? "বায়োমেট্রিক লক বন্ধ করা হয়েছে।" : "Biometric lock disabled."
			});
		} catch (err) {
			setBioMessage({
				kind: "err",
				text: err instanceof Error ? err.message : "Biometric verification required to disable lock."
			});
		} finally {
			setBioBusy(false);
		}
	};
	const [bookmarkError, setBookmarkError] = (0, import_react.useState)("");
	const [removingBookmarkId, setRemovingBookmarkId] = (0, import_react.useState)(null);
	const [downloadingBookmarkId, setDownloadingBookmarkId] = (0, import_react.useState)(null);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [nickname, setNickname] = (0, import_react.useState)("");
	const [dateOfBirth, setDateOfBirth] = (0, import_react.useState)("");
	const [hscBatch, setHscBatch] = (0, import_react.useState)("");
	const [collegeName, setCollegeName] = (0, import_react.useState)("");
	const [section, setSection] = (0, import_react.useState)("");
	const [bio, setBio] = (0, import_react.useState)("");
	const [avatarUrl, setAvatarUrl] = (0, import_react.useState)("");
	const [uploadingAvatar, setUploadingAvatar] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [editError, setEditError] = (0, import_react.useState)("");
	const [socialBusy, setSocialBusy] = (0, import_react.useState)(false);
	const [socialNotice, setSocialNotice] = (0, import_react.useState)("");
	const [socialError, setSocialError] = (0, import_react.useState)("");
	const [verifyModalOpen, setVerifyModalOpen] = (0, import_react.useState)(false);
	const [reportProfileOpen, setReportProfileOpen] = (0, import_react.useState)(false);
	const isOwn = profileUserId === currentUser.id;
	const viewerIsAdmin = isAdminAccount(currentUser);
	const loadProfile = (0, import_react.useCallback)(async () => {
		setLoading(true);
		setError("");
		try {
			const res = await fetchStudentProfile(profileUserId, viewerIsAdmin);
			setStudent(res.student);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to load profile.");
		} finally {
			setLoading(false);
		}
	}, [profileUserId, viewerIsAdmin]);
	(0, import_react.useEffect)(() => {
		if (!isOwn) setProfileTab("posts");
		loadProfile();
		const unsub = subscribeToFeedPosts(currentUser.id, profileUserId, setPosts);
		return () => unsub();
	}, [
		loadProfile,
		currentUser.id,
		profileUserId,
		isOwn
	]);
	const savedPostIdsKey = (0, import_react.useMemo)(() => bookmarks.filter((b) => b.item_type === "post").map((b) => b.item_id).join(","), [bookmarks]);
	(0, import_react.useEffect)(() => {
		if (!isOwn || profileTab !== "bookmarks") return;
		const postIds = savedPostIdsKey ? savedPostIdsKey.split(",").filter(Boolean) : [];
		if (postIds.length === 0) {
			setSavedPostsMap({});
			setLoadingSavedPosts(false);
			return;
		}
		let active = true;
		setLoadingSavedPosts(true);
		setBookmarkError("");
		fetchPostsByIds(currentUser.id, postIds).then((map) => {
			if (active) setSavedPostsMap(map);
		}).catch((err) => {
			if (active) setBookmarkError(err instanceof Error ? err.message : "Could not load saved posts.");
		}).finally(() => {
			if (active) setLoadingSavedPosts(false);
		});
		return () => {
			active = false;
		};
	}, [
		isOwn,
		profileTab,
		savedPostIdsKey,
		currentUser.id
	]);
	const filteredBookmarks = (0, import_react.useMemo)(() => {
		if (bookmarkFilter === "all") return bookmarks;
		return bookmarks.filter((b) => b.item_type === bookmarkFilter);
	}, [bookmarks, bookmarkFilter]);
	const handleRemoveBookmark = async (bookmarkId) => {
		if (removingBookmarkId === bookmarkId) return;
		setRemovingBookmarkId(bookmarkId);
		setBookmarkError("");
		try {
			await removeBookmark(currentUser.id, bookmarkId);
		} catch (err) {
			setBookmarkError(err instanceof Error ? err.message : "Could not remove bookmark.");
		} finally {
			setRemovingBookmarkId(null);
		}
	};
	const handleDownloadBookmarkedResource = async (item) => {
		if (!item.url || downloadingBookmarkId === item.id) return;
		setDownloadingBookmarkId(item.id);
		setBookmarkError("");
		try {
			await downloadCloudMedia(item.url, item.attachment_name || item.title, item.attachment_name || void 0);
		} catch (err) {
			setBookmarkError(err instanceof Error ? err.message : "Could not download file.");
		} finally {
			setDownloadingBookmarkId(null);
		}
	};
	const handlePostDeletedInView = (id) => {
		setPosts((prev) => prev.filter((p) => p.id !== id));
		setSavedPostsMap((prev) => id in prev ? {
			...prev,
			[id]: null
		} : prev);
	};
	const handleLikeUpdatedInView = (id, liked, count) => {
		setPosts((prev) => prev.map((p) => p.id === id ? {
			...p,
			liked_by_me: liked,
			likes_count: count
		} : p));
		setSavedPostsMap((prev) => {
			const existing = prev[id];
			if (!existing) return prev;
			return {
				...prev,
				[id]: {
					...existing,
					liked_by_me: liked,
					likes_count: count
				}
			};
		});
	};
	const handleShareUpdatedInView = (id, count) => {
		setPosts((prev) => prev.map((p) => p.id === id ? {
			...p,
			shares_count: count
		} : p));
		setSavedPostsMap((prev) => {
			const existing = prev[id];
			if (!existing) return prev;
			return {
				...prev,
				[id]: {
					...existing,
					shares_count: count
				}
			};
		});
	};
	const handleCommentsCountUpdatedInView = (id, count) => {
		setPosts((prev) => prev.map((p) => p.id === id ? {
			...p,
			comments_count: count
		} : p));
		setSavedPostsMap((prev) => {
			const existing = prev[id];
			if (!existing) return prev;
			return {
				...prev,
				[id]: {
					...existing,
					comments_count: count
				}
			};
		});
	};
	const openEditModal = () => {
		const src = isOwn ? currentUser : student;
		if (!src) return;
		setFullName(src.full_name);
		setNickname(src.nickname);
		setDateOfBirth(src.date_of_birth || "");
		setHscBatch(src.hsc_batch || "");
		setCollegeName(src.college_name || "");
		const norm = normalizeAcademicGroup(src.section);
		setSection(isOfficialAcademicGroup(norm) ? norm : "");
		setBio(src.bio);
		setAvatarUrl(src.avatar_url);
		setEditError("");
		setEditing(true);
	};
	const handleAvatarUpload = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setUploadingAvatar(true);
		setEditError("");
		try {
			const res = await uploadCloudMedia(file, "image");
			setAvatarUrl(res.url);
		} catch (err) {
			setEditError(err instanceof Error ? err.message : "Avatar upload failed.");
		} finally {
			setUploadingAvatar(false);
			e.target.value = "";
		}
	};
	const handleSaveProfile = async (e) => {
		e.preventDefault();
		if (!fullName.trim()) {
			setEditError("Full name is required.");
			return;
		}
		if (!isValidDateOfBirth(dateOfBirth)) {
			setEditError("Please enter a valid Date of Birth.");
			return;
		}
		if (!isValidHscBatch(hscBatch)) {
			setEditError("Please select your HSC Batch.");
			return;
		}
		if (!collegeName.trim()) {
			setEditError("College name is required.");
			return;
		}
		if (!isOfficialAcademicGroup(section)) {
			setEditError("Please select your HSC academic group.");
			return;
		}
		setSaving(true);
		setEditError("");
		try {
			const updated = await saveProfileData(currentUser.id, {
				fullName,
				nickname,
				section,
				dateOfBirth,
				hscBatch,
				collegeName,
				bio,
				avatarUrl
			});
			onProfileUpdated(updated);
			setStudent((prev) => prev ? {
				...prev,
				...updated
			} : updated);
			setEditing(false);
		} catch (err) {
			setEditError(err instanceof Error ? err.message : "Failed to update profile.");
		} finally {
			setSaving(false);
		}
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "p-8 text-center text-xs text-zinc-500",
		children: "Loading student profile..."
	});
	if (error || !student) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "p-8 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-red-600 dark:text-red-400",
			children: error || "Student not found."
		})
	});
	const isOnline = onlineUserIds.includes(student.id);
	const displayGroup = normalizeAcademicGroup(student.section) || "HSC Student";
	const friendRel = getFriendRelation(currentUser.id, student.id, friendships);
	const blockRel = getBlockRelation(currentUser.id, student.id, userBlocks);
	const blockable = canBlockPeer(currentUser, student);
	const callGate = canCallPeer(currentUser, student, friendships, userBlocks);
	const targetIsAdmin = isAdminAccount(student);
	const handleFriendAction = async (action) => {
		setSocialBusy(true);
		setSocialError("");
		setSocialNotice("");
		try {
			if (action === "send") {
				await sendFriendRequest(currentUser, student);
				setSocialNotice(bn ? "ফ্রেন্ড রিকোয়েস্ট পাঠানো হয়েছে।" : "Friend request sent.");
			} else if (action === "accept" && friendRel.friendship) {
				await respondToFriendRequest(friendRel.friendship.id, currentUser.id, "accepted");
				setSocialNotice(bn ? "ফ্রেন্ড রিকোয়েস্ট গ্রহণ করা হয়েছে। এখন কল করা যাবে।" : "Friend request accepted! Voice & video calls unlocked.");
			} else if (action === "decline" && friendRel.friendship) {
				await respondToFriendRequest(friendRel.friendship.id, currentUser.id, "declined");
				setSocialNotice(bn ? "রিকোয়েস্ট বাতিল করা হয়েছে।" : "Friend request declined.");
			} else if ((action === "cancel" || action === "unfriend") && friendRel.friendship) {
				await removeFriendship(friendRel.friendship.id);
				setSocialNotice(action === "cancel" ? bn ? "ফ্রেন্ড রিকোয়েস্ট বাতিল করা হয়েছে।" : "Friend request cancelled." : bn ? "ফ্রেন্ড তালিকা থেকে সরানো হয়েছে।" : "Unfriended student.");
			}
		} catch (err) {
			setSocialError(err instanceof Error ? err.message : "Friend action failed.");
		} finally {
			setSocialBusy(false);
		}
	};
	const handleBlockToggle = async () => {
		if (!blockRel.blockedByMe && !blockable) return;
		setSocialBusy(true);
		setSocialError("");
		setSocialNotice("");
		try {
			if (blockRel.blockedByMe) {
				await unblockUser(currentUser.id, student.id);
				setSocialNotice(bn ? "আনব্লক করা হয়েছে।" : "Student unblocked.");
			} else {
				await blockUser(currentUser, student);
				setSocialNotice(bn ? "ব্লক করা হয়েছে।" : "Student blocked.");
			}
		} catch (err) {
			setSocialError(err instanceof Error ? err.message : "Block update failed.");
		} finally {
			setSocialBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-6 border-b border-zinc-200 dark:border-zinc-800",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: student.full_name,
							src: student.avatar_url,
							size: "xl",
							online: isOnline
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50",
							children: student.full_name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-1",
							children: [
								student.nickname && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-medium text-zinc-700 dark:text-zinc-300",
									children: ["@", student.nickname]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: displayGroup }),
								student.hsc_batch && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-zinc-700 dark:text-zinc-200",
									children: student.hsc_batch
								})] }),
								student.college_name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-zinc-600 dark:text-zinc-300",
									children: student.college_name
								})] }),
								viewerIsAdmin && student.date_of_birth && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-[11px] text-amber-600 dark:text-amber-400",
									children: ["DOB (Admin Only): ", student.date_of_birth]
								})] }),
								isValidGender(student.gender) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `inline-flex items-center gap-1 font-semibold ${student.gender === "male" ? "text-sky-600 dark:text-sky-400" : "text-rose-600 dark:text-rose-400"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatGenderLabel(student.gender, bn) }), student.gender_verified_status === "verified" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										title: bn ? "অ্যাডমিন দ্বারা যাচাইকৃত" : "Gender Verified by Admin",
										className: "inline-flex items-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "h-3.5 w-3.5 text-emerald-500" })
									})]
								})] }),
								targetIsAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminVerifiedBadge, {
									variant: "full",
									isPermanent: isPermanentAdminAccount(student),
									appLang
								})
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: isOwn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: openEditModal,
							className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Profile" })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: blockRel.anyBlocked,
								onClick: () => onMessageUser(student.id),
								className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-40 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "মেসেজ" : "Message" })]
							}),
							onStartCall && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: !callGate.allowed,
								title: callGate.allowed ? bn ? "ভয়েস কল করুন" : "Start Voice Call" : callGate.reason,
								onClick: () => onStartCall(student, "audio"),
								className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 hover:text-emerald-600 disabled:opacity-40 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "কল" : "Audio" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: !callGate.allowed,
								title: callGate.allowed ? bn ? "ভিডিও কল করুন" : "Start Video Call" : callGate.reason,
								onClick: () => onStartCall(student, "video"),
								className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-500 hover:text-violet-600 disabled:opacity-40 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "ভিডিও" : "Video" })]
							})] }),
							!blockRel.anyBlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: friendRel.status === "none" || friendRel.status === "declined" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: socialBusy,
								onClick: () => void handleFriendAction("send"),
								className: "inline-flex items-center gap-1.5 rounded-xl border border-violet-300 dark:border-violet-700 bg-violet-50 dark:bg-violet-950/30 px-3 py-2 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/40 disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "ফ্রেন্ড রিকোয়েস্ট" : "Add Friend" })]
							}) : friendRel.status === "pending_sent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: socialBusy,
								onClick: () => void handleFriendAction("cancel"),
								className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-red-400 hover:text-red-500 disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "রিকোয়েস্ট পাঠানো হয়েছে" : "Cancel Request" })]
							}) : friendRel.status === "pending_received" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: socialBusy,
								onClick: () => void handleFriendAction("accept"),
								className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "গ্রহণ করুন" : "Accept Friend" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: socialBusy,
								onClick: () => void handleFriendAction("decline"),
								className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-500 hover:text-red-500 disabled:opacity-50",
								children: bn ? "বাতিল" : "Decline"
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: socialBusy,
								onClick: () => void handleFriendAction("unfriend"),
								className: "inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-red-400 hover:text-red-500 disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "বন্ধু · রিমুভ" : "Friends" })]
							}) }),
							targetIsAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-xl border border-violet-300/60 dark:border-violet-800/70 bg-violet-50/70 dark:bg-violet-950/25 px-3 py-2 text-[11px] font-semibold text-violet-700 dark:text-violet-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "অ্যাডমিন সুরক্ষিত" : "Admin Protected" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: socialBusy,
								onClick: () => void handleBlockToggle(),
								className: `inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors disabled:opacity-50 ${blockRel.blockedByMe ? "border-amber-500/50 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-red-400 hover:text-red-600"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldOff, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: blockRel.blockedByMe ? bn ? "আনব্লক" : "Unblock" : bn ? "ব্লক করুন" : "Block" })]
							}),
							!targetIsAdmin && student.gender === "female" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setReportProfileOpen(true),
								className: "inline-flex items-center gap-1.5 rounded-xl border border-rose-300/70 dark:border-rose-800/70 bg-rose-50/70 dark:bg-rose-950/25 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-100/70",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "ফেক আইডি রিপোর্ট" : "Report Fake Gender" })]
							})
						] })
					})]
				}),
				!isOwn && (!callGate.allowed || socialNotice || socialError) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 space-y-1.5",
					children: [
						!callGate.allowed && onStartCall && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: callGate.reason })]
						}),
						socialNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-emerald-600 dark:text-emerald-400",
							children: socialNotice
						}),
						socialError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-red-600 dark:text-red-400",
							children: socialError
						})
					]
				}),
				student.bio && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl",
					children: student.bio
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-mono tabular-nums text-zinc-900 dark:text-zinc-100",
								children: posts.length
							}),
							" ",
							posts.length === 1 ? "study post shared" : "study posts shared"
						] }),
						isOwn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-mono tabular-nums text-zinc-900 dark:text-zinc-100",
								children: bookmarks.length
							}),
							" ",
							bookmarks.length === 1 ? "saved bookmark" : "saved bookmarks"
						] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isOnline ? "Active now" : "Offline" })
					]
				}),
				isOwn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/45 p-4 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600/15 text-violet-600 dark:text-violet-400",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { className: "h-4.5 w-4.5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-zinc-950 dark:text-zinc-50",
									children: bn ? "দ্বিতীয় স্তরের বায়োমেট্রিক সুরক্ষা (WebAuthn)" : "Secondary Biometric Lock (WebAuthn / Fingerprint)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5",
									children: bioCredential ? bn ? "সক্রিয় — আপনার প্রোফাইল ও মেসেজ খুলতে ফিঙ্গারপ্রিন্ট / পাসকি যাচাই প্রয়োজন হবে।" : "Active — Fingerprint / Face ID verification is required to open Profile & Messages." : bioSupported ? bn ? "প্রোফাইল এবং ব্যক্তিগত মেসেজের জন্য ঐচ্ছিক ডিভাইস ফিঙ্গারপ্রিন্ট লক চালু করুন।" : "Optional extra protection for your HSC profile and private messages using device biometrics." : bn ? "প্ল্যাটফর্ম ফিঙ্গারপ্রিন্ট বা পাসকি উপলব্ধ ব্রাউজার/ডিভাইসে ব্যবহারযোগ্য।" : "Works on devices & browsers with built-in Touch ID, Face ID, Windows Hello, or Android Fingerprint."
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-2 shrink-0",
							children: bioCredential ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [onLockNow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onLockNow,
								className: "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "এখনই লক করুন" : "Lock Now" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: bioBusy,
								onClick: () => void handleDisableBiometric(),
								className: "inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-300 hover:bg-rose-500/20 disabled:opacity-60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bioBusy ? "..." : bn ? "লক বন্ধ করুন" : "Disable Lock" })]
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: bioBusy,
								onClick: () => void handleEnrollBiometric(),
								className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bioBusy ? bn ? "সেটআপ হচ্ছে..." : "Enrolling..." : bn ? "ফিঙ্গারপ্রিন্ট লক চালু করুন" : "Enable Fingerprint Lock" })]
							})
						})]
					}), bioMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `text-xs font-medium ${bioMessage.kind === "ok" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`,
						children: bioMessage.text
					})]
				}),
				isOwn && currentUser.role !== "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `mt-4 rounded-2xl border p-4 space-y-2.5 ${currentUser.gender_verified_status === "flagged" ? "border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/25" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/45"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${currentUser.gender_verified_status === "verified" ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : currentUser.gender_verified_status === "flagged" ? "bg-rose-500/15 text-rose-600 dark:text-rose-400" : "bg-sky-500/15 text-sky-600 dark:text-sky-400"}`,
								children: currentUser.gender_verified_status === "flagged" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4.5 w-4.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4.5 w-4.5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-zinc-950 dark:text-zinc-50",
										children: bn ? "জেন্ডার ও পরিচয় নিরাপত্তা যাচাই" : "Gender & Identity Protection"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${currentUser.gender_verified_status === "verified" ? "bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300" : currentUser.gender_verified_status === "flagged" ? "bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300" : currentUser.gender_verified_status === "pending" ? "bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`,
										children: currentUser.gender_verified_status === "verified" ? bn ? "যাচাইকৃত" : "Verified" : currentUser.gender_verified_status === "flagged" ? bn ? "যাচাই প্রয়োজন" : "Verification Required" : currentUser.gender_verified_status === "pending" ? bn ? "রিভিউ হচ্ছে" : "Under Review" : bn ? "ঐচ্ছিক যাচাই" : "Unverified"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5",
									children: currentUser.gender_verified_status === "flagged" ? currentUser.verification_note || (bn ? "নিরাপত্তা যাচাইয়ের জন্য আপনার জেন্ডার-ভিত্তিক গ্রুপ সাময়িকভাবে লক করা হয়েছে। খুলতে লাইভ ক্যামেরা সেলফি দিন।" : "Your gender-only group access was paused for safety review. Capture a live camera selfie for private Admin approval.") : currentUser.gender_verified_status === "pending" ? bn ? "আপনার লাইভ সেলফি অ্যাডমিনের কাছে প্রাইভেট রিভিউতে রয়েছে।" : "Your live selfie was submitted and is waiting for private Admin review." : currentUser.gender_verified_status === "verified" ? bn ? "আপনার প্রোফাইল অ্যাডমিন দ্বারা নিরাপদ হিসেবে যাচাইকৃত।" : "Your profile has been privately verified by Platform Admins." : bn ? "ভুয়া আইডি প্রতিরোধে আপনি চাইলে লাইভ ক্যামেরা দিয়ে নিরাপদ ভেরিফিকেশন করতে পারেন।" : "Submit a private live-camera selfie anytime to earn a Verified badge and protect group spaces."
								})]
							})]
						}), currentUser.gender_verified_status !== "verified" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setVerifyModalOpen(true),
							className: "inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-3.5 py-1.5 text-xs font-semibold text-white shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bn ? "লাইভ ক্যামেরা যাচাই" : "Verify via Live Camera" })]
						})]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3",
				children: [isOwn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-1 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setProfileTab("posts"),
						className: `rounded-lg px-3 py-1.5 font-semibold transition-colors ${profileTab === "posts" ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm" : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"}`,
						children: [
							"Student Posts (",
							posts.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setProfileTab("bookmarks"),
						className: `inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold transition-colors ${profileTab === "bookmarks" ? "bg-white dark:bg-zinc-950 text-violet-600 dark:text-violet-400 shadow-sm" : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Saved Bookmarks (",
							bookmarks.length,
							")"
						] })]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-sm font-bold",
					children: "Student Posts"
				}), isOwn && profileTab === "bookmarks" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-1 text-xs",
					children: [
						{
							id: "all",
							label: "All"
						},
						{
							id: "post",
							label: "Study Posts"
						},
						{
							id: "resource",
							label: "Resources & Docs"
						}
					].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setBookmarkFilter(opt.id),
						className: `rounded-lg px-2.5 py-1 font-medium transition-colors whitespace-nowrap ${bookmarkFilter === opt.id ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm" : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"}`,
						children: opt.label
					}, opt.id))
				})]
			}),
			(!isOwn || profileTab === "posts") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: posts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-8 text-center text-xs text-zinc-500",
				children: "No study posts shared yet."
			}) : posts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, {
				post,
				currentUser,
				onlineUserIds,
				bookmarked: bookmarkedPostIds.has(post.id),
				onViewProfile,
				onPostDeleted: handlePostDeletedInView,
				onLikeUpdated: handleLikeUpdatedInView,
				onShareUpdated: handleShareUpdatedInView,
				onCommentsCountUpdated: handleCommentsCountUpdatedInView
			}, post.id)) }),
			isOwn && profileTab === "bookmarks" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [bookmarkError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-6 mt-4 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300",
				children: bookmarkError
			}), filteredBookmarks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-10 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-6 w-6 text-zinc-400 mx-auto mb-2" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium text-zinc-900 dark:text-zinc-100",
						children: bookmarkFilter === "post" ? "No bookmarked study posts yet" : bookmarkFilter === "resource" ? "No bookmarked resources or documents yet" : "No saved bookmarks yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-zinc-500 mt-1 max-w-sm mx-auto",
						children: "Tap the bookmark icon on any Study Feed post or Resource Library item to keep it saved here."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [loadingSavedPosts && filteredBookmarks.some((b) => b.item_type === "post") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-6 py-3 text-xs text-zinc-500 border-b border-zinc-200 dark:border-zinc-800",
				children: "Loading saved study posts..."
			}), filteredBookmarks.map((item) => {
				if (item.item_type === "post") {
					const livePost = savedPostsMap[item.item_id];
					if (livePost) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, {
						post: livePost,
						currentUser,
						onlineUserIds,
						bookmarked: true,
						onViewProfile,
						onPostDeleted: handlePostDeletedInView,
						onLikeUpdated: handleLikeUpdatedInView,
						onShareUpdated: handleShareUpdatedInView,
						onCommentsCountUpdated: handleCommentsCountUpdatedInView
					}, item.id);
					if (loadingSavedPosts && !(item.item_id in savedPostsMap)) return null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "border-b border-zinc-200 dark:border-zinc-800/80 px-6 py-4 flex items-start justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-zinc-900 dark:text-zinc-100",
											children: item.title
										}),
										item.subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.subtitle })] }),
										item.created_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Saved ", formatRelativeTime(item.created_at)] })] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-sm text-zinc-700 dark:text-zinc-300 line-clamp-3",
									children: item.snippet || "Saved Study Feed post"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-[11px] text-amber-600 dark:text-amber-400",
									children: "Original post is unavailable or was deleted."
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: removingBookmarkId === item.id,
							onClick: () => void handleRemoveBookmark(item.id),
							"aria-label": `Remove saved bookmark ${item.title}`,
							className: "inline-flex shrink-0 items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-red-300 hover:text-red-600 dark:hover:text-red-400 disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: removingBookmarkId === item.id ? "Removing..." : "Remove" })]
						})]
					}, item.id);
				}
				const safeUrl = validateSafeAttachmentUrl(item.url);
				const hasAttachment = Boolean(item.attachment_name);
				const badge = hasAttachment ? getFileTypeBadge(item.attachment_type, item.attachment_name) : "LINK";
				const canOpen = Boolean(safeUrl && (!hasAttachment || isInlinePreviewableFile(item.attachment_type, item.attachment_name)));
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "border-b border-zinc-200 dark:border-zinc-800/80 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 font-mono text-[10px] font-bold text-violet-600 dark:text-violet-400",
							children: badge
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 truncate",
									children: item.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
									children: [
										item.subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.subtitle }),
										hasAttachment && item.attachment_size > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono tabular-nums",
											children: formatFileSize(item.attachment_size)
										})] }),
										item.created_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Saved ", formatRelativeTime(item.created_at)] })] })
									]
								}),
								item.snippet && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2",
									children: item.snippet
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 shrink-0",
						children: [
							canOpen && safeUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: safeUrl,
								target: "_blank",
								rel: "noopener noreferrer nofollow",
								className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open" })]
							}),
							hasAttachment && safeUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: downloadingBookmarkId === item.id,
								onClick: () => void handleDownloadBookmarkedResource(item),
								className: "inline-flex items-center gap-1 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: downloadingBookmarkId === item.id ? "Saving..." : "Download" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: removingBookmarkId === item.id,
								onClick: () => void handleRemoveBookmark(item.id),
								"aria-label": `Remove ${item.title} from bookmarks`,
								className: "inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-500 hover:border-red-300 hover:text-red-600 dark:hover:text-red-400 disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: removingBookmarkId === item.id ? "Removing..." : "Remove" })]
							})
						]
					})]
				}, item.id);
			})] })] })
		] }),
		editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold",
						children: "Edit Student Profile"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setEditing(false),
						className: "h-9 w-9 flex items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSaveProfile,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								name: fullName,
								src: avatarUrl,
								size: "lg"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-medium hover:border-violet-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5 text-violet-500" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploadingAvatar ? "Saving..." : "Change Photo" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*",
										onChange: handleAvatarUpload,
										className: "sr-only"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-zinc-500 mb-1",
								children: "Full Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: fullName,
								onChange: (e) => setFullName(e.target.value),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-medium text-zinc-500 mb-1",
								children: "Nickname"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: nickname,
								onChange: (e) => setNickname(e.target.value),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs font-medium text-zinc-500 mb-1",
								children: ["Date of Birth (Private · Admin-only) ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-red-500",
									children: "*"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								required: true,
								value: dateOfBirth,
								max: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
								min: "1990-01-01",
								onChange: (e) => setDateOfBirth(e.target.value),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs font-medium text-zinc-500 mb-1",
								children: ["HSC Batch ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-red-500",
									children: "*"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								required: true,
								value: hscBatch,
								onChange: (e) => setHscBatch(e.target.value),
								className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-sm focus:border-violet-500 focus:outline-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									disabled: true,
									children: "Select HSC Batch"
								}), HSC_BATCH_OPTIONS.map((batch) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: batch,
									children: batch
								}, batch))]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs font-medium text-zinc-500 mb-1",
							children: ["College Name ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-red-500",
								children: "*"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							maxLength: 140,
							value: collegeName,
							onChange: (e) => setCollegeName(e.target.value),
							placeholder: "Enter your college name",
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs font-medium text-zinc-500 mb-1",
							children: ["HSC Academic Group ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-red-500",
								children: "*"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							required: true,
							value: section,
							onChange: (e) => setSection(e.target.value),
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-sm focus:border-violet-500 focus:outline-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								disabled: true,
								children: "Select Academic Group"
							}), BATCH_SECTIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: s,
								children: s
							}, s))]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-medium text-zinc-500 mb-1",
							children: "Short Biography"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							maxLength: 240,
							value: bio,
							onChange: (e) => setBio(e.target.value),
							className: "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
						})] }),
						editError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-red-600 dark:text-red-400",
							children: editError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(false),
								className: "rounded-xl px-4 py-2 text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: saving || uploadingAvatar,
								className: "rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
								children: saving ? "Saving..." : "Save Changes"
							})]
						})
					]
				})]
			})
		}),
		verifyModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveSelfieVerifyModal, {
			currentUser,
			appLang,
			onClose: () => setVerifyModalOpen(false),
			onVerified: (updated) => {
				onProfileUpdated(updated);
				setStudent(updated);
			}
		}),
		reportProfileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportModal, {
			currentUser,
			targetType: "profile",
			targetId: student.id,
			targetPreview: `${student.full_name} (${formatGenderLabel(student.gender, false)})`,
			initialReason: "Suspected fake gender or impersonation in Girls/Boys group",
			onClose: () => setReportProfileOpen(false),
			onSubmitted: () => {
				setSocialNotice(bn ? "সন্দেহজনক প্রোফাইল অ্যাডমিনের কাছে রিপোর্ট করা হয়েছে।" : "Profile reported privately to Platform Admins for identity verification.");
			}
		})
	] });
}
export { ProfileView };
