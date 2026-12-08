import { Bookmark, Check, Download, Flag, Heart, Maximize2, MessageCircle, Send, Share2, Trash2 } from 'lucide-react';
import { memo, useState } from 'react';
import { formatRelativeTime } from '../lib/api';
import { downloadCloudMedia } from '../lib/media';
import { getPublicOrigin } from '../lib/runtimeOrigin';
import {
  addPostComment,
  deletePost,
  deletePostComment,
  fetchPostComments,
  incrementPostShare,
  togglePostBookmark,
  togglePostLike,
} from '../lib/store';
import type { Post, PostComment, User } from '../types';
import { AdminVerifiedBadge } from './AdminVerifiedBadge';
import { AudioPlayer } from './AudioPlayer';
import { Avatar } from './Avatar';
import { CloudImg } from './CloudMedia';
import { PhotoPreviewModal } from './PhotoPreviewModal';
import { ReportModal } from './ReportModal';
import { LinkifiedText } from './LinkifiedText';

interface PostCardProps {
  post: Post;
  currentUser: User;
  onlineUserIds: string[];
  bookmarked?: boolean;
  onViewProfile: (userId: string) => void;
  onPostDeleted: (postId: string) => void;
  onLikeUpdated: (postId: string, liked: boolean, likesCount: number) => void;
  onShareUpdated: (postId: string, sharesCount: number) => void;
  onCommentsCountUpdated: (postId: string, count: number) => void;
}

export const PostCard = memo(function PostCard({
  post,
  currentUser,
  onlineUserIds,
  bookmarked = false,
  onViewProfile,
  onPostDeleted,
  onLikeUpdated,
  onShareUpdated,
  onCommentsCountUpdated,
}: PostCardProps) {
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [comments, setComments] = useState<PostComment[]>([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [sendingComment, setSendingComment] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [downloadingPhoto, setDownloadingPhoto] = useState(false);
  const [downloadedPhoto, setDownloadedPhoto] = useState(false);
  const [reportTarget, setReportTarget] = useState<{
    type: 'post' | 'comment';
    id: string;
    parentId?: string;
    preview: string;
  } | null>(null);
  const [reportBanner, setReportBanner] = useState('');
  const [actionError, setActionError] = useState('');
  const [togglingBookmark, setTogglingBookmark] = useState(false);

  const canDeletePost = post.user_id === currentUser.id || currentUser.role === 'admin';
  const isOnline = onlineUserIds.includes(post.user_id);

  const handleQuickDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!post.image_url || downloadingPhoto) return;
    setDownloadingPhoto(true);
    setActionError('');
    try {
      await downloadCloudMedia(post.image_url, `hsc-ultimate-${post.author_name}-${post.id.slice(-6)}`);
      setDownloadedPhoto(true);
      window.setTimeout(() => setDownloadedPhoto(false), 2200);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to save photo.');
    } finally {
      setDownloadingPhoto(false);
    }
  };

  const toggleComments = async () => {
    const next = !commentsOpen;
    setCommentsOpen(next);
    if (next) {
      setLoadingComments(true);
      try {
        const list = await fetchPostComments(post.id);
        setComments(list);
      } catch (err) {
        setActionError(err instanceof Error ? err.message : 'Could not load comments.');
      } finally {
        setLoadingComments(false);
      }
    }
  };

  const handleLike = async () => {
    try {
      const res = await togglePostLike(post.id, currentUser.id);
      onLikeUpdated(post.id, res.liked, res.likes_count);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to update like.');
    }
  };

  const handleToggleBookmark = async () => {
    if (togglingBookmark) return;
    setTogglingBookmark(true);
    setActionError('');
    try {
      await togglePostBookmark(currentUser.id, post);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to update bookmark.');
    } finally {
      setTogglingBookmark(false);
    }
  };

  const handleShare = async () => {
    try {
      const shareUrl = `${getPublicOrigin()}/?post=${post.id}`;
      if (navigator.share) {
        await navigator
          .share({
            title: `${post.author_name} on HSC ULTIMATE OS`,
            text: post.content || 'Check out this HSC ULTIMATE OS study post',
            url: shareUrl,
          })
          .catch(() => {});
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
      const nextCount = await incrementPostShare(post.id);
      onShareUpdated(post.id, nextCount);
    } catch {
      // ignore clipboard cancel
    }
  };

  const handleDeletePost = async () => {
    try {
      await deletePost(post.id);
      onPostDeleted(post.id);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Could not delete post.');
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSendingComment(true);
    setActionError('');
    try {
      const res = await addPostComment(post.id, currentUser, commentText.trim());
      setComments((prev) => (prev.some((c) => c.id === res.comment.id) ? prev : [...prev, res.comment]));
      setCommentText('');
      onCommentsCountUpdated(post.id, res.comments_count);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to post comment.');
    } finally {
      setSendingComment(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    try {
      const nextCount = await deletePostComment(post.id, commentId);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
      onCommentsCountUpdated(post.id, nextCount);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to delete comment.');
    }
  };

  return (
    <article className="border-b border-zinc-200 dark:border-zinc-800/80 py-5 px-4 sm:px-6 transition-colors">
      <div className="flex gap-3.5">
        {/* Left Thread Gutter */}
        <div className="flex flex-col items-center shrink-0">
          <Avatar
            name={post.author_name}
            src={post.author_avatar}
            size="md"
            online={isOnline}
            onClick={() => onViewProfile(post.user_id)}
          />
          {commentsOpen && (
            <div className="w-[1.5px] flex-1 bg-zinc-200 dark:bg-zinc-800 mt-2.5 rounded-full" />
          )}
        </div>

        {/* Post Body */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <button
                  type="button"
                  onClick={() => onViewProfile(post.user_id)}
                  className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 hover:underline truncate"
                >
                  {post.author_name}
                </button>
                {post.author_role === 'admin' && <AdminVerifiedBadge variant="compact" />}
                {post.author_nickname && (
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                    @{post.author_nickname}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                <span>{post.author_section || 'HSC Student'}</span>
                <span aria-hidden="true">·</span>
                <time className="tabular-nums">{formatRelativeTime(post.created_at)}</time>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {canDeletePost && (
                <button
                  type="button"
                  onClick={handleDeletePost}
                  title="Delete post"
                  aria-label="Delete post"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  setReportTarget({
                    type: 'post',
                    id: post.id,
                    preview: post.content || '[Media post]',
                  })
                }
                title="Report post"
                aria-label="Report post"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-violet-500 transition-colors"
              >
                <Flag className="h-4 w-4" />
              </button>
            </div>
          </div>

          {post.content && (
            <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-900 dark:text-zinc-100 whitespace-pre-wrap break-words">
              <LinkifiedText text={post.content} />
            </p>
          )}

          {post.image_url && (
            <div className="group relative mt-3 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                aria-label="View post photo full screen"
                className="block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <CloudImg
                  src={post.image_url}
                  alt={`Post media by ${post.author_name}`}
                  className="max-h-[460px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                />
              </button>
              <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleQuickDownload}
                  disabled={downloadingPhoto}
                  title="Download photo to device"
                  aria-label="Download photo to device"
                  className="inline-flex h-8 items-center gap-1 rounded-lg bg-black/70 px-2.5 text-[11px] font-medium text-white backdrop-blur-sm hover:bg-black/90 transition-colors"
                >
                  {downloadedPhoto ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5" />
                      <span>{downloadingPhoto ? 'Saving...' : 'Save'}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  title="Full screen preview"
                  aria-label="Full screen preview"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/70 text-white backdrop-blur-sm hover:bg-black/90 transition-colors"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {post.voice_url && (
            <div className="mt-3">
              <AudioPlayer src={post.voice_url} duration={post.voice_duration} />
            </div>
          )}

          {/* Action Row */}
          <div className="mt-3 flex items-center gap-1 -ml-2">
            <button
              type="button"
              onClick={handleLike}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors ${
                post.liked_by_me
                  ? 'text-violet-600 dark:text-violet-400'
                  : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <Heart className={`h-4 w-4 ${post.liked_by_me ? 'fill-current' : ''}`} />
              <span className="font-mono tabular-nums">{post.likes_count}</span>
            </button>

            <button
              type="button"
              onClick={toggleComments}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="font-mono tabular-nums">{post.comments_count}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              {copiedShare ? (
                <>
                  <Check className="h-4 w-4 text-violet-500" />
                  <span className="text-violet-600 dark:text-violet-400">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" />
                  <span className="font-mono tabular-nums">{post.shares_count}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleBookmark}
              disabled={togglingBookmark}
              title={bookmarked ? 'Remove bookmark' : 'Save to bookmarks'}
              aria-label={bookmarked ? 'Remove bookmark' : 'Save post to bookmarks'}
              aria-pressed={bookmarked}
              className={`ml-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-50 ${
                bookmarked
                  ? 'text-violet-600 dark:text-violet-400 bg-violet-500/10'
                  : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">{bookmarked ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          {reportBanner && (
            <p className="mt-2 text-xs text-violet-600 dark:text-violet-400">{reportBanner}</p>
          )}
          {actionError && <p className="mt-2 text-xs text-red-600 dark:text-red-400">{actionError}</p>}

          {/* Comments Thread */}
          {commentsOpen && (
            <div className="mt-4 space-y-3 pt-3 border-t border-zinc-100 dark:border-zinc-900">
              {loadingComments ? (
                <p className="text-xs text-zinc-500">Loading replies...</p>
              ) : comments.length === 0 ? (
                <p className="text-xs text-zinc-500">No replies yet. Start the thread below.</p>
              ) : (
                <div className="space-y-3">
                  {comments.map((c) => (
                    <div key={c.id} className="flex gap-2.5">
                      <Avatar
                        name={c.author_name}
                        src={c.author_avatar}
                        size="xs"
                        onClick={() => onViewProfile(c.user_id)}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5 text-xs">
                            <button
                              type="button"
                              onClick={() => onViewProfile(c.user_id)}
                              className="font-semibold text-zinc-900 dark:text-zinc-100 hover:underline"
                            >
                              {c.author_name}
                            </button>
                            {c.author_role === 'admin' && <AdminVerifiedBadge variant="compact" />}
                            <span className="text-zinc-400">·</span>
                            <span className="text-zinc-500 tabular-nums">{formatRelativeTime(c.created_at)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            {(c.user_id === currentUser.id || currentUser.role === 'admin') && (
                              <button
                                type="button"
                                onClick={() => handleDeleteComment(c.id)}
                                aria-label="Delete reply"
                                className="p-1 text-zinc-400 hover:text-red-500"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                setReportTarget({
                                  type: 'comment',
                                  id: c.id,
                                  parentId: post.id,
                                  preview: c.content,
                                })
                              }
                              aria-label="Report reply"
                              className="p-1 text-zinc-400 hover:text-violet-500"
                            >
                              <Flag className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-zinc-800 dark:text-zinc-200 mt-0.5 break-words">
                          <LinkifiedText text={c.content} />
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleAddComment} className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Reply to thread..."
                  className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={sendingComment || !commentText.trim()}
                  aria-label="Post reply"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-40 transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {previewOpen && post.image_url && (
        <PhotoPreviewModal
          src={post.image_url}
          alt={`Post photo by ${post.author_name}`}
          caption={post.content}
          authorName={post.author_name}
          authorAvatar={post.author_avatar}
          metaLabel={`${post.author_section || 'HSC Student'} · ${formatRelativeTime(post.created_at)}`}
          filenameBase={`hsc-ultimate-${post.author_name}-${post.id.slice(-6)}`}
          onClose={() => setPreviewOpen(false)}
        />
      )}

      {reportTarget && (
        <ReportModal
          currentUser={currentUser}
          targetType={reportTarget.type}
          targetId={reportTarget.id}
          targetParentId={reportTarget.parentId}
          targetPreview={reportTarget.preview}
          onClose={() => setReportTarget(null)}
          onSubmitted={() => {
            setReportBanner('Report sent to Platform Admins.');
            setTimeout(() => setReportBanner(''), 4000);
          }}
        />
      )}
    </article>
  );
});
