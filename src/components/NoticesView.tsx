import { ImagePlus, Megaphone, Pin, PinOff, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatRelativeTime } from '../lib/api';
import { uploadCloudMedia } from '../lib/media';
import { createNotice, deleteNotice, subscribeToNotices, toggleNoticePin } from '../lib/store';
import type { Notice, NoticeCategory, User } from '../types';
import { CloudImg } from './CloudMedia';
import { LinkifiedText } from './LinkifiedText';

interface NoticesViewProps {
  currentUser: User;
}

const CATEGORIES: Array<'All' | NoticeCategory> = [
  'All',
  'Academic Update',
  'Exam & Routine',
  'Study Resources',
  'General Notice',
];

export function NoticesView({ currentUser }: NoticesViewProps) {
  const [allNotices, setAllNotices] = useState<Notice[]>([]);
  const [category, setCategory] = useState<'All' | NoticeCategory>('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Admin publish form state
  const [showComposer, setShowComposer] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [newCategory, setNewCategory] = useState<NoticeCategory>('Academic Update');
  const [pinned, setPinned] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeToNotices(
      (list) => {
        setAllNotices(list);
        setLoading(false);
      },
      (err) => {
        setError(err.message || 'Failed to load official notices.');
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  const notices =
    category === 'All' ? allNotices : allNotices.filter((n) => n.category === category);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadCloudMedia(file, 'image');
      setImageUrl(res.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setSaving(true);
    setError('');
    try {
      await createNotice(currentUser, {
        title: title.trim(),
        content: content.trim(),
        category: newCategory,
        pinned,
        imageUrl,
      });
      setTitle('');
      setContent('');
      setPinned(false);
      setImageUrl('');
      setShowComposer(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to publish notice.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePin = async (notice: Notice) => {
    try {
      await toggleNoticePin(notice.id, !notice.pinned);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update notice.');
    }
  };

  const handleDelete = async (noticeId: string) => {
    try {
      await deleteNotice(noticeId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete notice.');
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight">Academic Announcements</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Board exam routines, curriculum circulars, study resource updates, and platform announcements.
          </p>
        </div>

        {currentUser.role === 'admin' && (
          <button
            type="button"
            onClick={() => setShowComposer((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            <span>{showComposer ? 'Close Form' : 'Publish Notice'}</span>
          </button>
        )}
      </div>

      {/* Category Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              category === cat
                ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Admin Notice Composer */}
      {currentUser.role === 'admin' && showComposer && (
        <form
          onSubmit={handlePublish}
          className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Notice Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. HSC Physics Model Test Routine Updated"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as NoticeCategory)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
              >
                {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Details</label>
            <textarea
              rows={4}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write clear instructions, timings, or venue details..."
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
            />
          </div>

          {imageUrl && (
            <div className="relative inline-block rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
              <CloudImg src={imageUrl} alt="Notice banner" className="max-h-40 object-cover" />
              <button
                type="button"
                onClick={() => setImageUrl('')}
                className="absolute top-1.5 right-1.5 h-7 w-7 rounded-full bg-black/70 text-white flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-medium hover:border-violet-500">
                <ImagePlus className="h-4 w-4 text-violet-500" />
                <span>{uploading ? 'Uploading...' : 'Attach Image'}</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="sr-only" />
              </label>

              <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={pinned}
                  onChange={(e) => setPinned(e.target.checked)}
                  className="h-4 w-4 rounded accent-violet-600"
                />
                <span>Pin to top of Feed &amp; Notices</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={saving || uploading}
              className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
            >
              {saving ? 'Publishing...' : 'Publish Official Notice'}
            </button>
          </div>
        </form>
      )}

      {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}

      {/* Notices List */}
      {loading ? (
        <p className="text-xs text-zinc-500 py-8 text-center">Loading announcements...</p>
      ) : notices.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-10 text-center">
          <Megaphone className="h-6 w-6 text-zinc-400 mx-auto mb-2" />
          <p className="text-sm font-medium">No notices in this category yet</p>
          <p className="text-xs text-zinc-500 mt-1">Academic updates and platform announcements will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notices.map((notice) => (
            <article
              key={notice.id}
              className={`rounded-2xl border p-5 transition-colors ${
                notice.pinned
                  ? 'border-violet-500/40 bg-violet-50/40 dark:bg-violet-950/15'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-1.5">
                    {notice.pinned && (
                      <>
                        <span className="inline-flex items-center gap-1 font-semibold text-violet-600 dark:text-violet-400">
                          <Pin className="h-3.5 w-3.5" />
                          Pinned
                        </span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">{notice.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>By {notice.author_name}</span>
                    <span aria-hidden="true">·</span>
                    <time className="tabular-nums">{formatRelativeTime(notice.created_at)}</time>
                  </div>

                  <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    {notice.title}
                  </h3>
                </div>

                {currentUser.role === 'admin' && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleTogglePin(notice)}
                      title={notice.pinned ? 'Unpin notice' : 'Pin notice'}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-violet-600"
                    >
                      {notice.pinned ? <PinOff className="h-4 w-4" /> : <Pin className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(notice.id)}
                      title="Delete notice"
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap break-words">
                <LinkifiedText text={notice.content} />
              </p>

              {notice.image_url && (
                <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                  <CloudImg
                    src={notice.image_url}
                    alt={notice.title}
                    className="max-h-80 w-full object-cover"
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
