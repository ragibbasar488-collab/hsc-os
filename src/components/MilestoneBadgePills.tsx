import { Award, Crown, Flame, ShieldCheck, Star, Target, Trophy, Zap } from 'lucide-react';
import type { AppLanguage } from '../lib/i18n';
import type { MilestoneBadge, MilestoneIconKey } from '../lib/milestoneBadges';

interface MilestoneBadgePillsProps {
  badges: MilestoneBadge[];
  appLang?: AppLanguage;
  maxVisible?: number;
}

export function renderMilestoneIcon(icon: MilestoneIconKey, className = 'h-3 w-3') {
  switch (icon) {
    case 'crown':
      return <Crown className={className} />;
    case 'star':
      return <Star className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'trophy':
      return <Trophy className={className} />;
    case 'target':
      return <Target className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'shield':
    default:
      return <ShieldCheck className={className} />;
  }
}

export function MilestoneBadgePills({
  badges,
  appLang = 'en',
  maxVisible = 2,
}: MilestoneBadgePillsProps) {
  if (!badges || badges.length === 0) return null;
  const isBn = appLang === 'bn';
  const visible = badges.slice(0, maxVisible);
  const hiddenCount = Math.max(0, badges.length - visible.length);
  const allTooltip = badges.map((b) => (isBn ? b.nameBn : b.name)).join(' · ');

  return (
    <span className="inline-flex flex-wrap items-center gap-1 align-middle" title={allTooltip}>
      {visible.map((badge) => (
        <span
          key={badge.id}
          title={`${isBn ? badge.nameBn : badge.name} — ${isBn ? badge.descriptionBn : badge.description}`}
          className={`inline-flex items-center gap-0.5 rounded-md border px-1.5 py-0.5 text-[9.5px] font-bold leading-none ${badge.pillClass}`}
        >
          {renderMilestoneIcon(badge.icon, 'h-2.5 w-2.5 shrink-0')}
          <span>{isBn ? badge.shortLabelBn : badge.shortLabel}</span>
        </span>
      ))}
      {hiddenCount > 0 && (
        <span
          title={allTooltip}
          className="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 font-mono text-[9.5px] font-bold text-zinc-600 dark:text-zinc-300 leading-none"
        >
          +{hiddenCount}
        </span>
      )}
    </span>
  );
}
