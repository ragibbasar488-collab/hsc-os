import { Capacitor } from '@capacitor/core';

const DEFAULT_NATIVE_API_ORIGIN = 'https://hsc-os.ai.studio';

function normalizeOrigin(raw?: string | null): string {
  const trimmed = (raw || '').trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function isNativeCapacitor(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export function getCapacitorPlatform(): string {
  try {
    return Capacitor.getPlatform();
  } catch {
    return 'web';
  }
}

/**
 * Returns the backend origin when running inside a packaged Capacitor Android/iOS WebView
 * (where window.location.origin is https://localhost) or when VITE_API_ORIGIN is explicitly set.
 * Returns empty string on standard web origins so relative /api/* paths stay same-origin.
 */
export function getApiOrigin(): string {
  const configured = normalizeOrigin(import.meta.env.VITE_API_ORIGIN as string | undefined);
  if (isNativeCapacitor()) {
    return configured || DEFAULT_NATIVE_API_ORIGIN;
  }
  if (configured && typeof window !== 'undefined') {
    const currentOrigin = window.location.origin.replace(/\/+$/, '');
    if (configured !== currentOrigin && window.location.protocol === 'capacitor:') {
      return configured;
    }
  }
  return '';
}

export function resolveApiUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return pathOrUrl;
  if (!pathOrUrl.startsWith('/')) return pathOrUrl;
  const origin = getApiOrigin();
  return origin ? `${origin}${pathOrUrl}` : pathOrUrl;
}

export function resolveWsUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const origin = getApiOrigin();
  if (origin) {
    const wsOrigin = origin.replace(/^https:/i, 'wss:').replace(/^http:/i, 'ws:');
    return `${wsOrigin}${cleanPath}`;
  }
  if (typeof window === 'undefined') {
    return `wss://hsc-os.ai.studio${cleanPath}`;
  }
  const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${proto}//${window.location.host}${cleanPath}`;
}

export function getPublicOrigin(): string {
  const nativeOrigin = getApiOrigin();
  if (nativeOrigin) return nativeOrigin;
  if (typeof window !== 'undefined') return window.location.origin;
  return DEFAULT_NATIVE_API_ORIGIN;
}

export const GITHUB_RELEASES_APK_URL =
  'https://github.com/ragibbasar488-collab/hsc-os/releases/latest/download/hsc-ultimate-os.apk';

export function getAndroidApkDownloadUrl(): string {
  const configured = (import.meta.env.VITE_ANDROID_APK_URL as string | undefined)?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured;
  }
  return resolveApiUrl('/download/android');
}


