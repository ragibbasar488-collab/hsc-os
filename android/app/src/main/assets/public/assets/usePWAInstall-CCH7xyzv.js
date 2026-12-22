import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { nr as require_react } from "./vendor-icons-CWXogtao.js";
// src/hooks/usePWAInstall.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function usePWAInstall() {
	const [deferredPrompt, setDeferredPrompt] = (0, import_react.useState)(null);
	const [isInstalled, setIsInstalled] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return false;
		return window.matchMedia("(display-mode: standalone)").matches || Boolean(window.navigator.standalone);
	});
	const [isIOS] = (0, import_react.useState)(() => {
		if (typeof navigator === "undefined") return false;
		return /iphone|ipad|ipod/i.test(navigator.userAgent);
	});
	(0, import_react.useEffect)(() => {
		const onBeforeInstallPrompt = (e) => {
			e.preventDefault();
			setDeferredPrompt(e);
		};
		const onAppInstalled = () => {
			setIsInstalled(true);
			setDeferredPrompt(null);
		};
		window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
		window.addEventListener("appinstalled", onAppInstalled);
		return () => {
			window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
			window.removeEventListener("appinstalled", onAppInstalled);
		};
	}, []);
	const promptInstall = async () => {
		if (!deferredPrompt) return false;
		await deferredPrompt.prompt();
		const { outcome } = await deferredPrompt.userChoice;
		setDeferredPrompt(null);
		return outcome === "accepted";
	};
	return {
		canInstall: Boolean(deferredPrompt) && !isInstalled,
		isInstalled,
		isIOS,
		promptInstall
	};
}
export { usePWAInstall as t };
