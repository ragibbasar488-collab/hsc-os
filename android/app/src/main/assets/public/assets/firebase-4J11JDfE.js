import { C as browserSessionPersistence, E as indexedDBLocalPersistence, N as initializeApp, O as setPersistence, S as browserLocalPersistence, _ as doc, b as initializeFirestore, i as getDocFromServer, t as getStorage, v as getFirestore, w as getAuth, x as GoogleAuthProvider } from "./vendor-firebase-CjferwRg.js";
var firebase_applet_config_default = {
	projectId: "applied-argon-bq7xb",
	appId: "1:413784717136:web:0aa30de8f2116d233ade55",
	apiKey: "AIzaSyDw7R-Jh_CxpnlvZ_mfZsS_WJwOLTNs1wk",
	authDomain: "applied-argon-bq7xb.firebaseapp.com",
	firestoreDatabaseId: "ai-studio-ragverse27-b476af7a-2b8b-423c-b95e-544dfd6b7c82",
	storageBucket: "applied-argon-bq7xb.firebasestorage.app",
	messagingSenderId: "413784717136",
	measurementId: "",
	oAuthClientId: "413784717136-u80tovls0b21if4o21nliv8poher1bhd.apps.googleusercontent.com",
	recaptchaSiteKey: ""
};
// src/lib/firebase.ts
var app = initializeApp(firebase_applet_config_default);
var firebaseAuth = getAuth(app);
var googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
var REMEMBER_ME_STORAGE_KEY = "hsc_ultimate_remember_me";
var LEGACY_REMEMBER_ME_KEY = "ragverse27_remember_me";
function getRememberMePreference() {
	if (typeof window === "undefined") return true;
	try {
		const saved = window.localStorage.getItem("hsc_ultimate_remember_me") ?? window.localStorage.getItem(LEGACY_REMEMBER_ME_KEY);
		return saved === null ? true : saved === "true";
	} catch {
		return true;
	}
}
var getStoredRememberMe = getRememberMePreference;
function setRememberMePreference(remember) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(REMEMBER_ME_STORAGE_KEY, remember ? "true" : "false");
	} catch {}
}
/**
* Configures Firebase Auth persistence using indexedDBLocalPersistence when "Remember Me"
* is enabled (with browserLocalPersistence fallback), or browserSessionPersistence otherwise.
*/
async function applyAuthPersistence(remember) {
	setRememberMePreference(remember);
	try {
		if (remember) await setPersistence(firebaseAuth, indexedDBLocalPersistence);
		else await setPersistence(firebaseAuth, browserSessionPersistence);
	} catch {
		try {
			await setPersistence(firebaseAuth, remember ? browserLocalPersistence : browserSessionPersistence);
		} catch {}
	}
}
var setAuthPersistence = applyAuthPersistence;
var persistenceReady = applyAuthPersistence(getRememberMePreference());
function createResilientFirestore() {
	try {
		return initializeFirestore(app, { experimentalAutoDetectLongPolling: true }, firebase_applet_config_default.firestoreDatabaseId);
	} catch {
		return getFirestore(app, firebase_applet_config_default.firestoreDatabaseId);
	}
}
var db = createResilientFirestore();
var firestoreDb = db;
getStorage(app);
var PERMANENT_ADMIN_EMAIL = "ragibbasar488@gmail.com";
var OperationType = /* @__PURE__ */ function(OperationType) {
	OperationType["CREATE"] = "create";
	OperationType["UPDATE"] = "update";
	OperationType["DELETE"] = "delete";
	OperationType["LIST"] = "list";
	OperationType["GET"] = "get";
	OperationType["WRITE"] = "write";
	return OperationType;
}({});
function handleFirestoreError(error, operationType, path) {
	const errInfo = {
		error: error instanceof Error ? error.message : String(error),
		authInfo: {
			userId: firebaseAuth.currentUser?.uid,
			email: firebaseAuth.currentUser?.email,
			emailVerified: firebaseAuth.currentUser?.emailVerified,
			isAnonymous: firebaseAuth.currentUser?.isAnonymous,
			tenantId: firebaseAuth.currentUser?.tenantId,
			providerInfo: firebaseAuth.currentUser?.providerData?.map((provider) => ({
				providerId: provider.providerId,
				email: provider.email
			})) || []
		},
		operationType,
		path
	};
	console.error("Firestore Error: ", JSON.stringify(errInfo));
	throw new Error(error instanceof Error ? error.message : JSON.stringify(errInfo));
}
var cachedConnectionCheck = null;
function testConnection() {
	if (typeof window === "undefined") return Promise.resolve();
	if (cachedConnectionCheck) return cachedConnectionCheck;
	cachedConnectionCheck = (async () => {
		try {
			await getDocFromServer(doc(db, "test", "connection"));
		} catch (error) {
			if (error instanceof Error && error.message.includes("the client is offline")) console.error("Please check your Firebase configuration.");
		}
	})();
	return cachedConnectionCheck;
}
export { OperationType, PERMANENT_ADMIN_EMAIL, db, firebaseAuth, firestoreDb, getStoredRememberMe, googleProvider, handleFirestoreError, persistenceReady, setAuthPersistence, testConnection };
