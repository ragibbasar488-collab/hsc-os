import {
  AlertTriangle,
  BadgeCheck,
  Ban,
  Camera,
  Check,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Fingerprint,
  Globe,
  KeyRound,
  Lock,
  PauseCircle,
  Plus,
  RefreshCw,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserX,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CANONICAL_ORIGIN,
  getAllPublicSeoRoutes,
  isPrivateNoIndexRoute,
  matchPublicSeoRoute,
} from '../data/publicSeoCatalog';
import { formatRelativeTime } from '../lib/api';
import { fetchAuthenticatedFileUrl } from '../lib/media';
import { resolveApiUrl } from '../lib/runtimeOrigin';
import {
  adminCreateInvite,
  adminDeleteInvite,
  adminDeleteUser,
  adminModerateDelete,
  adminResolveReport,
  adminUpdateGenderVerification,
  adminUpdateUser,
  fetchAdminDashboardData,
  logAdminAction,
} from '../lib/store';
import type {
  AdminStats,
  AuditLogItem,
  GenderVerifiedStatus,
  InviteCode,
  ModerationBundle,
  ReportItem,
  User,
  UserRole,
  UserStatus,
} from '../types';
import { AdminCurriculumCmsPanel } from './AdminCurriculumCmsPanel';
import { AdminDiagnosticsPanel } from './AdminDiagnosticsPanel';
import { AdminVerifiedBadge, isPermanentAdminAccount } from './AdminVerifiedBadge';
import { Avatar } from './Avatar';

interface AdminDashboardViewProps {
  currentUser: User;
  onNavigateTab: (tab: 'notices' | 'polls' | 'hub') => void;
}

export function AdminDashboardView({ currentUser, onNavigateTab }: AdminDashboardViewProps) {
  const [subTab, setSubTab] = useState<
    'members' | 'moderation' | 'curriculum' | 'access' | 'audit' | 'seo' | 'diagnostics'
  >('members');
  const [modCategory, setModCategory] = useState<'posts' | 'comments' | 'messages'>('posts');
  const [modSearch, setModSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');
  const [userFilter, setUserFilter] = useState<'all' | 'flagged_or_pending' | 'female' | 'male'>('all');
  const [overrideGenderLock, setOverrideGenderLock] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('hsc_admin_gender_override') === '1';
    } catch {
      return false;
    }
  });
  const [modRoomFilter, setModRoomFilter] = useState<'all' | 'batch' | 'male_group' | 'female_group'>('all');

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [invites, setInvites] = useState<InviteCode[]>([]);
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [moderation, setModeration] = useState<ModerationBundle>({
    posts: [],
    comments: [],
    messages: [],
  });
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [auditFilter, setAuditFilter] = useState<'all' | 'gender_override' | 'moderation'>('all');
  const [seoSearch, setSeoSearch] = useState('');
  const [seoTestPath, setSeoTestPath] = useState('/hsc/physics/1st-paper');
  const [seoCheckBusy, setSeoCheckBusy] = useState(false);
  const [seoCheckReport, setSeoCheckReport] = useState<{
    checkedAt: string;
    sitemapOk: boolean;
    sitemapCount: number;
    sitemapClean: boolean;
    robotsOk: boolean;
    robotsAllowsHsc: boolean;
    robotsBlocksPrivate: boolean;
    error?: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [newCode, setNewCode] = useState('');
  const [newLabel, setNewLabel] = useState('HSC Student Invite');
  const [newMaxUses, setNewMaxUses] = useState(50);

  const [statusModal, setStatusModal] = useState<{
    userId: string;
    userName: string;
    targetStatus: 'suspended' | 'banned';
  } | null>(null);
  const [statusReason, setStatusReason] = useState('');
  const [confirmDeleteUserId, setConfirmDeleteUserId] = useState<string | null>(null);

  const [auditUser, setAuditUser] = useState<User | null>(null);
  const [auditNote, setAuditNote] = useState('');
  const [auditSelfieUrl, setAuditSelfieUrl] = useState('');
  const [auditSelfieLoading, setAuditSelfieLoading] = useState(false);
  const [auditSelfieError, setAuditSelfieError] = useState('');
  const [auditSaving, setAuditSaving] = useState(false);

  const seoRouteAudit = useMemo(() => {
    const entries = getAllPublicSeoRoutes();
    return entries.map((entry) => {
      const path = entry.loc.startsWith(CANONICAL_ORIGIN)
        ? entry.loc.slice(CANONICAL_ORIGIN.length) || '/'
        : '/';
      const resolved = matchPublicSeoRoute(path);
      const title = resolved?.title || '';
      const description = resolved?.description || '';
      const titleOk = title.length >= 24 && title.length <= 78;
      const descOk = description.length >= 70 && description.length <= 165;
      return {
        path,
        loc: entry.loc,
        priority: entry.priority,
        changefreq: entry.changefreq,
        kind: resolved?.kind || 'home',
        title,
        titleBn: resolved?.titleBn || '',
        description,
        titleOk,
        descOk,
      };
    });
  }, []);

  const privateExcludedSample = useMemo(
    () => [
      '/admin',
      '/dashboard',
      '/messages',
      '/profile',
      '/directory',
      '/monetize',
      '/login',
      '/signup',
      '/api/health',
    ],
    []
  );

  const handleRunLiveSeoCheck = useCallback(async () => {
    setSeoCheckBusy(true);
    try {
      const [sitemapRes, robotsRes] = await Promise.all([
        fetch(resolveApiUrl('/sitemap.xml'), { cache: 'no-store' }),
        fetch(resolveApiUrl('/robots.txt'), { cache: 'no-store' }),
      ]);
      const sitemapXml = sitemapRes.ok ? await sitemapRes.text() : '';
      const robotsTxt = robotsRes.ok ? await robotsRes.text() : '';
      const locMatches = sitemapXml.match(/<loc>[^<]+<\/loc>/g) || [];
      const hasPrivateLeak = /\/(admin|dashboard|messages|profile|directory|monetize|login|signup|api\/)/.test(
        sitemapXml
      );
      const hasRunAppLeak = sitemapXml.includes('.run.app');

      setSeoCheckReport({
        checkedAt: new Date().toLocaleTimeString(),
        sitemapOk: sitemapRes.ok && sitemapXml.includes('<urlset'),
        sitemapCount: locMatches.length,
        sitemapClean: !hasPrivateLeak && !hasRunAppLeak && sitemapXml.includes(CANONICAL_ORIGIN),
        robotsOk: robotsRes.ok,
        robotsAllowsHsc: robotsTxt.includes('Allow: /hsc/') || robotsTxt.includes('Allow: /'),
        robotsBlocksPrivate:
          robotsTxt.includes('Disallow: /admin') &&
          robotsTxt.includes('Disallow: /messages') &&
          robotsTxt.includes('Disallow: /api/'),
      });
    } catch (err) {
      setSeoCheckReport({
        checkedAt: new Date().toLocaleTimeString(),
        sitemapOk: false,
        sitemapCount: 0,
        sitemapClean: false,
        robotsOk: false,
        robotsAllowsHsc: false,
        robotsBlocksPrivate: false,
        error: err instanceof Error ? err.message : 'Live SEO endpoint check failed.',
      });
    } finally {
      setSeoCheckBusy(false);
    }
  }, []);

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

  useEffect(() => {
    let cancelled = false;
    let objectUrlToRevoke = '';
    const selfiePath = auditUser?.verification_selfie_url || '';

    setAuditSelfieUrl('');
    setAuditSelfieError('');

    if (!auditUser || !selfiePath) {
      setAuditSelfieLoading(false);
      return;
    }

    setAuditSelfieLoading(true);
    void fetchAuthenticatedFileUrl(selfiePath)
      .then((blobUrl) => {
        if (cancelled) {
          URL.revokeObjectURL(blobUrl);
          return;
        }
        objectUrlToRevoke = blobUrl;
        setAuditSelfieUrl(blobUrl);
      })
      .catch((err) => {
        if (!cancelled) {
          setAuditSelfieError(
            err instanceof Error ? err.message : 'Could not load private verification selfie.'
          );
        }
      })
      .finally(() => {
        if (!cancelled) setAuditSelfieLoading(false);
      });

    return () => {
      cancelled = true;
      if (objectUrlToRevoke) {
        URL.revokeObjectURL(objectUrlToRevoke);
      }
    };
  }, [auditUser]);

  const handleToggleOverride = () => {
    const prev = overrideGenderLock;
    const next = !prev;
    setOverrideGenderLock(next);
    try {
      window.localStorage.setItem('hsc_admin_gender_override', next ? '1' : '0');
    } catch {
      // Ignore storage failure
    }
    if (!next) {
      setModRoomFilter('all');
    }
    void logAdminAction({
      actorId: currentUser.id,
      targetUserId: currentUser.id,
      actionType: 'admin_gender_override',
      oldValue: prev ? 'override_enabled' : 'override_disabled',
      newValue: next ? 'override_enabled' : 'override_disabled',
      actorName: currentUser.full_name,
      actorEmail: currentUser.email,
      targetType: 'gender_rooms',
      timestamp: new Date().toISOString(),
      metadata: `Admin ${next ? 'enabled' : 'disabled'} gender-group override (Male-Only & Female-Only moderation ${
        next ? 'unlocked' : 'locked'
      }).`,
    }).then((entry) => {
      if (entry) {
        setAuditLogs((logs) => [entry, ...logs]);
      }
    });
  };

  const openAuditModal = (target: User) => {
    setAuditUser(target);
    setAuditNote(target.verification_note || '');
    setError('');
  };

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
      setFeedback(`Deleted account for ${fullName} from HSC ULTIMATE OS.`);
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
    type: 'post' | 'comment' | 'message',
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

  const handleGenderAuditDecision = async (targetUser: User, nextStatus: GenderVerifiedStatus) => {
    setAuditSaving(true);
    setError('');
    setFeedback('');
    try {
      const cleanNote =
        auditNote.trim() ||
        (nextStatus === 'flagged'
          ? 'Live camera verification requested by Admin.'
          : nextStatus === 'verified'
            ? 'Verified by Admin identity audit.'
            : '');
      await adminUpdateGenderVerification(currentUser, targetUser, nextStatus, cleanNote);
      setFeedback(
        `${targetUser.full_name} identity status updated to ${nextStatus.toUpperCase()}.`
      );
      setAuditUser(null);
      setAuditNote('');
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update identity verification status.');
    } finally {
      setAuditSaving(false);
    }
  };

  const pendingUsers = users.filter((u) => u.status === 'pending');
  const pendingSelfieUsers = users.filter(
    (u) =>
      !u.is_permanent_admin &&
      (u.gender_verified_status === 'pending' || u.gender_verified_status === 'flagged') &&
      Boolean(u.verification_selfie_url)
  );
  const reviewQueueCount = users.filter(
    (u) => u.gender_verified_status === 'flagged' || u.gender_verified_status === 'pending'
  ).length;
  const filteredUsers = users.filter((u) => {
    if (userFilter === 'flagged_or_pending') {
      if (u.gender_verified_status !== 'flagged' && u.gender_verified_status !== 'pending') {
        return false;
      }
    } else if (userFilter === 'female' && u.gender !== 'female') {
      return false;
    } else if (userFilter === 'male' && u.gender !== 'male') {
      return false;
    }

    const q = userSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      u.full_name.toLowerCase().includes(q) ||
      (u.google_display_name || '').toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.hsc_batch || '').toLowerCase().includes(q) ||
      (u.college_name || '').toLowerCase().includes(q) ||
      u.status.toLowerCase().includes(q) ||
      (u.gender_verified_status || '').toLowerCase().includes(q)
    );
  });

  const qMod = modSearch.trim().toLowerCase();
  const filteredPosts = moderation.posts.filter(
    (p) => !qMod || p.content.toLowerCase().includes(qMod) || p.author_name.toLowerCase().includes(qMod)
  );
  const filteredComments = moderation.comments.filter(
    (c) => !qMod || c.content.toLowerCase().includes(qMod) || c.author_name.toLowerCase().includes(qMod)
  );
  const visibleModerationMessages = moderation.messages.filter((m) => {
    if (!overrideGenderLock) {
      return m.room === 'batch';
    }
    if (modRoomFilter !== 'all' && m.room !== modRoomFilter) {
      return false;
    }
    return true;
  });
  const filteredMessages = visibleModerationMessages.filter(
    (m) =>
      !qMod ||
      m.content.toLowerCase().includes(qMod) ||
      m.sender_name.toLowerCase().includes(qMod) ||
      (m.attachment_name || '').toLowerCase().includes(qMod)
  );

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-xl font-bold tracking-tight">Platform Admin Console</h2>
            <AdminVerifiedBadge
              variant="pill"
              isPermanent={isPermanentAdminAccount(currentUser)}
            />
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Users &amp; roles, content moderation panel, HSC Curriculum CMS, SEO audit, and Furious performance diagnostics.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleOverride}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
              overrideGenderLock
                ? 'border-violet-500 bg-violet-600 text-white shadow-sm'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
            }`}
            title="Toggle Admin override to inspect and moderate Male-Only & Female-Only groups"
          >
            {overrideGenderLock ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            <span>
              {overrideGenderLock ? 'Group Override: ON' : 'Group Override: OFF'}
            </span>
          </button>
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
            Academic Hub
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
          { id: 'curriculum', label: 'Content CMS' },
          { id: 'access', label: 'Invite Codes' },
          { id: 'audit', label: 'Audit Logs' },
          { id: 'seo', label: `SEO & Search Console (${seoRouteAudit.length})` },
          { id: 'diagnostics', label: 'Diagnostics' },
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
                        {u.email}
                        {u.hsc_batch ? ` · ${u.hsc_batch}` : ''}
                        {u.college_name ? ` · ${u.college_name}` : ''} · Requested{' '}
                        {formatRelativeTime(u.created_at)}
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

          {pendingSelfieUsers.length > 0 && (
            <div className="rounded-2xl border border-amber-500/40 bg-amber-50/50 dark:bg-amber-950/15 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-amber-800 dark:text-amber-300 flex items-center gap-2">
                  <Camera className="h-4 w-4" />
                  <span>Live Photo Verification Queue ({pendingSelfieUsers.length})</span>
                </h3>
                <span className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  Private selfies visible only to Admin
                </span>
              </div>
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {pendingSelfieUsers.map((u) => (
                  <div key={u.id} className="py-2.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                        {u.full_name}
                        <span className="ml-2 text-xs font-normal capitalize text-zinc-500">
                          ({u.gender || 'Unset'} · {u.hsc_batch || 'HSC'})
                        </span>
                      </p>
                      <p className="text-xs text-zinc-500 truncate">
                        {u.email}
                        {u.verification_submitted_at
                          ? ` · Selfie submitted ${formatRelativeTime(u.verification_submitted_at)}`
                          : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openAuditModal(u)}
                      className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0"
                    >
                      <Fingerprint className="h-3.5 w-3.5" />
                      Inspect Selfie &amp; Decide
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-sm font-bold">Student &amp; Admin Controls</h3>
                  <p className="text-[11px] text-zinc-500">
                    Inspect Google Auth records, audit live selfie checks, and moderate student accounts.
                  </p>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="h-3.5 w-3.5 text-zinc-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search member, Google name, email..."
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-3 py-1.5 text-xs focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'all', label: `All (${users.length})` },
                  { id: 'flagged_or_pending', label: `Identity Review (${reviewQueueCount})` },
                  { id: 'female', label: `Female (${users.filter((u) => u.gender === 'female').length})` },
                  { id: 'male', label: `Male (${users.filter((u) => u.gender === 'male').length})` },
                ].map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setUserFilter(pill.id as typeof userFilter)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      userFilter === pill.id
                        ? pill.id === 'flagged_or_pending' && reviewQueueCount > 0
                          ? 'bg-amber-600 text-white'
                          : 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                        : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50">
                    <th className="py-2.5 px-4 font-medium">Member</th>
                    <th className="py-2.5 px-3 font-medium">Batch, Gender &amp; Audit</th>
                    <th className="py-2.5 px-3 font-medium">Role</th>
                    <th className="py-2.5 px-3 font-medium">Status</th>
                    <th className="py-2.5 px-4 font-medium text-right">Admin Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                  {filteredUsers.map((u) => {
                    const isLockedPermanent = Boolean(u.is_permanent_admin);
                    const isSelf = u.id === currentUser.id;
                    const vStatus = u.gender_verified_status || 'unverified';

                    return (
                      <tr key={u.id} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30">
                        <td className="py-2.5 px-4">
                          <div className="flex items-center gap-2.5">
                            <Avatar name={u.full_name} src={u.avatar_url} size="xs" />
                            <div>
                              <p className="font-semibold text-zinc-950 dark:text-zinc-50 flex flex-wrap items-center gap-1.5">
                                <span>{u.full_name}</span>
                                {vStatus === 'verified' && (
                                  <BadgeCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                                )}
                                {u.role === 'admin' && (
                                  <AdminVerifiedBadge
                                    variant="compact"
                                    isPermanent={isLockedPermanent}
                                  />
                                )}
                              </p>
                              <p className="text-[11px] text-zinc-500">
                                {u.email}
                                {u.google_display_name && u.google_display_name !== u.full_name
                                  ? ` · Google: ${u.google_display_name}`
                                  : ''}
                                {u.college_name ? ` · ${u.college_name}` : ''}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-zinc-600 dark:text-zinc-400">
                          <div>
                            {u.hsc_batch || '—'}
                            {u.gender ? ` · ${u.gender === 'male' ? 'Male' : 'Female'}` : ''}
                            {u.date_of_birth ? ` · DOB ${u.date_of_birth}` : ''}
                          </div>
                          <div className="mt-1">
                            <span
                              className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                                vStatus === 'verified'
                                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                  : vStatus === 'pending'
                                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                    : vStatus === 'flagged'
                                      ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                                      : 'bg-zinc-200/70 dark:bg-zinc-800 text-zinc-500'
                              }`}
                            >
                              {vStatus === 'verified'
                                ? 'ID Verified'
                                : vStatus === 'pending'
                                  ? 'Selfie Pending'
                                  : vStatus === 'flagged'
                                    ? 'Flagged'
                                    : 'Unverified'}
                            </span>
                          </div>
                        </td>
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
                            <p
                              className="text-[10px] text-zinc-500 max-w-[160px] truncate"
                              title={u.status_reason}
                            >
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
                                onClick={() => openAuditModal(u)}
                                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium ${
                                  vStatus === 'flagged' || vStatus === 'pending'
                                    ? 'border-amber-400 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                                    : 'border-zinc-200 dark:border-zinc-800 hover:border-violet-500'
                                }`}
                              >
                                <Fingerprint className="h-3 w-3" />
                                Audit ID
                              </button>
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
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {rep.target_type === 'profile' && (() => {
                          const matchedUser = users.find((u) => u.id === rep.target_id);
                          return matchedUser ? (
                            <button
                              type="button"
                              onClick={() => openAuditModal(matchedUser)}
                              className="inline-flex items-center gap-1 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-500/20"
                            >
                              <Fingerprint className="h-3.5 w-3.5" />
                              Inspect ID
                            </button>
                          ) : null;
                        })()}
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
                          {rep.target_type === 'profile' ? 'Flag Fake ID' : 'Remove Content'}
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

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-sm font-bold">Live Content Moderation Panel</h3>
                <p className="text-[11px] text-zinc-500">
                  Inspect, remove content, or suspend/ban offending authors across study posts, comments, and study chats.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleToggleOverride}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    overrideGenderLock
                      ? 'border-violet-500 bg-violet-600/15 text-violet-700 dark:text-violet-300'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                  }`}
                >
                  {overrideGenderLock ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  <span>{overrideGenderLock ? 'Gender Rooms Unlocked' : 'Override to View Gender Rooms'}</span>
                </button>
                <div className="relative flex-1 sm:w-56">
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
            </div>

            <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 bg-zinc-50/60 dark:bg-zinc-900/40">
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {[
                  { id: 'posts', label: `Posts (${moderation.posts.length})` },
                  { id: 'comments', label: `Comments (${moderation.comments.length})` },
                  { id: 'messages', label: `Study Chat (${visibleModerationMessages.length})` },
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

              {modCategory === 'messages' && overrideGenderLock && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'all', label: 'All Rooms' },
                    { id: 'batch', label: 'Batch' },
                    { id: 'male_group', label: 'Male Group' },
                    { id: 'female_group', label: 'Female Group' },
                  ].map((rf) => (
                    <button
                      key={rf.id}
                      type="button"
                      onClick={() => setModRoomFilter(rf.id as typeof modRoomFilter)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        modRoomFilter === rf.id
                          ? 'bg-violet-600 text-white'
                          : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800'
                      }`}
                    >
                      {rf.label}
                    </button>
                  ))}
                </div>
              )}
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
                          <span className="tabular-nums">{formatRelativeTime(p.created_at)}</span>
                        </p>
                        <p className="text-sm text-zinc-800 dark:text-zinc-200 mt-0.5 break-words">
                          {p.content || (p.voice_url ? '[Voice Note Post]' : '[Photo Post]')}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {!p.author_is_permanent &&
                          p.user_id !== currentUser.id &&
                          p.author_status === 'approved' && (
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
                          Post #{c.post_id.slice(-6)} ·{' '}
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

              {modCategory === 'messages' && (
                <>
                  {!overrideGenderLock && (
                    <div className="px-4 py-2.5 bg-amber-50/70 dark:bg-amber-950/20 text-[11px] text-amber-800 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2">
                      <span>
                        Male-Only and Female-Only study chats are hidden by default. Enable Admin Override to view &amp; moderate all gender groups.
                      </span>
                      <button
                        type="button"
                        onClick={handleToggleOverride}
                        className="rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-amber-500"
                      >
                        Enable Override
                      </button>
                    </div>
                  )}
                  {filteredMessages.length === 0 ? (
                    <p className="p-6 text-center text-xs text-zinc-500">No matching messages.</p>
                  ) : (
                    filteredMessages.map((m) => (
                      <div key={m.id} className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-zinc-500 flex flex-wrap items-center gap-1.5">
                            <strong className="text-zinc-900 dark:text-zinc-100">{m.sender_name}</strong>
                            {overrideGenderLock && (
                              <span
                                className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                                  m.room === 'female_group'
                                    ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                                    : m.room === 'male_group'
                                      ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                                      : 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                                }`}
                              >
                                {m.room === 'female_group'
                                  ? 'Female Group'
                                  : m.room === 'male_group'
                                    ? 'Male Group'
                                    : 'Batch Room'}
                              </span>
                            )}
                            <span>·</span>
                            <span className="tabular-nums">{formatRelativeTime(m.created_at)}</span>
                          </p>
                          <p className="text-sm text-zinc-800 dark:text-zinc-200 truncate mt-0.5">
                            {m.content ||
                              (m.attachment_name
                                ? `[File: ${m.attachment_name}]`
                                : m.voice_url
                                  ? '[Voice Message]'
                                  : '[Image Attachment]')}
                          </p>
                        </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {!m.author_is_permanent &&
                          m.sender_id !== currentUser.id &&
                          m.sender_status === 'approved' && (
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
                          onClick={() => handleModerateDelete('message', m.id, m.room)}
                          className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    ))
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      ) : subTab === 'access' ? (
        <div className="space-y-6">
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
                placeholder="Label (e.g. HSC 2027 Invite)"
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
      ) : subTab === 'audit' ? (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 bg-zinc-50/70 dark:bg-zinc-900/40">
            <div>
              <h3 className="font-display text-sm font-bold">Security &amp; Moderation Audit Logs</h3>
              <p className="text-[11px] text-zinc-500">
                Tracks gender selections/changes, Admin override toggles, identity verification audits, and moderation actions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all', label: `All (${auditLogs.length})` },
                {
                  id: 'gender_override',
                  label: `Gender & Overrides (${
                    auditLogs.filter(
                      (l) =>
                        l.action.includes('gender') ||
                        l.action.includes('override')
                    ).length
                  })`,
                },
                { id: 'moderation', label: 'Users & Moderation' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setAuditFilter(pill.id as typeof auditFilter)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    auditFilter === pill.id
                      ? 'bg-violet-600 text-white'
                      : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50">
                  <th className="py-2.5 px-4 font-medium">Timestamp</th>
                  <th className="py-2.5 px-3 font-medium">Actor</th>
                  <th className="py-2.5 px-3 font-medium">User ID</th>
                  <th className="py-2.5 px-3 font-medium">Action</th>
                  <th className="py-2.5 px-3 font-medium">Previous &rarr; New</th>
                  <th className="py-2.5 px-4 font-medium">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900 font-mono">
                {auditLogs
                  .filter((log) => {
                    const isGenderOrOverride =
                      log.action.includes('gender') || log.action.includes('override');
                    if (auditFilter === 'gender_override') return isGenderOrOverride;
                    if (auditFilter === 'moderation') return !isGenderOrOverride;
                    return true;
                  })
                  .map((log) => (
                    <tr key={log.id} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30">
                      <td
                        className="py-2.5 px-4 text-zinc-500 tabular-nums whitespace-nowrap"
                        title={log.timestamp || log.created_at}
                      >
                        {formatRelativeTime(log.timestamp || log.created_at)}
                      </td>
                      <td className="py-2.5 px-3 text-zinc-800 dark:text-zinc-200">
                        <div>{log.actor_name || 'System'}</div>
                        {log.actor_id && (
                          <div className="text-[10px] text-zinc-400 truncate max-w-[130px]" title={log.actor_id}>
                            {log.actor_id}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-zinc-500 text-[11px]">
                        <span className="inline-block truncate max-w-[130px]" title={log.user_id || log.target_id || ''}>
                          {log.user_id || log.target_id || '—'}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-violet-600 dark:text-violet-400 font-medium whitespace-nowrap">
                        {log.action}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        {log.previous_value || log.new_value ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-zinc-100 dark:bg-zinc-900 px-2 py-0.5 text-[11px]">
                            <span className="text-zinc-500">{log.previous_value || '—'}</span>
                            <span className="text-zinc-400">&rarr;</span>
                            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                              {log.new_value || '—'}
                            </span>
                          </span>
                        ) : (
                          <span className="text-zinc-400">—</span>
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-zinc-600 dark:text-zinc-400 max-w-xs truncate" title={log.metadata}>
                        {log.metadata || `${log.target_type}${log.target_id ? ` #${log.target_id}` : ''}`}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : subTab === 'seo' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5">
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Indexable Public Routes</p>
              <p className="font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50 mt-1">
                {seoRouteAudit.length}
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5">
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Title Length Audit</p>
              <p className="font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400 mt-1">
                {seoRouteAudit.filter((r) => r.titleOk).length}/{seoRouteAudit.length}
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5">
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Meta Description Audit</p>
              <p className="font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400 mt-1">
                {seoRouteAudit.filter((r) => r.descOk).length}/{seoRouteAudit.length}
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3.5">
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Private Noindex Guards</p>
              <p className="font-mono text-2xl font-bold tabular-nums text-violet-600 dark:text-violet-400 mt-1">
                {privateExcludedSample.filter((p) => isPrivateNoIndexRoute(p)).length}/
                {privateExcludedSample.length}
              </p>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-violet-500" />
                  <h3 className="font-display text-sm font-bold">Live Crawler &amp; Sitemap Audit</h3>
                </div>
                <button
                  type="button"
                  disabled={seoCheckBusy}
                  onClick={() => void handleRunLiveSeoCheck()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${seoCheckBusy ? 'animate-spin' : ''}`} />
                  {seoCheckBusy ? 'Checking...' : 'Verify /sitemap.xml & /robots.txt Live'}
                </button>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Runs live HTTP verification against the active server endpoints to confirm XML sitemap count, canonical domain hygiene, and strict private-route exclusions.
              </p>

              {seoCheckReport ? (
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[11px] text-zinc-500">
                    <span>Last Verified</span>
                    <span className="font-mono">{seoCheckReport.checkedAt}</span>
                  </div>
                  {seoCheckReport.error && (
                    <p className="text-rose-600 dark:text-rose-400">{seoCheckReport.error}</p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          seoCheckReport.sitemapOk ? 'text-emerald-500' : 'text-rose-500'
                        }`}
                      />
                      <span>
                        /sitemap.xml ({seoCheckReport.sitemapCount} URLs)
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          seoCheckReport.sitemapClean ? 'text-emerald-500' : 'text-rose-500'
                        }`}
                      />
                      <span>
                        {seoCheckReport.sitemapClean ? 'Zero private/.run.app leaks' : 'Sitemap hygiene warning'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          seoCheckReport.robotsOk && seoCheckReport.robotsAllowsHsc
                            ? 'text-emerald-500'
                            : 'text-rose-500'
                        }`}
                      />
                      <span>/robots.txt allows /hsc/*</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          seoCheckReport.robotsBlocksPrivate ? 'text-emerald-500' : 'text-rose-500'
                        }`}
                      />
                      <span>Private paths disallowed</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 p-3 text-xs text-zinc-500">
                  Click the verification button to inspect live server responses for{' '}
                  <span className="font-mono">/sitemap.xml</span> and{' '}
                  <span className="font-mono">/robots.txt</span>.
                </div>
              )}

              <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  Route Status &amp; Indexability Simulator
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={seoTestPath}
                    onChange={(e) => setSeoTestPath(e.target.value)}
                    placeholder="/hsc/physics/1st-paper or /admin"
                    className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-mono focus:border-violet-500 focus:outline-none"
                  />
                </div>
                {(() => {
                  const raw = seoTestPath.trim() || '/';
                  const normalized = raw.startsWith('/') ? raw : `/${raw}`;
                  const isPriv = isPrivateNoIndexRoute(normalized);
                  const matched = isPriv ? null : matchPublicSeoRoute(normalized);
                  return (
                    <div className="rounded-xl bg-zinc-50 dark:bg-zinc-900/60 px-3 py-2 text-xs space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-zinc-700 dark:text-zinc-200">{normalized}</span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                            isPriv
                              ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                              : matched
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                          }`}
                        >
                          {isPriv
                            ? 'HTTP 200 · Private (noindex, nofollow)'
                            : matched
                              ? `HTTP 200 · Indexable (${matched.kind})`
                              : 'HTTP 404 · Unknown Public Route (noindex)'}
                        </span>
                      </div>
                      {matched && (
                        <p className="text-[11px] text-zinc-500 truncate">
                          Canonical: {matched.canonicalUrl}
                        </p>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <h3 className="font-display text-sm font-bold">Google Search Console Configuration</h3>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Real search impressions, clicks, and crawl stats are recorded inside Google Search Console (never simulated locally). Verify using these active credentials:
              </p>
              <div className="space-y-2 text-xs">
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-2.5">
                  <p className="text-[11px] text-zinc-500">Canonical Domain</p>
                  <p className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                    {CANONICAL_ORIGIN}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-2.5">
                  <p className="text-[11px] text-zinc-500">Submitted XML Sitemap URL</p>
                  <p className="font-mono font-semibold text-violet-600 dark:text-violet-400 break-all">
                    {CANONICAL_ORIGIN}/sitemap.xml
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-2.5">
                  <p className="text-[11px] text-zinc-500">Verification Meta Token &amp; HTML File</p>
                  <p className="font-mono text-[11px] text-zinc-800 dark:text-zinc-200 break-all">
                    nB6G5Cmpn8XbbshPVIDwvsN0hs6thx-zdZNMnOb9uh8
                  </p>
                  <p className="font-mono text-[11px] text-zinc-500 mt-0.5">
                    /googled014308013e62c59.html
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href="/sitemap.xml"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open sitemap.xml
                  </a>
                  <a
                    href="/robots.txt"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open robots.txt
                  </a>
                  <a
                    href="https://search.google.com/search-console"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3 py-1.5 text-xs font-semibold hover:opacity-90"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Search Console
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 bg-zinc-50/70 dark:bg-zinc-900/40">
              <div>
                <h3 className="font-display text-sm font-bold">
                  Indexable Public SEO Route Inventory ({seoRouteAudit.length} Pages)
                </h3>
                <p className="text-[11px] text-zinc-500">
                  Bilingual English + বাংলা pages with dynamic canonical tags, hreflang, and Schema.org JSON-LD.
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="h-3.5 w-3.5 text-zinc-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={seoSearch}
                  onChange={(e) => setSeoSearch(e.target.value)}
                  placeholder="Filter /hsc/* path or title..."
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-3 py-1.5 text-xs focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto max-h-[28rem] overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50">
                    <th className="py-2.5 px-4 font-medium">Path</th>
                    <th className="py-2.5 px-3 font-medium">Type</th>
                    <th className="py-2.5 px-3 font-medium">Title &amp; Meta Audit</th>
                    <th className="py-2.5 px-3 font-medium text-right">Priority</th>
                    <th className="py-2.5 px-4 font-medium text-right">Preview</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                  {seoRouteAudit
                    .filter((item) => {
                      const q = seoSearch.trim().toLowerCase();
                      if (!q) return true;
                      return (
                        item.path.toLowerCase().includes(q) ||
                        item.title.toLowerCase().includes(q) ||
                        item.titleBn.toLowerCase().includes(q)
                      );
                    })
                    .map((item) => (
                      <tr key={item.path} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30">
                        <td className="py-2.5 px-4 font-mono text-violet-600 dark:text-violet-400 whitespace-nowrap">
                          {item.path}
                        </td>
                        <td className="py-2.5 px-3 capitalize text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
                          {item.kind.replace('_', ' ')}
                        </td>
                        <td className="py-2.5 px-3 max-w-md">
                          <p className="font-medium text-zinc-900 dark:text-zinc-100 truncate" title={item.title}>
                            {item.title}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 mt-0.5 text-[10px]">
                            <span
                              className={
                                item.titleOk
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-amber-600 dark:text-amber-400'
                              }
                            >
                              Title: {item.title.length} chars
                            </span>
                            <span
                              className={
                                item.descOk
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-amber-600 dark:text-amber-400'
                              }
                            >
                              Desc: {item.description.length} chars
                            </span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 font-mono text-right text-zinc-500">
                          {item.priority}
                        </td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">
                          <a
                            href={item.path}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-1 text-[11px] font-medium hover:border-violet-500"
                          >
                            <ExternalLink className="h-3 w-3" />
                            View
                          </a>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : subTab === 'curriculum' ? (
        <AdminCurriculumCmsPanel currentUser={currentUser} />
      ) : (
        <AdminDiagnosticsPanel />
      )}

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
                : `Suspending ${statusModal.userName} temporarily locks their access to the HSC ULTIMATE OS feed, chat, and community tools.`}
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
      {auditUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-400">
                  <Fingerprint className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                    Identity &amp; Gender Audit Inspector
                  </h3>
                  <p className="text-xs text-zinc-500">
                    Private Admin comparison of Claimed Profile vs. Google Auth Record &amp; Live Selfie.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAuditUser(null);
                  setAuditNote('');
                }}
                aria-label="Close audit inspector"
                className="h-8 w-8 flex items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {(auditUser.gender_verified_status === 'flagged' ||
              (auditUser.google_display_name &&
                auditUser.google_display_name.toLowerCase().trim() !==
                  auditUser.full_name.toLowerCase().trim())) && (
              <div className="rounded-xl border border-amber-300 dark:border-amber-800/70 bg-amber-50 dark:bg-amber-950/30 p-3 flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-200">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Identity Review Alert</p>
                  <p className="mt-0.5">
                    {auditUser.gender_verified_status === 'flagged'
                      ? 'This account is currently flagged and restricted from gender-only groups until verified.'
                      : 'Claimed profile name differs from Google Auth display name. Inspect live camera selfie before trusting.'}
                  </p>
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                  Claimed Student Profile
                </p>
                <div className="flex items-center gap-3">
                  <Avatar name={auditUser.full_name} src={auditUser.avatar_url} size="md" />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-zinc-950 dark:text-zinc-50 truncate">
                      {auditUser.full_name}
                    </p>
                    <p className="text-xs text-zinc-500 capitalize">
                      Gender: {auditUser.gender || 'Unset'} · {auditUser.hsc_batch || 'No Batch'}
                    </p>
                    {auditUser.date_of_birth && (
                      <p className="text-[11px] font-mono text-zinc-600 dark:text-zinc-300">
                        DOB: {auditUser.date_of_birth}
                      </p>
                    )}
                    {auditUser.college_name && (
                      <p className="text-[11px] text-zinc-500 truncate">{auditUser.college_name}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                  Immutable Google Auth Record
                </p>
                <div className="flex items-center gap-3">
                  {auditUser.google_photo_url ? (
                    <img
                      src={auditUser.google_photo_url}
                      alt="Google account"
                      className="h-11 w-11 rounded-full object-cover border border-zinc-200 dark:border-zinc-700 shrink-0"
                    />
                  ) : (
                    <Avatar name={auditUser.google_display_name || auditUser.email} size="md" />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-zinc-950 dark:text-zinc-50 truncate">
                      {auditUser.google_display_name || 'No Google Display Name'}
                    </p>
                    <p className="text-xs text-zinc-500 truncate">{auditUser.email}</p>
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                      {auditUser.google_email_verified ? 'Google Email Verified' : 'Email Unverified'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold flex items-center gap-1.5">
                  <Camera className="h-4 w-4 text-violet-500" />
                  <span>Private Live Camera Verification Selfie</span>
                </p>
                <span className="text-[11px] text-zinc-500">
                  {auditUser.verification_submitted_at
                    ? `Submitted ${formatRelativeTime(auditUser.verification_submitted_at)}`
                    : 'Not submitted yet'}
                </span>
              </div>

              {auditSelfieLoading ? (
                <p className="py-8 text-center text-xs text-zinc-500">
                  Decrypting &amp; loading private verification selfie...
                </p>
              ) : auditSelfieError ? (
                <p className="py-4 text-center text-xs text-rose-500">{auditSelfieError}</p>
              ) : auditSelfieUrl ? (
                <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 flex justify-center">
                  <img
                    src={auditSelfieUrl}
                    alt={`Live verification selfie for ${auditUser.full_name}`}
                    className="max-h-72 w-auto object-contain"
                  />
                </div>
              ) : (
                <p className="py-6 text-center text-xs text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50 rounded-xl">
                  This user has not captured a live camera verification selfie yet. Flag the account to require live verification before accessing gender-only rooms.
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Admin Audit Note (visible only to student &amp; Admin)
              </label>
              <input
                type="text"
                maxLength={280}
                value={auditNote}
                onChange={(e) => setAuditNote(e.target.value)}
                placeholder="e.g. Selfie matches female student profile / Suspected male account in female group"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2 text-xs focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
              <div className="flex flex-wrap items-center gap-2">
                {auditUser.status === 'approved' && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const target = auditUser;
                        setAuditUser(null);
                        setStatusModal({
                          userId: target.id,
                          userName: target.full_name,
                          targetStatus: 'suspended',
                        });
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-amber-300 dark:border-amber-800 px-3 py-2 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/30"
                    >
                      <PauseCircle className="h-3.5 w-3.5" />
                      Suspend
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const target = auditUser;
                        setAuditUser(null);
                        setStatusModal({
                          userId: target.id,
                          userName: target.full_name,
                          targetStatus: 'banned',
                        });
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-rose-300 dark:border-rose-800 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                    >
                      <Ban className="h-3.5 w-3.5" />
                      Ban Fake ID
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={auditSaving}
                  onClick={() => void handleGenderAuditDecision(auditUser, 'flagged')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 disabled:opacity-50"
                >
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Flag &amp; Require Live Selfie
                </button>
                <button
                  type="button"
                  disabled={auditSaving}
                  onClick={() => void handleGenderAuditDecision(auditUser, 'verified')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Approve Verified
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
