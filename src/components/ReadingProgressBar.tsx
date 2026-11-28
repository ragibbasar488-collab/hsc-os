import { useEffect, useState } from 'react';

interface ReadingProgressBarProps {
  active: boolean;
  viewKey: string;
}

export function ReadingProgressBar({ active, viewKey }: ReadingProgressBarProps) {
  const [progress, setProgress] = useState(0);
  const [isLongContent, setIsLongContent] = useState(false);

  useEffect(() => {
    if (!active) {
      setProgress(0);
      setIsLongContent(false);
      return;
    }

    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollHeight = Math.max(doc.scrollHeight, document.body?.scrollHeight || 0);
      const maxScroll = Math.max(0, scrollHeight - window.innerHeight);

      if (maxScroll <= 96) {
        setIsLongContent(false);
        setProgress(0);
        return;
      }

      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      setIsLongContent(true);
      setProgress(pct);
    };

    const scheduleMeasure = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    const observer =
      typeof ResizeObserver !== 'undefined' && document.body
        ? new ResizeObserver(scheduleMeasure)
        : null;
    if (observer && document.body) {
      observer.observe(document.body);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      observer?.disconnect();
    };
  }, [active, viewKey]);

  const visible = active && isLongContent && progress > 0.5;

  return (
    <div
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      aria-hidden={!visible}
      className={`fixed top-0 left-0 right-0 z-40 h-[3px] pointer-events-none transition-opacity duration-200 bg-zinc-200/40 dark:bg-zinc-800/50 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className="h-full w-full origin-left bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 transition-transform duration-75 ease-out will-change-transform"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
}
