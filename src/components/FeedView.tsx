import { ImagePlus, Megaphone, Pin, Send, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { uploadCloudMedia } from '../lib/media';
import { createPost, subscribeToFeedPosts } from '../lib/store';
import type { Notice, Post, User } from '../types';
import { AudioPlayer } from './AudioPlayer';
import { Avatar } from './Avatar';
import { CloudImg } from './CloudMedia';
import { PostCard } from './PostCard';
import { VoiceRecorder } from './VoiceRecorder';

interface FeedViewProps {
  currentUser: User;
  onlineUserIds: string[];
  pinnedNotices: Notice[];
  bookmarkedPostIds: Set<string>;
  onViewProfile: (userId: string) => void;
  onOpenNotices: () => void;
}

export function FeedView({
  currentUser,
  onlineUserIds,
  pinnedNotices,
  bookmarkedPostIds,
  onViewProfile,
  onOpenNotices,
}: FeedViewProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [visibleCount, setVisibleCount] = useState(12);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Composer state
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [voiceUrl, setVoiceUrl] = useState('');
  const [voiceDuration, setVoiceDuration] = useState(0);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [posting, setPosting] = useState(false);
  const [composerError, setComposerError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    const unsub = subscribeToFeedPosts(
      currentUser.id,
      null,
      (list) => {
        setPosts(list);
        setLoading(false);
      },
      (err) => {
        setError(err.message || 'Failed to load feed.');
        setLoading(false);
      }
    );
    return () => unsub();
  }, [currentUser.id]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    setComposerError('');
    try {
      const res = await uploadCloudMedia(file, 'image');
      setImageUrl(res.url);
    } catch (err) {
      setComposerError(err instanceof Error ? err.message : 'Photo upload failed.');
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !imageUrl && !voiceUrl) return;
    setPosting(true);
    setComposerError('');
    try {
      await createPost(currentUser, {
        content: content.trim(),
        imageUrl,
        voiceUrl,
        voiceDuration,
      });
      setContent('');
      setImageUrl('');
      setVoiceUrl('');
      setVoiceDuration(0);
    } catch (err) {
      setComposerError(err instanceof Error ? err.message : 'Could not publish post.');
    } finally {
      setPosting(false);
    }
  };

  const topPinned = pinnedNotices[0];
  const visiblePosts = posts.slice(0, visibleCount);
  const hasMore = visibleCount < posts.length;

  return (
    <div className="divide-y divide-zinc-200 dark:divide-zinc-800/80">
      {/* Pinned Official Notice Banner */}
      {topPinned && (
        <button
          type="button"
          onClick={onOpenNotices}
          className="w-full text-left px-4 sm:px-6 py-3.5 bg-violet-50/70 dark:bg-violet-950/20 hover:bg-violet-100/60 dark:hover:bg-violet-950/35 transition-colors flex items-start justify-between gap-4"
        >
          <div className="flex items-start gap-3 min-w-0">
            <Pin className="h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-violet-700 dark:text-violet-300 font-medium">
                <span>Pinned Notice</span>
                <span aria-hidden="true">·</span>
                <span>{topPinned.category}</span>
              </div>
              <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate mt-0.5">
                {topPinned.title}
              </p>
            </div>
          </div>
          <span className="text-xs font-medium text-violet-600 dark:text-violet-400 whitespace-nowrap shrink-0 mt-1 inline-flex items-center gap-1">
            <Megaphone className="h-3.5 w-3.5" />
            View
          </span>
        </button>
      )}

      {/* Threads-style Composer */}
      <form onSubmit={handleCreatePost} className="p-4 sm:p-6">
        <div className="flex gap-3.5">
          <Avatar name={currentUser.full_name} src={currentUser.avatar_url} size="md" />
          <div className="flex-1 min-w-0 space-y-3">
            <textarea
              rows={2}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={`Share a study note, link, or question, ${currentUser.nickname || currentUser.full_name.split(' ')[0]}...`}
              className="w-full resize-none bg-transparent text-[15px] text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none"
            />

            {imageUrl && (
              <div className="relative inline-block rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
                <CloudImg src={imageUrl} alt="Attachment preview" className="max-h-60 object-cover" />
                <button
                  type="button"
                  onClick={() => setImageUrl('')}
                  aria-label="Remove attached photo"
                  className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {voiceUrl && (
              <div className="relative">
                <AudioPlayer src={voiceUrl} duration={voiceDuration} compact />
                <button
                  type="button"
                  onClick={() => {
                    setVoiceUrl('');
                    setVoiceDuration(0);
                  }}
                  aria-label="Remove voice note"
                  className="mt-1.5 text-xs text-zinc-500 hover:text-red-500"
                >
                  Remove voice note
                </button>
              </div>
            )}

            {composerError && <p className="text-xs text-red-600 dark:text-red-400">{composerError}</p>}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors whitespace-nowrap">
                  <ImagePlus className="h-4 w-4" />
                  <span>{uploadingPhoto ? 'Uploading...' : 'Photo'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    onChange={handlePhotoUpload}
                    disabled={uploadingPhoto}
                    className="sr-only"
                  />
                </label>

                <VoiceRecorder
                  onUploaded={({ url, duration }) => {
                    setVoiceUrl(url);
                    setVoiceDuration(duration);
                  }}
                  onError={(msg) => setComposerError(msg)}
                />
              </div>

              <button
                type="submit"
                disabled={posting || uploadingPhoto || (!content.trim() && !imageUrl && !voiceUrl)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-40 transition-colors whitespace-nowrap"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{posting ? 'Posting...' : 'Post'}</span>
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Feed Stream */}
      {loading ? (
        <div className="p-6 space-y-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="flex gap-3.5 animate-pulse">
              <div className="h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-800 shrink-0" />
              <div className="flex-1 space-y-2.5">
                <div className="h-3.5 w-36 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-4 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="p-8 text-center">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="p-10 text-center">
          <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
            The study feed is quiet
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Be the first HSC student to share a study note, helpful link, photo, or voice note above.
          </p>
        </div>
      ) : (
        <div>
          {visiblePosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              currentUser={currentUser}
              onlineUserIds={onlineUserIds}
              bookmarked={bookmarkedPostIds.has(post.id)}
              onViewProfile={onViewProfile}
              onPostDeleted={(id) => setPosts((prev) => prev.filter((p) => p.id !== id))}
              onLikeUpdated={(id, liked, count) =>
                setPosts((prev) =>
                  prev.map((p) => (p.id === id ? { ...p, liked_by_me: liked, likes_count: count } : p))
                )
              }
              onShareUpdated={(id, count) =>
                setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, shares_count: count } : p)))
              }
              onCommentsCountUpdated={(id, count) =>
                setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, comments_count: count } : p)))
              }
            />
          ))}

          <div className="p-6 text-center">
            {hasMore ? (
              <button
                type="button"
                onClick={() => setVisibleCount((n) => n + 12)}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                Load More Posts
              </button>
            ) : (
              <p className="text-xs text-zinc-400">You have reached the start of HSC study threads.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
