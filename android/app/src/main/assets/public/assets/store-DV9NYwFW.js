import { _ as doc, a as getDocs, c as orderBy, d as setDoc, f as updateDoc, g as deleteField, h as collection, l as query, m as writeBatch, n as deleteDoc, o as limit, p as where, r as getDoc, s as onSnapshot, u as runTransaction, y as increment } from "./vendor-firebase-CjferwRg.js";
import { a as resolveApiUrl, i as isNativeCapacitor } from "./runtimeOrigin-CH949Rt2.js";
import { OperationType, PERMANENT_ADMIN_EMAIL, db, firebaseAuth, firestoreDb, handleFirestoreError } from "./firebase-4J11JDfE.js";
import { y as DEFAULT_MONETIZATION_SETTINGS } from "./index-CCidPc-Z.js";
// src/lib/api.ts
var ONLINE_WINDOW_MS = 3e5;
function isUserOnline(lastSeenAt) {
	if (!lastSeenAt) return false;
	const t = Date.parse(lastSeenAt);
	if (Number.isNaN(t)) return false;
	return Date.now() - t <= ONLINE_WINDOW_MS;
}
var BATCH_SECTIONS = [
	"Science",
	"Arts / Humanities",
	"Commerce / Business Studies"
];
var LEGACY_SECTION_MAP = {
	Science: "Science",
	"Science - ALPHA": "Science",
	"Science - BETA": "Science",
	"Science - GAMA": "Science",
	Arts: "Arts / Humanities",
	Humanities: "Arts / Humanities",
	"Arts / Humanities": "Arts / Humanities",
	Commerce: "Commerce / Business Studies",
	"Business Studies": "Commerce / Business Studies",
	"Commerce / Business Studies": "Commerce / Business Studies"
};
function normalizeAcademicGroup(section) {
	const trimmed = (section || "").trim();
	if (!trimmed) return "";
	return LEGACY_SECTION_MAP[trimmed] || trimmed;
}
function isOfficialAcademicGroup(section) {
	const normalized = normalizeAcademicGroup(section);
	return BATCH_SECTIONS.includes(normalized);
}
function formatRelativeTime(isoDate) {
	if (!isoDate) return "";
	const time = new Date(isoDate).getTime();
	if (Number.isNaN(time)) return "";
	const diffSec = Math.floor((Date.now() - time) / 1e3);
	if (diffSec < 45) return "just now";
	const diffMin = Math.floor(diffSec / 60);
	if (diffMin < 60) return `${diffMin}m ago`;
	const diffHr = Math.floor(diffMin / 60);
	if (diffHr < 24) return `${diffHr}h ago`;
	const diffDay = Math.floor(diffHr / 24);
	if (diffDay < 7) return `${diffDay}d ago`;
	return new Date(isoDate).toLocaleDateString(void 0, {
		month: "short",
		day: "numeric"
	});
}
function formatClockTime(isoDate) {
	if (!isoDate) return "";
	const date = new Date(isoDate);
	if (Number.isNaN(date.getTime())) return "";
	return date.toLocaleTimeString(void 0, {
		hour: "numeric",
		minute: "2-digit"
	});
}
function formatDuration(seconds) {
	const s = Math.max(0, Math.round(seconds || 0));
	return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
}
function formatFileSize(bytes) {
	if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
	if (bytes < 1024) return `${bytes} B`;
	const kb = bytes / 1024;
	if (kb < 1024) return `${kb.toFixed(kb >= 100 ? 0 : 1)} KB`;
	return `${(kb / 1024).toFixed(2)} MB`;
}
function sanitizeFilename(name) {
	return ((name || "document").replace(/[/\\?%*:|"<>]/g, "_").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim().replace(/^\.+/, "") || "document").slice(0, 120);
}
var HSC_BATCH_OPTIONS = [
	"HSC 2024",
	"HSC 2025",
	"HSC 2026",
	"HSC 2027",
	"HSC 2028",
	"HSC 2029",
	"HSC 2030"
];
function isValidHscBatch(val) {
	const trimmed = (val || "").trim();
	return HSC_BATCH_OPTIONS.includes(trimmed);
}
function isValidDateOfBirth(val) {
	const trimmed = (val || "").trim();
	if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return false;
	const parsed = Date.parse(`${trimmed}T00:00:00Z`);
	if (Number.isNaN(parsed)) return false;
	const year = Number(trimmed.slice(0, 4));
	const currentYear = (/* @__PURE__ */ new Date()).getUTCFullYear();
	return year >= 1990 && year <= currentYear - 10;
}
function validateSafeExternalUrl(raw) {
	const trimmed = (raw || "").trim();
	if (!trimmed) return null;
	if (/^(javascript|data|vbscript|file|blob):/i.test(trimmed)) return null;
	const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
	try {
		const parsed = new URL(candidate);
		if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
		if (!parsed.hostname || !parsed.hostname.includes(".")) return null;
		return parsed.href;
	} catch {
		return null;
	}
}
function validateSafeAttachmentUrl(raw) {
	const trimmed = (raw || "").trim();
	if (!trimmed) return null;
	if (trimmed.startsWith("/api/files/")) {
		if (/[<>'"`\s\\]/.test(trimmed)) return null;
		if (!/^\/api\/files\/[a-zA-Z0-9_.\-/]+$/.test(trimmed)) return null;
		return trimmed;
	}
	return validateSafeExternalUrl(trimmed);
}
function getInitials(name) {
	if (!name) return "HS";
	const parts = name.trim().split(/\s+/);
	if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
	return `${parts[0][0] || ""}${parts[parts.length - 1][0] || ""}`.toUpperCase();
}
// src/lib/pushClient.ts
function urlBase64ToUint8Array(base64String) {
	const base64 = (base64String + "=".repeat((4 - base64String.length % 4) % 4)).replace(/-/g, "+").replace(/_/g, "/");
	const rawData = window.atob(base64);
	const buffer = new ArrayBuffer(rawData.length);
	const outputArray = new Uint8Array(buffer);
	for (let i = 0; i < rawData.length; i++) outputArray[i] = rawData.charCodeAt(i);
	return outputArray;
}
async function endpointDeviceId(endpoint) {
	if (typeof crypto !== "undefined" && crypto.subtle && typeof TextEncoder !== "undefined") {
		const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(endpoint));
		return Array.from(new Uint8Array(buf)).slice(0, 16).map((b) => b.toString(16).padStart(2, "0")).join("");
	}
	let hash = 0;
	for (let i = 0; i < endpoint.length; i++) hash = (hash << 5) - hash + endpoint.charCodeAt(i) | 0;
	return `dev_${Math.abs(hash).toString(36)}`;
}
async function getIdTokenOrNull() {
	const user = firebaseAuth.currentUser;
	if (!user) return null;
	try {
		return await user.getIdToken();
	} catch {
		return null;
	}
}
function isPushSupportedInBrowser() {
	if (isNativeCapacitor()) return false;
	return typeof window !== "undefined" && "Notification" in window && "serviceWorker" in navigator && "PushManager" in window;
}
function detectInAppBrowser() {
	if (typeof navigator === "undefined") return null;
	const ua = navigator.userAgent || "";
	if (/FBAN|FBAV/i.test(ua)) return "Facebook";
	if (/Instagram/i.test(ua)) return "Instagram";
	if (/Messenger/i.test(ua)) return "Messenger";
	if (/WhatsApp/i.test(ua)) return "WhatsApp";
	if (/wv\b/i.test(ua)) return "In-App WebView";
	return null;
}
function isRunningInIframe() {
	if (typeof window === "undefined") return false;
	try {
		return window.self !== window.top;
	} catch {
		return true;
	}
}
async function registerPushServiceWorker() {
	if (isNativeCapacitor()) return null;
	if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return null;
	try {
		const reg = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
		await navigator.serviceWorker.ready;
		return reg;
	} catch {
		return null;
	}
}
/**
* Instructs the active Service Worker to cache loaded Formula Vault chunks, data modules,
* stylesheets, and fonts so students can open Formula Vault even when offline.
*/
async function cacheFormulaVaultOffline() {
	if (typeof window === "undefined" || !("serviceWorker" in navigator)) return false;
	try {
		const reg = await registerPushServiceWorker();
		const target = navigator.serviceWorker.controller || reg?.active;
		if (!target) return false;
		const urls = /* @__PURE__ */ new Set([
			"/",
			"/manifest.webmanifest",
			"/hsc-logo.svg"
		]);
		document.querySelectorAll("link[rel=\"stylesheet\"], link[rel=\"modulepreload\"], script[src]").forEach((el) => {
			const raw = el.getAttribute("href") || el.getAttribute("src");
			if (!raw) return;
			try {
				const parsed = new URL(raw, window.location.origin);
				if (parsed.origin === window.location.origin || parsed.hostname === "fonts.googleapis.com" || parsed.hostname === "fonts.gstatic.com") urls.add(parsed.href);
			} catch {}
		});
		if (typeof performance !== "undefined" && typeof performance.getEntriesByType === "function") {
			const resources = performance.getEntriesByType("resource");
			for (const entry of resources) try {
				const parsed = new URL(entry.name);
				if (parsed.origin === window.location.origin && (parsed.pathname.startsWith("/assets/") || parsed.pathname.includes("FormulaVault") || parsed.pathname.includes("hscFormulas") || parsed.pathname.includes("hscBanglaTranslations") || parsed.pathname.includes("i18n")) || parsed.hostname === "fonts.gstatic.com") urls.add(parsed.href);
			} catch {}
		}
		target.postMessage({
			type: "CACHE_FORMULA_VAULT",
			urls: Array.from(urls)
		});
		return true;
	} catch {
		return false;
	}
}
/**
* Instructs the active Service Worker to cache Academic Hub & Offline Quiz chunks,
* MCQ question banks, stylesheets, and fonts so offline quizzes load cleanly offline.
*/
async function cacheAcademicHubOffline() {
	if (typeof window === "undefined" || !("serviceWorker" in navigator)) return false;
	try {
		const reg = await registerPushServiceWorker();
		const target = navigator.serviceWorker.controller || reg?.active;
		if (!target) return false;
		const urls = /* @__PURE__ */ new Set([
			"/",
			"/manifest.webmanifest",
			"/hsc-logo.svg"
		]);
		document.querySelectorAll("link[rel=\"stylesheet\"], link[rel=\"modulepreload\"], script[src]").forEach((el) => {
			const raw = el.getAttribute("href") || el.getAttribute("src");
			if (!raw) return;
			try {
				const parsed = new URL(raw, window.location.origin);
				if (parsed.origin === window.location.origin || parsed.hostname === "fonts.googleapis.com" || parsed.hostname === "fonts.gstatic.com") urls.add(parsed.href);
			} catch {}
		});
		if (typeof performance !== "undefined" && typeof performance.getEntriesByType === "function") {
			const resources = performance.getEntriesByType("resource");
			for (const entry of resources) try {
				const parsed = new URL(entry.name);
				if (parsed.origin === window.location.origin && (parsed.pathname.startsWith("/assets/") || parsed.pathname.includes("AcademicHub") || parsed.pathname.includes("OfflineQuiz") || parsed.pathname.includes("HscProMockTest") || parsed.pathname.includes("hscMockTestBank") || parsed.pathname.includes("publicSeoCatalog") || parsed.pathname.includes("i18n")) || parsed.hostname === "fonts.gstatic.com") urls.add(parsed.href);
			} catch {}
		}
		target.postMessage({
			type: "CACHE_ACADEMIC_HUB",
			urls: Array.from(urls)
		});
		return true;
	} catch {
		return false;
	}
}
async function clearFormulaVaultApiCache() {
	if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
	try {
		const reg = await navigator.serviceWorker.getRegistration("/");
		(navigator.serviceWorker.controller || reg?.active)?.postMessage({ type: "CLEAR_FORMULA_API_CACHE" });
	} catch {}
}
/**
* Registers browser with backend Web Push (VAPID) AND persists subscription
* in Firestore (`push_devices`) so notifications work across restarts.
*/
async function syncExistingPushSubscription(uidOverride) {
	const uid = uidOverride || firebaseAuth.currentUser?.uid;
	if (!uid || !isPushSupportedInBrowser() || Notification.permission !== "granted") return false;
	try {
		const reg = await registerPushServiceWorker();
		if (!reg) return false;
		const keyRes = await fetch(resolveApiUrl("/api/push/vapid-key"));
		if (!keyRes.ok) return false;
		const publicKey = (await keyRes.json()).publicKey;
		if (!publicKey) return false;
		const expectedKeyBytes = urlBase64ToUint8Array(publicKey);
		let subscription = await reg.pushManager.getSubscription();
		if (subscription) {
			const existingAppKey = subscription.options?.applicationServerKey;
			let keyMatches = false;
			if (existingAppKey) {
				const existingBytes = new Uint8Array(existingAppKey);
				if (existingBytes.length === expectedKeyBytes.length) keyMatches = existingBytes.every((b, i) => b === expectedKeyBytes[i]);
			}
			if (!keyMatches) {
				await subscription.unsubscribe().catch(() => {});
				subscription = null;
			}
		}
		if (!subscription) subscription = await reg.pushManager.subscribe({
			userVisibleOnly: true,
			applicationServerKey: expectedKeyBytes
		});
		const token = await getIdTokenOrNull();
		if (!token) return false;
		const jsonSub = subscription.toJSON();
		const p256dh = jsonSub.keys?.p256dh || "";
		const auth = jsonSub.keys?.auth || "";
		if (jsonSub.endpoint && p256dh && auth) {
			const devId = await endpointDeviceId(jsonSub.endpoint);
			await setDoc(doc(firestoreDb, "push_devices", devId), {
				uid,
				endpoint: jsonSub.endpoint,
				p256dh,
				auth,
				vapid_key: publicKey,
				user_agent: navigator.userAgent.slice(0, 120),
				updated_at: (/* @__PURE__ */ new Date()).toISOString()
			}).catch(() => {});
		}
		return (await fetch(resolveApiUrl("/api/push/subscribe"), {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`
			},
			body: JSON.stringify({ subscription })
		})).ok;
	} catch {
		return false;
	}
}
async function enableDevicePushNotifications() {
	if (!isPushSupportedInBrowser()) return {
		ok: false,
		permission: "unsupported",
		message: "This browser or WebView does not support background Web Push notifications."
	};
	try {
		const perm = await Notification.requestPermission();
		if (perm === "granted") {
			const synced = await syncExistingPushSubscription();
			return {
				ok: synced,
				permission: perm,
				message: synced ? "Device alerts enabled! You will receive notifications even when the tab is closed." : "Permission granted, but push subscription sync failed. Check your connection and retry."
			};
		}
		if (perm === "denied") return {
			ok: false,
			permission: perm,
			message: "Notifications are blocked in browser site settings. Allow notifications for this site to enable alerts."
		};
		return {
			ok: false,
			permission: perm,
			message: "Notification prompt dismissed. Tap again whenever you want to allow alerts."
		};
	} catch {
		return {
			ok: false,
			permission: typeof Notification !== "undefined" ? Notification.permission : "default",
			message: "Unable to request notification permission in this context. Try opening directly in Chrome or Safari."
		};
	}
}
async function sendTestPushToSelf() {
	const token = await getIdTokenOrNull();
	if (!token) return {
		ok: false,
		message: "Sign in required before testing device alerts."
	};
	try {
		const res = await fetch(resolveApiUrl("/api/push/test"), {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`
			}
		});
		const data = await res.json().catch(() => ({}));
		if (!res.ok) return {
			ok: false,
			message: data.error || "Could not trigger test notification."
		};
		const delivered = data.delivered ?? 0;
		const attempted = data.attempted ?? 0;
		if (delivered > 0) return {
			ok: true,
			message: `Test push sent to ${delivered} registered device${delivered === 1 ? "" : "s"}.`
		};
		return {
			ok: false,
			message: attempted > 0 ? "Push endpoint rejected the test alert. Re-enable alerts on this device to refresh registration." : "No registered push device found for your account yet. Allow notifications first."
		};
	} catch {
		return {
			ok: false,
			message: "Push server could not be reached right now."
		};
	}
}
async function sendRemotePushAlert(payload) {
	const token = await getIdTokenOrNull();
	if (!token) return;
	try {
		await fetch(resolveApiUrl("/api/push/notify"), {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`
			},
			body: JSON.stringify(payload)
		});
	} catch {}
}
// src/lib/social.ts
function isValidGender(g) {
	return g === "male" || g === "female";
}
function formatGenderLabel(g, bn = false) {
	if (g === "male") return bn ? "পুরুষ (Male)" : "Male";
	if (g === "female") return bn ? "নারী (Female)" : "Female";
	return bn ? "অনির্ধারিত" : "Not Set";
}
function isAdminAccount(user) {
	if (!user) return false;
	return user.role === "admin" || Boolean(user.is_permanent_admin) || (user.email || "").trim().toLowerCase() === "ragibbasar488@gmail.com";
}
function getFriendRelation(currentUid, peerId, friendships) {
	const match = friendships.find((f) => f.users.includes(currentUid) && f.users.includes(peerId));
	if (!match) return {
		status: "none",
		friendship: null
	};
	if (match.status === "accepted") return {
		status: "accepted",
		friendship: match
	};
	if (match.status === "declined") return {
		status: "declined",
		friendship: match
	};
	if (match.requester_id === currentUid) return {
		status: "pending_sent",
		friendship: match
	};
	return {
		status: "pending_received",
		friendship: match
	};
}
function getBlockRelation(currentUid, peerId, userBlocks) {
	const blockedByMe = userBlocks.some((b) => b.blocker_uid === currentUid && b.blocked_uid === peerId);
	const blockedMe = userBlocks.some((b) => b.blocker_uid === peerId && b.blocked_uid === currentUid);
	return {
		blockedByMe,
		blockedMe,
		anyBlocked: blockedByMe || blockedMe
	};
}
function canBlockPeer(currentUser, target) {
	if (target.id === currentUser.id) return false;
	if (isAdminAccount(target)) return false;
	return true;
}
function canCallPeer(currentUser, target, friendships, userBlocks) {
	if (target.id === currentUser.id) return {
		allowed: false,
		reason: "Cannot call yourself."
	};
	if (isAdminAccount(currentUser)) return {
		allowed: true,
		reason: ""
	};
	const block = getBlockRelation(currentUser.id, target.id, userBlocks);
	if (block.blockedByMe) return {
		allowed: false,
		reason: "Unblock this student before calling."
	};
	if (block.blockedMe) return {
		allowed: false,
		reason: "You cannot call this user."
	};
	const rel = getFriendRelation(currentUser.id, target.id, friendships);
	if (rel.status === "accepted") return {
		allowed: true,
		reason: ""
	};
	if (rel.status === "pending_sent") return {
		allowed: false,
		reason: "Waiting for friend request acceptance before calling."
	};
	if (rel.status === "pending_received") return {
		allowed: false,
		reason: "Accept their friend request to unlock voice & video calls."
	};
	return {
		allowed: false,
		reason: "Send and accept a friend request to call this student."
	};
}
// src/lib/store.ts
function makeId(prefix) {
	return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
function nowIso() {
	return (/* @__PURE__ */ new Date()).toISOString();
}
function clampString(value, maxLen) {
	return (value || "").trim().slice(0, maxLen);
}
var VALID_NOTICE_CATEGORIES = [
	"Academic Update",
	"Exam & Routine",
	"Study Resources",
	"General Notice"
];
function normalizeNoticeCategory(raw) {
	const val = String(raw || "").trim();
	if (VALID_NOTICE_CATEGORIES.includes(val)) return val;
	return "General Notice";
}
var postLikeCache = /* @__PURE__ */ new Map();
var pollVoteCache = /* @__PURE__ */ new Map();
var sharedStreams = /* @__PURE__ */ new Map();
function subscribeSharedStream(key, createUpstream, onUpdate, onErr) {
	let entry = sharedStreams.get(key);
	if (!entry) {
		entry = {
			hasValue: false,
			lastValue: void 0,
			listeners: /* @__PURE__ */ new Set(),
			errorListeners: /* @__PURE__ */ new Set(),
			unsubscribe: null
		};
		sharedStreams.set(key, entry);
		const targetEntry = entry;
		targetEntry.unsubscribe = createUpstream((val) => {
			targetEntry.hasValue = true;
			targetEntry.lastValue = val;
			targetEntry.listeners.forEach((cb) => cb(val));
		}, (err) => {
			targetEntry.errorListeners.forEach((cb) => cb(err));
		});
	}
	entry.listeners.add(onUpdate);
	if (onErr) entry.errorListeners.add(onErr);
	if (entry.hasValue && entry.lastValue !== void 0) queueMicrotask(() => {
		if (entry?.listeners.has(onUpdate) && entry.lastValue !== void 0) onUpdate(entry.lastValue);
	});
	let unsubscribed = false;
	return () => {
		if (unsubscribed) return;
		unsubscribed = true;
		const current = sharedStreams.get(key);
		if (!current) return;
		current.listeners.delete(onUpdate);
		if (onErr) current.errorListeners.delete(onErr);
		if (current.listeners.size === 0) {
			current.unsubscribe?.();
			sharedStreams.delete(key);
		}
	};
}
function normalizeUserGender(raw) {
	const val = String(raw || "").trim().toLowerCase();
	if (val === "male" || val === "female") return val;
	return "";
}
function normalizeGenderVerifiedStatus(raw) {
	const val = String(raw || "").trim().toLowerCase();
	if (val === "pending" || val === "verified" || val === "flagged") return val;
	return "unverified";
}
function mapProfileToUser(uid, profile, priv) {
	const lastSeen = String(profile.last_seen_at || "");
	return {
		id: uid,
		email: String(priv?.email || ""),
		full_name: String(profile.full_name || "HSC Student"),
		nickname: String(profile.nickname || ""),
		section: normalizeAcademicGroup(String(profile.section || "")),
		gender: normalizeUserGender(profile.gender),
		gender_verified_status: normalizeGenderVerifiedStatus(profile.gender_verified_status),
		google_display_name: priv?.google_display_name ? String(priv.google_display_name) : void 0,
		google_photo_url: priv?.google_photo_url ? String(priv.google_photo_url) : void 0,
		google_email_verified: priv && typeof priv.google_email_verified === "boolean" ? priv.google_email_verified : void 0,
		verification_selfie_url: priv?.verification_selfie_url ? String(priv.verification_selfie_url) : void 0,
		verification_submitted_at: priv?.verification_submitted_at ? String(priv.verification_submitted_at) : void 0,
		verification_note: priv?.verification_note ? String(priv.verification_note) : void 0,
		date_of_birth: String(priv?.date_of_birth || ""),
		hsc_batch: String(profile.hsc_batch || ""),
		college_name: String(profile.college_name || ""),
		bio: String(profile.bio || ""),
		avatar_url: String(profile.avatar_url || ""),
		tshirt_size: String(profile.tshirt_size || ""),
		role: profile.role === "admin" ? "admin" : "student",
		status: profile.status || "pending",
		status_reason: String(priv?.status_reason || ""),
		is_permanent_admin: Boolean(profile.is_permanent_admin),
		profile_completed: Number(profile.profile_completed || 0),
		last_seen_at: lastSeen,
		created_at: String(profile.created_at || ""),
		is_online: isUserOnline(lastSeen)
	};
}
async function writeAuditLog(actor, action, targetType, targetId, metadata = "", details) {
	const id = makeId("log");
	const ts = details?.timestamp || nowIso();
	const entry = {
		user_id: clampString(details?.userId || targetId || actor.id, 128),
		previous_value: clampString(details?.previousValue ?? "", 120),
		new_value: clampString(details?.newValue ?? "", 120),
		timestamp: ts,
		actor_id: clampString(actor.id, 128),
		actor_name: clampString(actor.full_name, 120),
		actor_email: clampString(actor.email, 160),
		action: clampString(action, 100),
		target_type: clampString(targetType, 60),
		target_id: clampString(targetId, 128),
		metadata: clampString(metadata, 400),
		created_at: ts
	};
	try {
		await setDoc(doc(db, "audit_logs", id), entry);
		return {
			id,
			...entry
		};
	} catch (err) {
		console.warn("Audit log write skipped:", err);
		return null;
	}
}
async function logAdminAction(params) {
	const currentAuthUser = firebaseAuth.currentUser;
	const actorId = clampString(params.actorId || currentAuthUser?.uid || "", 128);
	if (!actorId) return null;
	const targetUserId = clampString(params.targetUserId || actorId, 128);
	const actorName = clampString(params.actorName || currentAuthUser?.displayName || "System", 120);
	const actorEmail = clampString(params.actorEmail || currentAuthUser?.email || "", 160);
	const ts = params.timestamp || nowIso();
	return writeAuditLog({
		id: actorId,
		full_name: actorName,
		email: actorEmail
	}, params.actionType, params.targetType || "user", targetUserId, params.metadata || `${params.actionType}: ${params.oldValue || "none"} -> ${params.newValue || "none"}`, {
		userId: targetUserId,
		previousValue: params.oldValue,
		newValue: params.newValue,
		timestamp: ts
	});
}
function validatePrimaryIdentityProvider(fbUser) {
	const providers = Array.isArray(fbUser.providerData) ? fbUser.providerData : [];
	const primaryProvider = providers.find((p) => p?.providerId === "google.com") || providers[0] || null;
	const primaryEmail = (primaryProvider?.email || fbUser.email || "").trim().toLowerCase();
	const accountEmail = (fbUser.email || "").trim().toLowerCase();
	if (!primaryProvider || !primaryProvider.providerId) throw new Error("No verified primary identity provider was returned for this account.");
	if (!primaryEmail || !accountEmail || !primaryEmail.includes("@")) throw new Error("Your primary identity provider did not provide a valid email address.");
	if (primaryEmail !== accountEmail) throw new Error("Primary identity provider email mismatch detected. Please sign in again.");
	if (!fbUser.emailVerified && accountEmail !== "ragibbasar488@gmail.com") throw new Error("Your primary identity provider email must be verified before continuing.");
	return {
		providerId: primaryProvider.providerId,
		email: primaryEmail,
		displayName: clampString(primaryProvider.displayName || fbUser.displayName || "", 120),
		photoURL: clampString(primaryProvider.photoURL || fbUser.photoURL || "", 1024),
		emailVerified: Boolean(fbUser.emailVerified)
	};
}
function verifyGenderGroupAccess(user, room) {
	if (isAdminAccount(user)) return {
		allowed: true,
		reason: ""
	};
	if (user.gender_verified_status === "flagged") return {
		allowed: false,
		reason: "Your gender verification status is flagged for review. Gender-filtered rooms are locked until verified."
	};
	const requiredGender = room === "male_group" ? "male" : "female";
	if (!isValidGender(user.gender) || user.gender !== requiredGender) return {
		allowed: false,
		reason: room === "male_group" ? "Access denied: Male-Only Group is strictly restricted to verified Male members." : "Access denied: Female-Only Group is strictly restricted to verified Female members."
	};
	return {
		allowed: true,
		reason: ""
	};
}
async function logCrossGenderAccessAttempt(user, room, source) {
	return logAdminAction({
		actorId: user.id,
		targetUserId: user.id,
		actionType: "cross_gender_access_blocked",
		oldValue: user.gender || "unset",
		newValue: room,
		actorName: user.full_name,
		actorEmail: user.email,
		targetType: "gender_room",
		metadata: `Blocked unauthorized cross-gender access to ${room} from ${clampString(source, 48)} (status=${user.gender_verified_status || "unverified"}).`
	});
}
async function logAdminGenderRoomAccess(actor, room) {
	return logAdminAction({
		actorId: actor.id,
		targetUserId: actor.id,
		actionType: "admin_gender_room_override",
		oldValue: actor.gender || "unset",
		newValue: room === "male_group" ? "male_group_view" : "female_group_view",
		actorName: actor.full_name,
		actorEmail: actor.email,
		targetType: "gender_room",
		metadata: `Admin (${actor.full_name}) opened ${room === "male_group" ? "Male-Only Group" : "Female-Only Group"} via admin override access.`
	});
}
async function seedInitialPlatformDataIfNeeded(adminUid, adminName, adminAvatar) {
	try {
		const [welcomeSnap, inviteSnap] = await Promise.all([getDoc(doc(db, "notices", "notice_welcome")), getDoc(doc(db, "invite_codes", "HSC2027JOIN"))]);
		if (welcomeSnap.exists() || inviteSnap.exists()) return;
		const ts = nowIso();
		const batch = writeBatch(db);
		batch.set(doc(db, "invite_codes", "HSC2027JOIN"), {
			code: "HSC2027JOIN",
			label: "HSC Bangladesh General Invite",
			max_uses: 1e3,
			uses_count: 0,
			active: true,
			creator_name: clampString(adminName, 120),
			created_at: ts
		});
		batch.set(doc(db, "notices", "notice_welcome"), {
			author_id: adminUid,
			title: "Welcome to HSC ULTIMATE OS — Bangladesh HSC Academic Platform",
			content: "Connect across Science, Arts / Humanities, and Commerce / Business Studies. Share study notes, external links, PDFs and documents in chat, organize chapters in Academic Hub, and stay updated on board exam notices.",
			category: "General Notice",
			pinned: true,
			image_url: "",
			author_name: clampString(adminName, 120),
			author_avatar: clampString(adminAvatar, 1024),
			created_at: ts,
			updated_at: ts
		});
		const pollDeadline = new Date(Date.now() + 2592e6).toISOString();
		batch.set(doc(db, "polls", "poll_study_format"), {
			created_by: adminUid,
			creator_name: clampString(adminName, 120),
			question: "Which weekly HSC study session format helps your board prep most?",
			description: "Community poll across Science, Arts / Humanities, and Commerce students — 1 vote per student.",
			deadline_at: pollDeadline,
			is_closed: false,
			options: [
				{
					id: "opt_cq_solve",
					label: "Creative Question (CQ) Group Solving",
					sort_order: 0,
					votes_count: 0
				},
				{
					id: "opt_mcq_drill",
					label: "Timed MCQ Chapter Drills",
					sort_order: 1,
					votes_count: 0
				},
				{
					id: "opt_pdf_share",
					label: "Lecture PDF & Handnote Exchange",
					sort_order: 2,
					votes_count: 0
				}
			],
			total_votes: 0,
			created_at: ts
		});
		await batch.commit();
	} catch (err) {
		console.warn("Initial platform seed skipped:", err);
	}
}
async function syncAuthenticatedUser(fbUser, inviteCode, selectedGender) {
	const uid = fbUser.uid;
	const validatedIdentity = validatePrimaryIdentityProvider(fbUser);
	const email = validatedIdentity.email;
	const isFounder = email === PERMANENT_ADMIN_EMAIL;
	const ts = nowIso();
	const profileRef = doc(db, "profiles", uid);
	const privRef = doc(db, "user_private", uid);
	let profileSnap;
	let privSnap;
	try {
		[profileSnap, privSnap] = await Promise.all([getDoc(profileRef), getDoc(privRef)]);
	} catch (err) {
		handleFirestoreError(err, OperationType.GET, `profiles/${uid}`);
	}
	const googleDisplayName = validatedIdentity.displayName;
	const googlePhotoUrl = validatedIdentity.photoURL;
	const googleEmailVerified = validatedIdentity.emailVerified;
	if (profileSnap.exists()) {
		const existingData = profileSnap.data();
		let existingPriv = privSnap.exists() ? privSnap.data() : null;
		const rawLegacyDob = typeof existingData.date_of_birth === "string" ? existingData.date_of_birth.trim() : "";
		const legacyDob = isValidDateOfBirth(rawLegacyDob) ? rawLegacyDob : "";
		if (!existingPriv) {
			const createdPriv = {
				uid,
				email: clampString(email, 160),
				date_of_birth: legacyDob,
				status_reason: "",
				google_display_name: googleDisplayName,
				google_photo_url: googlePhotoUrl,
				google_email_verified: googleEmailVerified,
				created_at: String(existingData.created_at || ts)
			};
			try {
				await setDoc(privRef, createdPriv);
				existingPriv = createdPriv;
			} catch (err) {
				handleFirestoreError(err, OperationType.CREATE, `user_private/${uid}`);
			}
		} else {
			const privPatch = {};
			if (existingPriv.google_display_name === void 0 || existingPriv.google_display_name !== googleDisplayName || existingPriv.google_photo_url !== googlePhotoUrl || existingPriv.google_email_verified !== googleEmailVerified) {
				privPatch.google_display_name = googleDisplayName;
				privPatch.google_photo_url = googlePhotoUrl;
				privPatch.google_email_verified = googleEmailVerified;
			}
			if (legacyDob && !existingPriv.date_of_birth) privPatch.date_of_birth = legacyDob;
			if (Object.keys(privPatch).length > 0) try {
				await updateDoc(privRef, privPatch);
				existingPriv = {
					...existingPriv,
					...privPatch
				};
			} catch {}
		}
		if ("date_of_birth" in existingData) await updateDoc(profileRef, { date_of_birth: deleteField() }).catch(() => {});
		if (isFounder) {
			try {
				await setDoc(doc(db, "admins", uid), {
					uid,
					email: clampString(email, 160),
					granted_by: "system_founder",
					created_at: String(existingData.created_at || ts)
				});
				if (existingData.role !== "admin" || existingData.status !== "approved" || existingData.is_permanent_admin !== true) await updateDoc(profileRef, {
					role: "admin",
					status: "approved",
					is_permanent_admin: true
				});
			} catch (err) {
				handleFirestoreError(err, OperationType.UPDATE, `profiles/${uid}`);
			}
			await seedInitialPlatformDataIfNeeded(uid, String(existingData.full_name || fbUser.displayName || "Founder Admin"), String(existingData.avatar_url || fbUser.photoURL || ""));
			return mapProfileToUser(uid, {
				...existingData,
				role: "admin",
				status: "approved",
				is_permanent_admin: true
			}, {
				...existingPriv || {},
				email
			});
		}
		return mapProfileToUser(uid, existingData, existingPriv || {
			email,
			status_reason: ""
		});
	}
	const normalizedCode = (inviteCode || "").trim().toUpperCase();
	let initialStatus = isFounder ? "approved" : "pending";
	let usedCode = "";
	if (!isFounder && normalizedCode) {
		let invSnap;
		try {
			invSnap = await getDoc(doc(db, "invite_codes", normalizedCode));
		} catch (err) {
			handleFirestoreError(err, OperationType.GET, `invite_codes/${normalizedCode}`);
		}
		if (!invSnap.exists()) throw new Error("Invitation code not found. Leave the code blank to request Admin approval.");
		const inv = invSnap.data();
		if (!inv.active || Number(inv.uses_count || 0) >= Number(inv.max_uses || 0)) throw new Error("This invitation code has expired or reached its usage limit.");
		initialStatus = "approved";
		usedCode = normalizedCode;
	}
	const displayName = clampString(fbUser.displayName || email.split("@")[0] || "HSC Student", 120);
	const photoUrl = clampString(fbUser.photoURL || "", 1024);
	const newProfile = {
		uid,
		full_name: displayName,
		nickname: "",
		section: "",
		gender: normalizeUserGender(selectedGender),
		gender_verified_status: "unverified",
		hsc_batch: "",
		college_name: "",
		bio: "",
		avatar_url: photoUrl,
		tshirt_size: "N/A",
		role: isFounder ? "admin" : "student",
		status: initialStatus,
		is_permanent_admin: isFounder,
		profile_completed: 0,
		invite_code_used: usedCode,
		last_seen_at: ts,
		created_at: ts
	};
	const newPriv = {
		uid,
		email: clampString(email, 160),
		date_of_birth: "",
		status_reason: "",
		google_display_name: googleDisplayName,
		google_photo_url: googlePhotoUrl,
		google_email_verified: googleEmailVerified,
		created_at: ts
	};
	try {
		await setDoc(profileRef, newProfile);
		await setDoc(privRef, newPriv);
		if (usedCode) await updateDoc(doc(db, "invite_codes", usedCode), { uses_count: increment(1) });
		if (isFounder) await setDoc(doc(db, "admins", uid), {
			uid,
			email: clampString(email, 160),
			granted_by: "system_founder",
			created_at: ts
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `profiles/${uid}`);
	}
	if (isFounder) await seedInitialPlatformDataIfNeeded(uid, displayName, photoUrl);
	if (isValidGender(newProfile.gender)) await writeAuditLog({
		id: uid,
		full_name: displayName,
		email
	}, "gender_selected", "user", uid, `Initial gender selected during signup: unset -> ${newProfile.gender}`, {
		userId: uid,
		previousValue: "unset",
		newValue: newProfile.gender,
		timestamp: ts
	});
	return mapProfileToUser(uid, newProfile, newPriv);
}
async function redeemInviteCodeForPendingUser(uid, code) {
	const normalizedCode = code.trim().toUpperCase();
	if (!normalizedCode) throw new Error("Enter an invitation code.");
	const invRef = doc(db, "invite_codes", normalizedCode);
	let invSnap;
	try {
		invSnap = await getDoc(invRef);
	} catch (err) {
		handleFirestoreError(err, OperationType.GET, `invite_codes/${normalizedCode}`);
	}
	if (!invSnap.exists()) throw new Error("Invitation code not found.");
	const inv = invSnap.data();
	if (!inv.active || Number(inv.uses_count || 0) >= Number(inv.max_uses || 0)) throw new Error("This invitation code is inactive or full.");
	try {
		await updateDoc(doc(db, "profiles", uid), {
			status: "approved",
			invite_code_used: normalizedCode
		});
		await updateDoc(invRef, { uses_count: increment(1) });
		const [pSnap, privSnap] = await Promise.all([getDoc(doc(db, "profiles", uid)), getDoc(doc(db, "user_private", uid))]);
		return mapProfileToUser(uid, pSnap.data() || {}, privSnap.data() || null);
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `profiles/${uid}`);
	}
}
async function saveProfileData(uid, payload) {
	const canonicalSection = normalizeAcademicGroup(payload.section);
	if (!isOfficialAcademicGroup(canonicalSection)) throw new Error("Please select your HSC academic group (Science, Arts / Humanities, or Commerce / Business Studies).");
	const cleanName = clampString(payload.fullName, 120);
	if (!cleanName) throw new Error("Full name is required.");
	const cleanDob = clampString(payload.dateOfBirth, 16);
	if (!isValidDateOfBirth(cleanDob)) throw new Error("Please enter a valid Date of Birth.");
	const cleanBatch = clampString(payload.hscBatch, 24);
	if (!isValidHscBatch(cleanBatch)) throw new Error("Please select your HSC Batch (e.g. HSC 2027).");
	const cleanCollege = clampString(payload.collegeName, 140);
	if (!cleanCollege) throw new Error("College name is required.");
	try {
		const existingSnap = await getDoc(doc(db, "profiles", uid));
		const existingData = existingSnap.exists() ? existingSnap.data() : {};
		const existingGender = normalizeUserGender(existingData.gender);
		const requestedGender = normalizeUserGender(payload.gender);
		let resolvedGender = existingGender;
		if (isValidGender(existingGender)) resolvedGender = existingGender;
		else if (isValidGender(requestedGender)) resolvedGender = requestedGender;
		if (!isValidGender(resolvedGender)) throw new Error("Please select Male or Female to continue.");
		await updateDoc(doc(db, "profiles", uid), {
			full_name: cleanName,
			nickname: clampString(payload.nickname, 60),
			section: canonicalSection,
			gender: resolvedGender,
			date_of_birth: deleteField(),
			hsc_batch: cleanBatch,
			college_name: cleanCollege,
			bio: clampString(payload.bio, 300),
			tshirt_size: "N/A",
			avatar_url: clampString(payload.avatarUrl, 1024),
			profile_completed: 1,
			last_seen_at: nowIso()
		});
		const privRef = doc(db, "user_private", uid);
		if ((await getDoc(privRef).catch(() => null))?.exists()) await updateDoc(privRef, { date_of_birth: cleanDob });
		else {
			const authEmail = clampString(firebaseAuth.currentUser?.email || "", 160) || `${uid}@hsc-os.local`;
			await setDoc(privRef, {
				uid,
				email: authEmail,
				date_of_birth: cleanDob,
				status_reason: "",
				created_at: String(existingData.created_at || nowIso())
			});
		}
		const [pSnap, privSnap] = await Promise.all([getDoc(doc(db, "profiles", uid)), getDoc(privRef)]);
		const privData = privSnap.exists() ? privSnap.data() : null;
		const actorEmail = clampString(String(privData?.email || firebaseAuth.currentUser?.email || ""), 160);
		if (existingGender !== resolvedGender) await logAdminAction({
			actorId: uid,
			targetUserId: uid,
			actionType: existingGender ? "gender_changed" : "gender_selected",
			oldValue: existingGender || "unset",
			newValue: resolvedGender,
			actorName: cleanName,
			actorEmail,
			targetType: "user",
			metadata: `Gender ${existingGender ? "changed" : "selected"}: ${existingGender || "unset"} -> ${resolvedGender}`
		});
		else {
			const oldSummary = `${String(existingData.full_name || "Student")} · ${String(existingData.section || "unset")} · ${String(existingData.hsc_batch || "unset")}`;
			const newSummary = `${cleanName} · ${canonicalSection} · ${cleanBatch}`;
			await logAdminAction({
				actorId: uid,
				targetUserId: uid,
				actionType: "profile_updated",
				oldValue: clampString(oldSummary, 120),
				newValue: clampString(newSummary, 120),
				actorName: cleanName,
				actorEmail,
				targetType: "user",
				metadata: `Profile updated (${canonicalSection}, ${cleanBatch}, ${cleanCollege})`
			});
		}
		return mapProfileToUser(uid, pSnap.data() || {}, privSnap.data() || null);
	} catch (err) {
		if (err instanceof Error && (err.message === "Please select Male or Female to continue." || err.message.startsWith("Please enter") || err.message.startsWith("Please select") || err.message.endsWith("required."))) throw err;
		handleFirestoreError(err, OperationType.UPDATE, `profiles/${uid}`);
	}
}
async function updateLastSeenHeartbeat(uid) {
	try {
		await updateDoc(doc(db, "profiles", uid), { last_seen_at: nowIso() });
	} catch {}
}
function subscribeToApprovedStudents(onUpdate, onErr) {
	return subscribeSharedStream("approved_students", (emit, emitError) => {
		const q = query(collection(db, "profiles"), where("status", "==", "approved"));
		return onSnapshot(q, (snap) => {
			emit(snap.docs.map((d) => mapProfileToUser(d.id, d.data())).sort((a, b) => a.full_name.localeCompare(b.full_name)));
		}, (err) => {
			console.error("Students subscription error:", err);
			emitError(err);
		});
	}, onUpdate, onErr);
}
async function fetchStudentProfile(uid, viewerIsAdmin = false) {
	try {
		const canReadPrivate = viewerIsAdmin || firebaseAuth.currentUser?.uid === uid;
		const [pSnap, postsSnap, privSnap] = await Promise.all([
			getDoc(doc(db, "profiles", uid)),
			getDocs(query(collection(db, "posts"), where("user_id", "==", uid))),
			canReadPrivate ? getDoc(doc(db, "user_private", uid)).catch(() => null) : Promise.resolve(null)
		]);
		if (!pSnap.exists()) throw new Error("Student profile not found.");
		const privData = privSnap && privSnap.exists() ? privSnap.data() : null;
		const student = mapProfileToUser(pSnap.id, pSnap.data(), privData);
		student.posts_count = postsSnap.size;
		return {
			student,
			postsCount: postsSnap.size
		};
	} catch (err) {
		handleFirestoreError(err, OperationType.GET, `profiles/${uid}`);
	}
}
function subscribeToFeedPosts(currentUid, authorUid, onUpdate, onErr) {
	const baseQuery = authorUid ? query(collection(db, "posts"), where("user_id", "==", authorUid), orderBy("created_at", "desc"), limit(50)) : query(collection(db, "posts"), orderBy("created_at", "desc"), limit(60));
	return onSnapshot(baseQuery, async (snap) => {
		try {
			onUpdate(await Promise.all(snap.docs.map(async (d) => {
				const data = d.data();
				const cacheKey = `${currentUid}__${d.id}`;
				let liked = postLikeCache.get(cacheKey);
				if (liked === void 0) {
					try {
						liked = (await getDoc(doc(db, "posts", d.id, "likes", currentUid))).exists();
					} catch {
						liked = false;
					}
					postLikeCache.set(cacheKey, liked);
				}
				return {
					id: d.id,
					user_id: String(data.user_id || ""),
					content: String(data.content || ""),
					image_url: String(data.image_url || ""),
					voice_url: String(data.voice_url || ""),
					voice_duration: Number(data.voice_duration || 0),
					shares_count: Number(data.shares_count || 0),
					likes_count: Number(data.likes_count || 0),
					comments_count: Number(data.comments_count || 0),
					created_at: String(data.created_at || ""),
					author_name: String(data.author_name || "HSC Student"),
					author_nickname: String(data.author_nickname || ""),
					author_section: normalizeAcademicGroup(String(data.author_section || "")),
					author_avatar: String(data.author_avatar || ""),
					author_role: data.author_role === "admin" ? "admin" : "student",
					liked_by_me: liked
				};
			})));
		} catch (err) {
			onErr?.(err instanceof Error ? err : /* @__PURE__ */ new Error("Failed to read feed posts."));
		}
	}, (err) => {
		console.error("Posts subscription error:", err);
		onErr?.(err);
	});
}
async function createPost(author, payload) {
	const id = makeId("post");
	const ts = nowIso();
	const docData = {
		user_id: author.id,
		content: clampString(payload.content, 4e3),
		image_url: clampString(payload.imageUrl, 1024),
		voice_url: clampString(payload.voiceUrl, 1024),
		voice_duration: Math.max(0, Math.min(600, Number(payload.voiceDuration || 0))),
		shares_count: 0,
		likes_count: 0,
		comments_count: 0,
		author_name: clampString(author.full_name, 120),
		author_nickname: clampString(author.nickname, 60),
		author_section: clampString(normalizeAcademicGroup(author.section), 60),
		author_avatar: clampString(author.avatar_url, 1024),
		author_role: author.role,
		created_at: ts
	};
	try {
		await setDoc(doc(db, "posts", id), docData);
		const snippet = clampString(payload.content, 160);
		sendRemotePushAlert({
			kind: "post",
			title: `${author.full_name} posted in HSC Study Feed`,
			body: snippet || (payload.imageUrl ? "Shared a study photo in the feed" : "Shared a new voice note"),
			tag: `post_${id}`,
			tab: "feed"
		});
		return {
			id,
			...docData,
			liked_by_me: false
		};
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `posts/${id}`);
	}
}
async function togglePostLike(postId, uid) {
	const postRef = doc(db, "posts", postId);
	const likeRef = doc(db, "posts", postId, "likes", uid);
	try {
		const result = await runTransaction(db, async (tx) => {
			const [postSnap, likeSnap] = await Promise.all([tx.get(postRef), tx.get(likeRef)]);
			if (!postSnap.exists()) throw new Error("Post no longer exists.");
			const currentCount = Number(postSnap.data().likes_count || 0);
			if (likeSnap.exists()) {
				const next = Math.max(0, currentCount - 1);
				tx.delete(likeRef);
				tx.update(postRef, { likes_count: next });
				return {
					liked: false,
					likes_count: next
				};
			} else {
				const next = currentCount + 1;
				tx.set(likeRef, {
					uid,
					created_at: nowIso()
				});
				tx.update(postRef, { likes_count: next });
				return {
					liked: true,
					likes_count: next
				};
			}
		});
		postLikeCache.set(`${uid}__${postId}`, result.liked);
		return result;
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, `posts/${postId}/likes/${uid}`);
	}
}
async function incrementPostShare(postId) {
	const postRef = doc(db, "posts", postId);
	try {
		return await runTransaction(db, async (tx) => {
			const snap = await tx.get(postRef);
			if (!snap.exists()) return 0;
			const next = Number(snap.data().shares_count || 0) + 1;
			tx.update(postRef, { shares_count: next });
			return next;
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `posts/${postId}`);
	}
}
async function deletePost(postId) {
	try {
		await deleteDoc(doc(db, "posts", postId));
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `posts/${postId}`);
	}
}
async function fetchPostComments(postId) {
	try {
		return (await getDocs(query(collection(db, "posts", postId, "comments"), orderBy("created_at", "asc")))).docs.map((d) => {
			const data = d.data();
			return {
				id: d.id,
				post_id: postId,
				user_id: String(data.user_id || ""),
				content: String(data.content || ""),
				created_at: String(data.created_at || ""),
				author_name: String(data.author_name || "HSC Student"),
				author_nickname: String(data.author_nickname || ""),
				author_section: normalizeAcademicGroup(String(data.author_section || "")),
				author_avatar: String(data.author_avatar || ""),
				author_role: data.author_role === "admin" ? "admin" : "student"
			};
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.LIST, `posts/${postId}/comments`);
	}
}
async function addPostComment(postId, author, content) {
	const commentId = makeId("cmt");
	const postRef = doc(db, "posts", postId);
	const commentRef = doc(db, "posts", postId, "comments", commentId);
	const ts = nowIso();
	const docData = {
		post_id: postId,
		user_id: author.id,
		content: clampString(content, 1500),
		author_name: clampString(author.full_name, 120),
		author_nickname: clampString(author.nickname, 60),
		author_section: clampString(normalizeAcademicGroup(author.section), 60),
		author_avatar: clampString(author.avatar_url, 1024),
		author_role: author.role,
		created_at: ts
	};
	try {
		const nextCount = await runTransaction(db, async (tx) => {
			const pSnap = await tx.get(postRef);
			if (!pSnap.exists()) throw new Error("Post not found.");
			const next = Number(pSnap.data().comments_count || 0) + 1;
			tx.set(commentRef, docData);
			tx.update(postRef, { comments_count: next });
			return next;
		});
		return {
			comment: {
				id: commentId,
				...docData
			},
			comments_count: nextCount
		};
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `posts/${postId}/comments/${commentId}`);
	}
}
async function deletePostComment(postId, commentId) {
	const postRef = doc(db, "posts", postId);
	const commentRef = doc(db, "posts", postId, "comments", commentId);
	try {
		return await runTransaction(db, async (tx) => {
			const pSnap = await tx.get(postRef);
			const next = Math.max(0, Number(pSnap.data()?.comments_count || 1) - 1);
			tx.delete(commentRef);
			if (pSnap.exists()) tx.update(postRef, { comments_count: next });
			return next;
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `posts/${postId}/comments/${commentId}`);
	}
}
function getDmThreadId(uidA, uidB) {
	return [uidA, uidB].sort().join("__");
}
function mapChatMessageDoc(id, data, room) {
	return {
		id,
		sender_id: String(data.sender_id || ""),
		recipient_id: room === "dm" ? String(data.recipient_id || "") : null,
		room,
		content: String(data.content || ""),
		image_url: String(data.image_url || ""),
		voice_url: String(data.voice_url || ""),
		voice_duration: Number(data.voice_duration || 0),
		attachment_url: String(data.attachment_url || ""),
		attachment_name: data.attachment_name ? sanitizeFilename(String(data.attachment_name)) : "",
		attachment_type: String(data.attachment_type || ""),
		attachment_size: Number(data.attachment_size || 0),
		read_at: room === "dm" && data.read_at ? String(data.read_at) : null,
		created_at: String(data.created_at || ""),
		sender_name: String(data.sender_name || "HSC Student"),
		sender_nickname: String(data.sender_nickname || ""),
		sender_section: normalizeAcademicGroup(String(data.sender_section || "")),
		sender_avatar: String(data.sender_avatar || ""),
		sender_role: data.sender_role === "admin" ? "admin" : "student"
	};
}
function subscribeToBatchMessages(onUpdate, onErr) {
	const q = query(collection(db, "batch_messages"), orderBy("created_at", "asc"), limit(150));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => mapChatMessageDoc(d.id, d.data(), "batch")));
	}, (err) => {
		console.error("Group chat error:", err);
		onErr?.(err);
	});
}
async function sendBatchMessage(sender, payload) {
	const id = makeId("bmsg");
	const att = payload.attachment;
	try {
		await setDoc(doc(db, "batch_messages", id), {
			sender_id: sender.id,
			room: "batch",
			content: clampString(payload.content, 3e3),
			image_url: clampString(payload.imageUrl, 1024),
			voice_url: clampString(payload.voiceUrl, 1024),
			voice_duration: Math.max(0, Math.min(600, Number(payload.voiceDuration || 0))),
			attachment_url: att ? clampString(att.url, 2048) : "",
			attachment_name: att ? clampString(sanitizeFilename(att.name), 160) : "",
			attachment_type: att ? clampString(att.mimeType, 120) : "",
			attachment_size: att ? Math.max(0, Math.min(15728640, Math.round(att.size))) : 0,
			sender_name: clampString(sender.full_name, 120),
			sender_nickname: clampString(sender.nickname, 60),
			sender_section: clampString(normalizeAcademicGroup(sender.section), 60),
			sender_avatar: clampString(sender.avatar_url, 1024),
			sender_role: sender.role,
			created_at: nowIso()
		});
		const snippet = clampString(payload.content, 160);
		const fallbackBody = att ? `Shared file: ${sanitizeFilename(att.name)}` : payload.voiceUrl ? "Sent a voice message" : "Sent a photo";
		sendRemotePushAlert({
			kind: "batch",
			title: `${sender.full_name} · HSC Group Chat`,
			body: snippet || fallbackBody,
			tag: `bmsg_${id}`,
			tab: "messages"
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `batch_messages/${id}`);
	}
}
async function deleteBatchMessage(msgId) {
	try {
		await deleteDoc(doc(db, "batch_messages", msgId));
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `batch_messages/${msgId}`);
	}
}
function getGenderGroupCollection(room) {
	return room === "male_group" ? "male_group_messages" : "female_group_messages";
}
function subscribeToGenderGroupMessages(room, onUpdate, onErr) {
	const colName = getGenderGroupCollection(room);
	const q = query(collection(db, colName), orderBy("created_at", "asc"), limit(150));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => mapChatMessageDoc(d.id, d.data(), room)));
	}, (err) => {
		console.error(`${room} chat error:`, err);
		onErr?.(err);
	});
}
async function sendGenderGroupMessage(sender, room, payload) {
	const accessCheck = verifyGenderGroupAccess(sender, room);
	if (!accessCheck.allowed) {
		logCrossGenderAccessAttempt(sender, room, "sendGenderGroupMessage");
		throw new Error(accessCheck.reason);
	}
	const colName = getGenderGroupCollection(room);
	const id = makeId(room === "male_group" ? "mmsg" : "fmsg");
	const att = payload.attachment;
	try {
		await setDoc(doc(db, colName, id), {
			sender_id: sender.id,
			room,
			content: clampString(payload.content, 3e3),
			image_url: clampString(payload.imageUrl, 1024),
			voice_url: clampString(payload.voiceUrl, 1024),
			voice_duration: Math.max(0, Math.min(600, Number(payload.voiceDuration || 0))),
			attachment_url: att ? clampString(att.url, 2048) : "",
			attachment_name: att ? clampString(sanitizeFilename(att.name), 160) : "",
			attachment_type: att ? clampString(att.mimeType, 120) : "",
			attachment_size: att ? Math.max(0, Math.min(15728640, Math.round(att.size))) : 0,
			sender_name: clampString(sender.full_name, 120),
			sender_nickname: clampString(sender.nickname, 60),
			sender_section: clampString(normalizeAcademicGroup(sender.section), 60),
			sender_avatar: clampString(sender.avatar_url, 1024),
			sender_role: sender.role,
			created_at: nowIso()
		});
		const snippet = clampString(payload.content, 160);
		const fallbackBody = att ? `Shared file: ${sanitizeFilename(att.name)}` : payload.voiceUrl ? "Sent a voice message" : "Sent a photo";
		const roomTitle = room === "male_group" ? "Male-Only Group" : "Female-Only Group";
		sendRemotePushAlert({
			kind: "batch",
			title: `${sender.full_name} · ${roomTitle}`,
			body: snippet || fallbackBody,
			tag: `${room}_${id}`,
			tab: "messages"
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `${colName}/${id}`);
	}
}
async function deleteGenderGroupMessage(room, msgId) {
	const colName = getGenderGroupCollection(room);
	try {
		await deleteDoc(doc(db, colName, msgId));
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `${colName}/${msgId}`);
	}
}
function subscribeToDmThreads(currentUid, onUpdate, onErr) {
	return subscribeSharedStream(`dm_threads:${currentUid}`, (emit, emitError) => {
		const q = query(collection(db, "dm_threads"), where("participants", "array-contains", currentUid));
		return onSnapshot(q, (snap) => {
			const map = {};
			for (const d of snap.docs) {
				const data = d.data();
				const peerId = (Array.isArray(data.participants) ? data.participants : []).find((p) => p !== currentUid);
				if (!peerId) continue;
				const unreadBy = data.unread_by || {};
				const lastAt = String(data.last_message_at || "");
				const lastText = String(data.last_message_text || "");
				const lastImage = String(data.last_message_image || "");
				const lastVoice = String(data.last_message_voice || "");
				const lastAttName = String(data.last_message_attachment_name || "");
				const lastAttType = String(data.last_message_attachment_type || "");
				const lastSender = String(data.last_sender_id || "");
				map[peerId] = {
					unread_count: Number(unreadBy[currentUid] || 0),
					last_message: lastAt ? {
						id: d.id,
						sender_id: lastSender,
						recipient_id: lastSender === currentUid ? peerId : currentUid,
						content: lastText,
						image_url: lastImage,
						voice_url: lastVoice,
						attachment_name: lastAttName ? sanitizeFilename(lastAttName) : void 0,
						attachment_type: lastAttType || void 0,
						read_at: null,
						created_at: lastAt
					} : null
				};
			}
			emit(map);
		}, (err) => {
			console.error("DM threads subscription error:", err);
			emitError(err);
		});
	}, onUpdate, onErr);
}
async function ensureDmThread(uidA, uidB) {
	const threadId = getDmThreadId(uidA, uidB);
	const threadRef = doc(db, "dm_threads", threadId);
	try {
		if (!(await getDoc(threadRef)).exists()) {
			const sorted = [uidA, uidB].sort();
			await setDoc(threadRef, {
				participants: sorted,
				last_message_text: "",
				last_message_image: "",
				last_message_voice: "",
				last_message_attachment_name: "",
				last_message_attachment_type: "",
				last_sender_id: "",
				last_message_at: "",
				unread_by: {
					[uidA]: 0,
					[uidB]: 0
				},
				created_at: nowIso()
			});
		}
		return threadId;
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, `dm_threads/${threadId}`);
	}
}
function subscribeToDmMessages(threadId, onUpdate, onErr) {
	const q = query(collection(db, "dm_threads", threadId, "messages"), orderBy("created_at", "asc"), limit(150));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => mapChatMessageDoc(d.id, d.data(), "dm")));
	}, (err) => {
		console.error("DM messages subscription error:", err);
		onErr?.(err);
	});
}
async function sendDmMessage(sender, recipientId, payload) {
	const threadId = await ensureDmThread(sender.id, recipientId);
	const msgId = makeId("dmsg");
	const ts = nowIso();
	const threadRef = doc(db, "dm_threads", threadId);
	const msgRef = doc(db, "dm_threads", threadId, "messages", msgId);
	const att = payload.attachment;
	const attName = att ? clampString(sanitizeFilename(att.name), 160) : "";
	const attType = att ? clampString(att.mimeType, 120) : "";
	try {
		await runTransaction(db, async (tx) => {
			const unread = { ...(await tx.get(threadRef)).data()?.unread_by || {} };
			unread[recipientId] = Number(unread[recipientId] || 0) + 1;
			unread[sender.id] = 0;
			tx.set(msgRef, {
				sender_id: sender.id,
				recipient_id: recipientId,
				room: "dm",
				content: clampString(payload.content, 3e3),
				image_url: clampString(payload.imageUrl, 1024),
				voice_url: clampString(payload.voiceUrl, 1024),
				voice_duration: Math.max(0, Math.min(600, Number(payload.voiceDuration || 0))),
				attachment_url: att ? clampString(att.url, 2048) : "",
				attachment_name: attName,
				attachment_type: attType,
				attachment_size: att ? Math.max(0, Math.min(15728640, Math.round(att.size))) : 0,
				read_at: "",
				sender_name: clampString(sender.full_name, 120),
				sender_nickname: clampString(sender.nickname, 60),
				sender_section: clampString(normalizeAcademicGroup(sender.section), 60),
				sender_avatar: clampString(sender.avatar_url, 1024),
				sender_role: sender.role,
				created_at: ts
			});
			tx.update(threadRef, {
				last_message_text: clampString(payload.content, 500),
				last_message_image: clampString(payload.imageUrl, 1024),
				last_message_voice: clampString(payload.voiceUrl, 1024),
				last_message_attachment_name: attName,
				last_message_attachment_type: attType,
				last_sender_id: sender.id,
				last_message_at: ts,
				unread_by: unread
			});
		});
		const snippet = clampString(payload.content, 160);
		const fallbackBody = att ? `Sent you a file: ${attName}` : payload.voiceUrl ? "Sent you a voice message" : "Sent you a photo";
		sendRemotePushAlert({
			kind: "dm",
			recipientUid: recipientId,
			title: `New message from ${sender.full_name}`,
			body: snippet || fallbackBody,
			tag: `dm_${sender.id}_${ts}`,
			tab: "messages",
			peerId: sender.id
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `dm_threads/${threadId}/messages/${msgId}`);
	}
}
async function markDmThreadRead(threadId, readerUid, unreadIncomingIds) {
	const threadRef = doc(db, "dm_threads", threadId);
	try {
		const tSnap = await getDoc(threadRef);
		if (!tSnap.exists()) return;
		const unread = { ...tSnap.data()?.unread_by || {} };
		const ts = nowIso();
		const batch = writeBatch(db);
		let dirty = false;
		if (Number(unread[readerUid] || 0) > 0) {
			unread[readerUid] = 0;
			batch.update(threadRef, { unread_by: unread });
			dirty = true;
		}
		for (const msgId of unreadIncomingIds.slice(0, 50)) {
			batch.update(doc(db, "dm_threads", threadId, "messages", msgId), { read_at: ts });
			dirty = true;
		}
		if (dirty) await batch.commit();
	} catch {}
}
async function deleteDmMessage(threadId, msgId) {
	try {
		await deleteDoc(doc(db, "dm_threads", threadId, "messages", msgId));
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `dm_threads/${threadId}/messages/${msgId}`);
	}
}
function subscribeToNotices(onUpdate, onErr) {
	return subscribeSharedStream("notices", (emit, emitError) => {
		const q = query(collection(db, "notices"), orderBy("created_at", "desc"));
		return onSnapshot(q, (snap) => {
			emit(snap.docs.map((d) => {
				const data = d.data();
				return {
					id: d.id,
					author_id: String(data.author_id || ""),
					title: String(data.title || ""),
					content: String(data.content || ""),
					category: normalizeNoticeCategory(data.category),
					pinned: Boolean(data.pinned),
					image_url: String(data.image_url || ""),
					created_at: String(data.created_at || ""),
					updated_at: String(data.updated_at || ""),
					author_name: String(data.author_name || "Platform Admin"),
					author_avatar: String(data.author_avatar || "")
				};
			}).sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.created_at.localeCompare(a.created_at)));
		}, (err) => {
			console.error("Notices subscription error:", err);
			emitError(err);
		});
	}, onUpdate, onErr);
}
async function createNotice(author, payload) {
	const id = makeId("notice");
	const ts = nowIso();
	try {
		await setDoc(doc(db, "notices", id), {
			author_id: author.id,
			title: clampString(payload.title, 200),
			content: clampString(payload.content, 5e3),
			category: normalizeNoticeCategory(payload.category),
			pinned: Boolean(payload.pinned),
			image_url: clampString(payload.imageUrl, 1024),
			author_name: clampString(author.full_name, 120),
			author_avatar: clampString(author.avatar_url, 1024),
			created_at: ts,
			updated_at: ts
		});
		await writeAuditLog(author, "notice_published", "notice", id, payload.title);
		const snippet = clampString(payload.content, 160);
		sendRemotePushAlert({
			kind: "notice",
			title: `Notice: ${clampString(payload.title, 100)}`,
			body: snippet || payload.category,
			tag: `notice_${id}`,
			tab: "notices"
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `notices/${id}`);
	}
}
async function toggleNoticePin(noticeId, pinned) {
	try {
		await updateDoc(doc(db, "notices", noticeId), {
			pinned,
			updated_at: nowIso()
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `notices/${noticeId}`);
	}
}
async function deleteNotice(noticeId) {
	try {
		await deleteDoc(doc(db, "notices", noticeId));
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `notices/${noticeId}`);
	}
}
function subscribeToPolls(currentUid, onUpdate, onErr) {
	return subscribeSharedStream(`polls:${currentUid}`, (emit, emitError) => {
		const q = query(collection(db, "polls"), orderBy("created_at", "desc"));
		return onSnapshot(q, async (snap) => {
			try {
				emit(await Promise.all(snap.docs.map(async (d) => {
					const data = d.data();
					const cacheKey = `${currentUid}__${d.id}`;
					let myOptionId = pollVoteCache.get(cacheKey);
					if (myOptionId === void 0) {
						myOptionId = null;
						try {
							const voteSnap = await getDoc(doc(db, "polls", d.id, "votes", currentUid));
							if (voteSnap.exists()) myOptionId = String(voteSnap.data().option_id || "");
						} catch {
							myOptionId = null;
						}
						pollVoteCache.set(cacheKey, myOptionId);
					}
					const deadline = String(data.deadline_at || "");
					const isClosed = Boolean(data.is_closed);
					const expired = isClosed || Boolean(deadline) && Date.parse(deadline) <= Date.now();
					const options = Array.isArray(data.options) ? data.options.map((o, idx) => ({
						id: String(o.id || `opt_${idx}`),
						label: String(o.label || ""),
						sort_order: Number(o.sort_order ?? idx),
						votes_count: Number(o.votes_count || 0)
					})) : [];
					return {
						id: d.id,
						created_by: String(data.created_by || ""),
						creator_name: String(data.creator_name || "Platform Admin"),
						question: String(data.question || ""),
						description: String(data.description || ""),
						deadline_at: deadline,
						is_closed: isClosed,
						created_at: String(data.created_at || ""),
						options,
						total_votes: Number(data.total_votes || 0),
						my_option_id: myOptionId,
						is_expired: expired
					};
				})));
			} catch (err) {
				emitError(err instanceof Error ? err : /* @__PURE__ */ new Error("Failed to load polls."));
			}
		}, (err) => {
			console.error("Polls subscription error:", err);
			emitError(err);
		});
	}, onUpdate, onErr);
}
async function createPoll(creator, payload) {
	const id = makeId("poll");
	const cleanOptions = payload.options.map((label, idx) => ({
		id: `opt_${idx}_${Math.random().toString(36).slice(2, 6)}`,
		label: clampString(label, 120),
		sort_order: idx,
		votes_count: 0
	})).slice(0, 8);
	try {
		await setDoc(doc(db, "polls", id), {
			created_by: creator.id,
			creator_name: clampString(creator.full_name, 120),
			question: clampString(payload.question, 300),
			description: clampString(payload.description, 600),
			deadline_at: payload.deadlineAt,
			is_closed: false,
			options: cleanOptions,
			total_votes: 0,
			created_at: nowIso()
		});
		await writeAuditLog(creator, "poll_created", "poll", id, payload.question);
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `polls/${id}`);
	}
}
async function voteInPoll(pollId, uid, optionId) {
	const pollRef = doc(db, "polls", pollId);
	const voteRef = doc(db, "polls", pollId, "votes", uid);
	try {
		await runTransaction(db, async (tx) => {
			const [pollSnap, voteSnap] = await Promise.all([tx.get(pollRef), tx.get(voteRef)]);
			if (!pollSnap.exists()) throw new Error("Poll not found.");
			if (voteSnap.exists()) throw new Error("You have already voted in this poll.");
			const data = pollSnap.data();
			if (data.is_closed || data.deadline_at && Date.parse(String(data.deadline_at)) <= Date.now()) throw new Error("Voting for this poll has closed.");
			const opts = data.options || [];
			let found = false;
			const nextOptions = opts.map((o) => {
				if (String(o.id) === optionId) {
					found = true;
					return {
						...o,
						votes_count: Number(o.votes_count || 0) + 1
					};
				}
				return o;
			});
			if (!found) throw new Error("Selected option not found.");
			tx.set(voteRef, {
				uid,
				option_id: optionId,
				created_at: nowIso()
			});
			tx.update(pollRef, {
				options: nextOptions,
				total_votes: Number(data.total_votes || 0) + 1
			});
		});
		pollVoteCache.set(`${uid}__${pollId}`, optionId);
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, `polls/${pollId}/votes/${uid}`);
	}
}
async function togglePollClosed(pollId, isClosed) {
	try {
		await updateDoc(doc(db, "polls", pollId), { is_closed: isClosed });
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `polls/${pollId}`);
	}
}
async function deletePoll(pollId) {
	try {
		await deleteDoc(doc(db, "polls", pollId));
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `polls/${pollId}`);
	}
}
async function submitReport(reporter, payload) {
	const id = makeId("rep");
	try {
		await setDoc(doc(db, "reports", id), {
			reporter_id: reporter.id,
			reporter_name: clampString(reporter.full_name, 120),
			target_type: payload.targetType,
			target_id: payload.targetId,
			target_parent_id: payload.targetParentId || "",
			target_preview: clampString(payload.targetPreview || `${payload.targetType} #${payload.targetId}`, 400),
			reason: clampString(payload.reason, 200),
			details: clampString(payload.details, 600),
			status: "open",
			reviewer_name: "",
			reviewed_at: "",
			created_at: nowIso()
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `reports/${id}`);
	}
}
async function fetchAdminDashboardData() {
	try {
		const [profilesSnap, privSnap, invitesSnap, reportsSnap, postsSnap, messagesSnap, maleMessagesSnap, femaleMessagesSnap, auditSnap] = await Promise.all([
			getDocs(collection(db, "profiles")),
			getDocs(collection(db, "user_private")),
			getDocs(query(collection(db, "invite_codes"), orderBy("created_at", "desc"))),
			getDocs(query(collection(db, "reports"), orderBy("created_at", "desc"), limit(100))),
			getDocs(query(collection(db, "posts"), orderBy("created_at", "desc"), limit(60))),
			getDocs(query(collection(db, "batch_messages"), orderBy("created_at", "desc"), limit(80))),
			getDocs(query(collection(db, "male_group_messages"), orderBy("created_at", "desc"), limit(60))),
			getDocs(query(collection(db, "female_group_messages"), orderBy("created_at", "desc"), limit(60))),
			getDocs(query(collection(db, "audit_logs"), orderBy("created_at", "desc"), limit(100)))
		]);
		const privByUid = /* @__PURE__ */ new Map();
		for (const d of privSnap.docs) privByUid.set(d.id, d.data());
		const users = profilesSnap.docs.map((d) => mapProfileToUser(d.id, d.data(), privByUid.get(d.id))).sort((a, b) => b.created_at.localeCompare(a.created_at));
		const userMap = new Map(users.map((u) => [u.id, u]));
		const commentSnapshots = await Promise.all(postsSnap.docs.slice(0, 20).map((p) => getDocs(query(collection(db, "posts", p.id, "comments"), orderBy("created_at", "desc"), limit(20)))));
		const modComments = [];
		commentSnapshots.forEach((cSnap, idx) => {
			const postId = postsSnap.docs[idx].id;
			for (const cd of cSnap.docs) {
				const c = cd.data();
				const u = userMap.get(String(c.user_id || ""));
				modComments.push({
					id: cd.id,
					post_id: postId,
					user_id: String(c.user_id || ""),
					content: String(c.content || ""),
					created_at: String(c.created_at || ""),
					author_name: String(c.author_name || u?.full_name || "HSC Student"),
					author_section: normalizeAcademicGroup(String(c.author_section || u?.section || "")),
					author_status: u?.status || "approved",
					author_is_permanent: Boolean(u?.is_permanent_admin)
				});
			}
		});
		modComments.sort((a, b) => b.created_at.localeCompare(a.created_at));
		const modPosts = postsSnap.docs.map((d) => {
			const p = d.data();
			const u = userMap.get(String(p.user_id || ""));
			return {
				id: d.id,
				user_id: String(p.user_id || ""),
				content: String(p.content || ""),
				image_url: String(p.image_url || ""),
				voice_url: String(p.voice_url || ""),
				created_at: String(p.created_at || ""),
				author_name: String(p.author_name || u?.full_name || "HSC Student"),
				author_section: normalizeAcademicGroup(String(p.author_section || u?.section || "")),
				author_status: u?.status || "approved",
				author_is_permanent: Boolean(u?.is_permanent_admin)
			};
		});
		const mapModMsg = (d, fallbackRoom) => {
			const m = d.data();
			const u = userMap.get(String(m.sender_id || ""));
			return {
				id: d.id,
				sender_id: String(m.sender_id || ""),
				room: String(m.room || fallbackRoom),
				content: String(m.content || ""),
				image_url: String(m.image_url || ""),
				voice_url: String(m.voice_url || ""),
				attachment_name: m.attachment_name ? sanitizeFilename(String(m.attachment_name)) : void 0,
				created_at: String(m.created_at || ""),
				sender_name: String(m.sender_name || u?.full_name || "HSC Student"),
				sender_section: normalizeAcademicGroup(String(m.sender_section || u?.section || "")),
				sender_status: u?.status || "approved",
				author_is_permanent: Boolean(u?.is_permanent_admin)
			};
		};
		const modMessages = [
			...messagesSnap.docs.map((d) => mapModMsg(d, "batch")),
			...maleMessagesSnap.docs.map((d) => mapModMsg(d, "male_group")),
			...femaleMessagesSnap.docs.map((d) => mapModMsg(d, "female_group"))
		].sort((a, b) => b.created_at.localeCompare(a.created_at));
		const invites = invitesSnap.docs.map((d) => {
			const i = d.data();
			return {
				id: d.id,
				code: String(i.code || d.id),
				label: String(i.label || ""),
				max_uses: Number(i.max_uses || 0),
				uses_count: Number(i.uses_count || 0),
				active: Boolean(i.active),
				creator_name: i.creator_name ? String(i.creator_name) : null,
				created_at: String(i.created_at || "")
			};
		});
		const reports = reportsSnap.docs.filter((d) => {
			const tt = String(d.data().target_type || "");
			return tt === "post" || tt === "comment" || tt === "message" || tt === "profile";
		}).map((d) => {
			const r = d.data();
			return {
				id: d.id,
				reporter_id: String(r.reporter_id || ""),
				reporter_name: String(r.reporter_name || "HSC Student"),
				target_type: r.target_type || "post",
				target_id: String(r.target_id || ""),
				target_parent_id: r.target_parent_id ? String(r.target_parent_id) : void 0,
				target_preview: String(r.target_preview || ""),
				reason: String(r.reason || ""),
				details: String(r.details || ""),
				status: r.status || "open",
				reviewer_name: r.reviewer_name ? String(r.reviewer_name) : null,
				reviewed_at: r.reviewed_at ? String(r.reviewed_at) : null,
				created_at: String(r.created_at || "")
			};
		});
		const auditLogs = auditSnap.docs.map((d) => {
			const l = d.data();
			return {
				id: d.id,
				user_id: l.user_id ? String(l.user_id) : l.target_id ? String(l.target_id) : null,
				previous_value: String(l.previous_value || ""),
				new_value: String(l.new_value || ""),
				timestamp: String(l.timestamp || l.created_at || ""),
				actor_id: l.actor_id ? String(l.actor_id) : null,
				actor_name: l.actor_name ? String(l.actor_name) : null,
				actor_email: l.actor_email ? String(l.actor_email) : null,
				action: String(l.action || ""),
				target_type: String(l.target_type || ""),
				target_id: l.target_id ? String(l.target_id) : null,
				metadata: String(l.metadata || ""),
				created_at: String(l.created_at || "")
			};
		});
		const approvedUsers = users.filter((u) => u.status === "approved");
		const groupRows = BATCH_SECTIONS.map((sec) => ({
			section: sec,
			total: approvedUsers.filter((u) => normalizeAcademicGroup(u.section) === sec).length
		}));
		const unassignedTotal = approvedUsers.filter((u) => !isOfficialAcademicGroup(u.section)).length;
		if (unassignedTotal > 0) groupRows.push({
			section: "Onboarding / Unassigned",
			total: unassignedTotal
		});
		const now = Date.now();
		return {
			stats: {
				totalStudents: approvedUsers.length,
				pendingApprovals: users.filter((u) => u.status === "pending").length,
				activeLast24h: approvedUsers.filter((u) => {
					const t = Date.parse(u.last_seen_at);
					return !Number.isNaN(t) && now - t < 864e5;
				}).length,
				onlineNow: approvedUsers.filter((u) => isUserOnline(u.last_seen_at)).length,
				openReports: reports.filter((r) => r.status === "open").length,
				totalPosts: postsSnap.size,
				totalMessages: messagesSnap.size + maleMessagesSnap.size + femaleMessagesSnap.size
			},
			users,
			invites,
			reports,
			moderation: {
				posts: modPosts,
				comments: modComments,
				messages: modMessages
			},
			groupRows,
			auditLogs
		};
	} catch (err) {
		handleFirestoreError(err, OperationType.LIST, "admin_dashboard");
	}
}
async function adminUpdateUser(actor, targetUser, patch) {
	if (targetUser.is_permanent_admin || targetUser.email.toLowerCase() === "ragibbasar488@gmail.com") throw new Error("Permanent Founder Admin cannot be modified, demoted, suspended, or banned.");
	const profilePatch = {};
	if (patch.status) profilePatch.status = patch.status;
	if (patch.role) profilePatch.role = patch.role;
	try {
		if (Object.keys(profilePatch).length > 0) await updateDoc(doc(db, "profiles", targetUser.id), profilePatch);
		if (patch.role === "admin") await setDoc(doc(db, "admins", targetUser.id), {
			uid: targetUser.id,
			email: clampString(targetUser.email, 160),
			granted_by: actor.id,
			created_at: nowIso()
		});
		else if (patch.role === "student") await deleteDoc(doc(db, "admins", targetUser.id)).catch(() => {});
		if (patch.statusReason !== void 0) await updateDoc(doc(db, "user_private", targetUser.id), { status_reason: clampString(patch.statusReason, 300) });
		const prevAuditVal = patch.status ? targetUser.status : patch.role ? targetUser.role : targetUser.status;
		const nextAuditVal = patch.status || patch.role || targetUser.status;
		await writeAuditLog(actor, `user_${patch.status || patch.role || "updated"}`, "user", targetUser.id, `${targetUser.full_name} (${patch.statusReason || patch.role || patch.status || ""})`, {
			userId: targetUser.id,
			previousValue: prevAuditVal,
			newValue: nextAuditVal
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `profiles/${targetUser.id}`);
	}
}
async function adminDeleteUser(actor, targetUser) {
	if (targetUser.is_permanent_admin || targetUser.email.toLowerCase() === "ragibbasar488@gmail.com") throw new Error("Permanent Founder Admin cannot be deleted.");
	if (targetUser.id === actor.id) throw new Error("You cannot delete your own account from Admin Console.");
	try {
		await deleteDoc(doc(db, "profiles", targetUser.id));
		await deleteDoc(doc(db, "user_private", targetUser.id)).catch(() => {});
		await deleteDoc(doc(db, "admins", targetUser.id)).catch(() => {});
		await writeAuditLog(actor, "user_deleted", "user", targetUser.id, targetUser.full_name);
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `profiles/${targetUser.id}`);
	}
}
async function adminCreateInvite(actor, payload) {
	const code = payload.code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "") || `HSC-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
	try {
		await setDoc(doc(db, "invite_codes", code), {
			code,
			label: clampString(payload.label || "HSC Student Invite", 120),
			max_uses: Math.max(1, Math.min(5e3, Math.round(payload.maxUses || 50))),
			uses_count: 0,
			active: true,
			creator_name: clampString(actor.full_name, 120),
			created_at: nowIso()
		});
		await writeAuditLog(actor, "invite_created", "invite_code", code, payload.label);
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `invite_codes/${code}`);
	}
}
async function adminDeleteInvite(actor, codeId) {
	try {
		await deleteDoc(doc(db, "invite_codes", codeId));
		await writeAuditLog(actor, "invite_deleted", "invite_code", codeId);
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `invite_codes/${codeId}`);
	}
}
async function adminModerateDelete(actor, type, id, parentId) {
	try {
		if (type === "post") await deletePost(id);
		else if (type === "comment" && parentId) await deletePostComment(parentId, id);
		else if (type === "message") {
			if (parentId === "male_group") await deleteGenderGroupMessage("male_group", id);
			else if (parentId === "female_group") await deleteGenderGroupMessage("female_group", id);
			else await deleteBatchMessage(id);
		}
		await writeAuditLog(actor, `moderated_delete_${type}`, type, id);
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `${type}/${id}`);
	}
}
async function adminResolveReport(actor, report, action) {
	try {
		if (action === "remove_content") {
			if (report.target_type === "profile") await updateDoc(doc(db, "profiles", report.target_id), { gender_verified_status: "flagged" }).catch(() => {});
			else await adminModerateDelete(actor, report.target_type, report.target_id, report.target_parent_id).catch(() => {});
		}
		await updateDoc(doc(db, "reports", report.id), {
			status: action === "remove_content" ? "resolved_removed" : "dismissed",
			reviewer_name: clampString(actor.full_name, 120),
			reviewed_at: nowIso()
		});
		await writeAuditLog(actor, `report_${action}`, report.target_type, report.target_id, report.reason);
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `reports/${report.id}`);
	}
}
async function submitGenderVerificationSelfie(uid, selfieUrl) {
	const cleanUrl = clampString(selfieUrl, 256);
	if (!/^\/api\/files\/f_[0-9]+_[a-fA-F0-9]+\/[a-zA-Z0-9._-]+$/.test(cleanUrl)) throw new Error("Invalid verification selfie path.");
	const ts = nowIso();
	try {
		await updateDoc(doc(db, "user_private", uid), {
			verification_selfie_url: cleanUrl,
			verification_submitted_at: ts
		});
		await updateDoc(doc(db, "profiles", uid), { gender_verified_status: "pending" });
		const [pSnap, privSnap] = await Promise.all([getDoc(doc(db, "profiles", uid)), getDoc(doc(db, "user_private", uid))]);
		return mapProfileToUser(uid, pSnap.data() || {}, privSnap.data() || null);
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `profiles/${uid}`);
	}
}
async function adminUpdateGenderVerification(actor, targetUser, nextStatus, note = "") {
	if (targetUser.is_permanent_admin || targetUser.email.toLowerCase() === "ragibbasar488@gmail.com") throw new Error("Permanent Founder Admin cannot be modified.");
	try {
		await updateDoc(doc(db, "profiles", targetUser.id), { gender_verified_status: nextStatus });
		await updateDoc(doc(db, "user_private", targetUser.id), { verification_note: clampString(note, 300) });
		await writeAuditLog(actor, `gender_verification_${nextStatus}`, "user", targetUser.id, `${targetUser.full_name}${note ? ` — ${note}` : ""}`, {
			userId: targetUser.id,
			previousValue: targetUser.gender_verified_status || "unverified",
			newValue: nextStatus
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `profiles/${targetUser.id}`);
	}
}
function subscribeToGameLeaderboard(gameId, onUpdate, onErr) {
	const q = query(collection(db, "game_scores"), where("game_id", "==", gameId), limit(50));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => {
			const data = d.data();
			return {
				id: d.id,
				game_id: data.game_id || gameId,
				user_id: String(data.user_id || ""),
				player_name: String(data.player_name || "HSC Student"),
				player_section: normalizeAcademicGroup(String(data.player_section || "")),
				player_avatar: String(data.player_avatar || ""),
				score: Number(data.score || 0),
				metric_label: String(data.metric_label || `${data.score || 0} pts`),
				updated_at: String(data.updated_at || "")
			};
		}).sort((a, b) => b.score - a.score || a.updated_at.localeCompare(b.updated_at)));
	}, (err) => {
		console.error("Game leaderboard subscription error:", err);
		onErr?.(err);
	});
}
async function submitGameScore(player, gameId, score, metricLabel) {
	const cleanScore = Math.max(0, Math.min(1e6, Math.round(score)));
	const scoreId = `${gameId}__${player.id}`;
	const scoreRef = doc(db, "game_scores", scoreId);
	try {
		return await runTransaction(db, async (tx) => {
			const existingSnap = await tx.get(scoreRef);
			const prevScore = existingSnap.exists() ? Number(existingSnap.data().score || 0) : -1;
			if (existingSnap.exists() && cleanScore <= prevScore) return {
				isNewBest: false,
				bestScore: prevScore
			};
			const payload = {
				game_id: gameId,
				user_id: player.id,
				player_name: clampString(player.full_name || "HSC Student", 120),
				player_section: clampString(normalizeAcademicGroup(player.section), 60),
				player_avatar: clampString(player.avatar_url, 1024),
				score: cleanScore,
				metric_label: clampString(metricLabel || `${cleanScore} pts`, 80),
				updated_at: nowIso()
			};
			if (existingSnap.exists()) tx.update(scoreRef, {
				player_name: payload.player_name,
				player_section: payload.player_section,
				player_avatar: payload.player_avatar,
				score: payload.score,
				metric_label: payload.metric_label,
				updated_at: payload.updated_at
			});
			else tx.set(scoreRef, payload);
			return {
				isNewBest: true,
				bestScore: cleanScore
			};
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, `game_scores/${scoreId}`);
	}
}
function subscribeToNewPostsSignal(currentUid, onNewPost) {
	let initialized = false;
	const seenIds = /* @__PURE__ */ new Set();
	const q = query(collection(db, "posts"), orderBy("created_at", "desc"), limit(5));
	return onSnapshot(q, (snap) => {
		if (!initialized) {
			snap.docs.forEach((d) => seenIds.add(d.id));
			initialized = true;
			return;
		}
		for (const change of snap.docChanges()) {
			if (change.type !== "added") continue;
			const id = change.doc.id;
			if (seenIds.has(id)) continue;
			seenIds.add(id);
			const data = change.doc.data();
			if (String(data.user_id || "") === currentUid) continue;
			onNewPost({
				id,
				authorName: String(data.author_name || "HSC Student"),
				content: String(data.content || ""),
				hasImage: Boolean(data.image_url),
				hasVoice: Boolean(data.voice_url)
			});
		}
	}, () => {});
}
function subscribeToNewBatchMessagesSignal(currentUid, onNewMessage) {
	let initialized = false;
	const seenIds = /* @__PURE__ */ new Set();
	const q = query(collection(db, "batch_messages"), orderBy("created_at", "desc"), limit(5));
	return onSnapshot(q, (snap) => {
		if (!initialized) {
			snap.docs.forEach((d) => seenIds.add(d.id));
			initialized = true;
			return;
		}
		for (const change of snap.docChanges()) {
			if (change.type !== "added") continue;
			const id = change.doc.id;
			if (seenIds.has(id)) continue;
			seenIds.add(id);
			const data = change.doc.data();
			if (String(data.sender_id || "") === currentUid) continue;
			onNewMessage({
				id,
				senderName: String(data.sender_name || "HSC Student"),
				content: String(data.content || ""),
				hasImage: Boolean(data.image_url),
				hasVoice: Boolean(data.voice_url),
				attachmentName: data.attachment_name ? sanitizeFilename(String(data.attachment_name)) : void 0
			});
		}
	}, () => {});
}
function sanitizeBookmarkItemId(raw) {
	return String(raw || "").trim().replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 110) || "item";
}
function subscribeToUserBookmarks(uid, onUpdate, onErr) {
	const q = query(collection(db, "profiles", uid, "bookmarks"), where("user_id", "==", uid), limit(200));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => {
			const data = d.data();
			const itemType = data.item_type === "resource" ? "resource" : "post";
			return {
				id: d.id,
				user_id: String(data.user_id || uid),
				item_type: itemType,
				item_id: String(data.item_id || ""),
				title: String(data.title || "Saved item"),
				subtitle: String(data.subtitle || ""),
				snippet: String(data.snippet || ""),
				url: validateSafeAttachmentUrl(String(data.url || "")) || "",
				media_url: String(data.media_url || ""),
				attachment_name: data.attachment_name ? sanitizeFilename(String(data.attachment_name)) : "",
				attachment_type: String(data.attachment_type || ""),
				attachment_size: Number(data.attachment_size || 0),
				created_at: String(data.created_at || "")
			};
		}).sort((a, b) => b.created_at.localeCompare(a.created_at)));
	}, (err) => {
		console.error("Bookmarks subscription error:", err);
		onErr?.(err);
	});
}
async function togglePostBookmark(uid, post) {
	const itemId = sanitizeBookmarkItemId(post.id);
	const bookmarkId = `post__${itemId}`;
	const ref = doc(db, "profiles", uid, "bookmarks", bookmarkId);
	try {
		if ((await getDoc(ref)).exists()) {
			await deleteDoc(ref);
			return false;
		}
		const fallbackSnippet = post.image_url ? "Shared a study photo" : post.voice_url ? "Shared a voice note" : "Study Feed post";
		await setDoc(ref, {
			user_id: uid,
			item_type: "post",
			item_id: itemId,
			title: clampString(post.author_name || "HSC Student", 200),
			subtitle: clampString(normalizeAcademicGroup(post.author_section) || "Study Feed", 160),
			snippet: clampString(post.content || fallbackSnippet, 500),
			url: "",
			media_url: clampString(post.image_url || "", 1024),
			attachment_name: "",
			attachment_type: "",
			attachment_size: 0,
			created_at: nowIso()
		});
		return true;
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, `profiles/${uid}/bookmarks/${bookmarkId}`);
	}
}
async function toggleResourceBookmark(uid, resource) {
	const itemId = sanitizeBookmarkItemId(resource.id);
	const bookmarkId = `resource__${itemId}`;
	const ref = doc(db, "profiles", uid, "bookmarks", bookmarkId);
	const safeUrl = validateSafeAttachmentUrl(resource.url) || "";
	const safeType = clampString(resource.attachmentType || "", 120);
	if (/(html|svg|javascript)/i.test(safeType)) throw new Error("Unsupported document type for bookmarking.");
	try {
		if ((await getDoc(ref)).exists()) {
			await deleteDoc(ref);
			return false;
		}
		await setDoc(ref, {
			user_id: uid,
			item_type: "resource",
			item_id: itemId,
			title: clampString(resource.title || "Study Resource", 200),
			subtitle: clampString(resource.subtitle || "Resource Library", 160),
			snippet: clampString(resource.snippet || "", 500),
			url: clampString(safeUrl, 2048),
			media_url: "",
			attachment_name: resource.attachmentName ? clampString(sanitizeFilename(resource.attachmentName), 160) : "",
			attachment_type: safeType,
			attachment_size: Math.max(0, Math.min(15728640, Math.round(resource.attachmentSize || 0))),
			created_at: nowIso()
		});
		return true;
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, `profiles/${uid}/bookmarks/${bookmarkId}`);
	}
}
async function removeBookmark(uid, bookmarkId) {
	try {
		await deleteDoc(doc(db, "profiles", uid, "bookmarks", bookmarkId));
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `profiles/${uid}/bookmarks/${bookmarkId}`);
	}
}
async function fetchPostsByIds(currentUid, postIds) {
	const uniqueIds = Array.from(new Set(postIds.filter(Boolean))).slice(0, 60);
	const entries = await Promise.all(uniqueIds.map(async (postId) => {
		try {
			const snap = await getDoc(doc(db, "posts", postId));
			if (!snap.exists()) return [postId, null];
			const data = snap.data();
			const cacheKey = `${currentUid}__${postId}`;
			let liked = postLikeCache.get(cacheKey);
			if (liked === void 0) {
				try {
					liked = (await getDoc(doc(db, "posts", postId, "likes", currentUid))).exists();
				} catch {
					liked = false;
				}
				postLikeCache.set(cacheKey, liked);
			}
			return [postId, {
				id: snap.id,
				user_id: String(data.user_id || ""),
				content: String(data.content || ""),
				image_url: String(data.image_url || ""),
				voice_url: String(data.voice_url || ""),
				voice_duration: Number(data.voice_duration || 0),
				shares_count: Number(data.shares_count || 0),
				likes_count: Number(data.likes_count || 0),
				comments_count: Number(data.comments_count || 0),
				created_at: String(data.created_at || ""),
				author_name: String(data.author_name || "HSC Student"),
				author_nickname: String(data.author_nickname || ""),
				author_section: normalizeAcademicGroup(String(data.author_section || "")),
				author_avatar: String(data.author_avatar || ""),
				author_role: data.author_role === "admin" ? "admin" : "student",
				liked_by_me: liked
			}];
		} catch {
			return [postId, null];
		}
	}));
	return Object.fromEntries(entries);
}
function subscribeToSharedResourceDocuments(onUpdate, onErr) {
	const q = query(collection(db, "batch_messages"), orderBy("created_at", "desc"), limit(120));
	return onSnapshot(q, (snap) => {
		const docs = [];
		for (const d of snap.docs) {
			const data = d.data();
			const safeUrl = validateSafeAttachmentUrl(String(data.attachment_url || ""));
			const attType = String(data.attachment_type || "");
			if (!safeUrl || /(html|svg|javascript)/i.test(attType)) continue;
			const safeName = sanitizeFilename(String(data.attachment_name || "study-document"));
			docs.push({
				id: d.id,
				title: safeName,
				url: safeUrl,
				name: safeName,
				mimeType: attType,
				size: Number(data.attachment_size || 0),
				sender_name: String(data.sender_name || "HSC Student"),
				sender_section: normalizeAcademicGroup(String(data.sender_section || "")),
				created_at: String(data.created_at || "")
			});
		}
		onUpdate(docs);
	}, (err) => {
		console.error("Shared documents subscription error:", err);
		onErr?.(err);
	});
}
function sanitizeFlashcardItem(raw, fallbackIdx) {
	const front = clampString(String(raw.front || ""), 600);
	const back = clampString(String(raw.back || ""), 1200);
	if (!front || !back) return null;
	const now = nowIso();
	return {
		id: clampString(String(raw.id || `fc_${fallbackIdx}`), 80) || `fc_${fallbackIdx}`,
		front,
		back,
		hint: clampString(String(raw.hint || ""), 240),
		repetitions: Math.max(0, Math.min(1e3, Math.round(Number(raw.repetitions || 0)))),
		intervalDays: Math.max(0, Math.min(3650, Math.round(Number(raw.intervalDays || 0)))),
		easeFactor: Number.isFinite(Number(raw.easeFactor)) ? Math.max(1.3, Math.min(3.5, Number(Number(raw.easeFactor).toFixed(2)))) : 2.5,
		lapses: Math.max(0, Math.min(1e3, Math.round(Number(raw.lapses || 0)))),
		dueAt: clampString(String(raw.dueAt || now), 64) || now,
		lastReviewedAt: clampString(String(raw.lastReviewedAt || ""), 64),
		createdAt: clampString(String(raw.createdAt || now), 64) || now
	};
}
function subscribeToUserFlashcardDecks(uid, onUpdate, onErr) {
	const q = query(collection(db, "profiles", uid, "flashcard_decks"), where("user_id", "==", uid), limit(100));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => {
			const data = d.data();
			const rawCards = Array.isArray(data.cards) ? data.cards : [];
			const cards = [];
			rawCards.slice(0, 150).forEach((entry, idx) => {
				if (entry && typeof entry === "object") {
					const clean = sanitizeFlashcardItem(entry, idx);
					if (clean) cards.push(clean);
				}
			});
			return {
				id: d.id,
				user_id: String(data.user_id || uid),
				title: String(data.title || "Untitled Deck"),
				subject: String(data.subject || "General"),
				description: String(data.description || ""),
				cards,
				created_at: String(data.created_at || ""),
				updated_at: String(data.updated_at || data.created_at || "")
			};
		}).sort((a, b) => b.updated_at.localeCompare(a.updated_at)));
	}, (err) => {
		console.error("Flashcard decks subscription error:", err);
		onErr?.(err);
	});
}
async function createFlashcardDeck(uid, payload) {
	const title = clampString(payload.title, 120);
	if (!title) throw new Error("Deck title is required.");
	const deckId = makeId("deck");
	const ts = nowIso();
	const cleanCards = (payload.cards || []).slice(0, 150).map((c, idx) => sanitizeFlashcardItem(c, idx)).filter((c) => Boolean(c));
	const docBody = {
		user_id: uid,
		title,
		subject: clampString(payload.subject || "General", 80),
		description: clampString(payload.description || "", 300),
		cards: cleanCards,
		created_at: ts,
		updated_at: ts
	};
	try {
		await setDoc(doc(db, "profiles", uid, "flashcard_decks", deckId), docBody);
		return {
			id: deckId,
			...docBody
		};
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `profiles/${uid}/flashcard_decks/${deckId}`);
	}
}
async function updateFlashcardDeck(uid, deckId, patch) {
	const title = clampString(patch.title, 120);
	if (!title) throw new Error("Deck title cannot be empty.");
	if (patch.cards.length > 150) throw new Error("Each deck supports up to 150 cards.");
	const cleanCards = patch.cards.slice(0, 150).map((c, idx) => sanitizeFlashcardItem(c, idx)).filter((c) => Boolean(c));
	try {
		await updateDoc(doc(db, "profiles", uid, "flashcard_decks", deckId), {
			title,
			subject: clampString(patch.subject || "General", 80),
			description: clampString(patch.description || "", 300),
			cards: cleanCards,
			updated_at: nowIso()
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `profiles/${uid}/flashcard_decks/${deckId}`);
	}
}
async function deleteFlashcardDeck(uid, deckId) {
	try {
		await deleteDoc(doc(db, "profiles", uid, "flashcard_decks", deckId));
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `profiles/${uid}/flashcard_decks/${deckId}`);
	}
}
function maskWalletNumber(raw) {
	const clean = (raw || "").replace(/\s+/g, "").trim();
	if (!clean) return "";
	if (clean.length <= 6) return "••••";
	return `${clean.slice(0, 3)}••••${clean.slice(-4)}`;
}
function isProPassActive(pass) {
	if (!pass?.expires_at) return false;
	const ts = Date.parse(pass.expires_at);
	return Number.isFinite(ts) && ts > Date.now();
}
function subscribeToMonetizationSettings(onUpdate, onErr) {
	const ref = doc(db, "monetization_settings", "global");
	return onSnapshot(ref, (snap) => {
		if (!snap.exists()) {
			onUpdate(DEFAULT_MONETIZATION_SETTINGS);
			return;
		}
		const d = snap.data();
		const rawSourceMode = String(d.ad_source_mode || "auto");
		const adSourceMode = rawSourceMode === "adsense_first" || rawSourceMode === "sponsors_first" ? rawSourceMode : "auto";
		const rawRotation = Math.round(Number(d.ad_rotation_seconds || 45));
		const rotationSec = Number.isFinite(rawRotation) ? Math.max(15, Math.min(300, rawRotation)) : 45;
		onUpdate({
			ads_enabled: d.ads_enabled !== false,
			adsense_client_id: String(d.adsense_client_id || "ca-pub-2880234657225511"),
			adsense_slot_feed: String(d.adsense_slot_feed || ""),
			adsense_slot_rail: String(d.adsense_slot_rail || ""),
			adsense_slot_interstitial: String(d.adsense_slot_interstitial || ""),
			interstitial_enabled: d.interstitial_enabled !== false,
			auto_sync_enabled: d.auto_sync_enabled !== false,
			adsense_auto_ads: d.adsense_auto_ads !== false,
			ad_rotation_seconds: rotationSec,
			ad_source_mode: adSourceMode,
			auto_hide_unfilled: Boolean(d.auto_hide_unfilled),
			ad_feed_url: String(d.ad_feed_url || ""),
			bkash_enabled: d.bkash_enabled !== false,
			nagad_enabled: d.nagad_enabled !== false,
			rocket_enabled: Boolean(d.rocket_enabled),
			bkash_masked: String(d.bkash_masked || "018••••4505"),
			nagad_masked: String(d.nagad_masked || "018••••4505"),
			rocket_masked: String(d.rocket_masked || ""),
			hosted_bkash_url: String(d.hosted_bkash_url || ""),
			hosted_nagad_url: String(d.hosted_nagad_url || ""),
			pro_monthly_bdt: Math.max(1, Math.round(Number(d.pro_monthly_bdt || 99))),
			pro_season_bdt: Math.max(1, Math.round(Number(d.pro_season_bdt || 499))),
			rewarded_pass_hours: Math.max(1, Math.min(168, Math.round(Number(d.rewarded_pass_hours || 24)))),
			updated_at: String(d.updated_at || "")
		});
	}, (err) => {
		console.error("Monetization settings subscription error:", err);
		onErr?.(err);
	});
}
function normalizeHttpsUrl(raw, label = "URL") {
	const trimmed = clampString(raw, 512);
	if (!trimmed) return "";
	if (!trimmed.startsWith("https://")) throw new Error(`${label} must begin with https://`);
	return trimmed;
}
async function saveMonetizationSettings(actor, payload) {
	const hostedBkash = normalizeHttpsUrl(payload.hosted_bkash_url || "", "Hosted bKash link");
	const hostedNagad = normalizeHttpsUrl(payload.hosted_nagad_url || "", "Hosted Nagad link");
	const adFeedUrl = normalizeHttpsUrl(payload.ad_feed_url || "", "Remote Ad Feed URL");
	const clean = {
		ads_enabled: Boolean(payload.ads_enabled),
		adsense_client_id: clampString(payload.adsense_client_id, 64),
		adsense_slot_feed: clampString(payload.adsense_slot_feed, 64),
		adsense_slot_rail: clampString(payload.adsense_slot_rail, 64),
		adsense_slot_interstitial: clampString(payload.adsense_slot_interstitial, 64),
		interstitial_enabled: Boolean(payload.interstitial_enabled),
		auto_sync_enabled: payload.auto_sync_enabled !== false,
		adsense_auto_ads: payload.adsense_auto_ads !== false,
		ad_rotation_seconds: Math.max(15, Math.min(300, Math.round(Number(payload.ad_rotation_seconds) || 45))),
		ad_source_mode: payload.ad_source_mode === "adsense_first" || payload.ad_source_mode === "sponsors_first" ? payload.ad_source_mode : "auto",
		auto_hide_unfilled: Boolean(payload.auto_hide_unfilled),
		ad_feed_url: adFeedUrl,
		bkash_enabled: Boolean(payload.bkash_enabled),
		nagad_enabled: Boolean(payload.nagad_enabled),
		rocket_enabled: Boolean(payload.rocket_enabled),
		bkash_masked: clampString(payload.bkash_masked, 32),
		nagad_masked: clampString(payload.nagad_masked, 32),
		rocket_masked: clampString(payload.rocket_masked, 32),
		hosted_bkash_url: hostedBkash,
		hosted_nagad_url: hostedNagad,
		pro_monthly_bdt: Math.max(1, Math.min(1e5, Math.round(Number(payload.pro_monthly_bdt) || 99))),
		pro_season_bdt: Math.max(1, Math.min(1e5, Math.round(Number(payload.pro_season_bdt) || 499))),
		rewarded_pass_hours: Math.max(1, Math.min(168, Math.round(Number(payload.rewarded_pass_hours) || 24))),
		updated_at: nowIso()
	};
	try {
		await setDoc(doc(db, "monetization_settings", "global"), clean);
		await writeAuditLog(actor, "update_monetization_settings", "monetization_settings", "global");
		const token = await firebaseAuth.currentUser?.getIdToken().catch(() => null);
		if (token) await fetch(resolveApiUrl("/api/support/admin/payout"), {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`
			},
			body: JSON.stringify({
				hostedBkashUrl: hostedBkash,
				hostedNagadUrl: hostedNagad,
				adsenseClientId: clean.adsense_client_id,
				adFeedUrl
			})
		}).catch(() => {});
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, "monetization_settings/global");
	}
}
function subscribeToPayoutSecrets(onUpdate, onErr) {
	return onSnapshot(doc(db, "monetization_payout_secrets", "global"), (snap) => {
		if (!snap.exists()) {
			onUpdate({
				bkash_number: "",
				nagad_number: "",
				rocket_number: "",
				updated_at: ""
			});
			return;
		}
		const d = snap.data();
		onUpdate({
			bkash_number: String(d.bkash_number || ""),
			nagad_number: String(d.nagad_number || ""),
			rocket_number: String(d.rocket_number || ""),
			updated_at: String(d.updated_at || "")
		});
	}, (err) => {
		console.error("Payout secrets subscription error:", err);
		onErr?.(err);
	});
}
async function savePayoutSecrets(actor, currentSettings, payload) {
	const bkash = clampString(payload.bkash_number, 32);
	const nagad = clampString(payload.nagad_number, 32);
	const rocket = clampString(payload.rocket_number, 32);
	const ts = nowIso();
	try {
		const batch = writeBatch(db);
		batch.set(doc(db, "monetization_payout_secrets", "global"), {
			bkash_number: bkash,
			nagad_number: nagad,
			rocket_number: rocket,
			updated_at: ts
		});
		batch.set(doc(db, "monetization_settings", "global"), {
			...currentSettings,
			bkash_enabled: Boolean(bkash),
			nagad_enabled: Boolean(nagad),
			rocket_enabled: Boolean(rocket),
			bkash_masked: maskWalletNumber(bkash),
			nagad_masked: maskWalletNumber(nagad),
			rocket_masked: maskWalletNumber(rocket),
			updated_at: ts
		});
		await batch.commit();
		await writeAuditLog(actor, "update_payout_secrets", "monetization_payout_secrets", "global");
		const token = await firebaseAuth.currentUser?.getIdToken().catch(() => null);
		if (token) await fetch(resolveApiUrl("/api/support/admin/payout"), {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`
			},
			body: JSON.stringify({
				bkashNumber: bkash,
				nagadNumber: nagad
			})
		}).catch(() => {});
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, "monetization_payout_secrets/global");
	}
}
function subscribeToSupportTransactions(actor, onUpdate, onErr) {
	const colRef = collection(db, "support_transactions");
	const q = actor.role === "admin" ? query(colRef, orderBy("created_at", "desc"), limit(100)) : query(colRef, where("user_id", "==", actor.id), orderBy("created_at", "desc"), limit(40));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => {
			const data = d.data();
			return {
				id: d.id,
				reference_code: String(data.reference_code || ""),
				user_id: String(data.user_id || ""),
				user_name: String(data.user_name || "HSC Supporter"),
				amount_bdt: Math.max(1, Math.round(Number(data.amount_bdt || 0))),
				payment_method: data.payment_method === "Nagad" ? "Nagad" : "bKash",
				masked_destination: String(data.masked_destination || "018••••4505"),
				gateway_mode: data.gateway_mode === "hosted_link" ? "hosted_link" : "verified_request",
				sender_hint: String(data.sender_hint || ""),
				trx_id: String(data.trx_id || ""),
				note: String(data.note || ""),
				status: [
					"requested",
					"submitted",
					"confirmed",
					"declined"
				].includes(String(data.status)) ? String(data.status) : "requested",
				confirmation_message: String(data.confirmation_message || ""),
				confirmed_by: String(data.confirmed_by || ""),
				confirmed_at: String(data.confirmed_at || ""),
				created_at: String(data.created_at || ""),
				updated_at: String(data.updated_at || "")
			};
		}));
	}, (err) => {
		console.error("Support transactions subscription error:", err);
		onErr?.(err);
	});
}
async function createSupportTransaction(user, payload) {
	const id = makeId("sup");
	const ts = nowIso();
	const tx = {
		id,
		reference_code: clampString(payload.reference_code, 24) || `SUP-${Date.now().toString(36).toUpperCase()}`,
		user_id: user.id,
		user_name: clampString(user.full_name || "HSC Student", 120),
		amount_bdt: Math.max(1, Math.min(5e5, Math.round(Number(payload.amount_bdt) || 50))),
		payment_method: payload.payment_method,
		masked_destination: clampString(payload.masked_destination || "018••••4505", 32),
		gateway_mode: payload.gateway_mode,
		sender_hint: clampString(payload.sender_hint || "", 24),
		trx_id: "",
		note: clampString(payload.note || "", 280),
		status: "requested",
		confirmation_message: "",
		confirmed_by: "",
		confirmed_at: "",
		created_at: ts,
		updated_at: ts
	};
	try {
		await setDoc(doc(db, "support_transactions", id), tx);
		return tx;
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `support_transactions/${id}`);
	}
}
async function submitSupportTrxId(txId, trxId, senderHint = "") {
	const cleanTrx = clampString(trxId, 64);
	if (cleanTrx.length < 4) throw new Error("Please enter a valid bKash/Nagad Transaction ID (minimum 4 characters).");
	try {
		await updateDoc(doc(db, "support_transactions", txId), {
			trx_id: cleanTrx,
			sender_hint: clampString(senderHint, 24),
			status: "submitted",
			updated_at: nowIso()
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `support_transactions/${txId}`);
	}
}
async function reviewSupportTransaction(actor, tx, decision, confirmationMessage = "") {
	const ts = nowIso();
	const msg = clampString(confirmationMessage, 240) || (decision === "confirmed" ? `Support of ৳${tx.amount_bdt} received via ${tx.payment_method}. Thank you!` : "Payment could not be matched. Please verify your TrxID.");
	try {
		const batch = writeBatch(db);
		batch.update(doc(db, "support_transactions", tx.id), {
			status: decision,
			confirmation_message: msg,
			confirmed_by: clampString(actor.full_name || "Batch Admin", 120),
			confirmed_at: ts,
			updated_at: ts
		});
		if (decision === "confirmed") {
			let avatar = "";
			try {
				const profileSnap = await getDoc(doc(db, "profiles", tx.user_id));
				if (profileSnap.exists()) avatar = clampString(String(profileSnap.data()?.avatar_url || ""), 512);
			} catch {}
			const wallEntry = {
				id: tx.id,
				user_id: tx.user_id,
				user_name: clampString(tx.user_name || "HSC Supporter", 120),
				user_avatar: avatar,
				amount_bdt: tx.amount_bdt,
				payment_method: tx.payment_method,
				note: clampString(tx.note || "", 280),
				confirmed_at: ts,
				created_at: tx.created_at || ts
			};
			batch.set(doc(db, "supporters_wall", tx.id), wallEntry);
		} else batch.delete(doc(db, "supporters_wall", tx.id));
		await batch.commit();
		await writeAuditLog(actor, decision === "confirmed" ? "confirm_support_tx" : "decline_support_tx", "support_transactions", tx.id, `${tx.user_name} · ${tx.payment_method} ৳${tx.amount_bdt}`);
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `support_transactions/${tx.id}`);
	}
}
function subscribeToSupportersWall(onUpdate, onErr) {
	const q = query(collection(db, "supporters_wall"), orderBy("confirmed_at", "desc"), limit(40));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => {
			const data = d.data();
			return {
				id: d.id,
				user_id: String(data.user_id || ""),
				user_name: String(data.user_name || "HSC Supporter"),
				user_avatar: String(data.user_avatar || ""),
				amount_bdt: Math.max(1, Math.round(Number(data.amount_bdt || 0))),
				payment_method: data.payment_method === "Nagad" ? "Nagad" : "bKash",
				note: String(data.note || ""),
				confirmed_at: String(data.confirmed_at || ""),
				created_at: String(data.created_at || "")
			};
		}));
	}, (err) => {
		console.error("Supporters wall subscription error:", err);
		onErr?.(err);
	});
}
function getDhakaDateKey(offsetDays = 0) {
	const d = new Date(Date.now() + offsetDays * 864e5);
	try {
		return new Intl.DateTimeFormat("en-CA", {
			timeZone: "Asia/Dhaka",
			year: "numeric",
			month: "2-digit",
			day: "2-digit"
		}).format(d);
	} catch {
		return d.toISOString().slice(0, 10);
	}
}
function subscribeToStudyStreaks(onUpdate, onErr) {
	const q = query(collection(db, "study_streaks"), orderBy("current_streak", "desc"), limit(35));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => {
			const data = d.data();
			return {
				uid: String(data.uid || d.id),
				user_name: String(data.user_name || "HSC Student"),
				user_section: String(data.user_section || "Science"),
				user_avatar: String(data.user_avatar || ""),
				current_streak: Math.max(0, Math.round(Number(data.current_streak || 0))),
				longest_streak: Math.max(0, Math.round(Number(data.longest_streak || 0))),
				total_checkins: Math.max(0, Math.round(Number(data.total_checkins || 0))),
				total_points: Math.max(0, Math.round(Number(data.total_points || 0))),
				last_checkin_date: String(data.last_checkin_date || ""),
				target_exam_name: String(data.target_exam_name || "HSC Board Exam"),
				target_exam_date: String(data.target_exam_date || "2027-06-30"),
				updated_at: String(data.updated_at || "")
			};
		}));
	}, (err) => {
		console.error("Study streaks subscription error:", err);
		onErr?.(err);
	});
}
async function checkinStudyStreak(user, options) {
	const todayKey = getDhakaDateKey(0);
	const yesterdayKey = getDhakaDateKey(-1);
	const ref = doc(db, "study_streaks", user.id);
	try {
		const snap = await getDoc(ref);
		const existing = snap.exists() ? snap.data() : null;
		const alreadyCheckedToday = existing?.last_checkin_date === todayKey;
		let nextCurrent = 1;
		let nextLongest = 1;
		let nextTotalCheckins = 1;
		let nextPoints = options?.pointsBonus ?? 25;
		if (existing) {
			if (alreadyCheckedToday) {
				nextCurrent = Math.max(1, existing.current_streak || 1);
				nextTotalCheckins = Math.max(1, existing.total_checkins || 1);
				nextPoints = Math.min(1e6, (existing.total_points || 0) + (options?.pointsBonus ?? 0));
			} else if (existing.last_checkin_date === yesterdayKey) {
				nextCurrent = Math.min(2e3, (existing.current_streak || 0) + 1);
				nextTotalCheckins = Math.min(5e3, (existing.total_checkins || 0) + 1);
				nextPoints = Math.min(1e6, (existing.total_points || 0) + (options?.pointsBonus ?? 25));
			} else {
				nextCurrent = 1;
				nextTotalCheckins = Math.min(5e3, (existing.total_checkins || 0) + 1);
				nextPoints = Math.min(1e6, (existing.total_points || 0) + (options?.pointsBonus ?? 25));
			}
			nextLongest = Math.max(nextCurrent, existing.longest_streak || nextCurrent);
		}
		const record = {
			uid: user.id,
			user_name: clampString(user.full_name || "HSC Student", 120),
			user_section: clampString(user.section || "Science", 80),
			user_avatar: clampString(user.avatar_url || "", 512),
			current_streak: nextCurrent,
			longest_streak: nextLongest,
			total_checkins: nextTotalCheckins,
			total_points: nextPoints,
			last_checkin_date: todayKey,
			target_exam_name: clampString(options?.targetExamName || existing?.target_exam_name || "HSC Board Exam", 120),
			target_exam_date: clampString(options?.targetExamDate || existing?.target_exam_date || "2027-06-30", 32),
			updated_at: nowIso()
		};
		await setDoc(ref, record);
		return {
			streak: record,
			alreadyCheckedToday
		};
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, `study_streaks/${user.id}`);
	}
}
async function updateExamTarget(user, targetExamName, targetExamDate) {
	const ref = doc(db, "study_streaks", user.id);
	try {
		const snap = await getDoc(ref);
		const existing = snap.exists() ? snap.data() : null;
		const current = Math.max(0, existing?.current_streak || 0);
		const longest = Math.max(current, existing?.longest_streak || 0);
		const record = {
			uid: user.id,
			user_name: clampString(user.full_name || "HSC Student", 120),
			user_section: clampString(user.section || "Science", 80),
			user_avatar: clampString(user.avatar_url || "", 512),
			current_streak: current,
			longest_streak: longest,
			total_checkins: Math.max(0, existing?.total_checkins || 0),
			total_points: Math.max(0, existing?.total_points || 0),
			last_checkin_date: clampString(existing?.last_checkin_date || "", 20),
			target_exam_name: clampString(targetExamName || "HSC Board Exam", 120),
			target_exam_date: clampString(targetExamDate || "2027-06-30", 32),
			updated_at: nowIso()
		};
		await setDoc(ref, record);
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, `study_streaks/${user.id}`);
	}
}
function subscribeToSponsorAds(onUpdate, onErr) {
	const q = query(collection(db, "sponsor_ads"), orderBy("created_at", "desc"), limit(60));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => {
			const data = d.data();
			return {
				id: d.id,
				sponsor_name: String(data.sponsor_name || ""),
				title: String(data.title || ""),
				description: String(data.description || ""),
				cta_label: String(data.cta_label || "Learn More"),
				cta_url: String(data.cta_url || ""),
				video_url: String(data.video_url || ""),
				placement: [
					"feed",
					"rail",
					"games",
					"formulas",
					"interstitial"
				].includes(String(data.placement)) ? String(data.placement) : "feed",
				category: [
					"Sponsor",
					"Affiliate",
					"Course",
					"Video Spotlight"
				].includes(String(data.category)) ? String(data.category) : "Sponsor",
				price_badge: String(data.price_badge || ""),
				active: data.active !== false,
				impressions: Math.max(0, Math.round(Number(data.impressions || 0))),
				clicks: Math.max(0, Math.round(Number(data.clicks || 0))),
				estimated_cpm_bdt: Math.max(0, Number(data.estimated_cpm_bdt || 0)),
				created_by: String(data.created_by || ""),
				created_at: String(data.created_at || ""),
				updated_at: String(data.updated_at || "")
			};
		}));
	}, (err) => {
		console.error("Sponsor ads subscription error:", err);
		onErr?.(err);
	});
}
async function createSponsorAd(actor, payload) {
	const sponsorName = clampString(payload.sponsor_name, 80);
	const title = clampString(payload.title, 140);
	const description = clampString(payload.description, 320);
	const ctaLabel = clampString(payload.cta_label || "Learn More", 40);
	const safeUrl = validateSafeExternalUrl(payload.cta_url);
	const rawVideo = clampString(payload.video_url || "", 512);
	if (rawVideo && !rawVideo.startsWith("https://")) throw new Error("Optional video/media URL must begin with https://");
	if (!sponsorName || !title || !description || !safeUrl) throw new Error("Sponsor name, title, description, and a valid https:// URL are required.");
	const adId = makeId("ad");
	const ts = nowIso();
	const docBody = {
		id: adId,
		sponsor_name: sponsorName,
		title,
		description,
		cta_label: ctaLabel,
		cta_url: safeUrl,
		video_url: rawVideo,
		placement: payload.placement,
		category: payload.category,
		price_badge: clampString(payload.price_badge, 40),
		active: true,
		impressions: 0,
		clicks: 0,
		estimated_cpm_bdt: Math.max(0, Math.min(1e5, Number(payload.estimated_cpm_bdt) || 0)),
		created_by: actor.id,
		created_at: ts,
		updated_at: ts
	};
	try {
		await setDoc(doc(db, "sponsor_ads", adId), docBody);
		await writeAuditLog(actor, "create_sponsor_ad", "sponsor_ads", adId, title);
		return docBody;
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `sponsor_ads/${adId}`);
	}
}
async function toggleSponsorAdActive(actor, adId, active) {
	try {
		await updateDoc(doc(db, "sponsor_ads", adId), {
			active,
			updated_at: nowIso()
		});
		await writeAuditLog(actor, active ? "activate_sponsor_ad" : "pause_sponsor_ad", "sponsor_ads", adId);
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `sponsor_ads/${adId}`);
	}
}
async function deleteSponsorAd(actor, adId) {
	try {
		await deleteDoc(doc(db, "sponsor_ads", adId));
		await writeAuditLog(actor, "delete_sponsor_ad", "sponsor_ads", adId);
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `sponsor_ads/${adId}`);
	}
}
async function recordSponsorImpression(adId) {
	try {
		await updateDoc(doc(db, "sponsor_ads", adId), { impressions: increment(1) });
	} catch {}
}
async function recordSponsorClick(adId) {
	try {
		await updateDoc(doc(db, "sponsor_ads", adId), { clicks: increment(1) });
	} catch {}
}
function subscribeToMyProPass(uid, onUpdate, onErr) {
	return onSnapshot(doc(db, "pro_passes", uid), (snap) => {
		if (!snap.exists()) {
			onUpdate(null);
			return;
		}
		const d = snap.data();
		onUpdate({
			uid: String(d.uid || uid),
			plan_tier: [
				"reward_pass",
				"pro_monthly",
				"pro_season"
			].includes(String(d.plan_tier)) ? String(d.plan_tier) : "reward_pass",
			source: [
				"rewarded_ad",
				"bkash_order",
				"admin_grant"
			].includes(String(d.source)) ? String(d.source) : "rewarded_ad",
			expires_at: String(d.expires_at || ""),
			updated_at: String(d.updated_at || "")
		});
	}, (err) => {
		console.error("Pro pass subscription error:", err);
		onErr?.(err);
	});
}
async function activateRewardedProPass(uid, hours = 24) {
	const safeHours = Math.max(1, Math.min(168, Math.round(hours || 24)));
	const ts = nowIso();
	const body = {
		uid,
		plan_tier: "reward_pass",
		source: "rewarded_ad",
		expires_at: new Date(Date.now() + safeHours * 60 * 60 * 1e3).toISOString(),
		updated_at: ts
	};
	try {
		await setDoc(doc(db, "pro_passes", uid), body);
		return body;
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, `pro_passes/${uid}`);
	}
}
function subscribeToProOrders(actor, onUpdate, onErr) {
	const colRef = collection(db, "pro_orders");
	const q = actor.role === "admin" ? query(colRef, orderBy("created_at", "desc"), limit(80)) : query(colRef, where("user_id", "==", actor.id), orderBy("created_at", "desc"), limit(25));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => {
			const data = d.data();
			return {
				id: d.id,
				user_id: String(data.user_id || ""),
				user_name: String(data.user_name || "Student"),
				plan_id: data.plan_id === "season" ? "season" : "monthly",
				amount_bdt: Math.max(0, Math.round(Number(data.amount_bdt || 0))),
				payment_method: [
					"bKash",
					"Nagad",
					"Rocket",
					"Bank/Card"
				].includes(String(data.payment_method)) ? String(data.payment_method) : "bKash",
				sender_number: String(data.sender_number || ""),
				trx_id: String(data.trx_id || ""),
				status: [
					"pending",
					"approved",
					"rejected"
				].includes(String(data.status)) ? String(data.status) : "pending",
				admin_note: String(data.admin_note || ""),
				reviewed_at: String(data.reviewed_at || ""),
				created_at: String(data.created_at || "")
			};
		}));
	}, (err) => {
		console.error("Pro orders subscription error:", err);
		onErr?.(err);
	});
}
async function submitProOrder(user, payload) {
	const senderNumber = clampString(payload.sender_number, 24);
	const trxId = clampString(payload.trx_id, 64);
	if (senderNumber.length < 6 || trxId.length < 4) throw new Error("Please enter a valid sender number and Transaction ID (TrxID).");
	const orderId = makeId("ord");
	const order = {
		id: orderId,
		user_id: user.id,
		user_name: clampString(user.full_name || "HSC Student", 120),
		plan_id: payload.plan_id,
		amount_bdt: Math.max(1, Math.min(1e5, Math.round(Number(payload.amount_bdt) || 99))),
		payment_method: payload.payment_method,
		sender_number: senderNumber,
		trx_id: trxId,
		status: "pending",
		admin_note: "",
		reviewed_at: "",
		created_at: nowIso()
	};
	try {
		await setDoc(doc(db, "pro_orders", orderId), order);
		return order;
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `pro_orders/${orderId}`);
	}
}
async function reviewProOrder(actor, order, decision, adminNote = "") {
	const ts = nowIso();
	try {
		const batch = writeBatch(db);
		batch.update(doc(db, "pro_orders", order.id), {
			status: decision,
			admin_note: clampString(adminNote, 240),
			reviewed_at: ts
		});
		if (decision === "approved") {
			const days = order.plan_id === "season" ? 180 : 30;
			const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1e3).toISOString();
			batch.set(doc(db, "pro_passes", order.user_id), {
				uid: order.user_id,
				plan_tier: order.plan_id === "season" ? "pro_season" : "pro_monthly",
				source: "bkash_order",
				expires_at: expiresAt,
				updated_at: ts
			});
		}
		await batch.commit();
		await writeAuditLog(actor, decision === "approved" ? "approve_pro_order" : "reject_pro_order", "pro_orders", order.id, `${order.user_name} · ${order.amount_bdt} BDT`);
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `pro_orders/${order.id}`);
	}
}
function subscribeToMockTestScores(onUpdate, onErr) {
	const q = query(collection(db, "mock_test_scores"), orderBy("rating_points", "desc"), limit(250));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => {
			const data = d.data();
			return {
				id: d.id,
				subject_id: String(data.subject_id || "physics"),
				subject_name: String(data.subject_name || "Physics"),
				user_id: String(data.user_id || ""),
				student_name: String(data.student_name || "HSC Student"),
				student_section: normalizeAcademicGroup(String(data.student_section || "Science")),
				student_avatar: String(data.student_avatar || ""),
				best_score: Math.max(0, Math.round(Number(data.best_score || 0))),
				total_questions: Math.max(1, Math.round(Number(data.total_questions || 1))),
				accuracy_pct: Math.max(0, Math.min(100, Math.round(Number(data.accuracy_pct || 0)))),
				time_taken_sec: Math.max(0, Math.round(Number(data.time_taken_sec || 0))),
				rating_points: Math.max(0, Math.round(Number(data.rating_points || 0))),
				attempts: Math.max(1, Math.round(Number(data.attempts || 1))),
				updated_at: String(data.updated_at || "")
			};
		}));
	}, (err) => {
		console.error("Mock test leaderboard subscription error:", err);
		onErr?.(err);
	});
}
async function submitMockTestScore(user, payload) {
	const scoreId = `${payload.subject_id}__${user.id}`;
	const ref = doc(db, "mock_test_scores", scoreId);
	const ts = nowIso();
	try {
		const existingSnap = await getDoc(ref);
		const prev = existingSnap.exists() ? existingSnap.data() : null;
		const prevRating = Number(prev?.rating_points || 0);
		const isNewPersonalBest = !prev || payload.rating_points >= prevRating;
		const record = {
			id: scoreId,
			subject_id: payload.subject_id,
			subject_name: clampString(payload.subject_name, 60) || "HSC Mock Test",
			user_id: user.id,
			student_name: clampString(user.full_name || "HSC Student", 120),
			student_section: clampString(normalizeAcademicGroup(user.section) || "Science", 80),
			student_avatar: clampString(user.avatar_url || "", 1024),
			best_score: isNewPersonalBest ? Math.max(0, Math.min(50, Math.round(payload.score))) : Math.max(0, Math.min(50, Math.round(Number(prev?.best_score || payload.score)))),
			total_questions: isNewPersonalBest ? Math.max(1, Math.min(50, Math.round(payload.total_questions))) : Math.max(1, Math.min(50, Math.round(Number(prev?.total_questions || payload.total_questions)))),
			accuracy_pct: isNewPersonalBest ? Math.max(0, Math.min(100, Math.round(payload.accuracy_pct))) : Math.max(0, Math.min(100, Math.round(Number(prev?.accuracy_pct || payload.accuracy_pct)))),
			time_taken_sec: isNewPersonalBest ? Math.max(0, Math.min(7200, Math.round(payload.time_taken_sec))) : Math.max(0, Math.min(7200, Math.round(Number(prev?.time_taken_sec || payload.time_taken_sec)))),
			rating_points: Math.max(0, Math.min(1e4, Math.round(Math.max(prevRating, payload.rating_points)))),
			attempts: Math.min(1e4, Math.max(1, Number(prev?.attempts || 0) + 1)),
			updated_at: ts
		};
		const { id: _ignoredId, ...firestoreBody } = record;
		await setDoc(ref, firestoreBody);
		return {
			record,
			isNewPersonalBest
		};
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, `mock_test_scores/${scoreId}`);
	}
}
function mapStudyRoomDoc(id, data) {
	const roomMode = data.room_mode === "silent" ? "silent" : "music";
	const controlMode = data.control_mode === "host" ? "host" : "everyone";
	const timerStatus = [
		"idle",
		"running",
		"paused"
	].includes(String(data.timer_status)) ? String(data.timer_status) : "idle";
	const timerPhase = data.timer_phase === "break" ? "break" : "focus";
	const trackId = [
		"lofi_rain",
		"piano_night",
		"synth_focus",
		"brown_noise",
		"silent"
	].includes(String(data.music_track_id)) ? String(data.music_track_id) : "lofi_rain";
	return {
		id,
		name: String(data.name || "HSC Study Room"),
		topic: String(data.topic || ""),
		room_mode: roomMode,
		control_mode: controlMode,
		host_uid: String(data.host_uid || ""),
		host_name: String(data.host_name || "Student Host"),
		is_active: Boolean(data.is_active ?? true),
		timer_status: timerStatus,
		timer_phase: timerPhase,
		timer_duration_sec: Math.max(60, Math.min(7200, Math.round(Number(data.timer_duration_sec || 1500)))),
		timer_remaining_sec: Math.max(0, Math.min(7200, Math.round(Number(data.timer_remaining_sec ?? 1500)))),
		timer_started_at_ms: Math.max(0, Math.round(Number(data.timer_started_at_ms || 0))),
		music_track_id: trackId,
		music_is_playing: Boolean(data.music_is_playing),
		music_started_at_ms: Math.max(0, Math.round(Number(data.music_started_at_ms || 0))),
		music_offset_sec: Math.max(0, Math.min(36e3, Math.round(Number(data.music_offset_sec || 0)))),
		created_at: String(data.created_at || ""),
		updated_at: String(data.updated_at || "")
	};
}
function subscribeToActiveStudyRooms(onUpdate, onErr) {
	const q = query(collection(db, "study_rooms"), where("is_active", "==", true), limit(40));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => mapStudyRoomDoc(d.id, d.data())).sort((a, b) => b.updated_at.localeCompare(a.updated_at)));
	}, (err) => {
		console.error("Study rooms subscription error:", err);
		onErr?.(err);
	});
}
function subscribeToStudyRoom(roomId, onUpdate, onErr) {
	return onSnapshot(doc(db, "study_rooms", roomId), (snap) => {
		if (!snap.exists()) {
			onUpdate(null);
			return;
		}
		onUpdate(mapStudyRoomDoc(snap.id, snap.data()));
	}, (err) => {
		console.error("Study room detail subscription error:", err);
		onErr?.(err);
	});
}
function subscribeToStudyRoomParticipants(roomId, onUpdate, onErr) {
	const q = query(collection(db, "study_rooms", roomId, "participants"), limit(100));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => {
			const data = d.data();
			const focusStatus = [
				"focusing",
				"break",
				"away"
			].includes(String(data.focus_status)) ? String(data.focus_status) : "focusing";
			return {
				uid: String(data.uid || d.id),
				room_id: String(data.room_id || roomId),
				student_name: String(data.student_name || "HSC Student"),
				student_section: String(data.student_section || "Science"),
				student_avatar: String(data.student_avatar || ""),
				study_goal: String(data.study_goal || ""),
				focus_status: focusStatus,
				pomodoros_completed: Math.max(0, Math.min(500, Math.round(Number(data.pomodoros_completed || 0)))),
				joined_at: String(data.joined_at || ""),
				last_heartbeat_at_ms: Math.max(0, Math.round(Number(data.last_heartbeat_at_ms || 0)))
			};
		}).sort((a, b) => b.last_heartbeat_at_ms - a.last_heartbeat_at_ms));
	}, (err) => {
		console.error("Study room participants subscription error:", err);
		onErr?.(err);
	});
}
function subscribeToStudyRoomCheckins(roomId, onUpdate, onErr) {
	const q = query(collection(db, "study_rooms", roomId, "checkins"), orderBy("created_at", "desc"), limit(40));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => {
			const data = d.data();
			const kind = [
				"joined",
				"goal",
				"completed",
				"timer",
				"music"
			].includes(String(data.kind)) ? String(data.kind) : "goal";
			return {
				id: d.id,
				room_id: String(data.room_id || roomId),
				user_id: String(data.user_id || ""),
				user_name: String(data.user_name || "HSC Student"),
				user_avatar: String(data.user_avatar || ""),
				kind,
				message: String(data.message || ""),
				created_at: String(data.created_at || "")
			};
		}));
	}, (err) => {
		console.error("Study room checkins subscription error:", err);
		onErr?.(err);
	});
}
async function createStudyRoom(user, payload) {
	const name = clampString(payload.name, 80);
	if (!name) throw new Error("Study room name is required.");
	const roomId = makeId("room");
	const ts = nowIso();
	const durationSec = Math.max(60, Math.min(7200, Math.round((payload.durationMinutes || 25) * 60)));
	const safeTrack = payload.room_mode === "silent" ? "silent" : payload.trackId === "silent" ? "lofi_rain" : payload.trackId;
	const roomBody = {
		id: roomId,
		name,
		topic: clampString(payload.topic || "", 140),
		room_mode: payload.room_mode,
		control_mode: payload.control_mode,
		host_uid: user.id,
		host_name: clampString(user.full_name || "HSC Student", 120),
		is_active: true,
		timer_status: "idle",
		timer_phase: "focus",
		timer_duration_sec: durationSec,
		timer_remaining_sec: durationSec,
		timer_started_at_ms: 0,
		music_track_id: safeTrack,
		music_is_playing: false,
		music_started_at_ms: 0,
		music_offset_sec: 0,
		created_at: ts,
		updated_at: ts
	};
	try {
		await setDoc(doc(db, "study_rooms", roomId), roomBody);
		return roomBody;
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `study_rooms/${roomId}`);
	}
}
async function updateStudyRoomSyncState(roomId, patch) {
	const cleanPatch = { updated_at: nowIso() };
	if (patch.room_mode !== void 0) cleanPatch.room_mode = patch.room_mode;
	if (patch.is_active !== void 0) cleanPatch.is_active = Boolean(patch.is_active);
	if (patch.timer_status !== void 0) cleanPatch.timer_status = patch.timer_status;
	if (patch.timer_phase !== void 0) cleanPatch.timer_phase = patch.timer_phase;
	if (patch.timer_duration_sec !== void 0) cleanPatch.timer_duration_sec = Math.max(60, Math.min(7200, Math.round(patch.timer_duration_sec)));
	if (patch.timer_remaining_sec !== void 0) cleanPatch.timer_remaining_sec = Math.max(0, Math.min(7200, Math.round(patch.timer_remaining_sec)));
	if (patch.timer_started_at_ms !== void 0) cleanPatch.timer_started_at_ms = Math.max(0, Math.round(patch.timer_started_at_ms));
	if (patch.music_track_id !== void 0) cleanPatch.music_track_id = patch.music_track_id;
	if (patch.music_is_playing !== void 0) cleanPatch.music_is_playing = Boolean(patch.music_is_playing);
	if (patch.music_started_at_ms !== void 0) cleanPatch.music_started_at_ms = Math.max(0, Math.round(patch.music_started_at_ms));
	if (patch.music_offset_sec !== void 0) cleanPatch.music_offset_sec = Math.max(0, Math.min(36e3, Math.round(patch.music_offset_sec)));
	try {
		await updateDoc(doc(db, "study_rooms", roomId), cleanPatch);
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `study_rooms/${roomId}`);
	}
}
async function closeStudyRoom(roomId) {
	await updateStudyRoomSyncState(roomId, {
		is_active: false,
		timer_status: "idle",
		music_is_playing: false
	});
}
async function upsertStudyRoomParticipant(roomId, user, payload) {
	const ref = doc(db, "study_rooms", roomId, "participants", user.id);
	const nowMs = Math.min(9999999999999, Date.now());
	try {
		const snap = await getDoc(ref);
		if (snap.exists()) {
			const existingData = snap.data();
			await updateDoc(ref, {
				student_name: clampString(user.full_name || "HSC Student", 120),
				student_section: clampString(normalizeAcademicGroup(user.section) || "Science", 80),
				student_avatar: clampString(user.avatar_url || "", 1024),
				study_goal: payload.study_goal !== void 0 ? clampString(payload.study_goal, 160) : clampString(existingData.study_goal || "", 160),
				focus_status: payload.focus_status || existingData.focus_status || "focusing",
				pomodoros_completed: payload.pomodoros_completed !== void 0 ? Math.max(0, Math.min(500, Math.round(payload.pomodoros_completed))) : Math.max(0, Math.min(500, Math.round(Number(existingData.pomodoros_completed || 0)))),
				last_heartbeat_at_ms: nowMs
			});
		} else {
			const initial = {
				uid: user.id,
				room_id: roomId,
				student_name: clampString(user.full_name || "HSC Student", 120),
				student_section: clampString(normalizeAcademicGroup(user.section) || "Science", 80),
				student_avatar: clampString(user.avatar_url || "", 1024),
				study_goal: clampString(payload.study_goal || "", 160),
				focus_status: payload.focus_status || "focusing",
				pomodoros_completed: Math.max(0, Math.min(500, Math.round(payload.pomodoros_completed || 0))),
				joined_at: nowIso(),
				last_heartbeat_at_ms: nowMs
			};
			await setDoc(ref, initial);
		}
	} catch (err) {
		handleFirestoreError(err, OperationType.WRITE, `study_rooms/${roomId}/participants/${user.id}`);
	}
}
async function leaveStudyRoomParticipant(roomId, uid) {
	try {
		await deleteDoc(doc(db, "study_rooms", roomId, "participants", uid));
	} catch {}
}
async function postStudyRoomCheckin(roomId, user, kind, message) {
	const cleanMsg = clampString(message, 240);
	if (!cleanMsg) return;
	const checkinId = makeId("chk");
	const body = {
		room_id: roomId,
		user_id: user.id,
		user_name: clampString(user.full_name || "HSC Student", 120),
		user_avatar: clampString(user.avatar_url || "", 1024),
		kind,
		message: cleanMsg,
		created_at: nowIso()
	};
	try {
		await setDoc(doc(db, "study_rooms", roomId, "checkins", checkinId), body);
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `study_rooms/${roomId}/checkins/${checkinId}`);
	}
}
function getFriendshipId(uidA, uidB) {
	return [uidA, uidB].sort().join("__");
}
function mapFriendshipDoc(id, data) {
	const statusRaw = String(data.status || "pending");
	const status = statusRaw === "accepted" || statusRaw === "declined" ? statusRaw : "pending";
	return {
		id,
		users: Array.isArray(data.users) ? data.users.map((u) => String(u)) : [],
		requester_id: String(data.requester_id || ""),
		recipient_id: String(data.recipient_id || ""),
		status,
		created_at: String(data.created_at || ""),
		updated_at: String(data.updated_at || "")
	};
}
function subscribeToFriendships(currentUid, onUpdate, onErr) {
	const q = query(collection(db, "friendships"), where("users", "array-contains", currentUid));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => mapFriendshipDoc(d.id, d.data())).sort((a, b) => b.updated_at.localeCompare(a.updated_at)));
	}, (err) => {
		console.error("Friendships subscription error:", err);
		onErr?.(err);
	});
}
async function sendFriendRequest(sender, recipient) {
	if (sender.id === recipient.id) throw new Error("You cannot send a friend request to yourself.");
	const fid = getFriendshipId(sender.id, recipient.id);
	const blockIdA = getUserBlockId(sender.id, recipient.id);
	const blockIdB = getUserBlockId(recipient.id, sender.id);
	try {
		const [bA, bB, existingSnap] = await Promise.all([
			getDoc(doc(db, "user_blocks", blockIdA)),
			getDoc(doc(db, "user_blocks", blockIdB)),
			getDoc(doc(db, "friendships", fid))
		]);
		if (bA.exists() || bB.exists()) throw new Error("Friend request unavailable because one user has blocked the other.");
		const ts = nowIso();
		if (existingSnap.exists()) {
			const existingData = existingSnap.data();
			if (existingData.status === "accepted") throw new Error("You are already friends with this student.");
			if (existingData.status === "pending") {
				if (existingData.recipient_id === sender.id) {
					await updateDoc(doc(db, "friendships", fid), {
						status: "accepted",
						updated_at: ts
					});
					return;
				}
				throw new Error("Friend request already sent.");
			}
			await updateDoc(doc(db, "friendships", fid), {
				requester_id: sender.id,
				recipient_id: recipient.id,
				status: "pending",
				updated_at: ts
			});
			return;
		}
		await setDoc(doc(db, "friendships", fid), {
			id: fid,
			users: [sender.id, recipient.id].sort(),
			requester_id: sender.id,
			recipient_id: recipient.id,
			status: "pending",
			created_at: ts,
			updated_at: ts
		});
		sendRemotePushAlert({
			kind: "dm",
			recipientUid: recipient.id,
			title: `New Friend Request from ${sender.full_name}`,
			body: "Accept their friend request to enable voice and video calls.",
			tag: `fr_${fid}`,
			tab: "messages",
			peerId: sender.id
		});
	} catch (err) {
		if (err instanceof Error && (err.message.includes("blocked") || err.message.includes("already friends") || err.message.includes("already sent"))) throw err;
		handleFirestoreError(err, OperationType.WRITE, `friendships/${fid}`);
	}
}
async function respondToFriendRequest(friendshipId, _responderUid, decision) {
	try {
		await updateDoc(doc(db, "friendships", friendshipId), {
			status: decision,
			updated_at: nowIso()
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `friendships/${friendshipId}`);
	}
}
async function removeFriendship(friendshipId) {
	try {
		await deleteDoc(doc(db, "friendships", friendshipId));
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `friendships/${friendshipId}`);
	}
}
function getUserBlockId(blockerUid, blockedUid) {
	return `${blockerUid}__${blockedUid}`;
}
function subscribeToUserBlocks(currentUid, onUpdate, onErr) {
	const byMeMap = /* @__PURE__ */ new Map();
	const againstMeMap = /* @__PURE__ */ new Map();
	const emit = () => {
		const merged = /* @__PURE__ */ new Map();
		byMeMap.forEach((v, k) => merged.set(k, v));
		againstMeMap.forEach((v, k) => merged.set(k, v));
		onUpdate(Array.from(merged.values()));
	};
	const mapBlock = (id, data) => ({
		id,
		blocker_uid: String(data.blocker_uid || ""),
		blocked_uid: String(data.blocked_uid || ""),
		created_at: String(data.created_at || "")
	});
	const qByMe = query(collection(db, "user_blocks"), where("blocker_uid", "==", currentUid));
	const qAgainstMe = query(collection(db, "user_blocks"), where("blocked_uid", "==", currentUid));
	const unsub1 = onSnapshot(qByMe, (snap) => {
		byMeMap.clear();
		snap.docs.forEach((d) => byMeMap.set(d.id, mapBlock(d.id, d.data())));
		emit();
	}, (err) => {
		console.error("User blocks (outgoing) subscription error:", err);
		onErr?.(err);
	});
	const unsub2 = onSnapshot(qAgainstMe, (snap) => {
		againstMeMap.clear();
		snap.docs.forEach((d) => againstMeMap.set(d.id, mapBlock(d.id, d.data())));
		emit();
	}, (err) => {
		console.error("User blocks (incoming) subscription error:", err);
		onErr?.(err);
	});
	return () => {
		unsub1();
		unsub2();
	};
}
async function blockUser(blocker, target) {
	if (blocker.id === target.id) throw new Error("You cannot block yourself.");
	if (isAdminAccount(target)) throw new Error("Platform Admins cannot be blocked.");
	const blockId = getUserBlockId(blocker.id, target.id);
	try {
		await setDoc(doc(db, "user_blocks", blockId), {
			id: blockId,
			blocker_uid: blocker.id,
			blocked_uid: target.id,
			created_at: nowIso()
		});
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `user_blocks/${blockId}`);
	}
}
async function unblockUser(blockerUid, blockedUid) {
	const blockId = getUserBlockId(blockerUid, blockedUid);
	try {
		await deleteDoc(doc(db, "user_blocks", blockId));
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `user_blocks/${blockId}`);
	}
}
function mapCallSessionDoc(id, data) {
	const typeRaw = String(data.call_type || "audio");
	const statusRaw = String(data.status || "ringing");
	const callType = typeRaw === "video" ? "video" : "audio";
	const status = statusRaw === "active" || statusRaw === "ended" || statusRaw === "declined" || statusRaw === "missed" ? statusRaw : "ringing";
	return {
		id,
		caller_id: String(data.caller_id || ""),
		caller_name: String(data.caller_name || "HSC Student"),
		caller_avatar: String(data.caller_avatar || ""),
		callee_id: String(data.callee_id || ""),
		callee_name: String(data.callee_name || "HSC Student"),
		callee_avatar: String(data.callee_avatar || ""),
		call_type: callType,
		status,
		offer_sdp: String(data.offer_sdp || ""),
		answer_sdp: String(data.answer_sdp || ""),
		started_at: String(data.started_at || ""),
		answered_at: String(data.answered_at || ""),
		ended_at: String(data.ended_at || ""),
		updated_at: String(data.updated_at || "")
	};
}
function subscribeToIncomingCalls(currentUid, onUpdate, onErr) {
	const q = query(collection(db, "calls"), where("callee_id", "==", currentUid));
	return onSnapshot(q, (snap) => {
		const nowMs = Date.now();
		onUpdate(snap.docs.map((d) => mapCallSessionDoc(d.id, d.data())).filter((c) => {
			if (c.status !== "ringing") return false;
			const startedMs = Date.parse(c.started_at);
			return Number.isNaN(startedMs) || nowMs - startedMs < 12e4;
		}).sort((a, b) => b.started_at.localeCompare(a.started_at)));
	}, (err) => {
		console.error("Incoming calls subscription error:", err);
		onErr?.(err);
	});
}
function subscribeToCallSession(callId, onUpdate, onErr) {
	return onSnapshot(doc(db, "calls", callId), (snap) => {
		if (!snap.exists()) {
			onUpdate(null);
			return;
		}
		onUpdate(mapCallSessionDoc(snap.id, snap.data()));
	}, (err) => {
		console.error("Call session subscription error:", err);
		onErr?.(err);
	});
}
async function createCallSession(caller, callee, callType, offerSdp) {
	if (caller.id === callee.id) throw new Error("You cannot call yourself.");
	const callId = makeId("call");
	const ts = nowIso();
	const isAdminCaller = isAdminAccount(caller);
	try {
		if (!isAdminCaller) {
			const fid = getFriendshipId(caller.id, callee.id);
			const [bA, bB, fSnap] = await Promise.all([
				getDoc(doc(db, "user_blocks", getUserBlockId(caller.id, callee.id))),
				getDoc(doc(db, "user_blocks", getUserBlockId(callee.id, caller.id))),
				getDoc(doc(db, "friendships", fid))
			]);
			if (bA.exists() || bB.exists()) throw new Error("Cannot call because one user has blocked the other.");
			if (!fSnap.exists() || fSnap.data().status !== "accepted") throw new Error("Friend request must be accepted before calling this student.");
		}
		const session = {
			id: callId,
			caller_id: caller.id,
			caller_name: clampString(caller.full_name || "HSC Student", 120),
			caller_avatar: clampString(caller.avatar_url || "", 1024),
			callee_id: callee.id,
			callee_name: clampString(callee.full_name || "HSC Student", 120),
			callee_avatar: clampString(callee.avatar_url || "", 1024),
			call_type: callType,
			status: "ringing",
			offer_sdp: offerSdp.slice(0, 25e3),
			answer_sdp: "",
			started_at: ts,
			answered_at: "",
			ended_at: "",
			updated_at: ts
		};
		await setDoc(doc(db, "calls", callId), session);
		sendRemotePushAlert({
			kind: "dm",
			recipientUid: callee.id,
			title: `Incoming ${callType === "video" ? "Video" : "Voice"} Call from ${caller.full_name}`,
			body: "Open HSC ULTIMATE OS to answer.",
			tag: `call_${callId}`,
			tab: "messages",
			peerId: caller.id
		});
		return session;
	} catch (err) {
		if (err instanceof Error && (err.message.includes("blocked") || err.message.includes("Friend request must be accepted"))) throw err;
		handleFirestoreError(err, OperationType.CREATE, `calls/${callId}`);
	}
}
async function updateCallSession(callId, patch) {
	const cleanPatch = { updated_at: nowIso() };
	if (patch.status !== void 0) cleanPatch.status = patch.status;
	if (patch.answer_sdp !== void 0) cleanPatch.answer_sdp = patch.answer_sdp.slice(0, 25e3);
	if (patch.answered_at !== void 0) cleanPatch.answered_at = clampString(patch.answered_at, 64);
	if (patch.ended_at !== void 0) cleanPatch.ended_at = clampString(patch.ended_at, 64);
	try {
		await updateDoc(doc(db, "calls", callId), cleanPatch);
	} catch (err) {
		handleFirestoreError(err, OperationType.UPDATE, `calls/${callId}`);
	}
}
async function addCallIceCandidate(callId, role, senderId, candidateInit) {
	const candStr = String(candidateInit.candidate || "");
	if (!candStr) return;
	const subCol = role === "caller" ? "caller_candidates" : "callee_candidates";
	const candId = makeId("ice");
	try {
		await setDoc(doc(db, "calls", callId, subCol, candId), {
			sender_id: senderId,
			role,
			candidate: candStr.slice(0, 2048),
			sdp_mid: candidateInit.sdpMid !== void 0 && candidateInit.sdpMid !== null ? String(candidateInit.sdpMid).slice(0, 64) : null,
			sdp_mline_index: typeof candidateInit.sdpMLineIndex === "number" && candidateInit.sdpMLineIndex >= 0 && candidateInit.sdpMLineIndex <= 32 ? Math.round(candidateInit.sdpMLineIndex) : null,
			created_at: nowIso()
		});
	} catch (err) {
		console.warn("ICE candidate write skipped:", err);
	}
}
function subscribeToCallIceCandidates(callId, role, onAdd, onErr) {
	const subCol = role === "caller" ? "caller_candidates" : "callee_candidates";
	const seen = /* @__PURE__ */ new Set();
	const q = query(collection(db, "calls", callId, subCol), orderBy("created_at", "asc"));
	return onSnapshot(q, (snap) => {
		snap.docChanges().forEach((change) => {
			if (change.type === "added" && !seen.has(change.doc.id)) {
				seen.add(change.doc.id);
				const d = change.doc.data();
				onAdd({
					id: change.doc.id,
					sender_id: String(d.sender_id || ""),
					role,
					candidate: String(d.candidate || ""),
					sdp_mid: d.sdp_mid !== void 0 && d.sdp_mid !== null ? String(d.sdp_mid) : null,
					sdp_mline_index: typeof d.sdp_mline_index === "number" ? d.sdp_mline_index : null,
					created_at: String(d.created_at || "")
				});
			}
		});
	}, (err) => {
		console.error("ICE candidates subscription error:", err);
		onErr?.(err);
	});
}
function mapCurriculumModuleDoc(id, data) {
	const rawStream = String(data.stream || "Science");
	const stream = rawStream === "Arts / Humanities" || rawStream === "Commerce / Business Studies" || rawStream === "Common" ? rawStream : "Science";
	const moduleType = data.module_type === "mcq_practice" ? "mcq_practice" : "note";
	const sourceLabel = moduleType === "mcq_practice" ? "Admin Practice MCQ" : "Admin Curated Note";
	return {
		id,
		title: String(data.title || ""),
		subject: String(data.subject || ""),
		stream,
		module_type: moduleType,
		summary: String(data.summary || ""),
		content: String(data.content || ""),
		mcq_question: typeof data.mcq_question === "string" ? data.mcq_question : void 0,
		mcq_options: Array.isArray(data.mcq_options) ? data.mcq_options.map((item) => String(item)) : void 0,
		mcq_correct_index: typeof data.mcq_correct_index === "number" ? data.mcq_correct_index : void 0,
		mcq_explanation: typeof data.mcq_explanation === "string" ? data.mcq_explanation : void 0,
		source_label: sourceLabel,
		author_id: String(data.author_id || ""),
		author_name: String(data.author_name || "Platform Admin"),
		created_at: String(data.created_at || ""),
		updated_at: String(data.updated_at || "")
	};
}
function subscribeToCurriculumModules(onUpdate, onErr) {
	const q = query(collection(db, "curriculum_modules"), orderBy("created_at", "desc"), limit(120));
	return onSnapshot(q, (snap) => {
		onUpdate(snap.docs.map((d) => mapCurriculumModuleDoc(d.id, d.data())));
	}, (err) => {
		console.error("Curriculum modules subscription error:", err);
		onErr?.(err);
	});
}
async function createCurriculumModule(author, input) {
	if (!isAdminAccount(author)) throw new Error("Admin access required to publish curriculum modules.");
	const moduleId = makeId("cur");
	const ts = nowIso();
	const cleanTitle = clampString(input.title, 180);
	const cleanSubject = clampString(input.subject, 80);
	const cleanSummary = clampString(input.summary, 320);
	const cleanContent = clampString(input.content, 6e3);
	if (!cleanTitle || !cleanSubject || !cleanContent) throw new Error("Title, subject, and study content are required.");
	const payload = {
		id: moduleId,
		title: cleanTitle,
		subject: cleanSubject,
		stream: input.stream,
		module_type: input.moduleType,
		summary: cleanSummary || cleanTitle,
		content: cleanContent,
		source_label: input.moduleType === "mcq_practice" ? "Admin Practice MCQ" : "Admin Curated Note",
		author_id: author.id,
		author_name: clampString(author.full_name || "Platform Admin", 120),
		created_at: ts,
		updated_at: ts
	};
	if (input.moduleType === "mcq_practice") {
		const cleanQ = clampString(input.mcqQuestion || "", 400);
		const cleanOpts = (input.mcqOptions || []).map((o) => clampString(o, 180)).filter(Boolean);
		if (!cleanQ || cleanOpts.length < 2 || cleanOpts.length > 4) throw new Error("Practice MCQ requires a question and 2–4 options.");
		const idx = typeof input.mcqCorrectIndex === "number" && input.mcqCorrectIndex >= 0 && input.mcqCorrectIndex < cleanOpts.length ? Math.round(input.mcqCorrectIndex) : 0;
		payload.mcq_question = cleanQ;
		payload.mcq_options = cleanOpts;
		payload.mcq_correct_index = idx;
		payload.mcq_explanation = clampString(input.mcqExplanation || "", 600);
	}
	try {
		await setDoc(doc(db, "curriculum_modules", moduleId), payload);
		return mapCurriculumModuleDoc(moduleId, payload);
	} catch (err) {
		handleFirestoreError(err, OperationType.CREATE, `curriculum_modules/${moduleId}`);
	}
}
async function deleteCurriculumModule(moduleId) {
	try {
		await deleteDoc(doc(db, "curriculum_modules", moduleId));
	} catch (err) {
		handleFirestoreError(err, OperationType.DELETE, `curriculum_modules/${moduleId}`);
	}
}
export { validateSafeExternalUrl as A, getInitials as C, normalizeAcademicGroup as D, isValidHscBatch as E, sanitizeFilename as O, formatRelativeTime as S, isValidDateOfBirth as T, BATCH_SECTIONS as _, getFriendRelation as a, activateRewardedProPass, addCallIceCandidate, addPostComment, adminCreateInvite, adminDeleteInvite, adminDeleteUser, adminModerateDelete, adminResolveReport, adminUpdateGenderVerification, adminUpdateUser, formatDuration as b, blockUser, cacheAcademicHubOffline as c, checkinStudyStreak, closeStudyRoom, createCallSession, createCurriculumModule, createFlashcardDeck, createNotice, createPoll, createPost, createSponsorAd, createStudyRoom, createSupportTransaction, detectInAppBrowser as d, deleteBatchMessage, deleteCurriculumModule, deleteDmMessage, deleteFlashcardDeck, deleteGenderGroupMessage, deleteNotice, deletePoll, deletePost, deletePostComment, deleteSponsorAd, ensureDmThread, enableDevicePushNotifications as f, fetchAdminDashboardData, fetchPostComments, fetchPostsByIds, fetchStudentProfile, syncExistingPushSubscription as g, getDmThreadId, sendTestPushToSelf as h, getBlockRelation as i, incrementPostShare, isProPassActive, validateSafeAttachmentUrl as k, cacheFormulaVaultOffline as l, leaveStudyRoomParticipant, logAdminAction, logAdminGenderRoomAccess, logCrossGenderAccessAttempt, registerPushServiceWorker as m, markDmThreadRead, maskWalletNumber, canCallPeer as n, isAdminAccount as o, isRunningInIframe as p, postStudyRoomCheckin, formatGenderLabel as r, recordSponsorClick, recordSponsorImpression, redeemInviteCodeForPendingUser, removeBookmark, removeFriendship, respondToFriendRequest, reviewProOrder, reviewSupportTransaction, isValidGender as s, saveMonetizationSettings, savePayoutSecrets, saveProfileData, sendBatchMessage, sendDmMessage, sendFriendRequest, sendGenderGroupMessage, submitGameScore, submitGenderVerificationSelfie, submitMockTestScore, submitProOrder, submitReport, submitSupportTrxId, subscribeToActiveStudyRooms, subscribeToApprovedStudents, subscribeToBatchMessages, subscribeToCallIceCandidates, subscribeToCallSession, subscribeToCurriculumModules, subscribeToDmMessages, subscribeToDmThreads, subscribeToFeedPosts, subscribeToFriendships, subscribeToGameLeaderboard, subscribeToGenderGroupMessages, subscribeToIncomingCalls, subscribeToMockTestScores, subscribeToMonetizationSettings, subscribeToMyProPass, subscribeToNewBatchMessagesSignal, subscribeToNewPostsSignal, subscribeToNotices, subscribeToPayoutSecrets, subscribeToPolls, subscribeToProOrders, subscribeToSharedResourceDocuments, subscribeToSponsorAds, subscribeToStudyRoom, subscribeToStudyRoomCheckins, subscribeToStudyRoomParticipants, subscribeToStudyStreaks, subscribeToSupportTransactions, subscribeToSupportersWall, subscribeToUserBlocks, subscribeToUserBookmarks, subscribeToUserFlashcardDecks, syncAuthenticatedUser, canBlockPeer as t, toggleNoticePin, togglePollClosed, togglePostBookmark, togglePostLike, toggleResourceBookmark, toggleSponsorAdActive, clearFormulaVaultApiCache as u, unblockUser, updateCallSession, updateExamTarget, updateFlashcardDeck, updateLastSeenHeartbeat, updateStudyRoomSyncState, upsertStudyRoomParticipant, HSC_BATCH_OPTIONS as v, validatePrimaryIdentityProvider, verifyGenderGroupAccess, voteInPoll, isOfficialAcademicGroup as w, formatFileSize as x, formatClockTime as y };
