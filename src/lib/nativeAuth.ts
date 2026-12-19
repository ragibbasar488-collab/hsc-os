import type { UserGender } from '../types';
import { getApiOrigin, resolveApiUrl } from './runtimeOrigin';

export const NATIVE_AUTH_CALLBACK_SCHEME = 'com.ragibbasar.hscultimateos';
export const NATIVE_AUTH_CALLBACK_HOST = 'auth-callback';
export const NATIVE_AUTH_CALLBACK_PREFIX = `${NATIVE_AUTH_CALLBACK_SCHEME}://${NATIVE_AUTH_CALLBACK_HOST}`;
export const NATIVE_AUTH_CALLBACK_EVENT = 'hsc-os-native-auth-callback';

const PKCE_STORAGE_KEY = 'hsc_native_auth_pkce_v1';
const PENDING_CALLBACK_KEY = 'hsc_native_auth_callback_url_v1';
const PKCE_TTL_MS = 5 * 60 * 1000;

export interface PendingNativeAuthState {
  state: string;
  codeVerifier: string;
  mode: 'login' | 'register';
  inviteCode: string;
  joinGender?: UserGender;
  createdAt: number;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function randomBase64Url(byteLength: number): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return bytesToBase64Url(bytes);
}

async function sha256Base64Url(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return bytesToBase64Url(new Uint8Array(digest));
}

export function isNativeAuthCallbackUrl(rawUrl?: string | null): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  return rawUrl.toLowerCase().startsWith(`${NATIVE_AUTH_CALLBACK_PREFIX.toLowerCase()}`);
}

export function savePendingNativeAuthCallbackUrl(url: string): void {
  if (!isNativeAuthCallbackUrl(url)) return;
  try {
    window.localStorage.setItem(PENDING_CALLBACK_KEY, url);
  } catch {
    // ignore storage errors
  }
}

export function consumePendingNativeAuthCallbackUrl(): string | null {
  try {
    const raw = window.localStorage.getItem(PENDING_CALLBACK_KEY);
    if (!raw) return null;
    window.localStorage.removeItem(PENDING_CALLBACK_KEY);
    return isNativeAuthCallbackUrl(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function readPendingNativeAuthState(): PendingNativeAuthState | null {
  try {
    const raw = window.localStorage.getItem(PKCE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PendingNativeAuthState>;
    if (
      !parsed ||
      typeof parsed.state !== 'string' ||
      typeof parsed.codeVerifier !== 'string' ||
      typeof parsed.createdAt !== 'number'
    ) {
      window.localStorage.removeItem(PKCE_STORAGE_KEY);
      return null;
    }
    if (Date.now() - parsed.createdAt > PKCE_TTL_MS) {
      window.localStorage.removeItem(PKCE_STORAGE_KEY);
      return null;
    }
    return {
      state: parsed.state,
      codeVerifier: parsed.codeVerifier,
      mode: parsed.mode === 'register' ? 'register' : 'login',
      inviteCode: typeof parsed.inviteCode === 'string' ? parsed.inviteCode : '',
      joinGender:
        parsed.joinGender === 'male' || parsed.joinGender === 'female'
          ? parsed.joinGender
          : undefined,
      createdAt: parsed.createdAt,
    };
  } catch {
    return null;
  }
}

export function clearPendingNativeAuthState(): void {
  try {
    window.localStorage.removeItem(PKCE_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export async function startNativeBrowserGoogleAuth(options: {
  mode: 'login' | 'register';
  inviteCode: string;
  joinGender?: UserGender;
}): Promise<void> {
  if (typeof window === 'undefined' || !window.crypto?.subtle) {
    throw new Error('Secure Web Crypto is unavailable on this device. Please update Android System WebView.');
  }

  const state = randomBase64Url(24);
  const codeVerifier = randomBase64Url(32);
  const challenge = await sha256Base64Url(codeVerifier);

  const pending: PendingNativeAuthState = {
    state,
    codeVerifier,
    mode: options.mode,
    inviteCode: options.inviteCode,
    joinGender: options.joinGender,
    createdAt: Date.now(),
  };

  try {
    window.localStorage.setItem(PKCE_STORAGE_KEY, JSON.stringify(pending));
    window.localStorage.removeItem(PENDING_CALLBACK_KEY);
  } catch {
    throw new Error('Could not save sign-in session state. Please check app storage permissions.');
  }

  const origin = getApiOrigin() || 'https://hsc-os.ai.studio';
  const authUrl = new URL('/auth/native', origin);
  authUrl.searchParams.set('state', state);
  authUrl.searchParams.set('challenge', challenge);
  authUrl.searchParams.set('mode', options.mode);

  const { Browser } = await import('@capacitor/browser');
  await Browser.open({
    url: authUrl.toString(),
    presentationStyle: 'popover',
  });
}

export async function exchangeNativeAuthCallback(callbackUrl: string): Promise<{
  googleIdToken: string | null;
  googleAccessToken: string | null;
  pending: PendingNativeAuthState;
}> {
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(callbackUrl);
  } catch {
    throw new Error('Invalid sign-in callback link returned to the app.');
  }

  if (
    parsedUrl.protocol.toLowerCase() !== `${NATIVE_AUTH_CALLBACK_SCHEME.toLowerCase()}:` ||
    parsedUrl.hostname.toLowerCase() !== NATIVE_AUTH_CALLBACK_HOST.toLowerCase()
  ) {
    throw new Error('Unexpected sign-in callback destination.');
  }

  const errorParam = parsedUrl.searchParams.get('error');
  if (errorParam) {
    clearPendingNativeAuthState();
    throw new Error(errorParam.slice(0, 200));
  }

  const code = (parsedUrl.searchParams.get('code') || '').trim();
  const state = (parsedUrl.searchParams.get('state') || '').trim();
  const pending = readPendingNativeAuthState();
  clearPendingNativeAuthState();

  if (!pending) {
    throw new Error('Sign-in session expired. Please tap Continue with Google again.');
  }
  if (!code || !state || state !== pending.state) {
    throw new Error('Sign-in security verification failed. Please try again.');
  }

  const resp = await fetch(resolveApiUrl('/api/auth/native-exchange'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      code,
      codeVerifier: pending.codeVerifier,
      state,
    }),
  });

  const payload = (await resp.json().catch(() => ({}))) as {
    googleIdToken?: string | null;
    googleAccessToken?: string | null;
    error?: string;
  };

  if (!resp.ok) {
    throw new Error(payload.error || 'Could not finish Google Sign-In. Please try again.');
  }

  const googleIdToken =
    typeof payload.googleIdToken === 'string' && payload.googleIdToken.trim()
      ? payload.googleIdToken.trim()
      : null;
  const googleAccessToken =
    typeof payload.googleAccessToken === 'string' && payload.googleAccessToken.trim()
      ? payload.googleAccessToken.trim()
      : null;

  if (!googleIdToken && !googleAccessToken) {
    throw new Error('Google credential was missing from the sign-in response.');
  }

  return {
    googleIdToken,
    googleAccessToken,
    pending,
  };
}
