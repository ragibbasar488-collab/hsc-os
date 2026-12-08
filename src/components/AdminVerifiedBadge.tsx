import React from 'react';
import { BadgeCheck, ShieldCheck } from 'lucide-react';
import type { AppLanguage } from '../lib/i18n';

export const PERMANENT_ADMIN_EMAIL = 'ragibbasar488@gmail.com';

export function isPermanentAdminAccount(userLike?: {
  email?: string | null;
  is_permanent_admin?: boolean | null;
  role?: string | null;
} | null): boolean {
  if (!userLike) return false;
  if (userLike.is_permanent_admin) return true;
  return (userLike.email || '').trim().toLowerCase() === PERMANENT_ADMIN_EMAIL;
}

export function isConfirmedAdminAccount(userLike?: {
  email?: string | null;
  is_permanent_admin?: boolean | null;
  role?: string | null;
  status?: string | null;
} | null): boolean {
  if (!userLike || userLike.role !== 'admin') return false;
  if (!userLike.status) return true;
  return userLike.status === 'approved';
}

interface AdminVerifiedBadgeProps {
  variant?: 'compact' | 'pill' | 'full' | 'header';
  isPermanent?: boolean;
  appLang?: AppLanguage;
  compactMobile?: boolean;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export const AdminVerifiedBadge: React.FC<AdminVerifiedBadgeProps> = ({
  variant = 'pill',
  isPermanent = false,
  appLang = 'en',
  compactMobile = false,
  active = false,
  onClick,
  className = '',
}) => {
  const isBn = appLang === 'bn';
  const title = isPermanent
    ? isBn
      ? 'স্থায়ী ভেরিফাইড ফাউন্ডার অ্যাডমিন — HSC ULTIMATE OS'
      : 'Permanent Verified Founder Admin — HSC ULTIMATE OS'
    : isBn
      ? 'নিশ্চিতকৃত ভেরিফাইড অ্যাডমিন — HSC ULTIMATE OS'
      : 'Confirmed Verified Admin — HSC ULTIMATE OS';

  if (variant === 'header') {
    const label = isPermanent
      ? isBn
        ? 'ভেরিফাইড অ্যাডমিন'
        : 'Verified Admin'
      : isBn
        ? 'অ্যাডমিন'
        : 'Admin';
    const shortLabel = isBn ? 'অ্যাডমিন' : 'Admin';

    const surfaceClasses = isPermanent
      ? active
        ? 'border-emerald-500 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-sm shadow-emerald-600/25 ring-1 ring-amber-300/60'
        : 'border-emerald-500/45 bg-gradient-to-r from-emerald-50 via-teal-50/90 to-amber-50/70 text-emerald-950 hover:border-emerald-500 dark:from-emerald-950/90 dark:via-teal-950/80 dark:to-amber-950/50 dark:text-emerald-100 dark:border-emerald-500/45'
      : active
        ? 'border-indigo-500 bg-gradient-to-r from-indigo-600 via-sky-600 to-indigo-700 text-white shadow-sm shadow-indigo-600/25'
        : 'border-indigo-500/45 bg-gradient-to-r from-indigo-50 via-sky-50/85 to-indigo-50 text-indigo-950 hover:border-indigo-500 dark:from-indigo-950/90 dark:via-sky-950/75 dark:to-indigo-950/85 dark:text-indigo-100 dark:border-indigo-500/45';

    const crestClasses = isPermanent
      ? active
        ? 'bg-white/15 text-amber-200 border-white/25'
        : 'bg-emerald-600 text-white border-emerald-500 dark:bg-emerald-500/25 dark:text-emerald-300 dark:border-emerald-400/40'
      : active
        ? 'bg-white/15 text-sky-100 border-white/25'
        : 'bg-indigo-600 text-white border-indigo-500 dark:bg-indigo-500/25 dark:text-indigo-300 dark:border-indigo-400/40';

    const content = (
      <>
        <span
          className={`relative inline-flex h-5 w-5 items-center justify-center rounded-md border shrink-0 ${crestClasses}`}
          aria-hidden="true"
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          <span
            className={`absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full ring-1 ring-white dark:ring-zinc-950 ${
              isPermanent ? 'bg-amber-400' : 'bg-sky-400'
            }`}
          />
        </span>
        <span className="flex items-center gap-1.5 min-w-0 leading-none">
          <span className="text-[11px] font-bold tracking-tight whitespace-nowrap">
            {compactMobile ? (
              <>
                <span className="sm:hidden">{shortLabel}</span>
                <span className="hidden sm:inline">{label}</span>
              </>
            ) : (
              label
            )}
          </span>
          <BadgeCheck
            className={`h-3.5 w-3.5 shrink-0 ${
              active
                ? 'text-amber-200'
                : isPermanent
                  ? 'text-emerald-600 dark:text-emerald-300'
                  : 'text-indigo-600 dark:text-indigo-300'
            }`}
            aria-hidden="true"
          />
        </span>
      </>
    );

    const baseHeaderClass = `inline-flex items-center gap-1.5 h-8 rounded-lg border px-2 shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${surfaceClasses} ${className}`;

    if (onClick) {
      return (
        <button
          type="button"
          onClick={onClick}
          title={title}
          aria-label={title}
          aria-current={active ? 'page' : undefined}
          className={baseHeaderClass}
        >
          {content}
        </button>
      );
    }

    return (
      <span title={title} aria-label={title} className={baseHeaderClass}>
        {content}
      </span>
    );
  }

  if (variant === 'compact') {
    return (
      <span
        title={title}
        aria-label={title}
        className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold tracking-tight whitespace-nowrap shrink-0 border ${
          isPermanent
            ? 'bg-gradient-to-r from-emerald-50 to-amber-50/70 text-emerald-800 border-emerald-300/80 dark:from-emerald-950/75 dark:to-amber-950/40 dark:text-emerald-200 dark:border-emerald-700/70'
            : 'bg-gradient-to-r from-indigo-50 to-sky-50/70 text-indigo-800 border-indigo-300/80 dark:from-indigo-950/75 dark:to-sky-950/40 dark:text-indigo-200 dark:border-indigo-700/70'
        } ${className}`}
      >
        <ShieldCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
        <span>{isPermanent ? (isBn ? 'ভেরিফাইড অ্যাডমিন' : 'Verified Admin') : 'Admin'}</span>
      </span>
    );
  }

  if (variant === 'full') {
    return (
      <span
        title={title}
        aria-label={title}
        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold whitespace-nowrap shrink-0 border shadow-xs ${
          isPermanent
            ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white border-emerald-500 ring-1 ring-amber-300/40 dark:from-emerald-500/25 dark:to-teal-500/20 dark:text-emerald-100 dark:border-emerald-500/50'
            : 'bg-gradient-to-r from-indigo-600 to-sky-700 text-white border-indigo-500 dark:from-indigo-500/25 dark:to-sky-500/20 dark:text-indigo-100 dark:border-indigo-500/50'
        } ${className}`}
      >
        <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>
          {isPermanent
            ? isBn
              ? 'স্থায়ী ভেরিফাইড অ্যাডমিন'
              : 'Permanent Verified Admin'
            : isBn
              ? 'ভেরিফাইড অ্যাডমিন'
              : 'Verified Admin'}
        </span>
        <BadgeCheck className="w-3.5 h-3.5 shrink-0 opacity-90" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      title={title}
      aria-label={title}
      className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-0.5 text-[11px] font-bold whitespace-nowrap shrink-0 border ${
        isPermanent
          ? 'bg-gradient-to-r from-emerald-50 to-amber-50/80 text-emerald-800 border-emerald-300/80 dark:from-emerald-950/75 dark:to-amber-950/40 dark:text-emerald-200 dark:border-emerald-700/70'
          : 'bg-gradient-to-r from-indigo-50 to-sky-50/80 text-indigo-800 border-indigo-300/80 dark:from-indigo-950/75 dark:to-sky-950/40 dark:text-indigo-200 dark:border-indigo-700/70'
      } ${className}`}
    >
      <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{isPermanent ? (isBn ? 'ভেরিফাইড অ্যাডমিন' : 'Verified Admin') : 'Admin'}</span>
    </span>
  );
};
