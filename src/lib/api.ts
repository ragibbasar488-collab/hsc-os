import { PERMANENT_ADMIN_EMAIL } from './firebase';

export { PERMANENT_ADMIN_EMAIL };

export const ONLINE_WINDOW_MS = 5 * 60 * 1000;

export function isUserOnline(lastSeenAt?: string | null): boolean {
  if (!lastSeenAt) return false;
  const t = Date.parse(lastSeenAt);
  if (Number.isNaN(t)) return false;
  return Date.now() - t <= ONLINE_WINDOW_MS;
}

export const BATCH_SECTIONS = [
  'Science',
  'Arts / Humanities',
  'Commerce / Business Studies',
] as const;

export type AcademicGroup = (typeof BATCH_SECTIONS)[number];

/**
 * Legacy field values kept only for backward compatibility with existing Firestore records.
 * Not displayed or selectable in the HSC Ultimate OS student UI.
 */
export const TSHIRT_SIZES = ['N/A', 'S', 'M', 'L', 'XL', 'XXL'] as const;

export const LEGACY_SECTION_MAP: Record<string, AcademicGroup> = {
  Science: 'Science',
  'Science - ALPHA': 'Science',
  'Science - BETA': 'Science',
  'Science - GAMA': 'Science',
  Arts: 'Arts / Humanities',
  Humanities: 'Arts / Humanities',
  'Arts / Humanities': 'Arts / Humanities',
  Commerce: 'Commerce / Business Studies',
  'Business Studies': 'Commerce / Business Studies',
  'Commerce / Business Studies': 'Commerce / Business Studies',
};

export function normalizeAcademicGroup(section?: string | null): string {
  const trimmed = (section || '').trim();
  if (!trimmed) return '';
  return LEGACY_SECTION_MAP[trimmed] || trimmed;
}

export function isOfficialAcademicGroup(section?: string | null): section is AcademicGroup {
  const normalized = normalizeAcademicGroup(section);
  return (BATCH_SECTIONS as readonly string[]).includes(normalized);
}

export function isValidLegacyTshirtSize(val?: string | null): boolean {
  return (TSHIRT_SIZES as readonly string[]).includes((val || '').trim());
}

export function formatRelativeTime(isoDate?: string | null): string {
  if (!isoDate) return '';
  const time = new Date(isoDate).getTime();
  if (Number.isNaN(time)) return '';
  const diffSec = Math.floor((Date.now() - time) / 1000);
  if (diffSec < 45) return 'just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d ago`;
  return new Date(isoDate).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });
}

export function formatClockTime(isoDate?: string | null): string {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds || 0));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(kb >= 100 ? 0 : 1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

export function sanitizeFilename(name?: string | null): string {
  const raw = (name || 'document')
    .replace(/[/\\?%*:|"<>]/g, '_')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const safe = raw.replace(/^\.+/, '') || 'document';
  return safe.slice(0, 120);
}

export const HSC_BATCH_OPTIONS = [
  'HSC 2024',
  'HSC 2025',
  'HSC 2026',
  'HSC 2027',
  'HSC 2028',
  'HSC 2029',
  'HSC 2030',
] as const;

export type HscBatchOption = (typeof HSC_BATCH_OPTIONS)[number];

export function isValidHscBatch(val?: string | null): val is HscBatchOption {
  const trimmed = (val || '').trim();
  return (HSC_BATCH_OPTIONS as readonly string[]).includes(trimmed);
}

export function isValidDateOfBirth(val?: string | null): boolean {
  const trimmed = (val || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return false;
  const parsed = Date.parse(`${trimmed}T00:00:00Z`);
  if (Number.isNaN(parsed)) return false;
  const year = Number(trimmed.slice(0, 4));
  const currentYear = new Date().getUTCFullYear();
  return year >= 1990 && year <= currentYear - 10;
}

export function validateSafeExternalUrl(raw?: string | null): string | null {
  const trimmed = (raw || '').trim();
  if (!trimmed) return null;
  if (/^(javascript|data|vbscript|file|blob):/i.test(trimmed)) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (!parsed.hostname || !parsed.hostname.includes('.')) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

export function validateSafeAttachmentUrl(raw?: string | null): string | null {
  const trimmed = (raw || '').trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/api/files/')) {
    if (/[<>'"`\s\\]/.test(trimmed)) return null;
    if (!/^\/api\/files\/[a-zA-Z0-9_.\-/]+$/.test(trimmed)) return null;
    return trimmed;
  }
  return validateSafeExternalUrl(trimmed);
}

export function getInitials(name?: string): string {
  if (!name) return 'HS';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ''}${parts[parts.length - 1][0] || ''}`.toUpperCase();
}
