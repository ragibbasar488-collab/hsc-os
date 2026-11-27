import React from 'react';
import { validateSafeExternalUrl } from '../lib/api';

/** Safely render plain-text URLs as external links without interpreting any markup as HTML. */
const URL_PATTERN =
  /((?:https?:\/\/|www\.)[^\s<>{}[\]"']+|(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:com|org|net|edu|gov|bd|io|co|info|app|dev|ai|me|uk|us|in|xyz|ac|biz)(?:\/[^\s<>{}[\]"']*)?)/gi;

export function LinkifiedText({ text, className = '' }: { text: string; className?: string }) {
  if (!text) return null;

  const nodes: React.ReactNode[] = [];
  let last = 0;

  for (const match of text.matchAll(URL_PATTERN)) {
    const raw = match[0];
    const index = match.index ?? 0;

    if (index > last) {
      nodes.push(text.slice(last, index));
    }

    // Do not linkify email domains (e.g. student@gmail.com) or mid-word dots
    const prevChar = index > 0 ? text[index - 1] : '';
    if (prevChar === '@' || /[a-z0-9]/i.test(prevChar)) {
      nodes.push(raw);
      last = index + raw.length;
      continue;
    }

    // Strip trailing ASCII and Bangla punctuation (e.g. dari '।' U+0964)
    const trimmed = raw.replace(/[),.!?;:'"\]>\u0964]+$/, '');
    const trailing = raw.slice(trimmed.length);
    const safeHref = validateSafeExternalUrl(trimmed);

    if (safeHref) {
      nodes.push(
        <a
          key={`${index}-${trimmed}`}
          href={safeHref}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="text-sky-600 dark:text-sky-400 underline underline-offset-2 break-all hover:text-sky-700 dark:hover:text-sky-300"
        >
          {trimmed}
        </a>
      );
      if (trailing) nodes.push(trailing);
    } else {
      nodes.push(raw);
    }

    last = index + raw.length;
  }

  if (last < text.length) {
    nodes.push(text.slice(last));
  }

  return <span className={className}>{nodes}</span>;
}
