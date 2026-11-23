import { Edit3, MessageSquare, Shirt, Upload, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { BATCH_SECTIONS, TSHIRT_SIZES } from '../lib/api';
import { uploadCloudMedia } from '../lib/media';
import { fetchStudentProfile, saveProfileData, subscribeToFeedPosts } from '../lib/store';
import type { Post, User } from '../types';
import { Avatar } from './Avatar';
import { PostCard } from './PostCard';

interface ProfileViewProps {
  profileUserId: string;
  currentUser: User;
  onlineUserIds: string[];
  onProfileUpdated: (user: User) => void;
  onViewProfile: (userId: string) => void;
  onMessageUser: (userId: string) => void;
}

export function ProfileView({
  profileUserId,
  currentUser,
  onlineUserIds,
  onProfileUpdated,
  onViewProfile,
  onMessageUser,
}: ProfileViewProps) {
  const [student, setStudent] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Edit profile modal
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState('');
  const [nickname, setNickname] = useState('');
  const [section, setSection] = useState('');
  const [tshirtSize, setTshirtSize] = useState('');
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState('');

  const isOwn = profileUserId === currentUser.id;

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchStudentProfile(profileUserId);
      setStudent(res.student);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load profile.');
    } finally {
      setLoading(false);
    }
  }, [profileUserId]);

  useEffect(() => {
    loadProfile();
    const unsub = subscribeToFeedPosts(currentUser.id, profileUserId, setPosts);
    return () => unsub();
  }, [loadProfile, currentUser.id, profileUserId]);

  const openEditModal = () => {
    const src = isOwn ? currentUser : student;
    if (!src) return;
    setFullName(src.full_name);
    setNickname(src.nickname);
    setSection(BATCH_SECTIONS.includes(src.section) ? src.section : '');
    setTshirtSize(TSHIRT_SIZES.includes(src.tshirt_size) ? src.tshirt_size : '');
    setBio(src.bio);
    setAvatarUrl(src.avatar_url);
    setEditError('');
    setEditing(true);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const res = await uploadCloudMedia(file, 'image');
      setAvatarUrl(res.url);
    } catch (err) {
      setEditError(err instanceof Error ? err.message : 'Avatar upload failed.');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!BATCH_SECTIONS.includes(section)) {
      setEditError('Please select your Batch 27 Section.');
      return;
    }
    if (!TSHIRT_SIZES.includes(tshirtSize)) {
      setEditError('Please select your Rag Day T-Shirt Size.');
      return;
    }
    setSaving(true);
    setEditError('');
    try {
      const updated = await saveProfileData(currentUser.id, {
        fullName,
        nickname,
        section,
        tshirtSize,
        bio,
        avatarUrl,
      });
      onProfileUpdated(updated);
      setStudent((prev) => (prev ? { ...prev, ...updated } : updated));
      setEditing(false);
    } catch (err) {
      setEditError(err instanceof Error ? err.message : 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="p-8 text-center text-xs text-zinc-500">Loading student profile...</p>;
  }

  if (error || !student) {
    return (
      <div className="p-8 text-center">
        <p className="text-sm text-red-600 dark:text-red-400">{error || 'Student not found.'}</p>
      </div>
    );
  }

  const isOnline = onlineUserIds.includes(student.id);

  return (
    <div>
      {/* Profile Card Header */}
      <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar name={student.full_name} src={student.avatar_url} size="xl" online={isOnline} />
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                {student.full_name}
              </h2>
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                {student.nickname && (
                  <>
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">@{student.nickname}</span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span>{student.section || 'Batch 27'}</span>
                {student.role === 'admin' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-violet-600 dark:text-violet-400 font-semibold">Batch Admin</span>
                  </>
                )}
                {student.tshirt_size && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Shirt className="h-3.5 w-3.5" />
                      Size {student.tshirt_size}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div>
            {isOwn ? (
              <button
                type="button"
                onClick={openEditModal}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>Edit Profile</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onMessageUser(student.id)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Message</span>
              </button>
            )}
          </div>
        </div>

        {student.bio && (
          <p className="mt-4 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {student.bio}
          </p>
        )}

        <div className="mt-4 flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <span>
            <strong className="font-mono tabular-nums text-zinc-900 dark:text-zinc-100">{posts.length}</strong>{' '}
            threads
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
              {student.memories_count ?? 0}
            </strong>{' '}
            memories contributed
          </span>
        </div>
      </div>

      {/* Personal Posts */}
      <div>
        <div className="px-6 py-3 border-b border-zinc-200 dark:border-zinc-800">
          <h3 className="font-display text-sm font-bold">Personal Threads</h3>
        </div>
        {posts.length === 0 ? (
          <p className="p-8 text-center text-xs text-zinc-500">No threads posted yet.</p>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              currentUser={currentUser}
              onlineUserIds={onlineUserIds}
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
          ))
        )}
      </div>

      {/* Edit Profile Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-lg font-bold">Edit Student Profile</h3>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="h-9 w-9 flex items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar name={fullName} src={avatarUrl} size="lg" />
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-medium hover:border-violet-500">
                  <Upload className="h-3.5 w-3.5 text-violet-500" />
                  <span>{uploadingAvatar ? 'Saving...' : 'Change Photo'}</span>
                  <input type="file" accept="image/*" onChange={handleAvatarUpload} className="sr-only" />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-500 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-500 mb-1">Nickname</label>
                  <input
                    type="text"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-500 mb-1">
                    Section <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-sm focus:border-violet-500 focus:outline-none"
                  >
                    <option value="" disabled>Select Section</option>
                    {BATCH_SECTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-500 mb-1">
                    T-Shirt Size <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={tshirtSize}
                    onChange={(e) => setTshirtSize(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-sm focus:border-violet-500 focus:outline-none"
                  >
                    <option value="" disabled>Select Size</option>
                    {TSHIRT_SIZES.map((sz) => (
                      <option key={sz} value={sz}>{sz}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-500 mb-1">Short Biography</label>
                <textarea
                  rows={3}
                  maxLength={240}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
                />
              </div>

              {editError && <p className="text-xs text-red-600 dark:text-red-400">{editError}</p>}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="rounded-xl px-4 py-2 text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingAvatar}
                  className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
