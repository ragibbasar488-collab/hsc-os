import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { tr as require_react } from "./vendor-icons-D8IG7mMx.js";
import { o as resolveCloudMediaUrl } from "./media-DaTynSQM.js";
import { t as require_jsx_runtime } from "./vendor-react-a1lueAoP.js";
// src/components/CloudMedia.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function useResolvedMedia(src) {
	const [resolved, setResolved] = (0, import_react.useState)(() => {
		if (!src) return "";
		return src.startsWith("media://") ? "" : src;
	});
	(0, import_react.useEffect)(() => {
		let active = true;
		if (!src) {
			setResolved("");
			return;
		}
		if (!src.startsWith("media://")) {
			setResolved(src);
			return;
		}
		resolveCloudMediaUrl(src).then((url) => {
			if (active) setResolved(url);
		});
		return () => {
			active = false;
		};
	}, [src]);
	return resolved;
}
var CloudImg = (0, import_react.memo)(function CloudImg({ src, alt = "", loading = "lazy", decoding = "async", ...rest }) {
	const resolved = useResolvedMedia(src);
	if (!resolved) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `bg-zinc-200 dark:bg-zinc-800 ${rest.className || "h-40 w-full"}`,
		"aria-label": alt
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: resolved,
		alt,
		loading,
		decoding,
		referrerPolicy: "no-referrer",
		...rest
	});
});
export { useResolvedMedia as n, CloudImg as t };
