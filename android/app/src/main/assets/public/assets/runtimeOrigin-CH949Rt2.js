import { t as Capacitor } from "./dist-DDUhNgTv.js";
// src/lib/runtimeOrigin.ts
var DEFAULT_NATIVE_API_ORIGIN = "https://hsc-os.ai.studio";
function normalizeOrigin(raw) {
	const trimmed = (raw || "").trim().replace(/\/+$/, "");
	if (!trimmed) return "";
	if (/^https?:\/\//i.test(trimmed)) return trimmed;
	return `https://${trimmed}`;
}
function isNativeCapacitor() {
	try {
		return Capacitor.isNativePlatform();
	} catch {
		return false;
	}
}
/**
* Returns the backend origin when running inside a packaged Capacitor Android/iOS WebView
* (where window.location.origin is https://localhost) or when VITE_API_ORIGIN is explicitly set.
* Returns empty string on standard web origins so relative /api/* paths stay same-origin.
*/
function getApiOrigin() {
	const configured = normalizeOrigin("https://hsc-os.ai.studio/");
	if (isNativeCapacitor()) return configured || DEFAULT_NATIVE_API_ORIGIN;
	if (configured && typeof window !== "undefined") {
		if (configured !== window.location.origin.replace(/\/+$/, "") && window.location.protocol === "capacitor:") return configured;
	}
	return "";
}
function resolveApiUrl(pathOrUrl) {
	if (!pathOrUrl) return pathOrUrl;
	if (!pathOrUrl.startsWith("/")) return pathOrUrl;
	const origin = getApiOrigin();
	return origin ? `${origin}${pathOrUrl}` : pathOrUrl;
}
function resolveWsUrl(path) {
	const cleanPath = path.startsWith("/") ? path : `/${path}`;
	const origin = getApiOrigin();
	if (origin) return `${origin.replace(/^https:/i, "wss:").replace(/^http:/i, "ws:")}${cleanPath}`;
	if (typeof window === "undefined") return `wss://hsc-os.ai.studio${cleanPath}`;
	return `${window.location.protocol === "https:" ? "wss:" : "ws:"}//${window.location.host}${cleanPath}`;
}
function getPublicOrigin() {
	const nativeOrigin = getApiOrigin();
	if (nativeOrigin) return nativeOrigin;
	if (typeof window !== "undefined") return window.location.origin;
	return DEFAULT_NATIVE_API_ORIGIN;
}
function getAndroidApkDownloadUrl() {
	return resolveApiUrl("/download/android");
}
export { resolveApiUrl as a, isNativeCapacitor as i, getApiOrigin as n, resolveWsUrl as o, getPublicOrigin as r, getAndroidApkDownloadUrl as t };
