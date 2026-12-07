import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  browserLocalPersistence,
  browserSessionPersistence,
  getAuth,
  indexedDBLocalPersistence,
  setPersistence,
} from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  type Firestore,
} from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

export const firebaseAuth = getAuth(app);
export const auth = firebaseAuth;
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const REMEMBER_ME_STORAGE_KEY = 'hsc_ultimate_remember_me';
const LEGACY_REMEMBER_ME_KEY = 'ragverse27_remember_me';

export function getRememberMePreference(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved =
      window.localStorage.getItem(REMEMBER_ME_STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_REMEMBER_ME_KEY);
    return saved === null ? true : saved === 'true';
  } catch {
    return true;
  }
}

export const getStoredRememberMe = getRememberMePreference;

export function setRememberMePreference(remember: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(REMEMBER_ME_STORAGE_KEY, remember ? 'true' : 'false');
  } catch {
    // ignore storage quota / privacy mode failures
  }
}

/**
 * Configures Firebase Auth persistence using indexedDBLocalPersistence when "Remember Me"
 * is enabled (with browserLocalPersistence fallback), or browserSessionPersistence otherwise.
 */
export async function applyAuthPersistence(remember: boolean): Promise<void> {
  setRememberMePreference(remember);
  try {
    if (remember) {
      await setPersistence(firebaseAuth, indexedDBLocalPersistence);
    } else {
      await setPersistence(firebaseAuth, browserSessionPersistence);
    }
  } catch {
    try {
      await setPersistence(
        firebaseAuth,
        remember ? browserLocalPersistence : browserSessionPersistence
      );
    } catch {
      // Ignore fallback error if browser strictly blocks storage
    }
  }
}

export const setAuthPersistence = applyAuthPersistence;
export const persistenceReady: Promise<void> = applyAuthPersistence(getRememberMePreference());

function createResilientFirestore(): Firestore {
  try {
    return initializeFirestore(
      app,
      { experimentalAutoDetectLongPolling: true },
      firebaseConfig.firestoreDatabaseId
    );
  } catch {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
}

export const db: Firestore = createResilientFirestore();
export const firestoreDb = db;
export const firebaseStorage = getStorage(app);

export const PERMANENT_ADMIN_EMAIL = 'ragibbasar488@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: firebaseAuth.currentUser?.uid,
      email: firebaseAuth.currentUser?.email,
      emailVerified: firebaseAuth.currentUser?.emailVerified,
      isAnonymous: firebaseAuth.currentUser?.isAnonymous,
      tenantId: firebaseAuth.currentUser?.tenantId,
      providerInfo:
        firebaseAuth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(error instanceof Error ? error.message : JSON.stringify(errInfo));
}

let cachedConnectionCheck: Promise<void> | null = null;

export function testConnection(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (cachedConnectionCheck) return cachedConnectionCheck;
  cachedConnectionCheck = (async () => {
    try {
      await getDocFromServer(doc(db, 'test', 'connection'));
    } catch (error) {
      if (error instanceof Error && error.message.includes('the client is offline')) {
        console.error('Please check your Firebase configuration.');
      }
    }
  })();
  return cachedConnectionCheck;
}
