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

interface AdminVerifiedBadgeProps {
  variant?: 'compact' | 'pill' | 'full';
  isPermanent?: boolean;
  appLang?: AppLanguage;
  className?: string;
}

export const AdminVerifiedBadge: React.FC<AdminVerifiedBadgeProps> = ({
  variant = 'pill',
  isPermanent = false,
  appLang = 'en',
  className = '',
}) => {
  const isBn = appLang === 'bn';
  const title = isPermanent
    ? isBn
      ? 'স্থায়ী ভেরিফাইড অ্যাডমিন — HSC ULTIMATE OS'
      : 'Permanent Verified Founder Admin — HSC ULTIMATE OS'
    : isBn
      ? 'ভেরিফাইড অ্যাডমিন'
      : 'Verified Platform Admin';

  if (variant === 'compact') {
    return (
      <span
        title={title}
        aria-label={title}
        className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold tracking-tight whitespace-nowrap shrink-0 border ${
          isPermanent
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/80'
            : 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/80'
        } ${className}`}
      >
        <BadgeCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
        <span>{isPermanent ? (isBn ? 'ভেরিফাইড অ্যাডমিন' : 'Verified Admin') : 'Admin'}</span>
      </span>
    );
  }

  if (variant === 'full') {
    return (
      <span
        title={title}
        aria-label={title}
        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 border shadow-xs ${
          isPermanent
            ? 'bg-emerald-600 text-white border-emerald-500 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-500/50'
            : 'bg-indigo-600 text-white border-indigo-500 dark:bg-indigo-500/20 dark:text-indigo-200 dark:border-indigo-500/50'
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
      </span>
    );
  }

  return (
    <span
      title={title}
      aria-label={title}
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap shrink-0 border ${
        isPermanent
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/70'
          : 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-700/70'
      } ${className}`}
    >
      <BadgeCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{isPermanent ? (isBn ? 'ভেরিফাইড অ্যাডমিন' : 'Verified Admin') : 'Admin'}</span>
    </span>
  );
};
