export const PERMANENT_ADMIN_EMAIL = 'ragibbasar488@gmail.com';

export const BATCH_SECTIONS = [
  'Science - ALPHA',
  'Science - BETA',
  'Science - GAMA',
  'Commerce',
  'Arts',
];

export const TSHIRT_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export function isUserOnline(lastSeenIso?: string): boolean {
  if (!lastSeenIso) return false;
  const ts = Date.parse(lastSeenIso);
  if (Number.isNaN(ts)) return false;
  return Date.now() - ts < 90_000;
}

export function formatRelativeTime(isoOrSqliteDate: string): string {
  if (!isoOrSqliteDate) return '';
  const normalized = isoOrSqliteDate.includes('T')
    ? isoOrSqliteDate
    : isoOrSqliteDate.replace(' ', 'T') + 'Z';
  const ts = Date.parse(normalized);
  if (Number.isNaN(ts)) return isoOrSqliteDate;

  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 45) return 'just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  if (diffSec < 604800) return `${Math.floor(diffSec / 86400)}d ago`;
  return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function formatClockTime(isoOrSqliteDate: string): string {
  if (!isoOrSqliteDate) return '';
  const normalized = isoOrSqliteDate.includes('T')
    ? isoOrSqliteDate
    : isoOrSqliteDate.replace(' ', 'T') + 'Z';
  const ts = Date.parse(normalized);
  if (Number.isNaN(ts)) return '';
  return new Date(ts).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '27';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
