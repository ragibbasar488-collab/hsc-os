export interface StoredBiometricCredential {
  credentialIdB64Url: string;
  label: string;
  enrolledAt: string;
}

const STORAGE_PREFIX = 'hsc_os_bio_cred_';

function storageKey(uid: string): string {
  return `${STORAGE_PREFIX}${uid}`;
}

function bufferToBase64Url(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToUint8Array(b64Url: string): Uint8Array<ArrayBuffer> {
  const normalized = b64Url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = (4 - (normalized.length % 4)) % 4;
  const binary = atob(normalized + '='.repeat(pad));
  const buf = new ArrayBuffer(binary.length);
  const out = new Uint8Array(buf);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export function isWebAuthnSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.PublicKeyCredential !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.credentials?.create) &&
    Boolean(navigator.credentials?.get)
  );
}

export async function checkPlatformBiometricAvailable(): Promise<boolean> {
  if (!isWebAuthnSupported()) return false;
  try {
    if (typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable === 'function') {
      return await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    }
    return false;
  } catch {
    return false;
  }
}

export function getBiometricCredential(uid: string): StoredBiometricCredential | null {
  if (typeof window === 'undefined' || !uid) return null;
  try {
    const raw = window.localStorage.getItem(storageKey(uid));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredBiometricCredential>;
    if (!parsed.credentialIdB64Url) return null;
    return {
      credentialIdB64Url: parsed.credentialIdB64Url,
      label: parsed.label || 'Fingerprint / Platform Biometric',
      enrolledAt: parsed.enrolledAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function isBiometricLockEnabled(uid: string): boolean {
  return Boolean(getBiometricCredential(uid));
}

export function removeBiometricCredential(uid: string): void {
  if (typeof window === 'undefined' || !uid) return;
  try {
    window.localStorage.removeItem(storageKey(uid));
  } catch {
    // ignore storage errors
  }
}

function formatWebAuthnError(err: unknown, lang: 'en' | 'bn'): string {
  const name = (err as { name?: string })?.name || '';
  const message = err instanceof Error ? err.message : String(err || '');

  if (name === 'NotAllowedError') {
    if (/permissions policy|publickey-credentials/i.test(message)) {
      return lang === 'bn'
        ? 'এম্বেডেড প্রিভিউ ফ্রেমে বায়োমেট্রিক অনুমতি সীমিত। নতুন ব্রাউজার ট্যাবে অ্যাপটি খুলে চেষ্টা করুন।'
        : 'Biometric prompt is restricted inside an embedded preview frame. Open the app directly in a browser tab to enroll or unlock.';
    }
    return lang === 'bn'
      ? 'বায়োমেট্রিক যাচাই বাতিল করা হয়েছে বা সময় শেষ হয়েছে।'
      : 'Biometric verification was cancelled or timed out.';
  }
  if (name === 'SecurityError') {
    return lang === 'bn'
      ? 'নিরাপদ HTTPS বা লোকালহোস্ট ডোমেইন ছাড়া WebAuthn কাজ করে না।'
      : 'WebAuthn requires a secure origin (HTTPS or localhost) outside restricted frames.';
  }
  if (name === 'NotSupportedError' || name === 'InvalidStateError') {
    return lang === 'bn'
      ? 'এই ডিভাইস বা ব্রাউজারে বিল্ট-ইন ফিঙ্গারপ্রিন্ট / পাসকি সমর্থিত নয়।'
      : 'Built-in fingerprint or platform biometric authenticator is not available on this device.';
  }
  return message || (lang === 'bn' ? 'বায়োমেট্রিক যাচাই সম্পন্ন হয়নি।' : 'Biometric verification failed.');
}

export async function registerBiometricCredential(
  uid: string,
  displayName: string,
  email: string,
  lang: 'en' | 'bn' = 'en'
): Promise<StoredBiometricCredential> {
  if (!isWebAuthnSupported()) {
    throw new Error(
      lang === 'bn'
        ? 'এই ব্রাউজারে WebAuthn বায়োমেট্রিক সমর্থিত নয়।'
        : 'WebAuthn biometric authentication is not supported in this browser.'
    );
  }

  const challenge = new Uint8Array(new ArrayBuffer(32));
  window.crypto.getRandomValues(challenge);
  const userIdBytes = new TextEncoder().encode(uid.slice(0, 64));

  try {
    const credential = (await navigator.credentials.create({
      publicKey: {
        challenge,
        rp: {
          name: 'HSC ULTIMATE OS',
          id: window.location.hostname,
        },
        user: {
          id: userIdBytes,
          name: email || uid,
          displayName: displayName || 'HSC Student',
        },
        pubKeyCredParams: [
          { type: 'public-key', alg: -7 },
          { type: 'public-key', alg: -257 },
        ],
        authenticatorSelection: {
          authenticatorAttachment: 'platform',
          userVerification: 'required',
          residentKey: 'preferred',
        },
        timeout: 60_000,
        attestation: 'none',
      },
    })) as PublicKeyCredential | null;

    if (!credential) {
      throw new Error(
        lang === 'bn' ? 'বায়োমেট্রিক ক্রেডেনশিয়াল তৈরি হয়নি।' : 'No biometric credential returned.'
      );
    }

    const record: StoredBiometricCredential = {
      credentialIdB64Url: bufferToBase64Url(credential.rawId),
      label: lang === 'bn' ? 'ডিভাইস ফিঙ্গারপ্রিন্ট / বায়োমেট্রিক' : 'Device Fingerprint / Biometrics',
      enrolledAt: new Date().toISOString(),
    };
    window.localStorage.setItem(storageKey(uid), JSON.stringify(record));
    return record;
  } catch (err) {
    throw new Error(formatWebAuthnError(err, lang));
  }
}

export async function verifyBiometricCredential(
  uid: string,
  lang: 'en' | 'bn' = 'en'
): Promise<boolean> {
  const stored = getBiometricCredential(uid);
  if (!stored) {
    throw new Error(
      lang === 'bn' ? 'কোনো বায়োমেট্রিক লক সেট করা নেই।' : 'No biometric lock enrolled for this account.'
    );
  }
  if (!isWebAuthnSupported()) {
    throw new Error(
      lang === 'bn'
        ? 'এই ব্রাউজারে WebAuthn সমর্থিত নয়।'
        : 'WebAuthn biometric authentication is not supported in this browser.'
    );
  }

  const challenge = new Uint8Array(new ArrayBuffer(32));
  window.crypto.getRandomValues(challenge);
  const rawIdBytes = base64UrlToUint8Array(stored.credentialIdB64Url);

  try {
    const assertion = await navigator.credentials.get({
      publicKey: {
        challenge,
        allowCredentials: [
          {
            type: 'public-key',
            id: rawIdBytes,
          },
        ],
        userVerification: 'required',
        timeout: 60_000,
      },
    });
    if (!assertion) {
      throw new Error(lang === 'bn' ? 'যাচাই ব্যর্থ হয়েছে।' : 'Biometric verification failed.');
    }
    return true;
  } catch (err) {
    throw new Error(formatWebAuthnError(err, lang));
  }
}
