import React from 'react';

/** Safely render plain-text URLs as real external links. Never interprets user text as HTML. */
const URL_PATTERN = /((?:https?:\/\/|www\.)[^\s<>{}\[\]"']+|(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:com|org|net|edu|gov|bd|io|co|info|app|dev|ai|me|uk|us|in|xyz)(?:\/[^\s<>{}\[\]"']*)?)/gi;

export function LinkifiedText({ text, className = '' }: { text: string; className?: string }) {
  const nodes: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(URL_PATTERN)) {
    const raw = match[0];
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));
    const trimmed = raw.replace(/[),.!?;:]+$/, '');
    const trailing = raw.slice(trimmed.length);
    let href = trimmed.startsWith('www.') ? `https://${trimmed}` : trimmed;
    try {
      const parsed = new URL(href);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') throw new Error('Unsupported URL scheme');
      nodes.push(<a key={`${index}-${trimmed}`} href={parsed.href} target="_blank" rel="noopener noreferrer nofollow" className="text-sky-600 dark:text-sky-400 underline underline-offset-2 break-all hover:text-sky-700 dark:hover:text-sky-300">{trimmed}</a>);
      if (trailing) nodes.push(trailing);
    } catch {
      nodes.push(raw);
    }
    last = index + raw.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <span className={className}>{nodes}</span>;
}
