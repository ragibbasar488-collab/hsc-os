import {
  ArrowLeft,
  Camera,
  Check,
  CheckCheck,
  Download,
  ExternalLink,
  FileText,
  Flag,
  Headphones,
  ImagePlus,
  Lock,
  Paperclip,
  Phone,
  RotateCcw,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  ShieldOff,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  Video,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  formatClockTime,
  formatFileSize,
  formatRelativeTime,
  sanitizeFilename,
  validateSafeAttachmentUrl,
} from '../lib/api';
import type { AppLanguage } from '../lib/i18n';
import {
  MAX_STUDENT_FILE_BYTES,
  downloadCloudMedia,
  getFileTypeBadge,
  isInlinePreviewableFile,
  uploadCloudMedia,
  uploadStudentFile,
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
  deleteBatchMessage,
  deleteDmMessage,
  deleteGenderGroupMessage,
  ensureDmThread,
  getDmThreadId,
  logAdminGenderRoomAccess,
  logCrossGenderAccessAttempt,
  markDmThreadRead,
  removeFriendship,
  respondToFriendRequest,
  sendBatchMessage,
  sendDmMessage,
  sendFriendRequest,
  sendGenderGroupMessage,
  subscribeToApprovedStudents,
  subscribeToBatchMessages,
  subscribeToDmMessages,
  subscribeToDmThreads,
  subscribeToGenderGroupMessages,
  unblockUser,
  verifyGenderGroupAccess,
} from '../lib/store';
import type {
  CallType,
  ChatAttachment,
  ChatMessage,
  ChatRoomKind,
  ConversationPeer,
  Friendship,
  User,
  UserBlock,
} from '../types';
import { AdminVerifiedBadge } from './AdminVerifiedBadge';
import { AudioPlayer } from './AudioPlayer';
import { Avatar } from './Avatar';
import { CloudImg } from './CloudMedia';
import { FilePreviewModal } from './FilePreviewModal';
import { LinkifiedText } from './LinkifiedText';
import { LiveSelfieVerifyModal } from './LiveSelfieVerifyModal';
import { PhotoPreviewModal } from './PhotoPreviewModal';
import { ReportModal } from './ReportModal';
import { VirtualStudyRoomView } from './VirtualStudyRoomView';
import { VoiceRecorder } from './VoiceRecorder';

interface MessagingViewProps {
  currentUser: User;
  onlineUserIds: string[];
  initialPeerId?: string | null;
  appLang?: AppLanguage;
  friendships?: Friendship[];
  userBlocks?: UserBlock[];
  onViewProfile: (userId: string) => void;
  onStartCall?: (peer: User, callType: CallType) => void;
  onProfileUpdated?: (user: User) => void;
}

export function MessagingView({
  currentUser,
  onlineUserIds,
  initialPeerId = null,
  appLang = 'en',
  friendships = [],
  userBlocks = [],
  onViewProfile,
  onStartCall,
  onProfileUpdated,
}: MessagingViewProps) {
  const isBn = appLang === 'bn';
  const isAdmin = isAdminAccount(currentUser);
  const canSeeMaleGroup = isAdmin || currentUser.gender === 'male';
  const canSeeFemaleGroup = isAdmin || currentUser.gender === 'female';
  const isGenderFlagged = !isAdmin && currentUser.gender_verified_status === 'flagged';

  const [activeRoom, setActiveRoom] = useState<ChatRoomKind | 'study_room'>(
    initialPeerId ? 'dm' : 'batch'
  );
  const [activePeerId, setActivePeerId] = useState<string | null>(initialPeerId);
  const [mobileShowThread, setMobileShowThread] = useState(Boolean(initialPeerId));

  const [students, setStudents] = useState<User[]>([]);
  const [threadsByPeer, setThreadsByPeer] = useState<
    Record<string, { unread_count: number; last_message: ConversationPeer['last_message'] }>
  >({});
  const [batchMessages, setBatchMessages] = useState<ChatMessage[]>([]);
  const [maleMessages, setMaleMessages] = useState<ChatMessage[]>([]);
  const [femaleMessages, setFemaleMessages] = useState<ChatMessage[]>([]);
  const [dmMessages, setDmMessages] = useState<ChatMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const [loadingConvos, setLoadingConvos] = useState(true);
  const [loadingMsgs, setLoadingMsgs] = useState(true);

  const [text, setText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [voiceUrl, setVoiceUrl] = useState('');
  const [voiceDuration, setVoiceDuration] = useState(0);
  const [attachment, setAttachment] = useState<ChatAttachment | null>(null);
  const [failedFile, setFailedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [sending, setSending] = useState(false);
  const [socialBusy, setSocialBusy] = useState(false);
  const [error, setError] = useState('');

  const [previewPhoto, setPreviewPhoto] = useState<{
    src: string;
    senderName: string;
    senderAvatar: string;
    createdAt: string;
    caption: string;
    id: string;
  } | null>(null);
  const [previewAttachment, setPreviewAttachment] = useState<{
    url: string;
    name: string;
    mimeType: string;
    size: number;
  } | null>(null);
  const [reportTarget, setReportTarget] = useState<{
    id: string;
    preview: string;
    targetType?: 'message' | 'profile';
    initialReason?: string;
  } | null>(null);
  const [reportNote, setReportNote] = useState('');
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const threadsByPeerRef = useRef(threadsByPeer);
  threadsByPeerRef.current = threadsByPeer;
  const loggedAdminRoomAccessRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (initialPeerId) {
      setActiveRoom('dm');
      setActivePeerId(initialPeerId);
      setMobileShowThread(true);
    }
  }, [initialPeerId]);

  const loggedCrossGenderAttemptRef = useRef<Set<string>>(new Set());

  const openProtectedGenderRoom = (room: 'male_group' | 'female_group') => {
    const check = verifyGenderGroupAccess(currentUser, room);
    if (!check.allowed) {
      setError(check.reason);
      setActiveRoom('batch');
      if (!loggedCrossGenderAttemptRef.current.has(room)) {
        loggedCrossGenderAttemptRef.current.add(room);
        void logCrossGenderAccessAttempt(currentUser, room, 'MessagingView.roomSwitch');
      }
      return;
    }
    setError('');
    setActiveRoom(room);
    setActivePeerId(null);
    setMobileShowThread(true);
    setLoadingMsgs(false);
    if (
      isAdmin &&
      ((room === 'male_group' && currentUser.gender !== 'male') ||
        (room === 'female_group' && currentUser.gender !== 'female')) &&
      !loggedAdminRoomAccessRef.current.has(room)
    ) {
      loggedAdminRoomAccessRef.current.add(room);
      void logAdminGenderRoomAccess(currentUser, room);
    }
  };

  useEffect(() => {
    if (activeRoom === 'male_group' || activeRoom === 'female_group') {
      const check = verifyGenderGroupAccess(currentUser, activeRoom);
      if (!check.allowed) {
        setError(check.reason);
        setActiveRoom('batch');
        if (!loggedCrossGenderAttemptRef.current.has(activeRoom)) {
          loggedCrossGenderAttemptRef.current.add(activeRoom);
          void logCrossGenderAccessAttempt(currentUser, activeRoom, 'MessagingView.stateGuard');
        }
      }
    }
  }, [activeRoom, currentUser]);

  useEffect(() => {
    const unsubStudents = subscribeToApprovedStudents((list) => {
      setStudents(list.filter((s) => s.id !== currentUser.id));
      setLoadingConvos(false);
    });
    const unsubThreads = subscribeToDmThreads(currentUser.id, (map) => {
      setThreadsByPeer(map);
    });
    return () => {
      unsubStudents();
      unsubThreads();
    };
  }, [currentUser.id]);

  useEffect(() => {
    const unsub = subscribeToBatchMessages(
      (msgs) => {
        setBatchMessages(msgs);
        if (activeRoom === 'batch') setLoadingMsgs(false);
      },
      (err) => {
        setError(err.message);
        setLoadingMsgs(false);
      }
    );
    return () => unsub();
  }, [activeRoom]);

  useEffect(() => {
    if (!canSeeMaleGroup || isGenderFlagged) {
      setMaleMessages([]);
      return;
    }
    const unsub = subscribeToGenderGroupMessages(
      'male_group',
      (msgs) => {
        setMaleMessages(msgs);
        if (activeRoom === 'male_group') setLoadingMsgs(false);
      },
      (err) => {
        if (activeRoom === 'male_group') setError(err.message);
        setLoadingMsgs(false);
      }
    );
    return () => unsub();
  }, [canSeeMaleGroup, isGenderFlagged, activeRoom]);

  useEffect(() => {
    if (!canSeeFemaleGroup || isGenderFlagged) {
      setFemaleMessages([]);
      return;
    }
    const unsub = subscribeToGenderGroupMessages(
      'female_group',
      (msgs) => {
        setFemaleMessages(msgs);
        if (activeRoom === 'female_group') setLoadingMsgs(false);
      },
      (err) => {
        if (activeRoom === 'female_group') setError(err.message);
        setLoadingMsgs(false);
      }
    );
    return () => unsub();
  }, [canSeeFemaleGroup, isGenderFlagged, activeRoom]);

  const studentById = useMemo(() => {
    const map = new Map<string, User>();
    students.forEach((s) => map.set(s.id, s));
    return map;
  }, [students]);

  const activePeerUser = activePeerId ? studentById.get(activePeerId) || null : null;
  const activeBlockRel = activePeerId
    ? getBlockRelation(currentUser.id, activePeerId, userBlocks)
    : null;

  useEffect(() => {
    if (activeRoom !== 'dm' || !activePeerId) return;
    if (activeBlockRel?.anyBlocked) {
      setDmMessages([]);
      setLoadingMsgs(false);
      return;
    }
    let active = true;
    let unsub: (() => void) | null = null;
    setLoadingMsgs(true);
    setError('');

    const threadId = getDmThreadId(currentUser.id, activePeerId);
    ensureDmThread(currentUser.id, activePeerId)
      .then(() => {
        if (!active) return;
        unsub = subscribeToDmMessages(
          threadId,
          (msgs) => {
            setDmMessages(msgs);
            setLoadingMsgs(false);
            const unreadIncomingIds = msgs
              .filter((m) => m.sender_id === activePeerId && !m.read_at)
              .map((m) => m.id);
            if (
              unreadIncomingIds.length > 0 ||
              (threadsByPeerRef.current[activePeerId]?.unread_count || 0) > 0
            ) {
              markDmThreadRead(threadId, currentUser.id, unreadIncomingIds);
            }
          },
          (err) => {
            setError(err.message);
            setLoadingMsgs(false);
          }
        );
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Could not open private chat.');
          setLoadingMsgs(false);
        }
      });

    return () => {
      active = false;
      unsub?.();
    };
  }, [activeRoom, activePeerId, currentUser.id, activeBlockRel?.anyBlocked]);

  const messages =
    activeRoom === 'batch'
      ? batchMessages
      : activeRoom === 'male_group'
        ? maleMessages
        : activeRoom === 'female_group'
          ? femaleMessages
          : dmMessages;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, activeRoom, activePeerId]);

  const peers: ConversationPeer[] = useMemo(() => {
    return students
      .map((s) => {
        const meta = threadsByPeer[s.id];
        return {
          id: s.id,
          full_name: s.full_name,
          nickname: s.nickname,
          section: s.section,
          gender: s.gender,
          avatar_url: s.avatar_url,
          role: s.role,
          last_seen_at: s.last_seen_at,
          is_online: onlineUserIds.includes(s.id),
          unread_count: meta?.unread_count || 0,
          last_message: meta?.last_message || null,
        };
      })
      .sort((a, b) => {
        const at = a.last_message?.created_at || '';
        const bt = b.last_message?.created_at || '';
        if (at !== bt) return bt.localeCompare(at);
        return a.full_name.localeCompare(b.full_name);
      });
  }, [students, threadsByPeer, onlineUserIds]);

  const incomingRequests = useMemo(
    () =>
      friendships
        .filter((f) => f.status === 'pending' && f.recipient_id === currentUser.id)
        .map((f) => ({
          friendship: f,
          sender: studentById.get(f.requester_id) || null,
        }))
        .filter((item): item is { friendship: Friendship; sender: User } => Boolean(item.sender)),
    [friendships, currentUser.id, studentById]
  );

  const batchLastMsg = batchMessages.length > 0 ? batchMessages[batchMessages.length - 1] : null;
  const maleLastMsg = maleMessages.length > 0 ? maleMessages[maleMessages.length - 1] : null;
  const femaleLastMsg = femaleMessages.length > 0 ? femaleMessages[femaleMessages.length - 1] : null;
  const activePeer = peers.find((p) => p.id === activePeerId) || null;
  const activeFriendRel = activePeerId
    ? getFriendRelation(currentUser.id, activePeerId, friendships)
    : null;
  const activeCallGate =
    activePeerUser !== null
      ? canCallPeer(currentUser, activePeerUser, friendships, userBlocks)
      : { allowed: false, reason: '' };

  const filteredPeers = peers.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.full_name.toLowerCase().includes(q) ||
      p.nickname.toLowerCase().includes(q) ||
      p.section.toLowerCase().includes(q)
    );
  });

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const res = await uploadCloudMedia(file, 'image');
      setImageUrl(res.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const startStudentFileUpload = async (file: File) => {
    setUploading(true);
    setFailedFile(null);
    setError('');
    try {
      const uploadScope =
        activeRoom === 'dm'
          ? 'dm'
          : activeRoom === 'male_group'
            ? 'male_group'
            : activeRoom === 'female_group'
              ? 'female_group'
              : 'batch';
      const uploaded = await uploadStudentFile(file, {
        scope: uploadScope,
        threadId:
          activeRoom === 'dm' && activePeerId
            ? getDmThreadId(currentUser.id, activePeerId)
            : undefined,
      });
      setAttachment(uploaded);
    } catch (err) {
      setFailedFile(file);
      setError(err instanceof Error ? err.message : 'File upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > MAX_STUDENT_FILE_BYTES) {
      const mb = (file.size / (1024 * 1024)).toFixed(1);
      setFailedFile(null);
      setError(
        isBn
          ? `ফাইলটির আকার ${mb} MB — গ্রুপ ও ব্যক্তিগত চ্যাটে সর্বোচ্চ ১৫ MB (15 MB) পর্যন্ত PDF বা ডকুমেন্ট পাঠানো যাবে।`
          : `Selected file is ${mb} MB — maximum allowed attachment size in Group & DM chat is 15 MB.`
      );
      return;
    }
    await startStudentFileUpload(file);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() && !imageUrl && !voiceUrl && !attachment) return;
    setSending(true);
    setError('');
    try {
      const msgPayload = {
        content: text.trim(),
        imageUrl,
        voiceUrl,
        voiceDuration,
        attachment,
      };
      if (activeRoom === 'batch') {
        await sendBatchMessage(currentUser, msgPayload);
      } else if (activeRoom === 'male_group') {
        await sendGenderGroupMessage(currentUser, 'male_group', msgPayload);
      } else if (activeRoom === 'female_group') {
        await sendGenderGroupMessage(currentUser, 'female_group', msgPayload);
      } else if (activePeerId) {
        if (activeBlockRel?.anyBlocked) {
          throw new Error('Messaging is blocked between you and this user.');
        }
        await sendDmMessage(currentUser, activePeerId, msgPayload);
      }
      setText('');
      setImageUrl('');
      setVoiceUrl('');
      setVoiceDuration(0);
      setAttachment(null);
      setFailedFile(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message.');
    } finally {
      setSending(false);
    }
  };

  const handleDeleteMessage = async (messageId: string) => {
    try {
      if (activeRoom === 'batch') {
        await deleteBatchMessage(messageId);
      } else if (activeRoom === 'male_group') {
        await deleteGenderGroupMessage('male_group', messageId);
      } else if (activeRoom === 'female_group') {
        await deleteGenderGroupMessage('female_group', messageId);
      } else if (activePeerId) {
        await deleteDmMessage(getDmThreadId(currentUser.id, activePeerId), messageId);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete message.');
    }
  };

  const handleDownloadAttachment = async (url: string, name: string) => {
    try {
      await downloadCloudMedia(url, 'hsc-study-file', name);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not download attachment.');
    }
  };

  const handleRespondFriend = async (
    friendshipId: string,
    decision: 'accepted' | 'declined'
  ) => {
    setSocialBusy(true);
    setError('');
    try {
      await respondToFriendRequest(friendshipId, currentUser.id, decision);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update friend request.');
    } finally {
      setSocialBusy(false);
    }
  };

  const handleActivePeerFriendAction = async (
    action: 'send' | 'accept' | 'decline' | 'cancel' | 'unfriend'
  ) => {
    if (!activePeerUser) return;
    setSocialBusy(true);
    setError('');
    try {
      if (action === 'send') {
        await sendFriendRequest(currentUser, activePeerUser);
      } else if (action === 'accept' && activeFriendRel?.friendship) {
        await respondToFriendRequest(activeFriendRel.friendship.id, currentUser.id, 'accepted');
      } else if (action === 'decline' && activeFriendRel?.friendship) {
        await respondToFriendRequest(activeFriendRel.friendship.id, currentUser.id, 'declined');
      } else if ((action === 'cancel' || action === 'unfriend') && activeFriendRel?.friendship) {
        await removeFriendship(activeFriendRel.friendship.id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Friend action failed.');
    } finally {
      setSocialBusy(false);
    }
  };

  const handleToggleBlockActivePeer = async () => {
    if (!activePeerUser) return;
    setSocialBusy(true);
    setError('');
    try {
      if (activeBlockRel?.blockedByMe) {
        await unblockUser(currentUser.id, activePeerUser.id);
      } else if (canBlockPeer(currentUser, activePeerUser)) {
        await blockUser(currentUser, activePeerUser);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update block status.');
    } finally {
      setSocialBusy(false);
    }
  };

  const formatLastSummary = (
    msg: {
      content?: string;
      voice_url?: string;
      attachment_name?: string;
      image_url?: string;
    } | null
  ): string => {
    if (!msg) return '';
    if (msg.content) return msg.content;
    if (msg.attachment_name) return `File: ${msg.attachment_name}`;
    if (msg.voice_url) return 'Voice message';
    if (msg.image_url) return 'Photo';
    return 'Message';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 h-[calc(100vh-8.5rem)] md:h-[calc(100vh-4rem)] border-t md:border-t-0 border-zinc-200 dark:border-zinc-800">
      <aside
        className={`md:col-span-5 lg:col-span-4 border-r border-zinc-200 dark:border-zinc-800 flex flex-col min-h-0 ${
          mobileShowThread ? 'hidden md:flex' : 'flex'
        }`}
      >
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold">Messages</h2>
            <span className="font-mono text-xs tabular-nums text-zinc-500">
              {onlineUserIds.length} online
            </span>
          </div>
          <div className="relative">
            <Search className="h-4 w-4 text-zinc-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search HSC students..."
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-9 pr-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-900">
          {incomingRequests.length > 0 && (
            <div className="bg-emerald-50/60 dark:bg-emerald-950/20 p-3 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                <UserPlus className="h-3.5 w-3.5" />
                <span>
                  {isBn
                    ? `ফ্রেন্ড রিকোয়েস্ট (${incomingRequests.length})`
                    : `Friend Requests (${incomingRequests.length})`}
                </span>
              </p>
              <div className="space-y-2">
                {incomingRequests.map(({ friendship, sender }) => (
                  <div
                    key={friendship.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-zinc-950 p-2"
                  >
                    <button
                      type="button"
                      onClick={() => onViewProfile(sender.id)}
                      className="flex items-center gap-2 min-w-0 text-left"
                    >
                      <Avatar name={sender.full_name} src={sender.avatar_url} size="xs" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">{sender.full_name}</p>
                        <p className="text-[10px] text-zinc-500 truncate">
                          {isBn ? 'কলের অনুমতি চায়' : 'Wants to connect for calls'}
                        </p>
                      </div>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={socialBusy}
                        onClick={() => void handleRespondFriend(friendship.id, 'accepted')}
                        className="rounded-lg bg-emerald-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                      >
                        {isBn ? 'গ্রহণ' : 'Accept'}
                      </button>
                      <button
                        type="button"
                        disabled={socialBusy}
                        onClick={() => void handleRespondFriend(friendship.id, 'declined')}
                        className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px] text-zinc-500 hover:text-red-500 disabled:opacity-50"
                      >
                        {isBn ? 'না' : 'Decline'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setActiveRoom('batch');
              setActivePeerId(null);
              setMobileShowThread(true);
              setLoadingMsgs(false);
            }}
            className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors ${
              activeRoom === 'batch'
                ? 'bg-violet-50/70 dark:bg-violet-950/30'
                : 'hover:bg-zinc-50 dark:hover:bg-zinc-900/50'
            }`}
          >
            <div className="h-10 w-10 rounded-full bg-violet-600 text-white flex items-center justify-center shrink-0">
              <Users className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                  HSC Study Community
                </span>
                {batchLastMsg && (
                  <span className="text-[11px] text-zinc-400 tabular-nums shrink-0">
                    {formatRelativeTime(batchLastMsg.created_at)}
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                {batchLastMsg
                  ? `${batchLastMsg.sender_name}: ${formatLastSummary(batchLastMsg)}`
                  : 'All-Bangladesh study group chat'}
              </p>
            </div>
          </button>

          {canSeeMaleGroup && (
            <button
              type="button"
              onClick={() => openProtectedGenderRoom('male_group')}
              className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors ${
                activeRoom === 'male_group'
                  ? 'bg-sky-50/80 dark:bg-sky-950/35'
                  : 'hover:bg-zinc-50 dark:hover:bg-zinc-900/50'
              }`}
            >
              <div className="h-10 w-10 rounded-full bg-sky-600 text-white flex items-center justify-center shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                    {isBn ? 'বয়েজ স্টাডি গ্রুপ' : 'Male-Only Group'}
                  </span>
                  <span className="rounded-md bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-bold text-sky-700 dark:text-sky-300 shrink-0">
                    {isAdmin && currentUser.gender !== 'male' ? 'Admin View' : 'Male Only'}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                  {maleLastMsg
                    ? `${maleLastMsg.sender_name}: ${formatLastSummary(maleLastMsg)}`
                    : 'Private study room for male members'}
                </p>
              </div>
            </button>
          )}

          {canSeeFemaleGroup && (
            <button
              type="button"
              onClick={() => openProtectedGenderRoom('female_group')}
              className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors ${
                activeRoom === 'female_group'
                  ? 'bg-rose-50/80 dark:bg-rose-950/35'
                  : 'hover:bg-zinc-50 dark:hover:bg-zinc-900/50'
              }`}
            >
              <div className="h-10 w-10 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                    {isBn ? 'গার্লস স্টাডি গ্রুপ' : 'Female-Only Group'}
                  </span>
                  <span className="rounded-md bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-300 shrink-0">
                    {isAdmin && currentUser.gender !== 'female' ? 'Admin View' : 'Female Only'}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                  {femaleLastMsg
                    ? `${femaleLastMsg.sender_name}: ${formatLastSummary(femaleLastMsg)}`
                    : 'Private study room for female members'}
                </p>
              </div>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setActiveRoom('study_room');
              setActivePeerId(null);
              setMobileShowThread(true);
              setLoadingMsgs(false);
            }}
            className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors ${
              activeRoom === 'study_room'
                ? 'bg-indigo-50/80 dark:bg-indigo-950/35'
                : 'hover:bg-zinc-50 dark:hover:bg-zinc-900/50'
            }`}
          >
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center shrink-0">
              <Headphones className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                  {isBn ? 'ভার্চুয়াল স্টাডি রুম' : 'Virtual Study Rooms'}
                </span>
                <span className="rounded-md bg-violet-500/15 px-1.5 py-0.5 text-[10px] font-bold text-violet-700 dark:text-violet-300 shrink-0">
                  {isBn ? 'লাইভ' : 'Sync'}
                </span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                {isBn
                  ? 'সিঙ্কড মিউজিক প্লেয়ার বা নীরব পোমোডোরো কো-ওয়ার্কিং'
                  : 'Synced Lo-Fi player & silent co-working timer'}
              </p>
            </div>
          </button>

          {loadingConvos ? (
            <p className="p-4 text-xs text-zinc-500">Loading students...</p>
          ) : filteredPeers.length === 0 ? (
            <p className="p-4 text-xs text-zinc-500">No approved students found yet.</p>
          ) : (
            filteredPeers.map((peer) => {
              const isSelected = activeRoom === 'dm' && activePeerId === peer.id;
              const isOnline = onlineUserIds.includes(peer.id);
              const blk = getBlockRelation(currentUser.id, peer.id, userBlocks);
              const fRel = getFriendRelation(currentUser.id, peer.id, friendships);
              return (
                <button
                  key={peer.id}
                  type="button"
                  onClick={() => {
                    setActiveRoom('dm');
                    setActivePeerId(peer.id);
                    setMobileShowThread(true);
                  }}
                  className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors ${
                    isSelected
                      ? 'bg-violet-50/70 dark:bg-violet-950/30'
                      : 'hover:bg-zinc-50 dark:hover:bg-zinc-900/50'
                  }`}
                >
                  <Avatar name={peer.full_name} src={peer.avatar_url} size="md" online={isOnline} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 min-w-0">
                        <span className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                          {peer.full_name}
                        </span>
                        {peer.role === 'admin' && <AdminVerifiedBadge variant="compact" />}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {blk.anyBlocked ? (
                          <span className="text-[10px] font-semibold text-red-500">Blocked</span>
                        ) : fRel.status === 'accepted' ? (
                          <span title="Friends · Calls unlocked" className="inline-flex items-center">
                            <UserCheck className="h-3.5 w-3.5 text-emerald-500" />
                          </span>
                        ) : null}
                        {peer.unread_count > 0 && (
                          <span className="font-mono text-[11px] font-semibold text-violet-600 dark:text-violet-400 tabular-nums">
                            {peer.unread_count} new
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                      {peer.last_message
                        ? formatLastSummary(peer.last_message)
                        : `${peer.section || 'HSC Student'}${isValidGender(peer.gender) ? ` · ${formatGenderLabel(peer.gender)}` : ''} · Start DM`}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      <section
        className={`md:col-span-7 lg:col-span-8 flex flex-col min-h-0 ${
          mobileShowThread ? 'flex' : 'hidden md:flex'
        }`}
      >
        {activeRoom === 'study_room' ? (
          <VirtualStudyRoomView
            currentUser={currentUser}
            appLang={appLang}
            onMobileBack={() => setMobileShowThread(false)}
            onViewProfile={onViewProfile}
          />
        ) : (
          <>
        <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileShowThread(false)}
              aria-label="Back to conversations"
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            {activeRoom === 'batch' ? (
              <>
                <div className="h-9 w-9 rounded-full bg-violet-600 text-white flex items-center justify-center shrink-0">
                  <Users className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-bold truncate">HSC Study Community Chat</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                    All groups · Share notes, voice messages &amp; PDFs up to 15 MB
                  </p>
                </div>
              </>
            ) : activeRoom === 'male_group' ? (
              <>
                <div className="h-9 w-9 rounded-full bg-sky-600 text-white flex items-center justify-center shrink-0">
                  <Users className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-bold truncate">
                    {isBn ? 'বয়েজ স্টাডি গ্রুপ (Male Only)' : 'Male-Only Study Group'}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                    {isBn ? 'শুধুমাত্র পুরুষ শিক্ষার্থীদের জন্য' : 'Exclusive to Male members'}
                  </p>
                </div>
              </>
            ) : activeRoom === 'female_group' ? (
              <>
                <div className="h-9 w-9 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0">
                  <Users className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-bold truncate">
                    {isBn ? 'গার্লস স্টাডি গ্রুপ (Female Only)' : 'Female-Only Study Group'}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                    {isBn ? 'শুধুমাত্র নারী শিক্ষার্থীদের জন্য' : 'Exclusive to Female members'}
                  </p>
                </div>
              </>
            ) : activePeer && activePeerUser ? (
              <>
                <Avatar
                  name={activePeer.full_name}
                  src={activePeer.avatar_url}
                  size="sm"
                  online={onlineUserIds.includes(activePeer.id)}
                  onClick={() => onViewProfile(activePeer.id)}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onViewProfile(activePeer.id)}
                      className="font-display text-sm font-bold truncate hover:underline block text-left"
                    >
                      {activePeer.full_name}
                    </button>
                    {activePeer.role === 'admin' && (
                      <AdminVerifiedBadge variant="compact" appLang={appLang} />
                    )}
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                    {activePeer.section || 'HSC Student'}
                    {isValidGender(activePeer.gender) ? ` · ${formatGenderLabel(activePeer.gender)}` : ''}
                    {onlineUserIds.includes(activePeer.id) ? ' · Active now' : ' · Private DM'}
                  </p>
                </div>
              </>
            ) : null}
          </div>

          {activeRoom === 'dm' && activePeerUser && (
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {!activeBlockRel?.anyBlocked && activeFriendRel && (
                <>
                  {activeFriendRel.status === 'none' || activeFriendRel.status === 'declined' ? (
                    <button
                      type="button"
                      disabled={socialBusy}
                      onClick={() => void handleActivePeerFriendAction('send')}
                      className="inline-flex items-center gap-1 rounded-xl border border-violet-300 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/30 px-2.5 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-100 disabled:opacity-50"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                      <span>{isBn ? 'ফ্রেন্ড' : 'Add Friend'}</span>
                    </button>
                  ) : activeFriendRel.status === 'pending_sent' ? (
                    <button
                      type="button"
                      disabled={socialBusy}
                      onClick={() => void handleActivePeerFriendAction('cancel')}
                      className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs text-zinc-500 hover:text-red-500 disabled:opacity-50"
                    >
                      <span>{isBn ? 'রিকোয়েস্ট পাঠানো হয়েছে' : 'Requested'}</span>
                    </button>
                  ) : activeFriendRel.status === 'pending_received' ? (
                    <>
                      <button
                        type="button"
                        disabled={socialBusy}
                        onClick={() => void handleActivePeerFriendAction('accept')}
                        className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                      >
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>{isBn ? 'গ্রহণ' : 'Accept'}</span>
                      </button>
                      <button
                        type="button"
                        disabled={socialBusy}
                        onClick={() => void handleActivePeerFriendAction('decline')}
                        className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-2 py-1.5 text-xs text-zinc-500 hover:text-red-500 disabled:opacity-50"
                      >
                        {isBn ? 'না' : 'Decline'}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      disabled={socialBusy}
                      onClick={() => void handleActivePeerFriendAction('unfriend')}
                      title="Click to unfriend"
                      className="inline-flex items-center gap-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-red-400 hover:text-red-500 disabled:opacity-50"
                    >
                      <UserCheck className="h-3.5 w-3.5" />
                      <span>{isBn ? 'বন্ধু' : 'Friends'}</span>
                    </button>
                  )}
                </>
              )}

              {onStartCall && (
                <>
                  <button
                    type="button"
                    disabled={!activeCallGate.allowed}
                    title={activeCallGate.allowed ? 'Voice Call' : activeCallGate.reason}
                    onClick={() => onStartCall(activePeerUser, 'audio')}
                    className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 hover:text-emerald-600 disabled:opacity-40"
                  >
                    {!activeCallGate.allowed ? (
                      <Lock className="h-3.5 w-3.5" />
                    ) : (
                      <Phone className="h-3.5 w-3.5" />
                    )}
                    <span className="hidden sm:inline">{isBn ? 'কল' : 'Audio'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={!activeCallGate.allowed}
                    title={activeCallGate.allowed ? 'Video Call' : activeCallGate.reason}
                    onClick={() => onStartCall(activePeerUser, 'video')}
                    className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-500 hover:text-violet-600 disabled:opacity-40"
                  >
                    <Video className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{isBn ? 'ভিডিও' : 'Video'}</span>
                  </button>
                </>
              )}

              {isAdminAccount(activePeerUser) ? (
                <span
                  title="Platform Admins cannot be blocked"
                  className="inline-flex items-center gap-1 rounded-xl border border-violet-300/60 dark:border-violet-800/70 px-2.5 py-1.5 text-[11px] font-semibold text-violet-600 dark:text-violet-300"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Admin</span>
                </span>
              ) : (
                <button
                  type="button"
                  disabled={socialBusy}
                  onClick={() => void handleToggleBlockActivePeer()}
                  className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold disabled:opacity-50 ${
                    activeBlockRel?.blockedByMe
                      ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-red-400 hover:text-red-500'
                  }`}
                >
                  <ShieldOff className="h-3.5 w-3.5" />
                  <span>{activeBlockRel?.blockedByMe ? 'Unblock' : 'Block'}</span>
                </button>
              )}
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {activeRoom === 'dm' && activePeerUser && !activeCallGate.allowed && onStartCall && !activeBlockRel?.anyBlocked && (
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3.5 py-2 text-xs text-zinc-600 dark:text-zinc-400 flex items-center gap-2">
              <Lock className="h-3.5 w-3.5 text-violet-500 shrink-0" />
              <span>{activeCallGate.reason}</span>
            </div>
          )}

          {isGenderFlagged && (activeRoom === 'male_group' || activeRoom === 'female_group') ? (
            <div className="my-8 mx-auto max-w-md rounded-2xl border border-rose-300 dark:border-rose-800 bg-rose-50/80 dark:bg-rose-950/30 p-6 text-center space-y-3">
              <ShieldAlert className="h-8 w-8 text-rose-500 mx-auto" />
              <h4 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                {isBn ? 'নিরাপত্তা যাচাই প্রয়োজন' : 'Identity Verification Required'}
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {currentUser.verification_note ||
                  (isBn
                    ? 'এই গ্রুপের নিরাপত্তা রক্ষায় আপনার অ্যাকাউন্টে লাইভ ক্যামেরা যাচাই চাওয়া হয়েছে। পুনরায় প্রবেশ করতে নিচের বাটনে ক্লিক করে লাইভ সেলফি দিন।'
                    : 'Your gender-only group access is temporarily locked for identity review. Capture a live camera selfie to restore access after Admin confirmation.')}
              </p>
              <button
                type="button"
                onClick={() => setVerifyModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>{isBn ? 'লাইভ ক্যামেরা দিয়ে যাচাই করুন' : 'Verify Live via Camera'}</span>
              </button>
            </div>
          ) : loadingMsgs ? (
            <p className="text-xs text-zinc-500 text-center py-8">Loading messages...</p>
          ) : messages.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">No messages yet</p>
              <p className="text-xs text-zinc-500 mt-1">
                Send a message, photo, voice note, or PDF/document below.
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const mine = msg.sender_id === currentUser.id;
              const canDelete = mine || currentUser.role === 'admin';
              const safeAttUrl = validateSafeAttachmentUrl(msg.attachment_url);
              const displayFileName = sanitizeFilename(msg.attachment_name || 'Attached file');
              const canInlinePreview =
                Boolean(safeAttUrl) && isInlinePreviewableFile(msg.attachment_type, displayFileName);
              const badge = getFileTypeBadge(msg.attachment_type, displayFileName);

              return (
                <div key={msg.id} className={`flex gap-2.5 ${mine ? 'justify-end' : 'justify-start'}`}>
                  {!mine && (
                    <Avatar
                      name={msg.sender_name}
                      src={msg.sender_avatar}
                      size="xs"
                      onClick={() => onViewProfile(msg.sender_id)}
                    />
                  )}
                  <div className={`max-w-[78%] sm:max-w-[70%] space-y-1 ${mine ? 'items-end flex flex-col' : ''}`}>
                    {!mine && activeRoom !== 'dm' && (
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-500 px-1">
                        <button
                          type="button"
                          onClick={() => onViewProfile(msg.sender_id)}
                          className="font-semibold text-zinc-700 dark:text-zinc-300 hover:underline"
                        >
                          {msg.sender_name}
                        </button>
                        {msg.sender_role === 'admin' && <AdminVerifiedBadge variant="compact" />}
                        <span>·</span>
                        <span>{msg.sender_section}</span>
                      </div>
                    )}

                    <div
                      className={`group relative rounded-2xl px-3.5 py-2.5 text-sm ${
                        mine
                          ? 'bg-violet-600 text-white'
                          : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      {msg.image_url && (
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewPhoto({
                              src: msg.image_url,
                              senderName: msg.sender_name,
                              senderAvatar: msg.sender_avatar,
                              createdAt: msg.created_at,
                              caption: msg.content,
                              id: msg.id,
                            })
                          }
                          aria-label="Preview chat photo full screen"
                          className="block rounded-xl overflow-hidden mb-2 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                        >
                          <CloudImg
                            src={msg.image_url}
                            alt="Chat attachment"
                            className="rounded-xl max-h-60 object-cover"
                          />
                        </button>
                      )}
                      {msg.voice_url && (
                        <div className="mb-1.5 min-w-[220px]">
                          <AudioPlayer src={msg.voice_url} duration={msg.voice_duration} compact />
                        </div>
                      )}
                      {msg.content && (
                        <p className="whitespace-pre-wrap break-words">
                          <LinkifiedText text={msg.content} />
                        </p>
                      )}
                      {safeAttUrl && (
                        <div
                          className={`mt-2 rounded-xl border p-2.5 space-y-2 ${
                            mine
                              ? 'border-white/20 bg-white/10'
                              : 'border-zinc-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-950/60'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <FileText className="h-5 w-5 shrink-0" />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-semibold">{displayFileName}</p>
                              <p className="text-[10px] opacity-80">
                                {badge} · {formatFileSize(msg.attachment_size || 0)}
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {canInlinePreview && (
                              <button
                                type="button"
                                onClick={() =>
                                  setPreviewAttachment({
                                    url: safeAttUrl,
                                    name: displayFileName,
                                    mimeType: msg.attachment_type || '',
                                    size: msg.attachment_size || 0,
                                  })
                                }
                                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                                  mine
                                    ? 'bg-white/20 hover:bg-white/30 text-white'
                                    : 'bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                                }`}
                              >
                                <ExternalLink className="h-3 w-3" />
                                Preview
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDownloadAttachment(safeAttUrl, displayFileName)}
                              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                                mine
                                  ? 'bg-white text-violet-700 hover:bg-violet-50'
                                  : 'bg-violet-600 text-white hover:bg-violet-500'
                              }`}
                            >
                              <Download className="h-3 w-3" />
                              Download
                            </button>
                          </div>
                        </div>
                      )}

                      <div
                        className={`flex items-center gap-2 mt-1 text-[10px] ${
                          mine ? 'text-violet-200 justify-end' : 'text-zinc-400'
                        }`}
                      >
                        <span className="font-mono tabular-nums">{formatClockTime(msg.created_at)}</span>
                        {mine && activeRoom === 'dm' && (
                          <span className="inline-flex items-center gap-0.5" title={msg.read_at ? 'Read' : 'Sent'}>
                            {msg.read_at ? (
                              <>
                                <CheckCheck className="h-3 w-3" />
                                <span>Read</span>
                              </>
                            ) : (
                              <Check className="h-3 w-3" />
                            )}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 px-1">
                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => handleDeleteMessage(msg.id)}
                          aria-label="Delete message"
                          className="text-[11px] text-zinc-400 hover:text-red-500 inline-flex items-center gap-1"
                        >
                          <Trash2 className="h-3 w-3" />
                          Delete
                        </button>
                      )}
                      {!mine && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setReportTarget({
                                id: msg.id,
                                preview: msg.content || displayFileName || '[Media message]',
                                targetType: 'message',
                              })
                            }
                            aria-label="Report message"
                            className="text-[11px] text-zinc-400 hover:text-violet-500 inline-flex items-center gap-1"
                          >
                            <Flag className="h-3 w-3" />
                            Report
                          </button>
                          {activeRoom === 'female_group' && (
                            <button
                              type="button"
                              onClick={() =>
                                setReportTarget({
                                  id: msg.sender_id,
                                  preview: `${msg.sender_name} in Female-Only Group`,
                                  targetType: 'profile',
                                  initialReason: 'Suspected fake gender or impersonation in Girls/Boys group',
                                })
                              }
                              className="text-[11px] text-rose-500 hover:text-rose-600 inline-flex items-center gap-1 font-medium"
                            >
                              <ShieldAlert className="h-3 w-3" />
                              {isBn ? 'ফেক আইডি?' : 'Report Fake ID'}
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>

        {isGenderFlagged && (activeRoom === 'male_group' || activeRoom === 'female_group') ? (
          <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-rose-50/70 dark:bg-rose-950/20 flex items-center justify-between gap-3">
            <span className="text-xs text-rose-700 dark:text-rose-300 font-medium">
              {isBn
                ? 'মেসেজ পাঠাতে লাইভ ক্যামেরা যাচাই সম্পন্ন করুন।'
                : 'Complete live camera verification before messaging inside this room.'}
            </span>
            <button
              type="button"
              onClick={() => setVerifyModalOpen(true)}
              className="rounded-xl bg-violet-600 hover:bg-violet-500 px-3 py-1.5 text-xs font-semibold text-white shrink-0"
            >
              {isBn ? 'যাচাই করুন' : 'Verify Now'}
            </button>
          </div>
        ) : activeRoom === 'dm' && activeBlockRel?.anyBlocked ? (
          <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
              <ShieldOff className="h-4 w-4 text-red-500 shrink-0" />
              <span>
                {activeBlockRel.blockedByMe
                  ? 'You blocked this user. Unblock them to resume messaging.'
                  : 'You cannot send messages or calls to this user.'}
              </span>
            </div>
            {activeBlockRel.blockedByMe && (
              <button
                type="button"
                disabled={socialBusy}
                onClick={() => void handleToggleBlockActivePeer()}
                className="rounded-xl bg-amber-600 hover:bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white"
              >
                Unblock User
              </button>
            )}
          </div>
        ) : (
        <form onSubmit={handleSend} className="p-3 sm:p-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2.5">
          {reportNote && <p className="text-xs text-violet-600 dark:text-violet-400">{reportNote}</p>}
          {error && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 px-3 py-2 text-xs text-red-600 dark:text-red-400">
              <span>{error}</span>
              {failedFile && (
                <button
                  type="button"
                  onClick={() => void startStudentFileUpload(failedFile)}
                  className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-red-500"
                >
                  <RotateCcw className="h-3 w-3" />
                  Retry upload
                </button>
              )}
            </div>
          )}

          {uploading && (
            <div className="flex items-center gap-2 rounded-xl border border-violet-200 dark:border-violet-800/60 bg-violet-50/70 dark:bg-violet-950/30 px-3 py-2 text-xs text-violet-700 dark:text-violet-300">
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
              <span>{isBn ? 'ফাইল সংযুক্ত হচ্ছে...' : 'Attaching file...'}</span>
            </div>
          )}

          {imageUrl && (
            <div className="relative inline-block rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
              <CloudImg src={imageUrl} alt="Attachment preview" className="h-24 object-cover" />
              <button
                type="button"
                onClick={() => setImageUrl('')}
                className="absolute top-1 right-1 h-6 w-6 rounded-full bg-black/70 text-white flex items-center justify-center"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {attachment && (
            <div className="flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 p-2.5 text-xs">
              <FileText className="h-5 w-5 text-violet-500 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{attachment.name}</p>
                <p className="text-[11px] text-zinc-500">
                  {getFileTypeBadge(attachment.mimeType, attachment.name)} · {formatFileSize(attachment.size)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAttachment(null)}
                className="text-zinc-500 hover:text-red-500"
              >
                Remove
              </button>
            </div>
          )}

          {voiceUrl && (
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <AudioPlayer src={voiceUrl} duration={voiceDuration} compact />
              </div>
              <button
                type="button"
                onClick={() => {
                  setVoiceUrl('');
                  setVoiceDuration(0);
                }}
                className="text-xs text-zinc-500 hover:text-red-500 px-2"
              >
                Remove
              </button>
            </div>
          )}

          <div className="flex items-center gap-1.5 sm:gap-2">
            <label
              title={isBn ? 'ছবি আপলোড করুন' : 'Upload photo'}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-violet-500/50 hover:text-violet-600"
            >
              <ImagePlus className="h-4 w-4" />
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handlePhotoUpload}
                disabled={uploading}
                className="sr-only"
              />
            </label>

            <label
              className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/25 px-2.5 text-rose-700 dark:text-rose-300 hover:border-rose-400 text-[11px] font-semibold"
              title={isBn ? 'PDF পাঠান (সর্বোচ্চ ১৫ MB)' : 'Attach PDF (Max 15 MB)'}
            >
              <FileText className="h-3.5 w-3.5 shrink-0" />
              <span>PDF</span>
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileUpload}
                disabled={uploading}
                className="sr-only"
              />
            </label>

            <label
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-violet-500/50 hover:text-violet-600"
              title={
                isBn
                  ? 'PDF, DOC, PPT, XLS বা ছবি সংযুক্ত করুন (সর্বোচ্চ ১৫ MB)'
                  : 'Attach PDF, Office doc, TXT, or image (max 15 MB)'
              }
            >
              <Paperclip className="h-4 w-4" />
              <input
                type="file"
                accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.jpg,.jpeg,.png,.webp"
                onChange={handleFileUpload}
                disabled={uploading}
                className="sr-only"
              />
            </label>

            <VoiceRecorder
              compact
              onUploaded={({ url, duration }) => {
                setVoiceUrl(url);
                setVoiceDuration(duration);
              }}
              onError={(msg) => setError(msg)}
            />

            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={
                activeRoom === 'batch'
                  ? isBn
                    ? 'স্টাডি কমিউনিটিতে লিখুন (সর্বোচ্চ ১৫ MB PDF)...'
                    : 'Message the study community (PDF max 15 MB)...'
                  : activeRoom === 'male_group'
                    ? 'Message the Male-Only Group (PDF max 15 MB)...'
                    : activeRoom === 'female_group'
                      ? 'Message the Female-Only Group (PDF max 15 MB)...'
                      : activePeer
                        ? isBn
                          ? `${activePeer.full_name}-কে মেসেজ করুন...`
                          : `Message ${activePeer.full_name}...`
                        : isBn
                          ? 'মেসেজ লিখুন...'
                          : 'Type a message...'
              }
              className="min-w-0 flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
            />

            <button
              type="submit"
              disabled={sending || uploading || (!text.trim() && !imageUrl && !voiceUrl && !attachment)}
              aria-label={isBn ? 'মেসেজ পাঠান' : 'Send message'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-40 transition-colors"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <p className="text-[10px] text-zinc-400 px-0.5">
            {isBn
              ? 'সাপোর্টেড ফাইল: PDF, DOCX, PPTX, XLSX, TXT ও ছবি · প্রতি ফাইলের সর্বোচ্চ সীমা ১৫ MB (15 MB)'
              : 'Supported attachments: PDF, DOCX, PPTX, XLSX, TXT & images · Strict 15 MB max per file'}
          </p>
        </form>
        )}
          </>
        )}
      </section>

      {previewPhoto && (
        <PhotoPreviewModal
          src={previewPhoto.src}
          alt={`Chat photo from ${previewPhoto.senderName}`}
          caption={previewPhoto.caption}
          authorName={previewPhoto.senderName}
          authorAvatar={previewPhoto.senderAvatar}
          metaLabel={formatRelativeTime(previewPhoto.createdAt)}
          filenameBase={`hsc-ultimate-chat-${previewPhoto.senderName}-${previewPhoto.id.slice(-6)}`}
          onClose={() => setPreviewPhoto(null)}
        />
      )}

      {previewAttachment && (
        <FilePreviewModal
          url={previewAttachment.url}
          name={previewAttachment.name}
          mimeType={previewAttachment.mimeType}
          size={previewAttachment.size}
          onClose={() => setPreviewAttachment(null)}
        />
      )}

      {reportTarget !== null && (
        <ReportModal
          currentUser={currentUser}
          targetType={reportTarget.targetType || 'message'}
          targetId={reportTarget.id}
          targetPreview={reportTarget.preview}
          initialReason={reportTarget.initialReason}
          onClose={() => setReportTarget(null)}
          onSubmitted={() => {
            setReportNote(
              reportTarget.targetType === 'profile'
                ? 'Suspected fake profile reported privately to platform admins.'
                : 'Message reported to platform admins.'
            );
            setTimeout(() => setReportNote(''), 4000);
          }}
        />
      )}

      {verifyModalOpen && (
        <LiveSelfieVerifyModal
          currentUser={currentUser}
          appLang={appLang}
          onClose={() => setVerifyModalOpen(false)}
          onVerified={(updated) => {
            onProfileUpdated?.(updated);
            setReportNote(
              isBn
                ? 'লাইভ সেলফি জমা হয়েছে! অ্যাডমিন রিভিউয়ের পর গ্রুপ আনলক হবে।'
                : 'Live verification selfie submitted for private Admin review!'
            );
            setTimeout(() => setReportNote(''), 5000);
          }}
        />
      )}
    </div>
  );
}
