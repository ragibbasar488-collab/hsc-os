import { memo, useState } from 'react';
import { getInitials } from '../lib/api';
import { useResolvedMedia } from './CloudMedia';

interface AvatarProps {
  name: string;
  src?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  online?: boolean;
  onClick?: () => void;
}

const SIZE_CLASSES: Record<NonNullable<AvatarProps['size']>, string> = {
  xs: 'w-7 h-7 text-[11px]',
  sm: 'w-9 h-9 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-20 h-20 text-xl',
};

export const Avatar = memo(function Avatar({
  name,
  src,
  size = 'md',
  online,
  onClick,
}: AvatarProps) {
  const [imgError, setImgError] = useState(false);
  const resolvedSrc = useResolvedMedia(src);
  const showImage = Boolean(resolvedSrc) && !imgError;

  const content = (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full font-display font-semibold select-none overflow-hidden border border-zinc-200 dark:border-zinc-800 ${
        showImage
          ? 'bg-zinc-100 dark:bg-zinc-900'
          : 'bg-zinc-900 text-white dark:bg-violet-600/20 dark:text-violet-200'
      } ${SIZE_CLASSES[size]}`}
    >
      {showImage ? (
        <img
          src={resolvedSrc}
          alt={name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{getInitials(name)}</span>
      )}
      {online && (
        <span
          title="Online now"
          className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-violet-500 ring-2 ring-white dark:ring-zinc-950"
        />
      )}
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 transition-transform active:scale-95"
      >
        {content}
      </button>
    );
  }

  return content;
});
