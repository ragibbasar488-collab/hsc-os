import {
  Lock,
  MessageSquare,
  Phone,
  Search,
  ShieldCheck,
  ShieldOff,
  UserCheck,
  UserPlus,
  Video,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BATCH_SECTIONS, normalizeAcademicGroup } from '../lib/api';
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
  removeFriendship,
  respondToFriendRequest,
  sendFriendRequest,
  subscribeToApprovedStudents,
  unblockUser,
} from '../lib/store';
import type { CallType, Friendship, User, UserBlock } from '../types';
import { AdminVerifiedBadge, isPermanentAdminAccount } from './AdminVerifiedBadge';
import { Avatar } from './Avatar';

interface DirectoryViewProps {
  currentUser: User;
  onlineUserIds: string[];
  friendships?: Friendship[];
  userBlocks?: UserBlock[];
  onViewProfile: (userId: string) => void;
  onMessageUser: (userId: string) => void;
  onStartCall?: (peer: User, callType: CallType) => void;
}

export function DirectoryView({
  currentUser,
  onlineUserIds,
  friendships = [],
  userBlocks = [],
  onViewProfile,
  onMessageUser,
  onStartCall,
}: DirectoryViewProps) {
  const [allStudents, setAllStudents] = useState<User[]>([]);
  const [section, setSection] = useState('All');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [busyUid, setBusyUid] = useState<string | null>(null);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeToApprovedStudents((list) => {
      setAllStudents(list);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const students = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allStudents.filter((s) => {
      const normalized = normalizeAcademicGroup(s.section);
      if (section !== 'All' && normalized !== section) return false;
      if (!q) return true;
      return (
        s.full_name.toLowerCase().includes(q) ||
        s.nickname.toLowerCase().includes(q) ||
        normalized.toLowerCase().includes(q)
      );
    });
  }, [allStudents, section, query]);

  const handleFriendAction = async (
    target: User,
    action: 'send' | 'accept' | 'cancel'
  ) => {
    setBusyUid(target.id);
    setActionError('');
    try {
      const rel = getFriendRelation(currentUser.id, target.id, friendships);
      if (action === 'send') {
        await sendFriendRequest(currentUser, target);
      } else if (action === 'accept' && rel.friendship) {
        await respondToFriendRequest(rel.friendship.id, currentUser.id, 'accepted');
      } else if (action === 'cancel' && rel.friendship) {
        await removeFriendship(rel.friendship.id);
      }
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Action failed.');
    } finally {
      setBusyUid(null);
    }
  };

  const handleToggleBlock = async (target: User) => {
    setBusyUid(target.id);
    setActionError('');
    try {
      const blk = getBlockRelation(currentUser.id, target.id, userBlocks);
      if (blk.blockedByMe) {
        await unblockUser(currentUser.id, target.id);
      } else if (canBlockPeer(currentUser, target)) {
        await blockUser(currentUser, target);
      }
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Could not update block status.');
    } finally {
      setBusyUid(null);
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-5">
      <div>
        <h2 className="font-display text-xl font-bold tracking-tight">Bangladesh HSC Student Directory</h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          Send friend requests to unlock voice &amp; video calls. Direct messages stay open unless blocked. Admins can call anyone and cannot be blocked.
        </p>
      </div>

      <div className="relative">
        <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-3" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, nickname, or academic group..."
          className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-10 pr-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {['All', ...BATCH_SECTIONS].map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => setSection(sec)}
            className={`rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              section === sec
                ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      {actionError && (
        <p className="rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-3.5 py-2 text-xs text-red-600 dark:text-red-400">
          {actionError}
        </p>
      )}

      {loading ? (
        <p className="text-xs text-zinc-500 py-8 text-center">Loading students...</p>
      ) : students.length === 0 ? (
        <p className="text-xs text-zinc-500 py-8 text-center">No students match this filter.</p>
      ) : (
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
          {students.map((s) => {
            const isOnline = onlineUserIds.includes(s.id);
            const displayGroup = normalizeAcademicGroup(s.section) || 'HSC Student';
            const isSelf = s.id === currentUser.id;
            const targetIsAdmin = isAdminAccount(s);
            const friendRel = getFriendRelation(currentUser.id, s.id, friendships);
            const blockRel = getBlockRelation(currentUser.id, s.id, userBlocks);
            const callGate = canCallPeer(currentUser, s, friendships, userBlocks);

            return (
              <div key={s.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onViewProfile(s.id)}
                  className="flex items-center gap-3 min-w-0 text-left group"
                >
                  <Avatar name={s.full_name} src={s.avatar_url} size="md" online={isOnline} />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 group-hover:underline truncate">
                        {s.full_name}
                      </p>
                      {targetIsAdmin && (
                        <AdminVerifiedBadge
                          variant="compact"
                          isPermanent={isPermanentAdminAccount(s)}
                        />
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {s.nickname ? `@${s.nickname} · ` : ''}
                      {displayGroup}
                      {isValidGender(s.gender) ? ` · ${formatGenderLabel(s.gender)}` : ''}
                    </p>
                  </div>
                </button>

                {!isSelf && (
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    {!blockRel.anyBlocked && (
                      <>
                        {friendRel.status === 'none' || friendRel.status === 'declined' ? (
                          <button
                            type="button"
                            disabled={busyUid === s.id}
                            onClick={() => void handleFriendAction(s, 'send')}
                            className="inline-flex items-center gap-1 rounded-xl border border-violet-300 dark:border-violet-800 px-2.5 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/30 disabled:opacity-50"
                          >
                            <UserPlus className="h-3.5 w-3.5" />
                            <span>Add Friend</span>
                          </button>
                        ) : friendRel.status === 'pending_sent' ? (
                          <button
                            type="button"
                            disabled={busyUid === s.id}
                            onClick={() => void handleFriendAction(s, 'cancel')}
                            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs text-zinc-500 hover:text-red-500 disabled:opacity-50"
                          >
                            <span>Requested</span>
                          </button>
                        ) : friendRel.status === 'pending_received' ? (
                          <button
                            type="button"
                            disabled={busyUid === s.id}
                            onClick={() => void handleFriendAction(s, 'accept')}
                            className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                          >
                            <UserCheck className="h-3.5 w-3.5" />
                            <span>Accept</span>
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                            <UserCheck className="h-3 w-3" />
                            <span>Friends</span>
                          </span>
                        )}
                      </>
                    )}

                    {onStartCall && (
                      <>
                        <button
                          type="button"
                          disabled={!callGate.allowed}
                          title={callGate.allowed ? 'Voice Call' : callGate.reason}
                          onClick={() => onStartCall(s, 'audio')}
                          className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:border-emerald-500 hover:text-emerald-600 disabled:opacity-40"
                          aria-label={`Voice call ${s.full_name}`}
                        >
                          {!callGate.allowed ? (
                            <Lock className="h-3 w-3" />
                          ) : (
                            <Phone className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          disabled={!callGate.allowed}
                          title={callGate.allowed ? 'Video Call' : callGate.reason}
                          onClick={() => onStartCall(s, 'video')}
                          className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:border-violet-500 hover:text-violet-600 disabled:opacity-40"
                          aria-label={`Video call ${s.full_name}`}
                        >
                          <Video className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      disabled={blockRel.anyBlocked}
                      onClick={() => onMessageUser(s.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 disabled:opacity-40"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>Message</span>
                    </button>

                    {targetIsAdmin ? (
                      <span
                        title="Platform Admins cannot be blocked"
                        className="inline-flex items-center gap-1 rounded-xl border border-violet-300/60 dark:border-violet-800/70 px-2 py-1.5 text-[11px] font-medium text-violet-600 dark:text-violet-300"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={busyUid === s.id}
                        onClick={() => void handleToggleBlock(s)}
                        title={blockRel.blockedByMe ? 'Unblock user' : 'Block user'}
                        className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-medium disabled:opacity-50 ${
                          blockRel.blockedByMe
                            ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300'
                            : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-red-400 hover:text-red-500'
                        }`}
                      >
                        <ShieldOff className="h-3.5 w-3.5" />
                        <span>{blockRel.blockedByMe ? 'Unblock' : 'Block'}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
