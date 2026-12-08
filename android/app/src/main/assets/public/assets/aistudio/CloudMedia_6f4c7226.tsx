import { memo, useEffect, useState, type ImgHTMLAttributes } from 'react';
import { resolveCloudMediaUrl } from '../lib/media';

export function useResolvedMedia(src?: string): string {
  const [resolved, setResolved] = useState<string>(() => {
    if (!src) return '';
    return src.startsWith('media://') ? '' : src;
  });

  useEffect(() => {
    let active = true;
    if (!src) {
      setResolved('');
      return;
    }
    if (!src.startsWith('media://')) {
      setResolved(src);
      return;
    }
    resolveCloudMediaUrl(src).then((url) => {
      if (active) setResolved(url);
    });
    return () => {
      active = false;
    };
  }, [src]);

  return resolved;
}

interface CloudImgProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
}

export const CloudImg = memo(function CloudImg({
  src,
  alt = '',
  loading = 'lazy',
  decoding = 'async',
  ...rest
}: CloudImgProps) {
  const resolved = useResolvedMedia(src);
  if (!resolved) {
    return (
      <div
        className={`bg-zinc-200 dark:bg-zinc-800 animate-pulse ${rest.className || 'h-40 w-full'}`}
        aria-label={alt}
      />
    );
  }
  return (
    <img
      src={resolved}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      {...rest}
    />
  );
});
