import "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react } from "./vendor-icons-De2CYVDd.js";
import { A as validateSafeExternalUrl } from "./store-CCz4pg09.js";
import { t as require_jsx_runtime } from "./vendor-react-kUd8QWqy.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
/** Safely render plain-text URLs as external links without interpreting any markup as HTML. */
var URL_PATTERN = /((?:https?:\/\/|www\.)[^\s<>{}[\]"']+|(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:com|org|net|edu|gov|bd|io|co|info|app|dev|ai|me|uk|us|in|xyz|ac|biz)(?:\/[^\s<>{}[\]"']*)?)/gi;
function LinkifiedText({ text, className = "" }) {
	if (!text) return null;
	const nodes = [];
	let last = 0;
	for (const match of text.matchAll(URL_PATTERN)) {
		const raw = match[0];
		const index = match.index ?? 0;
		if (index > last) nodes.push(text.slice(last, index));
		const prevChar = index > 0 ? text[index - 1] : "";
		if (prevChar === "@" || /[a-z0-9]/i.test(prevChar)) {
			nodes.push(raw);
			last = index + raw.length;
			continue;
		}
		const trimmed = raw.replace(/[),.!?;:'"\]>\u0964]+$/, "");
		const trailing = raw.slice(trimmed.length);
		const safeHref = validateSafeExternalUrl(trimmed);
		if (safeHref) {
			nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: safeHref,
				target: "_blank",
				rel: "noopener noreferrer nofollow",
				className: "text-sky-600 dark:text-sky-400 underline underline-offset-2 break-all hover:text-sky-700 dark:hover:text-sky-300",
				children: trimmed
			}, `${index}-${trimmed}`));
			if (trailing) nodes.push(trailing);
		} else nodes.push(raw);
		last = index + raw.length;
	}
	if (last < text.length) nodes.push(text.slice(last));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className,
		children: nodes
	});
}
export { LinkifiedText as t };
