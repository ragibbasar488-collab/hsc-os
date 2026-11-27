import { Check, Download, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { downloadCloudMedia } from '../lib/media';
import { Avatar } from './Avatar';
import { CloudImg } from './CloudMedia';

interface PhotoPreviewModalProps {
  src: string;
  alt?: string;
  caption?: string;
  authorName?: string;
  authorAvatar?: string;
  metaLabel?: string;
  filenameBase?: string;
  onClose: () => void;
}

export function PhotoPreviewModal({
  src,
  alt = 'Photo preview',
  caption,
  authorName,
  authorAvatar,
  metaLabel,
  filenameBase = 'hsc-ultimate-photo',
  onClose,
}: PhotoPreviewModalProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const handleDownload = async () => {
    setDownloading(true);
    setDownloadError('');
    try {
      await downloadCloudMedia(src, filenameBase);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2500);
    } catch (err) {
      setDownloadError(err instanceof Error ? err.message : 'Download failed.');
    } finally {
      setDownloading(false);
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col bg-black/95 text-white backdrop-blur-sm"
    >
      {/* Top Toolbar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-black/60"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {authorName && <Avatar name={authorName} src={authorAvatar} size="sm" />}
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">{authorName || 'HSC ULTIMATE OS'}</p>
            {metaLabel && <p className="text-xs text-zinc-400 truncate">{metaLabel}</p>}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50 transition-colors whitespace-nowrap"
          >
            {downloaded ? (
              <>
                <Check className="h-4 w-4" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>{downloading ? 'Saving...' : 'Download'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo preview"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/15 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Fullscreen Photo Canvas */}
      <div className="flex-1 min-h-0 flex items-center justify-center p-3 sm:p-6">
        <div onClick={(e) => e.stopPropagation()} className="relative flex items-center justify-center">
          <CloudImg
            src={src}
            alt={alt}
            loading="eager"
            className="max-h-[82dvh] max-w-[95vw] w-auto h-auto rounded-lg object-contain shadow-2xl select-none"
          />
        </div>
      </div>

      {/* Bottom Caption / Error */}
      {(caption || downloadError) && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="px-4 py-3 border-t border-white/10 bg-black/60 text-center space-y-1"
        >
          {caption && <p className="text-xs sm:text-sm text-zinc-200 max-w-2xl mx-auto">{caption}</p>}
          {downloadError && <p className="text-xs text-red-400">{downloadError}</p>}
        </div>
      )}
    </div>,
    document.body
  );
}
