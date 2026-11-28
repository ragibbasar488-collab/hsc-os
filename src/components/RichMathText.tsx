import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Fragment, useEffect, useRef } from 'react';

interface RichMathTextProps {
  text: string;
  className?: string;
  compact?: boolean;
}

interface KatexNodeProps {
  tex: string;
  displayMode?: boolean;
}

function KatexNode({ tex, displayMode = false }: KatexNodeProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    try {
      katex.render(tex.trim(), el, {
        displayMode,
        throwOnError: false,
        strict: false,
        trust: false,
        output: 'htmlAndMathml',
      });
    } catch {
      el.textContent = tex;
    }
  }, [tex, displayMode]);

  if (displayMode) {
    return (
      <span
        ref={containerRef}
        className="my-2.5 block w-full overflow-x-auto rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 px-4 py-2.5 text-center text-zinc-950 dark:text-zinc-100"
      />
    );
  }

  return (
    <span
      ref={containerRef}
      className="mx-0.5 inline-block align-baseline text-zinc-950 dark:text-zinc-100"
    />
  );
}

type InlineToken =
  | { kind: 'text'; value: string }
  | { kind: 'inline-math'; value: string }
  | { kind: 'display-math'; value: string }
  | { kind: 'bold'; value: string }
  | { kind: 'italic'; value: string }
  | { kind: 'code'; value: string };

function tokenizeInline(input: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  let i = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf) {
      tokens.push({ kind: 'text', value: textBuf });
      textBuf = '';
    }
  };

  while (i < input.length) {
    // 1. Display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1 && end > i + 2) {
        flushText();
        tokens.push({ kind: 'display-math', value: input.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }

    // 2. Display math \[...\]
    if (input[i] === '\\' && input[i + 1] === '[') {
      const end = input.indexOf('\\]', i + 2);
      if (end !== -1 && end > i + 2) {
        flushText();
        tokens.push({ kind: 'display-math', value: input.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }

    // 3. Inline math \(...\)
    if (input[i] === '\\' && input[i + 1] === '(') {
      const end = input.indexOf('\\)', i + 2);
      if (end !== -1 && end > i + 2) {
        flushText();
        tokens.push({ kind: 'inline-math', value: input.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }

    // 4. Inline math $...$ (escaped \$ stays literal; currency like "$50 " avoids eating prose)
    if (input[i] === '$' && (i === 0 || input[i - 1] !== '\\')) {
      const nextChar = input[i + 1];
      if (nextChar && nextChar !== '$' && nextChar !== ' ') {
        let end = -1;
        for (let j = i + 1; j < input.length; j++) {
          if (input[j] === '\n') break;
          if (input[j] === '$' && input[j - 1] !== '\\') {
            if (input[j - 1] !== ' ') {
              end = j;
            }
            break;
          }
        }
        if (end !== -1) {
          const inner = input.slice(i + 1, end);
          // Heuristic: if inner starts with digits + commas/dots ONLY and has spaces after it,
          // treat as literal currency only when it looks like "500 and costs "
          const looksLikeTwoPrices = /^\d[\d,.\s]*\s+[a-zA-Z]{2,}/.test(inner) && !/[\\=^_{}+*/<>]/.test(inner);
          if (!looksLikeTwoPrices) {
            flushText();
            tokens.push({ kind: 'inline-math', value: inner });
            i = end + 1;
            continue;
          }
        }
      }
    }

    // 5. Inline code `...`
    if (input[i] === '`') {
      const end = input.indexOf('`', i + 1);
      if (end !== -1 && end > i + 1 && !input.slice(i + 1, end).includes('\n')) {
        flushText();
        tokens.push({ kind: 'code', value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    // 6. Bold **...**
    if (input[i] === '*' && input[i + 1] === '*') {
      const end = input.indexOf('**', i + 2);
      if (end !== -1 && end > i + 2 && !input.slice(i + 2, end).includes('\n')) {
        flushText();
        tokens.push({ kind: 'bold', value: input.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }

    // 7. Italic *...*
    if (input[i] === '*' && input[i + 1] !== '*' && input[i + 1] !== ' ') {
      const end = input.indexOf('*', i + 1);
      if (end !== -1 && end > i + 1 && input[end - 1] !== ' ' && !input.slice(i + 1, end).includes('\n')) {
        flushText();
        tokens.push({ kind: 'italic', value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    if (input[i] === '\\' && input[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    textBuf += input[i];
    i += 1;
  }

  flushText();
  return tokens;
}

function renderInlineTokens(text: string, keyPrefix: string) {
  const tokens = tokenizeInline(text);
  return tokens.map((tok, idx) => {
    const key = `${keyPrefix}_${idx}`;
    switch (tok.kind) {
      case 'display-math':
        return <KatexNode key={key} tex={tok.value} displayMode />;
      case 'inline-math':
        return <KatexNode key={key} tex={tok.value} />;
      case 'code':
        return (
          <code
            key={key}
            className="rounded-md bg-zinc-200/80 dark:bg-zinc-800 px-1.5 py-0.5 font-mono text-[0.9em] text-violet-700 dark:text-violet-300"
          >
            {tok.value}
          </code>
        );
      case 'bold':
        return (
          <strong key={key} className="font-semibold text-zinc-950 dark:text-zinc-50">
            {renderInlineTokens(tok.value, `${key}_b`)}
          </strong>
        );
      case 'italic':
        return (
          <em key={key} className="italic">
            {renderInlineTokens(tok.value, `${key}_i`)}
          </em>
        );
      default:
        return <Fragment key={key}>{tok.value}</Fragment>;
    }
  });
}

type BlockItem =
  | { kind: 'code'; lang: string; content: string }
  | { kind: 'math'; content: string }
  | { kind: 'hr' }
  | { kind: 'heading'; level: number; content: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: Array<{ num: string; text: string }> }
  | { kind: 'paragraph'; content: string };

function parseMarkdownBlocks(raw: string): BlockItem[] {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const blocks: BlockItem[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block ```
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push({ kind: 'code', lang, content: codeLines.join('\n') });
      continue;
    }

    // Multi-line or standalone $$ ... $$ block
    if (trimmed.startsWith('$$')) {
      if (trimmed.endsWith('$$') && trimmed.length > 4) {
        blocks.push({ kind: 'math', content: trimmed.slice(2, -2) });
        i += 1;
        continue;
      }
      const mathLines: string[] = [trimmed.slice(2)];
      i += 1;
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (cur.endsWith('$$')) {
          mathLines.push(cur.slice(0, -2));
          i += 1;
          break;
        }
        mathLines.push(lines[i]);
        i += 1;
      }
      blocks.push({ kind: 'math', content: mathLines.join('\n') });
      continue;
    }

    // Standalone \[ ... \] block
    if (trimmed.startsWith('\\[')) {
      if (trimmed.endsWith('\\]') && trimmed.length > 4) {
        blocks.push({ kind: 'math', content: trimmed.slice(2, -2) });
        i += 1;
        continue;
      }
      const mathLines: string[] = [trimmed.slice(2)];
      i += 1;
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (cur.endsWith('\\]')) {
          mathLines.push(cur.slice(0, -2));
          i += 1;
          break;
        }
        mathLines.push(lines[i]);
        i += 1;
      }
      blocks.push({ kind: 'math', content: mathLines.join('\n') });
      continue;
    }

    // Horizontal rule --- or ***
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ kind: 'hr' });
      i += 1;
      continue;
    }

    // Headings # ## ### ####
    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      blocks.push({
        kind: 'heading',
        level: headingMatch[1].length,
        content: headingMatch[2],
      });
      i += 1;
      continue;
    }

    // Unordered list
    if (/^[-*•]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ''));
        i += 1;
      }
      blocks.push({ kind: 'ul', items });
      continue;
    }

    // Ordered list (supports English digits & Bangla numerals ১. ২.)
    if (/^(?:\d+|[০-৯]+)[.)]\s+/.test(trimmed)) {
      const items: Array<{ num: string; text: string }> = [];
      while (i < lines.length) {
        const m = /^((?:\d+|[০-৯]+)[.)])\s+(.+)$/.exec(lines[i].trim());
        if (!m) break;
        items.push({ num: m[1], text: m[2] });
        i += 1;
      }
      blocks.push({ kind: 'ol', items });
      continue;
    }

    // Paragraph (gather contiguous normal lines)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        cur.startsWith('```') ||
        cur.startsWith('$$') ||
        cur.startsWith('\\[') ||
        /^(-{3,}|\*{3,}|_{3,})$/.test(cur) ||
        /^#{1,4}\s+/.test(cur) ||
        /^[-*•]\s+/.test(cur) ||
        /^(?:\d+|[০-৯]+)[.)]\s+/.test(cur)
      ) {
        break;
      }
      paraLines.push(lines[i]);
      i += 1;
    }
    blocks.push({ kind: 'paragraph', content: paraLines.join('\n') });
  }

  return blocks;
}

export function stripLatexToPlainText(raw: string): string {
  return raw
    .replace(/\$\$/g, '')
    .replace(/\$/g, '')
    .replace(/\\implies/g, '=>')
    .replace(/\\Rightarrow/g, '=>')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
    .replace(/\\sqrt\{([^}]*)\}/g, 'sqrt($1)')
    .replace(/\\pi/g, 'π')
    .replace(/\\theta/g, 'θ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\cdot/g, '·')
    .replace(/\\times/g, '×')
    .replace(/\\left|\\right/g, '')
    .replace(/\*\*/g, '')
    .replace(/\\([a-zA-Z]+)/g, '$1')
    .trim();
}

export function RichMathText({ text, className = '', compact = false }: RichMathTextProps) {
  const blocks = parseMarkdownBlocks(text || '');

  return (
    <div
      className={`${compact ? 'space-y-1.5 text-xs leading-relaxed' : 'space-y-2.5 text-[13px] leading-7'} text-zinc-800 dark:text-zinc-200 break-words ${className}`}
    >
      {blocks.map((block, bIdx) => {
        const key = `b_${bIdx}`;
        switch (block.kind) {
          case 'code':
            return (
              <pre
                key={key}
                className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950 p-3 font-mono text-xs text-emerald-300"
              >
                <code>{block.content}</code>
              </pre>
            );
          case 'math':
            return <KatexNode key={key} tex={block.content} displayMode />;
          case 'hr':
            return <hr key={key} className="my-3 border-zinc-200 dark:border-zinc-800" />;
          case 'heading': {
            const sizeCls =
              block.level <= 2
                ? 'font-display text-sm sm:text-base font-bold text-zinc-950 dark:text-zinc-50 pt-1'
                : 'font-display text-xs sm:text-sm font-bold text-violet-700 dark:text-violet-300 pt-0.5';
            return (
              <h4 key={key} className={sizeCls}>
                {renderInlineTokens(block.content, key)}
              </h4>
            );
          }
          case 'ul':
            return (
              <ul key={key} className="list-disc pl-5 space-y-1">
                {block.items.map((item, idx) => (
                  <li key={`${key}_li_${idx}`}>{renderInlineTokens(item, `${key}_li_${idx}`)}</li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol key={key} className="space-y-1.5 pl-1">
                {block.items.map((item, idx) => (
                  <li key={`${key}_oli_${idx}`} className="flex items-start gap-2">
                    <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400 shrink-0 pt-0.5">
                      {item.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      {renderInlineTokens(item.text, `${key}_oli_${idx}`)}
                    </div>
                  </li>
                ))}
              </ol>
            );
          case 'paragraph':
            return (
              <div key={key} className="whitespace-pre-line">
                {renderInlineTokens(block.content, key)}
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
