import { _ as doc, d as setDoc, r as getDoc } from "./vendor-firebase-CjferwRg.js";
import { O as sanitizeFilename } from "./store-BKbQSNTh.js";
import { firebaseAuth, firestoreDb } from "./firebase-4J11JDfE.js";
import { o as timedFetch } from "./perfDiagnostics-Bf71KH0J.js";
// src/lib/media.ts
var MAX_IMAGE_WIDTH = 1280;
var MAX_IMAGE_DATAURL_BYTES = 48e4;
var MAX_AUDIO_BYTES = 7e5;
var MAX_STUDENT_FILE_BYTES = 15728640;
var ALLOWED_EXTENSION_TO_MIME = {
	pdf: "application/pdf",
	doc: "application/msword",
	docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
	ppt: "application/vnd.ms-powerpoint",
	pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
	xls: "application/vnd.ms-excel",
	xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
	txt: "text/plain",
	jpg: "image/jpeg",
	jpeg: "image/jpeg",
	png: "image/png",
	webp: "image/webp"
};
var ALLOWED_MIME_TYPES = new Set(Object.values(ALLOWED_EXTENSION_TO_MIME));
var mediaUrlCache = /* @__PURE__ */ new Map();
var inflightRequests = /* @__PURE__ */ new Map();
async function compressImageFile(file) {
	const bitmap = await createImageBitmap(file);
	const scale = Math.min(1, MAX_IMAGE_WIDTH / Math.max(bitmap.width, bitmap.height));
	const width = Math.max(1, Math.round(bitmap.width * scale));
	const height = Math.max(1, Math.round(bitmap.height * scale));
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Could not process image in browser.");
	ctx.drawImage(bitmap, 0, 0, width, height);
	bitmap.close();
	const tryEncode = (mime, quality) => canvas.toDataURL(mime, quality);
	let dataUrl = tryEncode("image/webp", .82);
	if (!dataUrl.startsWith("data:image/webp")) dataUrl = tryEncode("image/jpeg", .82);
	if (dataUrl.length > MAX_IMAGE_DATAURL_BYTES) dataUrl = tryEncode("image/jpeg", .65);
	if (dataUrl.length > MAX_IMAGE_DATAURL_BYTES) {
		const smallCanvas = document.createElement("canvas");
		smallCanvas.width = Math.max(1, Math.round(width * .65));
		smallCanvas.height = Math.max(1, Math.round(height * .65));
		const sctx = smallCanvas.getContext("2d");
		if (sctx) {
			sctx.drawImage(canvas, 0, 0, smallCanvas.width, smallCanvas.height);
			dataUrl = smallCanvas.toDataURL("image/jpeg", .6);
		}
	}
	if (dataUrl.length > 75e4) throw new Error("Image is still too large after compression. Try a smaller photo.");
	const mimeMatch = dataUrl.match(/^data:([^;]+);/);
	return {
		dataUrl,
		mimeType: mimeMatch ? mimeMatch[1] : "image/jpeg"
	};
}
function blobToDataUrl(blob) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result || ""));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Failed to encode audio blob."));
		reader.readAsDataURL(blob);
	});
}
async function uploadCloudMedia(file, kind) {
	const uid = firebaseAuth.currentUser?.uid;
	if (!uid) throw new Error("Sign in required before uploading media.");
	let dataUrl = "";
	let mimeType = file.type || (kind === "image" ? "image/jpeg" : "audio/webm");
	if (kind === "image") {
		if (!(file instanceof File)) throw new Error("Invalid image file.");
		const compressed = await compressImageFile(file);
		dataUrl = compressed.dataUrl;
		mimeType = compressed.mimeType;
	} else {
		if (file.size > MAX_AUDIO_BYTES) throw new Error("Voice note is too long to save to cloud. Keep recordings under 60 seconds.");
		dataUrl = await blobToDataUrl(file);
		if (dataUrl.length > 9e5) throw new Error("Recorded voice note exceeds maximum cloud storage limit.");
	}
	const id = `m_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
	await setDoc(doc(firestoreDb, "media", id), {
		id,
		owner_uid: uid,
		mime_type: mimeType,
		data_url: dataUrl,
		size: dataUrl.length,
		created_at: (/* @__PURE__ */ new Date()).toISOString()
	});
	const virtualUrl = `media://${id}`;
	mediaUrlCache.set(virtualUrl, dataUrl);
	return {
		url: virtualUrl,
		id
	};
}
function validateStudentAttachmentFile(file) {
	if (!file || !(file instanceof File)) throw new Error("Please select a valid file.");
	if (file.size <= 0) throw new Error("Selected file is empty (0 bytes).");
	if (file.size > 15728640) {
		const sizeMb = (file.size / 1048576).toFixed(1);
		throw new Error(`File is ${sizeMb} MB — maximum allowed size is 15 MB.`);
	}
	const safeName = sanitizeFilename(file.name);
	const dotIdx = safeName.lastIndexOf(".");
	const extension = dotIdx >= 0 ? safeName.slice(dotIdx + 1).toLowerCase() : "";
	const inferredMime = ALLOWED_EXTENSION_TO_MIME[extension];
	if (!inferredMime) throw new Error("Unsupported file format. Allowed: PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX, TXT, JPG, PNG, WEBP.");
	let rawMime = (file.type || "").trim().toLowerCase().split(";")[0];
	if (extension === "pdf" && (!rawMime || rawMime === "application/x-pdf" || rawMime === "application/acrobat" || rawMime === "application/vnd.pdf" || rawMime === "application/octet-stream")) rawMime = "application/pdf";
	if (rawMime === "application/octet-stream") rawMime = inferredMime;
	if (rawMime && !ALLOWED_MIME_TYPES.has(rawMime)) throw new Error("Unsupported file MIME type. Allowed: PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX, TXT, JPG, PNG, WEBP.");
	return {
		safeName,
		mimeType: rawMime || inferredMime,
		extension
	};
}
async function uploadStudentFile(file, options) {
	const user = firebaseAuth.currentUser;
	const uid = user?.uid;
	if (!uid || !user) throw new Error("Sign in required before uploading files.");
	if (typeof navigator !== "undefined" && navigator.onLine === false) throw new Error("You appear to be offline. Reconnect to upload files.");
	const { safeName, mimeType } = validateStudentAttachmentFile(file);
	if (options.scope === "dm") {
		const cleanThreadId = (options.threadId || "").trim();
		if (!cleanThreadId || !cleanThreadId.split("__").includes(uid)) throw new Error("Invalid private conversation target for attachment upload.");
	}
	const idToken = await user.getIdToken();
	const formData = new FormData();
	formData.append("file", file, safeName);
	formData.append("scope", options.scope);
	if (options.threadId) formData.append("threadId", options.threadId);
	const controller = new AbortController();
	const timeoutId = window.setTimeout(() => controller.abort(), 45e3);
	try {
		const response = await timedFetch("/api/files/upload", {
			method: "POST",
			headers: { Authorization: `Bearer ${idToken}` },
			body: formData,
			signal: controller.signal
		});
		const data = await response.json().catch(() => ({}));
		if (!response.ok || !data.url) throw new Error(data.error || `File upload failed (${response.status}).`);
		return {
			url: data.url,
			name: data.name || safeName,
			mimeType: data.mimeType || mimeType,
			size: typeof data.size === "number" ? data.size : file.size
		};
	} catch (err) {
		if (err instanceof Error && err.name === "AbortError") throw new Error("File upload timed out after 45 seconds. Please check your connection and retry.");
		throw err instanceof Error ? err : /* @__PURE__ */ new Error("Could not upload file.");
	} finally {
		window.clearTimeout(timeoutId);
	}
}
async function uploadPrivateVerificationSelfie(blob) {
	const user = firebaseAuth.currentUser;
	if (!user?.uid || !user) throw new Error("Sign in required before submitting verification selfie.");
	if (!blob || blob.size <= 0) throw new Error("Captured selfie image is empty.");
	if (blob.size > 5242880) throw new Error("Captured selfie exceeds 5 MB limit.");
	const safeName = `selfie_${Date.now()}.jpg`;
	const idToken = await user.getIdToken();
	const formData = new FormData();
	formData.append("file", blob, safeName);
	formData.append("visibility", "private");
	formData.append("purpose", "gender_verification");
	const controller = new AbortController();
	const timeoutId = window.setTimeout(() => controller.abort(), 35e3);
	try {
		const response = await timedFetch("/api/files/upload", {
			method: "POST",
			headers: { Authorization: `Bearer ${idToken}` },
			body: formData,
			signal: controller.signal
		});
		const data = await response.json().catch(() => ({}));
		if (!response.ok || !data.url) throw new Error(data.error || `Verification upload failed (${response.status}).`);
		return {
			url: data.url,
			name: data.name || safeName,
			mimeType: data.mimeType || "image/jpeg",
			size: typeof data.size === "number" ? data.size : blob.size
		};
	} catch (err) {
		if (err instanceof Error && err.name === "AbortError") throw new Error("Selfie upload timed out. Please retry.");
		throw err instanceof Error ? err : /* @__PURE__ */ new Error("Could not upload verification selfie.");
	} finally {
		window.clearTimeout(timeoutId);
	}
}
async function fetchAuthenticatedFileUrl(url) {
	if (!url) return "";
	if (!url.startsWith("/api/files/")) return url;
	const user = firebaseAuth.currentUser;
	if (!user) return "";
	const idToken = await user.getIdToken();
	const resp = await timedFetch(url, { headers: { Authorization: `Bearer ${idToken}` } });
	if (!resp.ok) throw new Error(resp.status === 401 || resp.status === 403 ? "Unauthorized protected media access." : "Failed to load protected file.");
	const blob = await resp.blob();
	return URL.createObjectURL(blob);
}
function getFileTypeBadge(mimeType, fileName) {
	const lowerMime = (mimeType || "").toLowerCase();
	const ext = ((fileName || "").split(".").pop() || "").toLowerCase();
	if (lowerMime.includes("pdf") || ext === "pdf") return "PDF";
	if (lowerMime.includes("word") || ext === "doc" || ext === "docx") return "WORD";
	if (lowerMime.includes("presentation") || lowerMime.includes("powerpoint") || ext === "ppt" || ext === "pptx") return "PPT";
	if (lowerMime.includes("sheet") || lowerMime.includes("excel") || ext === "xls" || ext === "xlsx") return "EXCEL";
	if (lowerMime === "text/plain" || ext === "txt") return "TXT";
	if (lowerMime.startsWith("image/") || [
		"jpg",
		"jpeg",
		"png",
		"webp"
	].includes(ext)) return "IMAGE";
	return "FILE";
}
function isInlinePreviewableFile(mimeType, fileName) {
	const lowerMime = (mimeType || "").toLowerCase();
	const ext = ((fileName || "").split(".").pop() || "").toLowerCase();
	if (lowerMime.includes("html") || lowerMime.includes("svg") || ext === "html" || ext === "htm" || ext === "svg") return false;
	return lowerMime === "application/pdf" || lowerMime === "text/plain" || lowerMime === "image/jpeg" || lowerMime === "image/png" || lowerMime === "image/webp" || [
		"pdf",
		"txt",
		"jpg",
		"jpeg",
		"png",
		"webp"
	].includes(ext);
}
async function resolveCloudMediaUrl(src) {
	if (!src) return "";
	if (!src.startsWith("media://")) return src;
	const cached = mediaUrlCache.get(src);
	if (cached) return cached;
	const existing = inflightRequests.get(src);
	if (existing) return existing;
	const id = src.slice(8);
	const promise = getDoc(doc(firestoreDb, "media", id)).then((snap) => {
		const dataUrl = snap.exists() ? String(snap.data()?.data_url || "") : "";
		if (dataUrl) mediaUrlCache.set(src, dataUrl);
		inflightRequests.delete(src);
		return dataUrl;
	}).catch(() => {
		inflightRequests.delete(src);
		return "";
	});
	inflightRequests.set(src, promise);
	return promise;
}
function extensionFromMime(mime) {
	const lower = mime.toLowerCase();
	if (lower.includes("png")) return "png";
	if (lower.includes("webp")) return "webp";
	if (lower.includes("gif")) return "gif";
	if (lower.includes("pdf")) return "pdf";
	if (lower.includes("plain")) return "txt";
	return "jpg";
}
async function downloadCloudMedia(src, filenameBase = "hsc-ultimate-photo", exactFilename) {
	const resolved = await resolveCloudMediaUrl(src);
	if (!resolved) throw new Error("File is not available for download.");
	let href = resolved;
	let objectUrlToRevoke = "";
	let ext = "jpg";
	try {
		if (resolved.startsWith("data:")) {
			ext = extensionFromMime(resolved.match(/^data:([^;]+);/)?.[1] || "image/jpeg");
			const blob = await (await fetch(resolved)).blob();
			objectUrlToRevoke = URL.createObjectURL(blob);
			href = objectUrlToRevoke;
		} else if (resolved.startsWith("/api/files/")) {
			const user = firebaseAuth.currentUser;
			const headers = user ? { Authorization: `Bearer ${await user.getIdToken()}` } : {};
			const res = await timedFetch(resolved, { headers });
			if (!res.ok) throw new Error(res.status === 401 || res.status === 403 ? "You do not have permission to download this protected file." : `Download failed (${res.status}).`);
			const blob = await res.blob();
			ext = extensionFromMime(blob.type || "application/octet-stream");
			objectUrlToRevoke = URL.createObjectURL(blob);
			href = objectUrlToRevoke;
		} else if (/^https?:\/\//i.test(resolved)) {
			const res = await timedFetch(resolved, { mode: "cors" });
			if (res.ok) {
				const blob = await res.blob();
				ext = extensionFromMime(blob.type || "application/octet-stream");
				objectUrlToRevoke = URL.createObjectURL(blob);
				href = objectUrlToRevoke;
			}
		}
	} catch (err) {
		if (resolved.startsWith("/api/files/")) throw err instanceof Error ? err : /* @__PURE__ */ new Error("Protected file download failed.");
		href = resolved;
	}
	const downloadName = exactFilename ? sanitizeFilename(exactFilename) : `${filenameBase}-${Date.now()}.${ext}`;
	const anchor = document.createElement("a");
	anchor.href = href;
	anchor.download = downloadName;
	anchor.rel = "noopener noreferrer";
	document.body.appendChild(anchor);
	anchor.click();
	anchor.remove();
	if (objectUrlToRevoke) window.setTimeout(() => URL.revokeObjectURL(objectUrlToRevoke), 1500);
}
export { isInlinePreviewableFile as a, uploadPrivateVerificationSelfie as c, getFileTypeBadge as i, uploadStudentFile as l, downloadCloudMedia as n, resolveCloudMediaUrl as o, fetchAuthenticatedFileUrl as r, uploadCloudMedia as s, MAX_STUDENT_FILE_BYTES as t };
