import {
  BadgeCheck,
  Bookmark,
  Camera,
  Download,
  Edit3,
  ExternalLink,
  Fingerprint,
  Flag,
  Lock,
  MessageSquare,
  Phone,
  ShieldAlert,
  ShieldCheck,
  ShieldOff,
  Trash2,
  Upload,
  UserCheck,
  UserMinus,
  UserPlus,
  Video,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BATCH_SECTIONS,
  HSC_BATCH_OPTIONS,
  formatFileSize,
  formatRelativeTime,
  isOfficialAcademicGroup,
  isValidDateOfBirth,
  isValidHscBatch,
  normalizeAcademicGroup,
  validateSafeAttachmentUrl,
} from '../lib/api';
import type { AppLanguage } from '../lib/i18n';
import {
  downloadCloudMedia,
  getFileTypeBadge,
  isInlinePreviewableFile,
  uploadCloudMedia,
} from '../lib/media';
import {
  canBlockPeer,
  canCallPeer,
  formatGenderLabel,
  getBlockRelation,
  getFriendRelation,
  isAdminAccount,
  isValidGender,
} from '../lib/social';
import {
  blockUser,
  fetchPostsByIds,
  fetchStudentProfile,
  removeBookmark,
  removeFriendship,
  respondToFriendRequest,
  saveProfileData,
  sendFriendRequest,
  subscribeToFeedPosts,
  unblockUser,
} from '../lib/store';
import {
  checkPlatformBiometricAvailable,
  getBiometricCredential,
  isWebAuthnSupported,
  registerBiometricCredential,
  removeBiometricCredential,
  verifyBiometricCredential,
  type StoredBiometricCredential,
} from '../lib/webauthn';
import type { BookmarkItem, CallType, Friendship, Post, User, UserBlock } from '../types';
import { AdminVerifiedBadge, isPermanentAdminAccount } from './AdminVerifiedBadge';
import { Avatar } from './Avatar';
import { LiveSelfieVerifyModal } from './LiveSelfieVerifyModal';
import { PostCard } from './PostCard';
import { ReportModal } from './ReportModal';

interface ProfileViewProps {
  profileUserId: string;
  currentUser: User;
  onlineUserIds: string[];
  bookmarks: BookmarkItem[];
  bookmarkedPostIds: Set<string>;
  appLang?: AppLanguage;
  friendships?: Friendship[];
  userBlocks?: UserBlock[];
  onStartCall?: (peer: User, callType: CallType) => void;
  onProfileUpdated: (user: User) => void;
  onViewProfile: (userId: string) => void;
  onMessageUser: (userId: string) => void;
  onBiometricChanged?: () => void;
  onLockNow?: () => void;
}

type ProfileFeedTab = 'posts' | 'bookmarks';
type BookmarkFilter = 'all' | 'post' | 'resource';

export function ProfileView({
  profileUserId,
  currentUser,
  onlineUserIds,
  bookmarks,
  bookmarkedPostIds,
  appLang = 'en',
  friendships = [],
  userBlocks = [],
  onStartCall,
  onProfileUpdated,
  onViewProfile,
  onMessageUser,
  onBiometricChanged,
  onLockNow,
}: ProfileViewProps) {
  const [student, setStudent] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [profileTab, setProfileTab] = useState<ProfileFeedTab>('posts');
  const [bookmarkFilter, setBookmarkFilter] = useState<BookmarkFilter>('all');
  const [savedPostsMap, setSavedPostsMap] = useState<Record<string, Post | null>>({});
  const [loadingSavedPosts, setLoadingSavedPosts] = useState(false);

  const bn = appLang === 'bn';
  const [bioCredential, setBioCredential] = useState<StoredBiometricCredential | null>(() =>
    getBiometricCredential(currentUser.id)
  );
  const [bioSupported, setBioSupported] = useState<boolean>(() => isWebAuthnSupported());
  const [bioBusy, setBioBusy] = useState(false);
  const [bioMessage, setBioMessage] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    setBioCredential(getBiometricCredential(currentUser.id));
    let active = true;
    void checkPlatformBiometricAvailable().then((avail) => {
      if (active) setBioSupported(isWebAuthnSupported() && avail);
    });
    return () => {
      active = false;
    };
  }, [currentUser.id]);

  const handleEnrollBiometric = async () => {
    setBioBusy(true);
    setBioMessage(null);
    try {
      const cred = await registerBiometricCredential(
        currentUser.id,
        currentUser.full_name,
        currentUser.email,
        appLang
      );
      setBioCredential(cred);
      onBiometricChanged?.();
      setBioMessage({
        kind: 'ok',
        text: bn
          ? 'ফিঙ্গারপ্রিন্ট / বায়োমেট্রিক লক সক্রিয় হয়েছে। প্রোফাইল ও মেসেজ সুরক্ষিত থাকবে।'
          : 'Biometric secondary lock enabled for your Profile and Messages.',
      });
    } catch (err) {
      setBioMessage({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Could not enable biometric lock.',
      });
    } finally {
      setBioBusy(false);
    }
  };

  const handleDisableBiometric = async () => {
    setBioBusy(true);
    setBioMessage(null);
    try {
      await verifyBiometricCredential(currentUser.id, appLang);
      removeBiometricCredential(currentUser.id);
      setBioCredential(null);
      onBiometricChanged?.();
      setBioMessage({
        kind: 'ok',
        text: bn ? 'বায়োমেট্রিক লক বন্ধ করা হয়েছে।' : 'Biometric lock disabled.',
      });
    } catch (err) {
      setBioMessage({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Biometric verification required to disable lock.',
      });
    } finally {
      setBioBusy(false);
    }
  };
  const [bookmarkError, setBookmarkError] = useState('');
  const [removingBookmarkId, setRemovingBookmarkId] = useState<string | null>(null);
  const [downloadingBookmarkId, setDownloadingBookmarkId] = useState<string | null>(null);

  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState('');
  const [nickname, setNickname] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [hscBatch, setHscBatch] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [section, setSection] = useState('');
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState('');
  const [socialBusy, setSocialBusy] = useState(false);
  const [socialNotice, setSocialNotice] = useState('');
  const [socialError, setSocialError] = useState('');
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [reportProfileOpen, setReportProfileOpen] = useState(false);

  const isOwn = profileUserId === currentUser.id;

  const viewerIsAdmin = isAdminAccount(currentUser);

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchStudentProfile(profileUserId, viewerIsAdmin);
      setStudent(res.student);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load profile.');
    } finally {
      setLoading(false);
    }
  }, [profileUserId, viewerIsAdmin]);

  useEffect(() => {
    if (!isOwn) {
      setProfileTab('posts');
    }
    loadProfile();
    const unsub = subscribeToFeedPosts(currentUser.id, profileUserId, setPosts);
    return () => unsub();
  }, [loadProfile, currentUser.id, profileUserId, isOwn]);

  const savedPostIdsKey = useMemo(
    () =>
      bookmarks
        .filter((b) => b.item_type === 'post')
        .map((b) => b.item_id)
        .join(','),
    [bookmarks]
  );

  useEffect(() => {
    if (!isOwn || profileTab !== 'bookmarks') return;
    const postIds = savedPostIdsKey ? savedPostIdsKey.split(',').filter(Boolean) : [];
    if (postIds.length === 0) {
      setSavedPostsMap({});
      setLoadingSavedPosts(false);
      return;
    }
    let active = true;
    setLoadingSavedPosts(true);
    setBookmarkError('');
    fetchPostsByIds(currentUser.id, postIds)
      .then((map) => {
        if (active) setSavedPostsMap(map);
      })
      .catch((err) => {
        if (active) {
          setBookmarkError(err instanceof Error ? err.message : 'Could not load saved posts.');
        }
      })
      .finally(() => {
        if (active) setLoadingSavedPosts(false);
      });
    return () => {
      active = false;
    };
  }, [isOwn, profileTab, savedPostIdsKey, currentUser.id]);

  const filteredBookmarks = useMemo(() => {
    if (bookmarkFilter === 'all') return bookmarks;
    return bookmarks.filter((b) => b.item_type === bookmarkFilter);
  }, [bookmarks, bookmarkFilter]);

  const handleRemoveBookmark = async (bookmarkId: string) => {
    if (removingBookmarkId === bookmarkId) return;
    setRemovingBookmarkId(bookmarkId);
    setBookmarkError('');
    try {
      await removeBookmark(currentUser.id, bookmarkId);
    } catch (err) {
      setBookmarkError(err instanceof Error ? err.message : 'Could not remove bookmark.');
    } finally {
      setRemovingBookmarkId(null);
    }
  };

  const handleDownloadBookmarkedResource = async (item: BookmarkItem) => {
    if (!item.url || downloadingBookmarkId === item.id) return;
    setDownloadingBookmarkId(item.id);
    setBookmarkError('');
    try {
      await downloadCloudMedia(item.url, item.attachment_name || item.title, item.attachment_name || undefined);
    } catch (err) {
      setBookmarkError(err instanceof Error ? err.message : 'Could not download file.');
    } finally {
      setDownloadingBookmarkId(null);
    }
  };

  const handlePostDeletedInView = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
    setSavedPostsMap((prev) => (id in prev ? { ...prev, [id]: null } : prev));
  };

  const handleLikeUpdatedInView = (id: string, liked: boolean, count: number) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, liked_by_me: liked, likes_count: count } : p)));
    setSavedPostsMap((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      return { ...prev, [id]: { ...existing, liked_by_me: liked, likes_count: count } };
    });
  };

  const handleShareUpdatedInView = (id: string, count: number) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, shares_count: count } : p)));
    setSavedPostsMap((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      return { ...prev, [id]: { ...existing, shares_count: count } };
    });
  };

  const handleCommentsCountUpdatedInView = (id: string, count: number) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, comments_count: count } : p)));
    setSavedPostsMap((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      return { ...prev, [id]: { ...existing, comments_count: count } };
    });
  };

  const openEditModal = () => {
    const src = isOwn ? currentUser : student;
    if (!src) return;
    setFullName(src.full_name);
    setNickname(src.nickname);
    setDateOfBirth(src.date_of_birth || '');
    setHscBatch(src.hsc_batch || '');
    setCollegeName(src.college_name || '');
    const norm = normalizeAcademicGroup(src.section);
    setSection(isOfficialAcademicGroup(norm) ? norm : '');
    setBio(src.bio);
    setAvatarUrl(src.avatar_url);
    setEditError('');
    setEditing(true);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    setEditError('');
    try {
      const res = await uploadCloudMedia(file, 'image');
      setAvatarUrl(res.url);
    } catch (err) {
      setEditError(err instanceof Error ? err.message : 'Avatar upload failed.');
    } finally {
      setUploadingAvatar(false);
      e.target.value = '';
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setEditError('Full name is required.');
      return;
    }
    if (!isValidDateOfBirth(dateOfBirth)) {
      setEditError('Please enter a valid Date of Birth.');
      return;
    }
    if (!isValidHscBatch(hscBatch)) {
      setEditError('Please select your HSC Batch.');
      return;
    }
    if (!collegeName.trim()) {
      setEditError('College name is required.');
      return;
    }
    if (!isOfficialAcademicGroup(section)) {
      setEditError('Please select your HSC academic group.');
      return;
    }
    setSaving(true);
    setEditError('');
    try {
      const updated = await saveProfileData(currentUser.id, {
        fullName,
        nickname,
        section,
        dateOfBirth,
        hscBatch,
        collegeName,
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
  const displayGroup = normalizeAcademicGroup(student.section) || 'HSC Student';
  const friendRel = getFriendRelation(currentUser.id, student.id, friendships);
  const blockRel = getBlockRelation(currentUser.id, student.id, userBlocks);
  const blockable = canBlockPeer(currentUser, student);
  const callGate = canCallPeer(currentUser, student, friendships, userBlocks);
  const targetIsAdmin = isAdminAccount(student);

  const handleFriendAction = async (
    action: 'send' | 'accept' | 'decline' | 'cancel' | 'unfriend'
  ) => {
    setSocialBusy(true);
    setSocialError('');
    setSocialNotice('');
    try {
      if (action === 'send') {
        await sendFriendRequest(currentUser, student);
        setSocialNotice(bn ? 'ফ্রেন্ড রিকোয়েস্ট পাঠানো হয়েছে।' : 'Friend request sent.');
      } else if (action === 'accept' && friendRel.friendship) {
        await respondToFriendRequest(friendRel.friendship.id, currentUser.id, 'accepted');
        setSocialNotice(bn ? 'ফ্রেন্ড রিকোয়েস্ট গ্রহণ করা হয়েছে। এখন কল করা যাবে।' : 'Friend request accepted! Voice & video calls unlocked.');
      } else if (action === 'decline' && friendRel.friendship) {
        await respondToFriendRequest(friendRel.friendship.id, currentUser.id, 'declined');
        setSocialNotice(bn ? 'রিকোয়েস্ট বাতিল করা হয়েছে।' : 'Friend request declined.');
      } else if ((action === 'cancel' || action === 'unfriend') && friendRel.friendship) {
        await removeFriendship(friendRel.friendship.id);
        setSocialNotice(
          action === 'cancel'
            ? bn ? 'ফ্রেন্ড রিকোয়েস্ট বাতিল করা হয়েছে।' : 'Friend request cancelled.'
            : bn ? 'ফ্রেন্ড তালিকা থেকে সরানো হয়েছে।' : 'Unfriended student.'
        );
      }
    } catch (err) {
      setSocialError(err instanceof Error ? err.message : 'Friend action failed.');
    } finally {
      setSocialBusy(false);
    }
  };

  const handleBlockToggle = async () => {
    if (!blockRel.blockedByMe && !blockable) return;
    setSocialBusy(true);
    setSocialError('');
    setSocialNotice('');
    try {
      if (blockRel.blockedByMe) {
        await unblockUser(currentUser.id, student.id);
        setSocialNotice(bn ? 'আনব্লক করা হয়েছে।' : 'Student unblocked.');
      } else {
        await blockUser(currentUser, student);
        setSocialNotice(bn ? 'ব্লক করা হয়েছে।' : 'Student blocked.');
      }
    } catch (err) {
      setSocialError(err instanceof Error ? err.message : 'Block update failed.');
    } finally {
      setSocialBusy(false);
    }
  };

  return (
    <div>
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
                <span>{displayGroup}</span>
                {student.hsc_batch && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-zinc-700 dark:text-zinc-200">{student.hsc_batch}</span>
                  </>
                )}
                {student.college_name && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-zinc-600 dark:text-zinc-300">{student.college_name}</span>
                  </>
                )}
                {viewerIsAdmin && student.date_of_birth && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400">
                      DOB (Admin Only): {student.date_of_birth}
                    </span>
                  </>
                )}
                {isValidGender(student.gender) && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        student.gender === 'male'
                          ? 'text-sky-600 dark:text-sky-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      <span>{formatGenderLabel(student.gender, bn)}</span>
                      {student.gender_verified_status === 'verified' && (
                        <span
                          title={bn ? 'অ্যাডমিন দ্বারা যাচাইকৃত' : 'Gender Verified by Admin'}
                          className="inline-flex items-center"
                        >
                          <BadgeCheck className="h-3.5 w-3.5 text-emerald-500" />
                        </span>
                      )}
                    </span>
                  </>
                )}
                {targetIsAdmin && (
                  <AdminVerifiedBadge
                    variant="full"
                    isPermanent={isPermanentAdminAccount(student)}
                    appLang={appLang}
                  />
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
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
              <>
                <button
                  type="button"
                  disabled={blockRel.anyBlocked}
                  onClick={() => onMessageUser(student.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-40 transition-colors"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>{bn ? 'মেসেজ' : 'Message'}</span>
                </button>

                {onStartCall && (
                  <>
                    <button
                      type="button"
                      disabled={!callGate.allowed}
                      title={callGate.allowed ? (bn ? 'ভয়েস কল করুন' : 'Start Voice Call') : callGate.reason}
                      onClick={() => onStartCall(student, 'audio')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 hover:text-emerald-600 disabled:opacity-40 transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>{bn ? 'কল' : 'Audio'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={!callGate.allowed}
                      title={callGate.allowed ? (bn ? 'ভিডিও কল করুন' : 'Start Video Call') : callGate.reason}
                      onClick={() => onStartCall(student, 'video')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-500 hover:text-violet-600 disabled:opacity-40 transition-colors"
                    >
                      <Video className="h-3.5 w-3.5" />
                      <span>{bn ? 'ভিডিও' : 'Video'}</span>
                    </button>
                  </>
                )}

                {!blockRel.anyBlocked && (
                  <>
                    {friendRel.status === 'none' || friendRel.status === 'declined' ? (
                      <button
                        type="button"
                        disabled={socialBusy}
                        onClick={() => void handleFriendAction('send')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-violet-300 dark:border-violet-700 bg-violet-50 dark:bg-violet-950/30 px-3 py-2 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/40 disabled:opacity-50"
                      >
                        <UserPlus className="h-3.5 w-3.5" />
                        <span>{bn ? 'ফ্রেন্ড রিকোয়েস্ট' : 'Add Friend'}</span>
                      </button>
                    ) : friendRel.status === 'pending_sent' ? (
                      <button
                        type="button"
                        disabled={socialBusy}
                        onClick={() => void handleFriendAction('cancel')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-red-400 hover:text-red-500 disabled:opacity-50"
                      >
                        <UserMinus className="h-3.5 w-3.5" />
                        <span>{bn ? 'রিকোয়েস্ট পাঠানো হয়েছে' : 'Cancel Request'}</span>
                      </button>
                    ) : friendRel.status === 'pending_received' ? (
                      <>
                        <button
                          type="button"
                          disabled={socialBusy}
                          onClick={() => void handleFriendAction('accept')}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                        >
                          <UserCheck className="h-3.5 w-3.5" />
                          <span>{bn ? 'গ্রহণ করুন' : 'Accept Friend'}</span>
                        </button>
                        <button
                          type="button"
                          disabled={socialBusy}
                          onClick={() => void handleFriendAction('decline')}
                          className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-500 hover:text-red-500 disabled:opacity-50"
                        >
                          {bn ? 'বাতিল' : 'Decline'}
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        disabled={socialBusy}
                        onClick={() => void handleFriendAction('unfriend')}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-red-400 hover:text-red-500 disabled:opacity-50"
                      >
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>{bn ? 'বন্ধু · রিমুভ' : 'Friends'}</span>
                      </button>
                    )}
                  </>
                )}

                {targetIsAdmin ? (
                  <span className="inline-flex items-center gap-1 rounded-xl border border-violet-300/60 dark:border-violet-800/70 bg-violet-50/70 dark:bg-violet-950/25 px-3 py-2 text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{bn ? 'অ্যাডমিন সুরক্ষিত' : 'Admin Protected'}</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={socialBusy}
                    onClick={() => void handleBlockToggle()}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors disabled:opacity-50 ${
                      blockRel.blockedByMe
                        ? 'border-amber-500/50 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-red-400 hover:text-red-600'
                    }`}
                  >
                    <ShieldOff className="h-3.5 w-3.5" />
                    <span>{blockRel.blockedByMe ? (bn ? 'আনব্লক' : 'Unblock') : bn ? 'ব্লক করুন' : 'Block'}</span>
                  </button>
                )}

                {!targetIsAdmin && student.gender === 'female' && (
                  <button
                    type="button"
                    onClick={() => setReportProfileOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300/70 dark:border-rose-800/70 bg-rose-50/70 dark:bg-rose-950/25 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-100/70"
                  >
                    <Flag className="h-3.5 w-3.5" />
                    <span>{bn ? 'ফেক আইডি রিপোর্ট' : 'Report Fake Gender'}</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {!isOwn && (!callGate.allowed || socialNotice || socialError) && (
          <div className="mt-3 space-y-1.5">
            {!callGate.allowed && onStartCall && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                <Lock className="h-3 w-3 shrink-0" />
                <span>{callGate.reason}</span>
              </p>
            )}
            {socialNotice && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400">{socialNotice}</p>
            )}
            {socialError && (
              <p className="text-xs text-red-600 dark:text-red-400">{socialError}</p>
            )}
          </div>
        )}

        {student.bio && (
          <p className="mt-4 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {student.bio}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <span>
            <strong className="font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
              {posts.length}
            </strong>{' '}
            {posts.length === 1 ? 'study post shared' : 'study posts shared'}
          </span>
          {isOwn && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                <strong className="font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                  {bookmarks.length}
                </strong>{' '}
                {bookmarks.length === 1 ? 'saved bookmark' : 'saved bookmarks'}
              </span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{isOnline ? 'Active now' : 'Offline'}</span>
        </div>

        {isOwn && (
          <div className="mt-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/45 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600/15 text-violet-600 dark:text-violet-400">
                  <Fingerprint className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50">
                    {bn
                      ? 'দ্বিতীয় স্তরের বায়োমেট্রিক সুরক্ষা (WebAuthn)'
                      : 'Secondary Biometric Lock (WebAuthn / Fingerprint)'}
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {bioCredential
                      ? bn
                        ? 'সক্রিয় — আপনার প্রোফাইল ও মেসেজ খুলতে ফিঙ্গারপ্রিন্ট / পাসকি যাচাই প্রয়োজন হবে।'
                        : 'Active — Fingerprint / Face ID verification is required to open Profile & Messages.'
                      : bioSupported
                        ? bn
                          ? 'প্রোফাইল এবং ব্যক্তিগত মেসেজের জন্য ঐচ্ছিক ডিভাইস ফিঙ্গারপ্রিন্ট লক চালু করুন।'
                          : 'Optional extra protection for your HSC profile and private messages using device biometrics.'
                        : bn
                          ? 'প্ল্যাটফর্ম ফিঙ্গারপ্রিন্ট বা পাসকি উপলব্ধ ব্রাউজার/ডিভাইসে ব্যবহারযোগ্য।'
                          : 'Works on devices & browsers with built-in Touch ID, Face ID, Windows Hello, or Android Fingerprint.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {bioCredential ? (
                  <>
                    {onLockNow && (
                      <button
                        type="button"
                        onClick={onLockNow}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                      >
                        <Lock className="h-3.5 w-3.5" />
                        <span>{bn ? 'এখনই লক করুন' : 'Lock Now'}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={bioBusy}
                      onClick={() => void handleDisableBiometric()}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-300 hover:bg-rose-500/20 disabled:opacity-60"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>{bioBusy ? '...' : bn ? 'লক বন্ধ করুন' : 'Disable Lock'}</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled={bioBusy}
                    onClick={() => void handleEnrollBiometric()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                  >
                    <Fingerprint className="h-3.5 w-3.5" />
                    <span>
                      {bioBusy
                        ? bn
                          ? 'সেটআপ হচ্ছে...'
                          : 'Enrolling...'
                        : bn
                          ? 'ফিঙ্গারপ্রিন্ট লক চালু করুন'
                          : 'Enable Fingerprint Lock'}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {bioMessage && (
              <p
                className={`text-xs font-medium ${
                  bioMessage.kind === 'ok'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {bioMessage.text}
              </p>
            )}
          </div>
        )}

        {isOwn && currentUser.role !== 'admin' && (
          <div
            className={`mt-4 rounded-2xl border p-4 space-y-2.5 ${
              currentUser.gender_verified_status === 'flagged'
                ? 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/25'
                : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/45'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    currentUser.gender_verified_status === 'verified'
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : currentUser.gender_verified_status === 'flagged'
                        ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                        : 'bg-sky-500/15 text-sky-600 dark:text-sky-400'
                  }`}
                >
                  {currentUser.gender_verified_status === 'flagged' ? (
                    <ShieldAlert className="h-4.5 w-4.5" />
                  ) : (
                    <Camera className="h-4.5 w-4.5" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50">
                      {bn ? 'জেন্ডার ও পরিচয় নিরাপত্তা যাচাই' : 'Gender & Identity Protection'}
                    </p>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                        currentUser.gender_verified_status === 'verified'
                          ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                          : currentUser.gender_verified_status === 'flagged'
                            ? 'bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300'
                            : currentUser.gender_verified_status === 'pending'
                              ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300'
                              : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                      }`}
                    >
                      {currentUser.gender_verified_status === 'verified'
                        ? bn
                          ? 'যাচাইকৃত'
                          : 'Verified'
                        : currentUser.gender_verified_status === 'flagged'
                          ? bn
                            ? 'যাচাই প্রয়োজন'
                            : 'Verification Required'
                          : currentUser.gender_verified_status === 'pending'
                            ? bn
                              ? 'রিভিউ হচ্ছে'
                              : 'Under Review'
                            : bn
                              ? 'ঐচ্ছিক যাচাই'
                              : 'Unverified'}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {currentUser.gender_verified_status === 'flagged'
                      ? currentUser.verification_note ||
                        (bn
                          ? 'নিরাপত্তা যাচাইয়ের জন্য আপনার জেন্ডার-ভিত্তিক গ্রুপ সাময়িকভাবে লক করা হয়েছে। খুলতে লাইভ ক্যামেরা সেলফি দিন।'
                          : 'Your gender-only group access was paused for safety review. Capture a live camera selfie for private Admin approval.')
                      : currentUser.gender_verified_status === 'pending'
                        ? bn
                          ? 'আপনার লাইভ সেলফি অ্যাডমিনের কাছে প্রাইভেট রিভিউতে রয়েছে।'
                          : 'Your live selfie was submitted and is waiting for private Admin review.'
                        : currentUser.gender_verified_status === 'verified'
                          ? bn
                            ? 'আপনার প্রোফাইল অ্যাডমিন দ্বারা নিরাপদ হিসেবে যাচাইকৃত।'
                            : 'Your profile has been privately verified by Platform Admins.'
                          : bn
                            ? 'ভুয়া আইডি প্রতিরোধে আপনি চাইলে লাইভ ক্যামেরা দিয়ে নিরাপদ ভেরিফিকেশন করতে পারেন।'
                            : 'Submit a private live-camera selfie anytime to earn a Verified badge and protect group spaces.'}
                  </p>
                </div>
              </div>

              {currentUser.gender_verified_status !== 'verified' && (
                <button
                  type="button"
                  onClick={() => setVerifyModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-3.5 py-1.5 text-xs font-semibold text-white shrink-0"
                >
                  <Camera className="h-3.5 w-3.5" />
                  <span>{bn ? 'লাইভ ক্যামেরা যাচাই' : 'Verify via Live Camera'}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div>
        <div className="px-6 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          {isOwn ? (
            <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-1 text-xs">
              <button
                type="button"
                onClick={() => setProfileTab('posts')}
                className={`rounded-lg px-3 py-1.5 font-semibold transition-colors ${
                  profileTab === 'posts'
                    ? 'bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
              >
                Student Posts ({posts.length})
              </button>
              <button
                type="button"
                onClick={() => setProfileTab('bookmarks')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold transition-colors ${
                  profileTab === 'bookmarks'
                    ? 'bg-white dark:bg-zinc-950 text-violet-600 dark:text-violet-400 shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>Saved Bookmarks ({bookmarks.length})</span>
              </button>
            </div>
          ) : (
            <h3 className="font-display text-sm font-bold">Student Posts</h3>
          )}

          {isOwn && profileTab === 'bookmarks' && (
            <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-1 text-xs">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'post', label: 'Study Posts' },
                  { id: 'resource', label: 'Resources & Docs' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBookmarkFilter(opt.id)}
                  className={`rounded-lg px-2.5 py-1 font-medium transition-colors whitespace-nowrap ${
                    bookmarkFilter === opt.id
                      ? 'bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm'
                      : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {(!isOwn || profileTab === 'posts') && (
          <>
            {posts.length === 0 ? (
              <p className="p-8 text-center text-xs text-zinc-500">No study posts shared yet.</p>
            ) : (
              posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUser={currentUser}
                  onlineUserIds={onlineUserIds}
                  bookmarked={bookmarkedPostIds.has(post.id)}
                  onViewProfile={onViewProfile}
                  onPostDeleted={handlePostDeletedInView}
                  onLikeUpdated={handleLikeUpdatedInView}
                  onShareUpdated={handleShareUpdatedInView}
                  onCommentsCountUpdated={handleCommentsCountUpdatedInView}
                />
              ))
            )}
          </>
        )}

        {isOwn && profileTab === 'bookmarks' && (
          <div>
            {bookmarkError && (
              <div className="mx-6 mt-4 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300">
                {bookmarkError}
              </div>
            )}

            {filteredBookmarks.length === 0 ? (
              <div className="p-10 text-center">
                <Bookmark className="h-6 w-6 text-zinc-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {bookmarkFilter === 'post'
                    ? 'No bookmarked study posts yet'
                    : bookmarkFilter === 'resource'
                      ? 'No bookmarked resources or documents yet'
                      : 'No saved bookmarks yet'}
                </p>
                <p className="text-xs text-zinc-500 mt-1 max-w-sm mx-auto">
                  Tap the bookmark icon on any Study Feed post or Resource Library item to keep it saved here.
                </p>
              </div>
            ) : (
              <div>
                {loadingSavedPosts && filteredBookmarks.some((b) => b.item_type === 'post') && (
                  <p className="px-6 py-3 text-xs text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
                    Loading saved study posts...
                  </p>
                )}

                {filteredBookmarks.map((item) => {
                  if (item.item_type === 'post') {
                    const livePost = savedPostsMap[item.item_id];
                    if (livePost) {
                      return (
                        <PostCard
                          key={item.id}
                          post={livePost}
                          currentUser={currentUser}
                          onlineUserIds={onlineUserIds}
                          bookmarked={true}
                          onViewProfile={onViewProfile}
                          onPostDeleted={handlePostDeletedInView}
                          onLikeUpdated={handleLikeUpdatedInView}
                          onShareUpdated={handleShareUpdatedInView}
                          onCommentsCountUpdated={handleCommentsCountUpdatedInView}
                        />
                      );
                    }

                    if (loadingSavedPosts && !(item.item_id in savedPostsMap)) {
                      return null;
                    }

                    return (
                      <article
                        key={item.id}
                        className="border-b border-zinc-200 dark:border-zinc-800/80 px-6 py-4 flex items-start justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                              {item.title}
                            </span>
                            {item.subtitle && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{item.subtitle}</span>
                              </>
                            )}
                            {item.created_at && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>Saved {formatRelativeTime(item.created_at)}</span>
                              </>
                            )}
                          </div>
                          <p className="mt-1.5 text-sm text-zinc-700 dark:text-zinc-300 line-clamp-3">
                            {item.snippet || 'Saved Study Feed post'}
                          </p>
                          <p className="mt-1 text-[11px] text-amber-600 dark:text-amber-400">
                            Original post is unavailable or was deleted.
                          </p>
                        </div>

                        <button
                          type="button"
                          disabled={removingBookmarkId === item.id}
                          onClick={() => void handleRemoveBookmark(item.id)}
                          aria-label={`Remove saved bookmark ${item.title}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-red-300 hover:text-red-600 dark:hover:text-red-400 disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{removingBookmarkId === item.id ? 'Removing...' : 'Remove'}</span>
                        </button>
                      </article>
                    );
                  }

                  const safeUrl = validateSafeAttachmentUrl(item.url);
                  const hasAttachment = Boolean(item.attachment_name);
                  const badge = hasAttachment
                    ? getFileTypeBadge(item.attachment_type, item.attachment_name)
                    : 'LINK';
                  const canOpen = Boolean(
                    safeUrl && (!hasAttachment || isInlinePreviewableFile(item.attachment_type, item.attachment_name))
                  );

                  return (
                    <article
                      key={item.id}
                      className="border-b border-zinc-200 dark:border-zinc-800/80 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 font-mono text-[10px] font-bold text-violet-600 dark:text-violet-400">
                          {badge}
                        </span>
                        <div className="min-w-0">
                          <h4 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 truncate">
                            {item.title}
                          </h4>
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                            {item.subtitle && <span>{item.subtitle}</span>}
                            {hasAttachment && item.attachment_size > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums">
                                  {formatFileSize(item.attachment_size)}
                                </span>
                              </>
                            )}
                            {item.created_at && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>Saved {formatRelativeTime(item.created_at)}</span>
                              </>
                            )}
                          </div>
                          {item.snippet && (
                            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2">
                              {item.snippet}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {canOpen && safeUrl && (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Open</span>
                          </a>
                        )}
                        {hasAttachment && safeUrl && (
                          <button
                            type="button"
                            disabled={downloadingBookmarkId === item.id}
                            onClick={() => void handleDownloadBookmarkedResource(item)}
                            className="inline-flex items-center gap-1 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>{downloadingBookmarkId === item.id ? 'Saving...' : 'Download'}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={removingBookmarkId === item.id}
                          onClick={() => void handleRemoveBookmark(item.id)}
                          aria-label={`Remove ${item.title} from bookmarks`}
                          className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-500 hover:border-red-300 hover:text-red-600 dark:hover:text-red-400 disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{removingBookmarkId === item.id ? 'Removing...' : 'Remove'}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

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
                    Date of Birth (Private · Admin-only) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={dateOfBirth}
                    max={new Date().toISOString().split('T')[0]}
                    min="1990-01-01"
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-500 mb-1">
                    HSC Batch <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={hscBatch}
                    onChange={(e) => setHscBatch(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-sm focus:border-violet-500 focus:outline-none"
                  >
                    <option value="" disabled>
                      Select HSC Batch
                    </option>
                    {HSC_BATCH_OPTIONS.map((batch) => (
                      <option key={batch} value={batch}>
                        {batch}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-500 mb-1">
                  College Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={140}
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  placeholder="Enter your college name"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-500 mb-1">
                  HSC Academic Group <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={section}
                  onChange={(e) => setSection(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-sm focus:border-violet-500 focus:outline-none"
                >
                  <option value="" disabled>
                    Select Academic Group
                  </option>
                  {BATCH_SECTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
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

      {verifyModalOpen && (
        <LiveSelfieVerifyModal
          currentUser={currentUser}
          appLang={appLang}
          onClose={() => setVerifyModalOpen(false)}
          onVerified={(updated) => {
            onProfileUpdated(updated);
            setStudent(updated);
          }}
        />
      )}

      {reportProfileOpen && (
        <ReportModal
          currentUser={currentUser}
          targetType="profile"
          targetId={student.id}
          targetPreview={`${student.full_name} (${formatGenderLabel(student.gender, false)})`}
          initialReason="Suspected fake gender or impersonation in Girls/Boys group"
          onClose={() => setReportProfileOpen(false)}
          onSubmitted={() => {
            setSocialNotice(
              bn
                ? 'সন্দেহজনক প্রোফাইল অ্যাডমিনের কাছে রিপোর্ট করা হয়েছে।'
                : 'Profile reported privately to Platform Admins for identity verification.'
            );
          }}
        />
      )}
    </div>
  );
}
