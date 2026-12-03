import {
  ArrowLeft,
  Check,
  CheckCheck,
  Download,
  ExternalLink,
  FileText,
  Flag,
  ImagePlus,
  Paperclip,
  RotateCcw,
  Search,
  Send,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  formatClockTime,
  formatFileSize,
  formatRelativeTime,
  sanitizeFilename,
  validateSafeExternalUrl,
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
  deleteBatchMessage,
  deleteDmMessage,
  ensureDmThread,
  getDmThreadId,
  markDmThreadRead,
  sendBatchMessage,
  sendDmMessage,
  subscribeToApprovedStudents,
  subscribeToBatchMessages,
  subscribeToDmMessages,
  subscribeToDmThreads,
} from '../lib/store';
import type { ChatAttachment, ChatMessage, ConversationPeer, User } from '../types';
import { AudioPlayer } from './AudioPlayer';
import { Avatar } from './Avatar';
import { CloudImg } from './CloudMedia';
import { LinkifiedText } from './LinkifiedText';
import { PhotoPreviewModal } from './PhotoPreviewModal';
import { ReportModal } from './ReportModal';
import { VoiceRecorder } from './VoiceRecorder';

interface MessagingViewProps {
  currentUser: User;
  onlineUserIds: string[];
  initialPeerId?: string | null;
  appLang?: AppLanguage;
  onViewProfile: (userId: string) => void;
}

export function MessagingView({
  currentUser,
  onlineUserIds,
  initialPeerId = null,
  appLang = 'en',
  onViewProfile,
}: MessagingViewProps) {
  const isBn = appLang === 'bn';
  const [activeRoom, setActiveRoom] = useState<'batch' | 'dm'>(initialPeerId ? 'dm' : 'batch');
  const [activePeerId, setActivePeerId] = useState<string | null>(initialPeerId);
  const [mobileShowThread, setMobileShowThread] = useState(Boolean(initialPeerId));

  const [students, setStudents] = useState<User[]>([]);
  const [threadsByPeer, setThreadsByPeer] = useState<
    Record<string, { unread_count: number; last_message: ConversationPeer['last_message'] }>
  >({});
  const [batchMessages, setBatchMessages] = useState<ChatMessage[]>([]);
  const [dmMessages, setDmMessages] = useState<ChatMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const [loadingConvos, setLoadingConvos] = useState(true);
  const [loadingMsgs, setLoadingMsgs] = useState(true);

  const [text, setText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [voiceUrl, setVoiceUrl] = useState('');
  const [voiceDuration, setVoiceDuration] = useState(0);
  const [attachment, setAttachment] = useState<ChatAttachment | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [failedFile, setFailedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const [previewPhoto, setPreviewPhoto] = useState<{
    src: string;
    senderName: string;
    senderAvatar: string;
    createdAt: string;
    caption: string;
    id: string;
  } | null>(null);
  const [reportTarget, setReportTarget] = useState<{ id: string; preview: string } | null>(null);
  const [reportNote, setReportNote] = useState('');
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const threadsByPeerRef = useRef(threadsByPeer);
  threadsByPeerRef.current = threadsByPeer;

  useEffect(() => {
    if (initialPeerId) {
      setActiveRoom('dm');
      setActivePeerId(initialPeerId);
      setMobileShowThread(true);
    }
  }, [initialPeerId]);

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
    if (activeRoom !== 'dm' || !activePeerId) return;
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
  }, [activeRoom, activePeerId, currentUser.id]);

  const messages = activeRoom === 'batch' ? batchMessages : dmMessages;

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

  const batchLastMsg = batchMessages.length > 0 ? batchMessages[batchMessages.length - 1] : null;
  const activePeer = peers.find((p) => p.id === activePeerId) || null;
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
    setUploadProgress(0);
    setFailedFile(null);
    setError('');
    try {
      const uploaded = await uploadStudentFile(file, {
        scope: activeRoom,
        threadId:
          activeRoom === 'dm' && activePeerId
            ? getDmThreadId(currentUser.id, activePeerId)
            : undefined,
        onProgress: (pct) => setUploadProgress(pct),
      });
      setAttachment(uploaded);
      setUploadProgress(null);
    } catch (err) {
      setFailedFile(file);
      setUploadProgress(null);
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
      if (activeRoom === 'batch') {
        await sendBatchMessage(currentUser, {
          content: text.trim(),
          imageUrl,
          voiceUrl,
          voiceDuration,
          attachment,
        });
      } else if (activePeerId) {
        await sendDmMessage(currentUser, activePeerId, {
          content: text.trim(),
          imageUrl,
          voiceUrl,
          voiceDuration,
          attachment,
        });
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

          {loadingConvos ? (
            <p className="p-4 text-xs text-zinc-500">Loading students...</p>
          ) : filteredPeers.length === 0 ? (
            <p className="p-4 text-xs text-zinc-500">No approved students found yet.</p>
          ) : (
            filteredPeers.map((peer) => {
              const isSelected = activeRoom === 'dm' && activePeerId === peer.id;
              const isOnline = onlineUserIds.includes(peer.id);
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
                      <span className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                        {peer.full_name}
                      </span>
                      {peer.unread_count > 0 && (
                        <span className="font-mono text-[11px] font-semibold text-violet-600 dark:text-violet-400 tabular-nums">
                          {peer.unread_count} new
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                      {peer.last_message
                        ? formatLastSummary(peer.last_message)
                        : `${peer.section || 'HSC Student'} · Start DM`}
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
        <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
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
            ) : activePeer ? (
              <>
                <Avatar
                  name={activePeer.full_name}
                  src={activePeer.avatar_url}
                  size="sm"
                  online={onlineUserIds.includes(activePeer.id)}
                  onClick={() => onViewProfile(activePeer.id)}
                />
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => onViewProfile(activePeer.id)}
                    className="font-display text-sm font-bold truncate hover:underline block text-left"
                  >
                    {activePeer.full_name}
                  </button>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                    {onlineUserIds.includes(activePeer.id)
                      ? `${activePeer.section || 'HSC Student'} · Active now`
                      : `${activePeer.section || 'HSC Student'} · Private 1:1 DM`}
                  </p>
                </div>
              </>
            ) : null}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {loadingMsgs ? (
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
              const safeAttUrl = validateSafeExternalUrl(msg.attachment_url);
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
                    {!mine && activeRoom === 'batch' && (
                      <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 px-1">
                        <button
                          type="button"
                          onClick={() => onViewProfile(msg.sender_id)}
                          className="font-semibold text-zinc-700 dark:text-zinc-300 hover:underline"
                        >
                          {msg.sender_name}
                        </button>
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
                              <a
                                href={safeAttUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                                  mine
                                    ? 'bg-white/20 hover:bg-white/30 text-white'
                                    : 'bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                                }`}
                              >
                                <ExternalLink className="h-3 w-3" />
                                Preview
                              </a>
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
                        <button
                          type="button"
                          onClick={() =>
                            setReportTarget({
                              id: msg.id,
                              preview: msg.content || displayFileName || '[Media message]',
                            })
                          }
                          aria-label="Report message"
                          className="text-[11px] text-zinc-400 hover:text-violet-500 inline-flex items-center gap-1"
                        >
                          <Flag className="h-3 w-3" />
                          Report
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>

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

          {uploadProgress !== null && (
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-2.5 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>Uploading file to secure cloud storage...</span>
                <span className="font-mono tabular-nums">{uploadProgress}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-violet-600 transition-all"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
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

      {reportTarget !== null && (
        <ReportModal
          currentUser={currentUser}
          targetType="message"
          targetId={reportTarget.id}
          targetPreview={reportTarget.preview}
          onClose={() => setReportTarget(null)}
          onSubmitted={() => {
            setReportNote('Message reported to platform admins.');
            setTimeout(() => setReportNote(''), 4000);
          }}
        />
      )}
    </div>
  );
}
