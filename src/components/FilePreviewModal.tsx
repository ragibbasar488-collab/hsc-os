import React, { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText, Loader2, X } from 'lucide-react';
import { downloadCloudMedia, fetchAuthenticatedFileUrl, getFileTypeBadge } from '../lib/media';

interface FilePreviewModalProps {
  url: string;
  name: string;
  mimeType?: string;
  size?: number;
  onClose: () => void;
}

function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const FilePreviewModal: React.FC<FilePreviewModalProps> = ({
  url,
  name,
  mimeType = '',
  size,
  onClose,
}) => {
  const [resolvedUrl, setResolvedUrl] = useState<string>('');
  const [textContent, setTextContent] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<boolean>(false);

  const badge = getFileTypeBadge(mimeType, name);
  const lowerMime = mimeType.toLowerCase();
  const ext = (name.split('.').pop() || '').toLowerCase();
  const isImage = lowerMime.startsWith('image/') || ['jpg', 'jpeg', 'png', 'webp'].includes(ext);
  const isPdf = lowerMime === 'application/pdf' || ext === 'pdf';
  const isText = lowerMime === 'text/plain' || ext === 'txt';

  useEffect(() => {
    let active = true;
    let objectUrlToRevoke = '';

    const load = async () => {
      setLoading(true);
      setError(null);
      setTextContent(null);
      try {
        const fetchedUrl = url.startsWith('/api/files/') ? await fetchAuthenticatedFileUrl(url) : url;
        if (!active) {
          if (fetchedUrl.startsWith('blob:')) URL.revokeObjectURL(fetchedUrl);
          return;
        }
        if (fetchedUrl.startsWith('blob:')) {
          objectUrlToRevoke = fetchedUrl;
        }
        setResolvedUrl(fetchedUrl);

        if (isText && fetchedUrl) {
          const textRes = await fetch(fetchedUrl);
          const rawText = await textRes.text();
          if (active) {
            setTextContent(rawText.slice(0, 120_000));
          }
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Could not load protected attachment.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();
    return () => {
      active = false;
      if (objectUrlToRevoke) {
        URL.revokeObjectURL(objectUrlToRevoke);
      }
    };
  }, [url, isText]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadCloudMedia(url, 'hsc-attachment', name);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Download failed.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 backdrop-blur-xs p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`File preview: ${name}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/90">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center rounded-md bg-indigo-50 dark:bg-indigo-950/70 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shrink-0">
              {badge}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">{name}</p>
              {size ? (
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                  {formatFileSize(size)}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {downloading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
              <span>Download</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-[280px] overflow-auto bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center p-4">
          {loading ? (
            <div className="flex flex-col items-center gap-2 text-zinc-600 dark:text-zinc-400">
              <Loader2 className="w-6 h-6 animate-spin text-indigo-600 dark:text-indigo-400" />
              <p className="text-xs font-medium">Verifying access & loading file…</p>
            </div>
          ) : error ? (
            <div className="max-w-md text-center space-y-2 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 p-4">
              <p className="text-sm font-semibold text-red-700 dark:text-red-300">Preview unavailable</p>
              <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
            </div>
          ) : isImage && resolvedUrl ? (
            <img
              src={resolvedUrl}
              alt={name}
              className="max-w-full max-h-[74vh] rounded-lg object-contain shadow-sm"
            />
          ) : isPdf && resolvedUrl ? (
            <iframe
              src={resolvedUrl}
              title={name}
              className="w-full h-[74vh] rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white"
            />
          ) : isText && textContent !== null ? (
            <pre className="w-full max-h-[74vh] overflow-auto rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 text-xs font-mono text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap break-words">
              {textContent}
            </pre>
          ) : (
            <div className="text-center space-y-3 p-6">
              <FileText className="w-10 h-10 mx-auto text-zinc-400" />
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Inline browser preview is not supported for this document type ({badge}).
              </p>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Download to View</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
