import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { t as katex } from "./vendor-katex-B8Cz2Td3.js";
import { nr as require_react } from "./vendor-icons-CWXogtao.js";
import { t as require_jsx_runtime } from "./vendor-react-z6YE1BKX.js";
// src/components/RichMathText.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function KatexNode({ tex, displayMode = false }) {
	const containerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = containerRef.current;
		if (!el) return;
		try {
			katex.render(tex.trim(), el, {
				displayMode,
				throwOnError: false,
				strict: false,
				trust: false,
				output: "htmlAndMathml"
			});
		} catch {
			el.textContent = tex;
		}
	}, [tex, displayMode]);
	if (displayMode) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		ref: containerRef,
		className: "my-2.5 block w-full overflow-x-auto rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 px-4 py-2.5 text-center text-zinc-950 dark:text-zinc-100"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		ref: containerRef,
		className: "mx-0.5 inline-block align-baseline text-zinc-950 dark:text-zinc-100"
	});
}
function tokenizeInline(input) {
	const tokens = [];
	let i = 0;
	let textBuf = "";
	const flushText = () => {
		if (textBuf) {
			tokens.push({
				kind: "text",
				value: textBuf
			});
			textBuf = "";
		}
	};
	while (i < input.length) {
		if (input[i] === "$" && input[i + 1] === "$") {
			const end = input.indexOf("$$", i + 2);
			if (end !== -1 && end > i + 2) {
				flushText();
				tokens.push({
					kind: "display-math",
					value: input.slice(i + 2, end)
				});
				i = end + 2;
				continue;
			}
		}
		if (input[i] === "\\" && input[i + 1] === "[") {
			const end = input.indexOf("\\]", i + 2);
			if (end !== -1 && end > i + 2) {
				flushText();
				tokens.push({
					kind: "display-math",
					value: input.slice(i + 2, end)
				});
				i = end + 2;
				continue;
			}
		}
		if (input[i] === "\\" && input[i + 1] === "(") {
			const end = input.indexOf("\\)", i + 2);
			if (end !== -1 && end > i + 2) {
				flushText();
				tokens.push({
					kind: "inline-math",
					value: input.slice(i + 2, end)
				});
				i = end + 2;
				continue;
			}
		}
		if (input[i] === "$" && (i === 0 || input[i - 1] !== "\\")) {
			const nextChar = input[i + 1];
			if (nextChar && nextChar !== "$" && nextChar !== " ") {
				let end = -1;
				for (let j = i + 1; j < input.length; j++) {
					if (input[j] === "\n") break;
					if (input[j] === "$" && input[j - 1] !== "\\") {
						if (input[j - 1] !== " ") end = j;
						break;
					}
				}
				if (end !== -1) {
					const inner = input.slice(i + 1, end);
					if (!(/^\d[\d,.\s]*\s+[a-zA-Z]{2,}/.test(inner) && !/[\\=^_{}+*/<>]/.test(inner))) {
						flushText();
						tokens.push({
							kind: "inline-math",
							value: inner
						});
						i = end + 1;
						continue;
					}
				}
			}
		}
		if (input[i] === "`") {
			const end = input.indexOf("`", i + 1);
			if (end !== -1 && end > i + 1 && !input.slice(i + 1, end).includes("\n")) {
				flushText();
				tokens.push({
					kind: "code",
					value: input.slice(i + 1, end)
				});
				i = end + 1;
				continue;
			}
		}
		if (input[i] === "*" && input[i + 1] === "*") {
			const end = input.indexOf("**", i + 2);
			if (end !== -1 && end > i + 2 && !input.slice(i + 2, end).includes("\n")) {
				flushText();
				tokens.push({
					kind: "bold",
					value: input.slice(i + 2, end)
				});
				i = end + 2;
				continue;
			}
		}
		if (input[i] === "*" && input[i + 1] !== "*" && input[i + 1] !== " ") {
			const end = input.indexOf("*", i + 1);
			if (end !== -1 && end > i + 1 && input[end - 1] !== " " && !input.slice(i + 1, end).includes("\n")) {
				flushText();
				tokens.push({
					kind: "italic",
					value: input.slice(i + 1, end)
				});
				i = end + 1;
				continue;
			}
		}
		if (input[i] === "\\" && input[i + 1] === "$") {
			textBuf += "$";
			i += 2;
			continue;
		}
		textBuf += input[i];
		i += 1;
	}
	flushText();
	return tokens;
}
function renderInlineTokens(text, keyPrefix) {
	return tokenizeInline(text).map((tok, idx) => {
		const key = `${keyPrefix}_${idx}`;
		switch (tok.kind) {
			case "display-math": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KatexNode, {
				tex: tok.value,
				displayMode: true
			}, key);
			case "inline-math": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KatexNode, { tex: tok.value }, key);
			case "code": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
				className: "rounded-md bg-zinc-200/80 dark:bg-zinc-800 px-1.5 py-0.5 font-mono text-[0.9em] text-violet-700 dark:text-violet-300",
				children: tok.value
			}, key);
			case "bold": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
				className: "font-semibold text-zinc-950 dark:text-zinc-50",
				children: renderInlineTokens(tok.value, `${key}_b`)
			}, key);
			case "italic": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
				className: "italic",
				children: renderInlineTokens(tok.value, `${key}_i`)
			}, key);
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: tok.value }, key);
		}
	});
}
function parseMarkdownBlocks(raw) {
	const lines = raw.replace(/\r\n/g, "\n").split("\n");
	const blocks = [];
	let i = 0;
	while (i < lines.length) {
		const trimmed = lines[i].trim();
		if (!trimmed) {
			i += 1;
			continue;
		}
		if (trimmed.startsWith("```")) {
			const lang = trimmed.slice(3).trim();
			const codeLines = [];
			i += 1;
			while (i < lines.length && !lines[i].trim().startsWith("```")) {
				codeLines.push(lines[i]);
				i += 1;
			}
			i += 1;
			blocks.push({
				kind: "code",
				lang,
				content: codeLines.join("\n")
			});
			continue;
		}
		if (trimmed.startsWith("$$")) {
			if (trimmed.endsWith("$$") && trimmed.length > 4) {
				blocks.push({
					kind: "math",
					content: trimmed.slice(2, -2)
				});
				i += 1;
				continue;
			}
			const mathLines = [trimmed.slice(2)];
			i += 1;
			while (i < lines.length) {
				const cur = lines[i].trim();
				if (cur.endsWith("$$")) {
					mathLines.push(cur.slice(0, -2));
					i += 1;
					break;
				}
				mathLines.push(lines[i]);
				i += 1;
			}
			blocks.push({
				kind: "math",
				content: mathLines.join("\n")
			});
			continue;
		}
		if (trimmed.startsWith("\\[")) {
			if (trimmed.endsWith("\\]") && trimmed.length > 4) {
				blocks.push({
					kind: "math",
					content: trimmed.slice(2, -2)
				});
				i += 1;
				continue;
			}
			const mathLines = [trimmed.slice(2)];
			i += 1;
			while (i < lines.length) {
				const cur = lines[i].trim();
				if (cur.endsWith("\\]")) {
					mathLines.push(cur.slice(0, -2));
					i += 1;
					break;
				}
				mathLines.push(lines[i]);
				i += 1;
			}
			blocks.push({
				kind: "math",
				content: mathLines.join("\n")
			});
			continue;
		}
		if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
			blocks.push({ kind: "hr" });
			i += 1;
			continue;
		}
		const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);
		if (headingMatch) {
			blocks.push({
				kind: "heading",
				level: headingMatch[1].length,
				content: headingMatch[2]
			});
			i += 1;
			continue;
		}
		if (/^[-*•]\s+/.test(trimmed)) {
			const items = [];
			while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
				items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
				i += 1;
			}
			blocks.push({
				kind: "ul",
				items
			});
			continue;
		}
		if (/^(?:\d+|[০-৯]+)[.)]\s+/.test(trimmed)) {
			const items = [];
			while (i < lines.length) {
				const m = /^((?:\d+|[০-৯]+)[.)])\s+(.+)$/.exec(lines[i].trim());
				if (!m) break;
				items.push({
					num: m[1],
					text: m[2]
				});
				i += 1;
			}
			blocks.push({
				kind: "ol",
				items
			});
			continue;
		}
		const paraLines = [];
		while (i < lines.length) {
			const cur = lines[i].trim();
			if (!cur || cur.startsWith("```") || cur.startsWith("$$") || cur.startsWith("\\[") || /^(-{3,}|\*{3,}|_{3,})$/.test(cur) || /^#{1,4}\s+/.test(cur) || /^[-*•]\s+/.test(cur) || /^(?:\d+|[০-৯]+)[.)]\s+/.test(cur)) break;
			paraLines.push(lines[i]);
			i += 1;
		}
		blocks.push({
			kind: "paragraph",
			content: paraLines.join("\n")
		});
	}
	return blocks;
}
function stripLatexToPlainText(raw) {
	return raw.replace(/\$\$/g, "").replace(/\$/g, "").replace(/\\implies/g, "=>").replace(/\\Rightarrow/g, "=>").replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1)/($2)").replace(/\\sqrt\{([^}]*)\}/g, "sqrt($1)").replace(/\\pi/g, "π").replace(/\\theta/g, "θ").replace(/\\alpha/g, "α").replace(/\\beta/g, "β").replace(/\\cdot/g, "·").replace(/\\times/g, "×").replace(/\\left|\\right/g, "").replace(/\*\*/g, "").replace(/\\([a-zA-Z]+)/g, "$1").trim();
}
function RichMathText({ text, className = "", compact = false }) {
	const blocks = parseMarkdownBlocks(text || "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `${compact ? "space-y-1.5 text-xs leading-relaxed" : "space-y-2.5 text-[13px] leading-7"} text-zinc-800 dark:text-zinc-200 break-words ${className}`,
		children: blocks.map((block, bIdx) => {
			const key = `b_${bIdx}`;
			switch (block.kind) {
				case "code": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950 p-3 font-mono text-xs text-emerald-300",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: block.content })
				}, key);
				case "math": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KatexNode, {
					tex: block.content,
					displayMode: true
				}, key);
				case "hr": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-3 border-zinc-200 dark:border-zinc-800" }, key);
				case "heading": {
					const sizeCls = block.level <= 2 ? "font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50 pt-1" : "font-display text-xs sm:text-sm font-bold text-violet-700 dark:text-violet-300 pt-0.5";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: sizeCls,
						children: renderInlineTokens(block.content, key)
					}, key);
				}
				case "ul": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "list-disc pl-5 space-y-1",
					children: block.items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: renderInlineTokens(item, `${key}_li_${idx}`) }, `${key}_li_${idx}`))
				}, key);
				case "ol": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "space-y-1.5 pl-1",
					children: block.items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs font-bold text-violet-600 dark:text-violet-400 shrink-0 pt-0.5",
							children: item.num
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-w-0 flex-1",
							children: renderInlineTokens(item.text, `${key}_oli_${idx}`)
						})]
					}, `${key}_oli_${idx}`))
				}, key);
				case "paragraph": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "whitespace-pre-line",
					children: renderInlineTokens(block.content, key)
				}, key);
				default: return null;
			}
		})
	});
}
export { stripLatexToPlainText as n, RichMathText as t };
