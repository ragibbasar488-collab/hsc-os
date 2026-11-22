import {
  Ban,
  Check,
  KeyRound,
  Lock,
  PauseCircle,
  Plus,
  Search,
  Shield,
  ShieldAlert,
  Shirt,
  Trash2,
  UserCheck,
  UserX,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { formatRelativeTime } from '../lib/api';
import {
  adminCreateInvite,
  adminDeleteInvite,
  adminDeleteUser,
  adminModerateDelete,
  adminResolveReport,
  adminUpdateUser,
  fetchAdminDashboardData,
} from '../lib/store';
import type {
  AdminStats,
  AuditLogItem,
  InviteCode,
  ModerationBundle,
  ReportItem,
  TShirtSummaryRow,
  User,
  UserRole,
  UserStatus,
} from '../types';
import { Avatar } from './Avatar';
import { CloudImg } from './CloudMedia';

interface AdminDashboardViewProps {
  currentUser: User;
  onNavigateTab: (tab: 'notices' | 'polls' | 'hub') => void;
}

export function AdminDashboardView({ currentUser, onNavigateTab }: AdminDashboardViewProps) {
  const [subTab, setSubTab] = useState<'members' | 'moderation' | 'merch' | 'audit'>('members');
  const [modCategory, setModCategory] = useState<'posts' | 'comments' | 'messages' | 'memories' | 'farewell'>('posts');
  const [modSearch, setModSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [invites, setInvites] = useState<InviteCode[]>([]);
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [moderation, setModeration] = useState<ModerationBundle>({
    posts: [],
    comments: [],
    messages: [],
    memories: [],
    farewellNotes: [],
  });
  const [tshirtRows, setTshirtRows] = useState<TShirtSummaryRow[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  // Invite creator
  const [newCode, setNewCode] = useState('');
  const [newLabel, setNewLabel] = useState('Section Batch Invite');
  const [newMaxUses, setNewMaxUses] = useState(50);

  // Suspend / Ban reason modal & inline delete confirmation
  const [statusModal, setStatusModal] = useState<{
    userId: string;
    userName: string;
    targetStatus: 'suspended' | 'banned';
  } | null>(null);
  const [statusReason, setStatusReason] = useState('');
  const [confirmDeleteUserId, setConfirmDeleteUserId] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const bundle = await fetchAdminDashboardData();
      setStats(bundle.stats);
      setUsers(bundle.users);
      setInvites(bundle.invites);
      setReports(bundle.reports);
      setModeration(bundle.moderation);
      setTshirtRows(bundle.tshirtRows);
      setAuditLogs(bundle.auditLogs);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load admin console.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleUpdateUser = async (
    userId: string,
    patch: { status?: UserStatus; role?: UserRole; statusReason?: string }
  ) => {
    setError('');
    setFeedback('');
    const targetUser = users.find((u) => u.id === userId);
    if (!targetUser) {
      setError('Member record could not be found.');
      return;
    }
    try {
      await adminUpdateUser(currentUser, targetUser, patch);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'User update failed.');
    }
  };

  const handleConfirmStatusModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusModal) return;
    await handleUpdateUser(statusModal.userId, {
      status: statusModal.targetStatus,
      statusReason: statusReason.trim(),
    });
    setFeedback(
      `${statusModal.userName} has been ${statusModal.targetStatus === 'banned' ? 'permanently banned' : 'suspended'}.`
    );
    setStatusModal(null);
    setStatusReason('');
  };

  const handleDeleteUser = async (userId: string, fullName: string) => {
    setError('');
    setFeedback('');
    const targetUser = users.find((u) => u.id === userId);
    if (!targetUser) {
      setError('Member record could not be found.');
      return;
    }
    try {
      await adminDeleteUser(currentUser, targetUser);
      setConfirmDeleteUserId(null);
      setFeedback(`Deleted account for ${fullName} from RAGVERSE 27.`);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete user.');
    }
  };

  const handleCreateInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await adminCreateInvite(currentUser, {
        code: newCode.trim(),
        label: newLabel.trim(),
        maxUses: newMaxUses,
      });
      setNewCode('');
      setFeedback('Invitation code created and saved to cloud.');
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create invite code.');
    }
  };

  const handleDeleteInvite = async (id: string) => {
    setError('');
    try {
      await adminDeleteInvite(currentUser, id);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete invite code.');
    }
  };

  const handleReportAction = async (report: ReportItem, action: 'dismiss' | 'remove_content') => {
    setError('');
    try {
      await adminResolveReport(currentUser, report, action);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resolve report.');
    }
  };

  const handleModerateDelete = async (
    type: 'post' | 'comment' | 'message' | 'memory' | 'farewell',
    id: string,
    parentId?: string
  ) => {
    setError('');
    try {
      await adminModerateDelete(currentUser, type, id, parentId);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove item.');
    }
  };

  const pendingUsers = users.filter((u) => u.status === 'pending');
  const filteredUsers = users.filter((u) => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      u.full_name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.section.toLowerCase().includes(q) ||
      u.status.toLowerCase().includes(q)
    );
  });

  const qMod = modSearch.trim().toLowerCase();
  const filteredPosts = moderation.posts.filter(
    (p) => !qMod || p.content.toLowerCase().includes(qMod) || p.author_name.toLowerCase().includes(qMod)
  );
  const filteredComments = moderation.comments.filter(
    (c) => !qMod || c.content.toLowerCase().includes(qMod) || c.author_name.toLowerCase().includes(qMod)
  );
  const filteredMessages = moderation.messages.filter(
    (m) => !qMod || m.content.toLowerCase().includes(qMod) || m.sender_name.toLowerCase().includes(qMod)
  );
  const filteredMemories = moderation.memories.filter(
    (m) =>
      !qMod ||
      m.caption.toLowerCase().includes(qMod) ||
      m.author_name.toLowerCase().includes(qMod) ||
      m.album_title.toLowerCase().includes(qMod)
  );
  const filteredFarewells = moderation.farewellNotes.filter(
    (f) =>
      !qMod ||
      f.message.toLowerCase().includes(qMod) ||
      f.recipient_name.toLowerCase().includes(qMod) ||
      f.author_name.toLowerCase().includes(qMod)
  );

  const tshirtTotals = tshirtRows.reduce(
    (acc, r) => ({
      S: acc.S + r.S,
      M: acc.M + r.M,
      L: acc.L + r.L,
      XL: acc.XL + r.XL,
      XXL: acc.XXL + r.XXL,
      Unset: acc.Unset + r.Unset,
      total: acc.total + r.total,
    }),
    { S: 0, M: 0, L: 0, XL: 0, XXL: 0, Unset: 0, total: 0 }
  );

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight">Batch 27 Admin Console</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Users &amp; roles, content moderation panel, T-shirt sizing matrix, and audit logs.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigateTab('notices')}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            Notices
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('polls')}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            Polls
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('hub')}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            Schedule &amp; Wall
          </button>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Approved Students', value: stats.totalStudents },
            { label: 'Active (24h)', value: stats.activeLast24h },
            { label: 'Online Now', value: stats.onlineNow },
            { label: 'Pending Queue', value: stats.pendingApprovals },
            { label: 'Open Reports', value: stats.openReports },
            { label: 'Total Posts', value: stats.totalPosts },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5"
            >
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{kpi.label}</p>
              <p className="font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50 mt-1">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-1.5 border-b border-zinc-200 dark:border-zinc-800 pb-3 overflow-x-auto">
        {[
          { id: 'members', label: `Users & Roles (${users.length})` },
          { id: 'moderation', label: `Moderation Panel (${reports.filter((r) => r.status === 'open').length})` },
          { id: 'merch', label: 'Invites & T-Shirts' },
          { id: 'audit', label: 'Audit Logs' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id as typeof subTab)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              subTab === tab.id
                ? 'bg-violet-600 text-white'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && (
        <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-xl px-3.5 py-2.5">
          {error}
        </p>
      )}
      {feedback && (
        <p className="text-xs text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800/60 rounded-xl px-3.5 py-2.5">
          {feedback}
        </p>
      )}

      {loading ? (
        <p className="text-xs text-zinc-500 py-8 text-center">Loading admin data...</p>
      ) : subTab === 'members' ? (
        <div className="space-y-6">
          {pendingUsers.length > 0 && (
            <div className="rounded-2xl border border-violet-500/40 bg-violet-50/40 dark:bg-violet-950/15 p-4 space-y-3">
              <h3 className="font-display text-sm font-bold text-violet-700 dark:text-violet-300">
                Pending Student Approvals ({pendingUsers.length})
              </h3>
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {pendingUsers.map((u) => (
                  <div key={u.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{u.full_name}</p>
                      <p className="text-xs text-zinc-500">
                        {u.email} · {u.section || 'No section'} · Requested {formatRelativeTime(u.created_at)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleUpdateUser(u.id, { status: 'approved' })}
                        className="inline-flex items-center gap-1 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUpdateUser(u.id, { status: 'rejected' })}
                        className="inline-flex items-center gap-1 rounded-xl border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                      >
                        <UserX className="h-3.5 w-3.5" />
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-sm font-bold">Student &amp; Admin Controls</h3>
                <p className="text-[11px] text-zinc-500">
                  Admin-only controls to promote, suspend, ban, or permanently delete accounts.
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="h-3.5 w-3.5 text-zinc-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search member, email, status..."
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-3 py-1.5 text-xs focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50">
                    <th className="py-2.5 px-4 font-medium">Member</th>
                    <th className="py-2.5 px-3 font-medium">Section</th>
                    <th className="py-2.5 px-3 font-medium">Role</th>
                    <th className="py-2.5 px-3 font-medium">Status</th>
                    <th className="py-2.5 px-4 font-medium text-right">Admin Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                  {filteredUsers.map((u) => {
                    const isLockedPermanent = Boolean(u.is_permanent_admin);
                    const isSelf = u.id === currentUser.id;

                    return (
                      <tr key={u.id} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30">
                        <td className="py-2.5 px-4">
                          <div className="flex items-center gap-2.5">
                            <Avatar name={u.full_name} src={u.avatar_url} size="xs" />
                            <div>
                              <p className="font-semibold text-zinc-950 dark:text-zinc-50">
                                {u.full_name}
                                {isLockedPermanent && (
                                  <span className="ml-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-violet-600 dark:text-violet-400">
                                    <Lock className="h-2.5 w-2.5" />
                                    Permanent Admin
                                  </span>
                                )}
                              </p>
                              <p className="text-[11px] text-zinc-500">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-zinc-600 dark:text-zinc-400">{u.section || '—'}</td>
                        <td className="py-2.5 px-3 font-medium capitalize">
                          <span className={u.role === 'admin' ? 'text-violet-600 dark:text-violet-400' : ''}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`capitalize font-medium ${
                              u.status === 'banned'
                                ? 'text-red-600 dark:text-red-400'
                                : u.status === 'suspended'
                                ? 'text-amber-600 dark:text-amber-400'
                                : u.status === 'approved'
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-zinc-500'
                            }`}
                          >
                            {u.status}
                          </span>
                          {u.status_reason && (
                            <p className="text-[10px] text-zinc-500 max-w-[160px] truncate" title={u.status_reason}>
                              {u.status_reason}
                            </p>
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">
                          {isLockedPermanent ? (
                            <span className="text-[11px] font-medium text-zinc-400 inline-flex items-center gap-1">
                              <Lock className="h-3 w-3" />
                              Protected Founder
                            </span>
                          ) : (
                            <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateUser(u.id, { role: u.role === 'admin' ? 'student' : 'admin' })
                                }
                                disabled={isSelf && u.role === 'admin'}
                                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px] font-medium hover:border-violet-500 disabled:opacity-40"
                              >
                                <Shield className="h-3 w-3" />
                                {u.role === 'admin' ? 'Demote' : 'Make Admin'}
                              </button>

                              {u.status === 'approved' ? (
                                <>
                                  <button
                                    type="button"
                                    disabled={isSelf}
                                    onClick={() =>
                                      setStatusModal({
                                        userId: u.id,
                                        userName: u.full_name,
                                        targetStatus: 'suspended',
                                      })
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px] font-medium text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30 disabled:opacity-40"
                                  >
                                    <PauseCircle className="h-3 w-3" />
                                    Suspend
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isSelf}
                                    onClick={() =>
                                      setStatusModal({
                                        userId: u.id,
                                        userName: u.full_name,
                                        targetStatus: 'banned',
                                      })
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px] font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-40"
                                  >
                                    <Ban className="h-3 w-3" />
                                    Ban
                                  </button>
                                </>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateUser(u.id, { status: 'approved', statusReason: '' })}
                                  className="inline-flex items-center gap-1 rounded-lg bg-violet-600 px-2 py-1 text-[11px] font-medium text-white hover:bg-violet-500"
                                >
                                  <UserCheck className="h-3 w-3" />
                                  Activate
                                </button>
                              )}

                              {!isSelf &&
                                (confirmDeleteUserId === u.id ? (
                                  <span className="inline-flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteUser(u.id, u.full_name)}
                                      className="rounded-lg bg-red-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-red-500"
                                    >
                                      Confirm Delete
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteUserId(null)}
                                      className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px]"
                                    >
                                      Cancel
                                    </button>
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteUserId(u.id)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px] font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                                    aria-label={`Delete ${u.full_name}`}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                    Delete
                                  </button>
                                ))}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : subTab === 'moderation' ? (
        <div className="space-y-6">
          {/* Open & Resolved Content Reports */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-violet-500" />
              <h3 className="font-display text-sm font-bold">Student Reports Queue</h3>
            </div>
            {reports.length === 0 ? (
              <p className="p-6 text-center text-xs text-zinc-500">No reports filed yet.</p>
            ) : (
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {reports.map((rep) => (
                  <div key={rep.id} className="p-4 flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1 max-w-xl">
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <span className="font-semibold uppercase text-violet-600 dark:text-violet-400">
                          {rep.target_type} #{rep.target_id.slice(-6)}
                        </span>
                        <span>·</span>
                        <span>{rep.reason}</span>
                        <span>·</span>
                        <span>By {rep.reporter_name}</span>
                        <span>·</span>
                        <span className="tabular-nums">{formatRelativeTime(rep.created_at)}</span>
                      </div>
                      <p className="text-sm text-zinc-900 dark:text-zinc-100">{rep.target_preview}</p>
                      {rep.details && <p className="text-xs text-zinc-500">Note: {rep.details}</p>}
                    </div>

                    {rep.status === 'open' ? (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleReportAction(rep, 'dismiss')}
                          className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
                        >
                          Dismiss
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReportAction(rep, 'remove_content')}
                          className="rounded-xl bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500"
                        >
                          Remove Content
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs font-medium text-zinc-500 capitalize">
                        {rep.status.replace('_', ' ')}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Unified Content Moderator */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-sm font-bold">Live Content Moderation Panel</h3>
                <p className="text-[11px] text-zinc-500">
                  Inspect, remove content, or suspend/ban offending authors directly across every feed surface.
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="h-3.5 w-3.5 text-zinc-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={modSearch}
                  onChange={(e) => setModSearch(e.target.value)}
                  placeholder="Filter by keyword or student..."
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-3 py-1.5 text-xs focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-1.5 overflow-x-auto bg-zinc-50/60 dark:bg-zinc-900/40">
              {[
                { id: 'posts', label: `Posts (${moderation.posts.length})` },
                { id: 'comments', label: `Comments (${moderation.comments.length})` },
                { id: 'messages', label: `Chat (${moderation.messages.length})` },
                { id: 'memories', label: `Memories (${moderation.memories.length})` },
                { id: 'farewell', label: `Farewell Wall (${moderation.farewellNotes.length})` },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setModCategory(cat.id as typeof modCategory)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    modCategory === cat.id
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="divide-y divide-zinc-100 dark:divide-zinc-900 max-h-[32rem] overflow-y-auto">
              {modCategory === 'posts' &&
                (filteredPosts.length === 0 ? (
                  <p className="p-6 text-center text-xs text-zinc-500">No matching posts.</p>
                ) : (
                  filteredPosts.map((p) => (
                    <div key={p.id} className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-zinc-500">
                          <strong className="text-zinc-900 dark:text-zinc-100">{p.author_name}</strong> ·{' '}
                          {p.author_section} · <span className="tabular-nums">{formatRelativeTime(p.created_at)}</span>
                        </p>
                        <p className="text-sm text-zinc-800 dark:text-zinc-200 mt-0.5 break-words">
                          {p.content || (p.voice_url ? '[Voice Note Post]' : '[Photo Post]')}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {!p.author_is_permanent && p.user_id !== currentUser.id && p.author_status === 'approved' && (
                          <button
                            type="button"
                            onClick={() =>
                              setStatusModal({
                                userId: p.user_id,
                                userName: p.author_name,
                                targetStatus: 'suspended',
                              })
                            }
                            className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30"
                          >
                            Suspend Author
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleModerateDelete('post', p.id)}
                          className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                        >
                          Remove Post
                        </button>
                      </div>
                    </div>
                  ))
                ))}

              {modCategory === 'comments' &&
                (filteredComments.length === 0 ? (
                  <p className="p-6 text-center text-xs text-zinc-500">No matching comments.</p>
                ) : (
                  filteredComments.map((c) => (
                    <div key={c.id} className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-zinc-500">
                          <strong className="text-zinc-900 dark:text-zinc-100">{c.author_name}</strong> ·{' '}
                          {c.author_section} · Post #{c.post_id.slice(-6)} ·{' '}
                          <span className="tabular-nums">{formatRelativeTime(c.created_at)}</span>
                        </p>
                        <p className="text-sm text-zinc-800 dark:text-zinc-200 mt-0.5 break-words">{c.content}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleModerateDelete('comment', c.id, c.post_id)}
                        className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 shrink-0"
                      >
                        Remove Comment
                      </button>
                    </div>
                  ))
                ))}

              {modCategory === 'messages' &&
                (filteredMessages.length === 0 ? (
                  <p className="p-6 text-center text-xs text-zinc-500">No matching messages.</p>
                ) : (
                  filteredMessages.map((m) => (
                    <div key={m.id} className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-zinc-500">
                          <strong className="text-zinc-900 dark:text-zinc-100">{m.sender_name}</strong> ·{' '}
                          {m.sender_section} · <span className="uppercase">{m.room}</span> ·{' '}
                          <span className="tabular-nums">{formatRelativeTime(m.created_at)}</span>
                        </p>
                        <p className="text-sm text-zinc-800 dark:text-zinc-200 truncate mt-0.5">
                          {m.content || (m.voice_url ? '[Voice Message]' : '[Image Attachment]')}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {!m.author_is_permanent && m.sender_id !== currentUser.id && m.sender_status === 'approved' && (
                          <button
                            type="button"
                            onClick={() =>
                              setStatusModal({
                                userId: m.sender_id,
                                userName: m.sender_name,
                                targetStatus: 'banned',
                              })
                            }
                            className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                          >
                            Ban Sender
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleModerateDelete('message', m.id)}
                          className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                ))}

              {modCategory === 'memories' &&
                (filteredMemories.length === 0 ? (
                  <p className="p-6 text-center text-xs text-zinc-500">No matching memories.</p>
                ) : (
                  filteredMemories.map((mem) => (
                    <div key={mem.id} className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <CloudImg
                          src={mem.image_url}
                          alt={mem.caption || 'Memory'}
                          className="h-12 w-12 rounded-xl object-cover border border-zinc-200 dark:border-zinc-800 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs text-zinc-500">
                            <strong className="text-zinc-900 dark:text-zinc-100">{mem.author_name}</strong> ·{' '}
                            {mem.album_title} · <span className="tabular-nums">{formatRelativeTime(mem.created_at)}</span>
                          </p>
                          <p className="text-sm text-zinc-800 dark:text-zinc-200 truncate mt-0.5">
                            {mem.caption || '[Untitled Photo]'}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleModerateDelete('memory', mem.id)}
                        className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 shrink-0"
                      >
                        Remove Photo
                      </button>
                    </div>
                  ))
                ))}

              {modCategory === 'farewell' &&
                (filteredFarewells.length === 0 ? (
                  <p className="p-6 text-center text-xs text-zinc-500">No farewell notes yet.</p>
                ) : (
                  filteredFarewells.map((fw) => (
                    <div key={fw.id} className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-zinc-500">
                          <strong className="text-zinc-900 dark:text-zinc-100">{fw.author_name}</strong> to{' '}
                          <span className="text-violet-600 dark:text-violet-400 font-medium">{fw.recipient_name}</span> ·{' '}
                          <span className="tabular-nums">{formatRelativeTime(fw.created_at)}</span>
                        </p>
                        <p className="text-sm text-zinc-800 dark:text-zinc-200 mt-0.5 break-words">{fw.message}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleModerateDelete('farewell', fw.id)}
                        className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 shrink-0"
                      >
                        Remove Note
                      </button>
                    </div>
                  ))
                ))}
            </div>
          </div>
        </div>
      ) : subTab === 'merch' ? (
        <div className="space-y-6">
          {/* Batch 27 T-Shirt Size Matrix */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
              <Shirt className="h-4 w-4 text-violet-500" />
              <div>
                <h3 className="font-display text-sm font-bold">Batch 27 T-Shirt Size Tracker</h3>
                <p className="text-[11px] text-zinc-500">
                  Live jersey distribution counts across Science ALPHA/BETA/GAMA, Commerce, and Arts.
                </p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50">
                    <th className="py-2.5 px-4 font-medium">Group / Section</th>
                    <th className="py-2.5 px-3 font-medium text-right">S</th>
                    <th className="py-2.5 px-3 font-medium text-right">M</th>
                    <th className="py-2.5 px-3 font-medium text-right">L</th>
                    <th className="py-2.5 px-3 font-medium text-right">XL</th>
                    <th className="py-2.5 px-3 font-medium text-right">XXL</th>
                    <th className="py-2.5 px-3 font-medium text-right">Unset</th>
                    <th className="py-2.5 px-4 font-medium text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900 font-mono tabular-nums">
                  {tshirtRows.map((row) => (
                    <tr key={row.section}>
                      <td className="py-2.5 px-4 font-sans font-semibold text-zinc-900 dark:text-zinc-100">
                        {row.section}
                      </td>
                      <td className="py-2.5 px-3 text-right">{row.S}</td>
                      <td className="py-2.5 px-3 text-right">{row.M}</td>
                      <td className="py-2.5 px-3 text-right">{row.L}</td>
                      <td className="py-2.5 px-3 text-right">{row.XL}</td>
                      <td className="py-2.5 px-3 text-right">{row.XXL}</td>
                      <td className="py-2.5 px-3 text-right text-zinc-400">{row.Unset}</td>
                      <td className="py-2.5 px-4 text-right font-bold text-violet-600 dark:text-violet-400">
                        {row.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 font-mono font-bold tabular-nums">
                    <td className="py-2.5 px-4 font-sans">Batch Total</td>
                    <td className="py-2.5 px-3 text-right">{tshirtTotals.S}</td>
                    <td className="py-2.5 px-3 text-right">{tshirtTotals.M}</td>
                    <td className="py-2.5 px-3 text-right">{tshirtTotals.L}</td>
                    <td className="py-2.5 px-3 text-right">{tshirtTotals.XL}</td>
                    <td className="py-2.5 px-3 text-right">{tshirtTotals.XXL}</td>
                    <td className="py-2.5 px-3 text-right text-zinc-500">{tshirtTotals.Unset}</td>
                    <td className="py-2.5 px-4 text-right text-violet-600 dark:text-violet-400">
                      {tshirtTotals.total}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Invitation Codes */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-4">
            <div className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-violet-500" />
              <h3 className="font-display text-sm font-bold">Invitation Codes</h3>
            </div>

            <form onSubmit={handleCreateInvite} className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <input
                type="text"
                value={newCode}
                onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                placeholder="Code (leave blank to auto)"
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-mono uppercase focus:border-violet-500 focus:outline-none"
              />
              <input
                type="text"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                placeholder="Label (e.g. Science - ALPHA)"
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
              />
              <input
                type="number"
                min={1}
                max={1000}
                value={newMaxUses}
                onChange={(e) => setNewMaxUses(Number(e.target.value))}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-mono tabular-nums focus:border-violet-500 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-500"
              >
                <Plus className="h-3.5 w-3.5" />
                Create Code
              </button>
            </form>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500">
                    <th className="py-2 pr-3 font-medium">Code</th>
                    <th className="py-2 pr-3 font-medium">Label</th>
                    <th className="py-2 pr-3 font-medium text-right">Uses</th>
                    <th className="py-2 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                  {invites.map((inv) => (
                    <tr key={inv.id}>
                      <td className="py-2.5 pr-3 font-mono font-semibold text-violet-600 dark:text-violet-400">
                        {inv.code}
                      </td>
                      <td className="py-2.5 pr-3 text-zinc-700 dark:text-zinc-300">{inv.label}</td>
                      <td className="py-2.5 pr-3 font-mono tabular-nums text-right">
                        {inv.uses_count} / {inv.max_uses}
                      </td>
                      <td className="py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteInvite(inv.id)}
                          className="text-zinc-400 hover:text-red-500"
                          aria-label={`Delete invite ${inv.code}`}
                        >
                          <Trash2 className="h-3.5 w-3.5 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50">
                  <th className="py-2.5 px-4 font-medium">When</th>
                  <th className="py-2.5 px-3 font-medium">Actor</th>
                  <th className="py-2.5 px-3 font-medium">Action</th>
                  <th className="py-2.5 px-4 font-medium">Target / Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900 font-mono">
                {auditLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-2.5 px-4 text-zinc-500 tabular-nums whitespace-nowrap">
                      {formatRelativeTime(log.created_at)}
                    </td>
                    <td className="py-2.5 px-3 text-zinc-800 dark:text-zinc-200">
                      {log.actor_name || 'System'}
                    </td>
                    <td className="py-2.5 px-3 text-violet-600 dark:text-violet-400 font-medium">
                      {log.action}
                    </td>
                    <td className="py-2.5 px-4 text-zinc-600 dark:text-zinc-400">
                      {log.target_type} {log.target_id ? `#${log.target_id}` : ''}{' '}
                      {log.metadata ? `· ${log.metadata}` : ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Suspend / Ban Confirmation Modal with Optional Reason */}
      {statusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                {statusModal.targetStatus === 'banned' ? 'Ban Account Permanently' : 'Suspend Account'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setStatusModal(null);
                  setStatusReason('');
                }}
                aria-label="Close modal"
                className="h-8 w-8 flex items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              {statusModal.targetStatus === 'banned'
                ? `Banning ${statusModal.userName} permanently blocks them from signing in via Google until an Admin reverses it.`
                : `Suspending ${statusModal.userName} temporarily locks their access to the Batch 27 feed, chat, and memories.`}
            </p>
            <form onSubmit={handleConfirmStatusModal} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                  Reason (shown to student &amp; recorded in audit log)
                </label>
                <input
                  type="text"
                  maxLength={200}
                  value={statusReason}
                  onChange={(e) => setStatusReason(e.target.value)}
                  placeholder="e.g. Repeated spam or guideline violation"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setStatusModal(null);
                    setStatusReason('');
                  }}
                  className="rounded-xl px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`rounded-xl px-4 py-2 text-xs font-semibold text-white ${
                    statusModal.targetStatus === 'banned'
                      ? 'bg-red-600 hover:bg-red-500'
                      : 'bg-amber-600 hover:bg-amber-500'
                  }`}
                >
                  {statusModal.targetStatus === 'banned' ? 'Confirm Permanent Ban' : 'Confirm Suspend'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
