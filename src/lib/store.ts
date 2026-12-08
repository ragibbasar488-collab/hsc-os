import type { User as FirebaseUser } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { resolveApiUrl } from './runtimeOrigin';
import {
  BATCH_SECTIONS,
  isOfficialAcademicGroup,
  isUserOnline,
  isValidDateOfBirth,
  isValidHscBatch,
  normalizeAcademicGroup,
  PERMANENT_ADMIN_EMAIL,
  sanitizeFilename,
  validateSafeAttachmentUrl,
  validateSafeExternalUrl,
} from './api';
import { db, firebaseAuth, handleFirestoreError, OperationType } from './firebase';
import { DEFAULT_MONETIZATION_SETTINGS } from './publicDefaults';
import { sendRemotePushAlert } from './pushClient';
import { isAdminAccount, isValidGender } from './social';

export { DEFAULT_MONETIZATION_SETTINGS };
import type {
  AdminStats,
  AuditLogItem,
  BookmarkItem,
  BookmarkItemType,
  CallIceCandidate,
  CallSession,
  CallStatus,
  CallType,
  ChatAttachment,
  ChatMessage,
  ChatRoomKind,
  ConversationPeer,
  CurriculumModule,
  CurriculumModuleType,
  CurriculumStream,
  FlashcardDeck,
  FlashcardItem,
  Friendship,
  FriendshipStatus,
  GameId,
  GameScore,
  GenderVerifiedStatus,
  GroupEnrollmentRow,
  InviteCode,
  MockTestScore,
  MockTestSubjectId,
  ModerationBundle,
  MonetizationSettings,
  Notice,
  NoticeCategory,
  PayoutSecrets,
  Poll,
  PollOption,
  Post,
  PostComment,
  ProOrder,
  ProPass,
  ReportItem,
  SharedStudyDocument,
  SponsorAd,
  StudyRoom,
  StudyRoomCheckin,
  StudyRoomCheckinKind,
  StudyRoomControlMode,
  StudyRoomFocusStatus,
  StudyRoomMode,
  StudyRoomParticipant,
  StudyRoomTimerPhase,
  StudyRoomTimerStatus,
  StudyRoomTrackId,
  StudyStreak,
  SupporterWallEntry,
  SupportTransaction,
  User,
  UserBlock,
  UserGender,
  UserRole,
  UserStatus,
} from '../types';

function makeId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function nowIso(): string {
  return new Date().toISOString();
}

function clampString(value: string, maxLen: number): string {
  return (value || '').trim().slice(0, maxLen);
}

const VALID_NOTICE_CATEGORIES: readonly NoticeCategory[] = [
  'Academic Update',
  'Exam & Routine',
  'Study Resources',
  'General Notice',
];

function normalizeNoticeCategory(raw?: unknown): NoticeCategory {
  const val = String(raw || '').trim();
  if ((VALID_NOTICE_CATEGORIES as readonly string[]).includes(val)) {
    return val as NoticeCategory;
  }
  return 'General Notice';
}

const postLikeCache = new Map<string, boolean>();
const pollVoteCache = new Map<string, string | null>();

interface SharedStreamEntry<T> {
  hasValue: boolean;
  lastValue: T | undefined;
  listeners: Set<(val: T) => void>;
  errorListeners: Set<(err: Error) => void>;
  unsubscribe: Unsubscribe | null;
}

const sharedStreams = new Map<string, SharedStreamEntry<unknown>>();

function subscribeSharedStream<T>(
  key: string,
  createUpstream: (
    emit: (val: T) => void,
    emitError: (err: Error) => void
  ) => Unsubscribe,
  onUpdate: (val: T) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  let entry = sharedStreams.get(key) as SharedStreamEntry<T> | undefined;
  if (!entry) {
    entry = {
      hasValue: false,
      lastValue: undefined,
      listeners: new Set(),
      errorListeners: new Set(),
      unsubscribe: null,
    };
    sharedStreams.set(key, entry as SharedStreamEntry<unknown>);
    const targetEntry = entry;
    targetEntry.unsubscribe = createUpstream(
      (val) => {
        targetEntry.hasValue = true;
        targetEntry.lastValue = val;
        targetEntry.listeners.forEach((cb) => cb(val));
      },
      (err) => {
        targetEntry.errorListeners.forEach((cb) => cb(err));
      }
    );
  }

  entry.listeners.add(onUpdate);
  if (onErr) entry.errorListeners.add(onErr);
  if (entry.hasValue && entry.lastValue !== undefined) {
    queueMicrotask(() => {
      if (entry?.listeners.has(onUpdate) && entry.lastValue !== undefined) {
        onUpdate(entry.lastValue);
      }
    });
  }

  let unsubscribed = false;
  return () => {
    if (unsubscribed) return;
    unsubscribed = true;
    const current = sharedStreams.get(key) as SharedStreamEntry<T> | undefined;
    if (!current) return;
    current.listeners.delete(onUpdate);
    if (onErr) current.errorListeners.delete(onErr);
    if (current.listeners.size === 0) {
      current.unsubscribe?.();
      sharedStreams.delete(key);
    }
  };
}

function normalizeUserGender(raw?: unknown): UserGender | '' {
  const val = String(raw || '').trim().toLowerCase();
  if (val === 'male' || val === 'female') return val;
  return '';
}

function normalizeGenderVerifiedStatus(raw?: unknown): GenderVerifiedStatus {
  const val = String(raw || '').trim().toLowerCase();
  if (val === 'pending' || val === 'verified' || val === 'flagged') return val;
  return 'unverified';
}

function mapProfileToUser(
  uid: string,
  profile: Record<string, unknown>,
  priv?: Record<string, unknown> | null
): User {
  const lastSeen = String(profile.last_seen_at || '');
  return {
    id: uid,
    email: String(priv?.email || ''),
    full_name: String(profile.full_name || 'HSC Student'),
    nickname: String(profile.nickname || ''),
    section: normalizeAcademicGroup(String(profile.section || '')),
    gender: normalizeUserGender(profile.gender),
    gender_verified_status: normalizeGenderVerifiedStatus(profile.gender_verified_status),
    google_display_name: priv?.google_display_name ? String(priv.google_display_name) : undefined,
    google_photo_url: priv?.google_photo_url ? String(priv.google_photo_url) : undefined,
    google_email_verified:
      priv && typeof priv.google_email_verified === 'boolean' ? priv.google_email_verified : undefined,
    verification_selfie_url: priv?.verification_selfie_url ? String(priv.verification_selfie_url) : undefined,
    verification_submitted_at: priv?.verification_submitted_at
      ? String(priv.verification_submitted_at)
      : undefined,
    verification_note: priv?.verification_note ? String(priv.verification_note) : undefined,
    date_of_birth: String(priv?.date_of_birth || ''),
    hsc_batch: String(profile.hsc_batch || ''),
    college_name: String(profile.college_name || ''),
    bio: String(profile.bio || ''),
    avatar_url: String(profile.avatar_url || ''),
    tshirt_size: String(profile.tshirt_size || ''),
    role: (profile.role === 'admin' ? 'admin' : 'student') as UserRole,
    status: (profile.status || 'pending') as UserStatus,
    status_reason: String(priv?.status_reason || ''),
    is_permanent_admin: Boolean(profile.is_permanent_admin),
    profile_completed: Number(profile.profile_completed || 0),
    last_seen_at: lastSeen,
    created_at: String(profile.created_at || ''),
    is_online: isUserOnline(lastSeen),
  };
}

async function writeAuditLog(
  actor: { id: string; full_name: string; email: string },
  action: string,
  targetType: string,
  targetId: string,
  metadata = '',
  details?: {
    userId?: string;
    previousValue?: string;
    newValue?: string;
    timestamp?: string;
  }
): Promise<AuditLogItem | null> {
  const id = makeId('log');
  const ts = details?.timestamp || nowIso();
  const entry = {
    user_id: clampString(details?.userId || targetId || actor.id, 128),
    previous_value: clampString(details?.previousValue ?? '', 120),
    new_value: clampString(details?.newValue ?? '', 120),
    timestamp: ts,
    actor_id: clampString(actor.id, 128),
    actor_name: clampString(actor.full_name, 120),
    actor_email: clampString(actor.email, 160),
    action: clampString(action, 100),
    target_type: clampString(targetType, 60),
    target_id: clampString(targetId, 128),
    metadata: clampString(metadata, 400),
    created_at: ts,
  };
  try {
    await setDoc(doc(db, 'audit_logs', id), entry);
    return {
      id,
      ...entry,
    };
  } catch (err) {
    console.warn('Audit log write skipped:', err);
    return null;
  }
}

export interface LogAdminActionParams {
  actorId: string;
  targetUserId: string;
  actionType: string;
  oldValue: string;
  newValue: string;
  actorName?: string;
  actorEmail?: string;
  targetType?: string;
  metadata?: string;
  timestamp?: string;
}

export async function logAdminAction(
  params: LogAdminActionParams
): Promise<AuditLogItem | null> {
  const currentAuthUser = firebaseAuth.currentUser;
  const actorId = clampString(params.actorId || currentAuthUser?.uid || '', 128);
  if (!actorId) return null;
  const targetUserId = clampString(params.targetUserId || actorId, 128);
  const actorName = clampString(params.actorName || currentAuthUser?.displayName || 'System', 120);
  const actorEmail = clampString(params.actorEmail || currentAuthUser?.email || '', 160);
  const ts = params.timestamp || nowIso();

  return writeAuditLog(
    { id: actorId, full_name: actorName, email: actorEmail },
    params.actionType,
    params.targetType || 'user',
    targetUserId,
    params.metadata ||
      `${params.actionType}: ${params.oldValue || 'none'} -> ${params.newValue || 'none'}`,
    {
      userId: targetUserId,
      previousValue: params.oldValue,
      newValue: params.newValue,
      timestamp: ts,
    }
  );
}

export interface PrimaryIdentityValidationResult {
  providerId: string;
  email: string;
  displayName: string;
  photoURL: string;
  emailVerified: boolean;
}

export function validatePrimaryIdentityProvider(
  fbUser: FirebaseUser
): PrimaryIdentityValidationResult {
  const providers = Array.isArray(fbUser.providerData) ? fbUser.providerData : [];
  const primaryProvider =
    providers.find((p) => p?.providerId === 'google.com') || providers[0] || null;
  const primaryEmail = (primaryProvider?.email || fbUser.email || '').trim().toLowerCase();
  const accountEmail = (fbUser.email || '').trim().toLowerCase();

  if (!primaryProvider || !primaryProvider.providerId) {
    throw new Error('No verified primary identity provider was returned for this account.');
  }
  if (!primaryEmail || !accountEmail || !primaryEmail.includes('@')) {
    throw new Error('Your primary identity provider did not provide a valid email address.');
  }
  if (primaryEmail !== accountEmail) {
    throw new Error('Primary identity provider email mismatch detected. Please sign in again.');
  }
  if (!fbUser.emailVerified && accountEmail !== PERMANENT_ADMIN_EMAIL) {
    throw new Error(
      'Your primary identity provider email must be verified before continuing.'
    );
  }

  return {
    providerId: primaryProvider.providerId,
    email: primaryEmail,
    displayName: clampString(primaryProvider.displayName || fbUser.displayName || '', 120),
    photoURL: clampString(primaryProvider.photoURL || fbUser.photoURL || '', 1024),
    emailVerified: Boolean(fbUser.emailVerified),
  };
}

export function verifyGenderGroupAccess(
  user: User,
  room: 'male_group' | 'female_group'
): { allowed: boolean; reason: string } {
  if (isAdminAccount(user)) {
    return { allowed: true, reason: '' };
  }
  if (user.gender_verified_status === 'flagged') {
    return {
      allowed: false,
      reason:
        'Your gender verification status is flagged for review. Gender-filtered rooms are locked until verified.',
    };
  }
  const requiredGender: UserGender = room === 'male_group' ? 'male' : 'female';
  if (!isValidGender(user.gender) || user.gender !== requiredGender) {
    return {
      allowed: false,
      reason:
        room === 'male_group'
          ? 'Access denied: Male-Only Group is strictly restricted to verified Male members.'
          : 'Access denied: Female-Only Group is strictly restricted to verified Female members.',
    };
  }
  return { allowed: true, reason: '' };
}

export async function logCrossGenderAccessAttempt(
  user: User,
  room: 'male_group' | 'female_group',
  source: string
): Promise<AuditLogItem | null> {
  return logAdminAction({
    actorId: user.id,
    targetUserId: user.id,
    actionType: 'cross_gender_access_blocked',
    oldValue: user.gender || 'unset',
    newValue: room,
    actorName: user.full_name,
    actorEmail: user.email,
    targetType: 'gender_room',
    metadata: `Blocked unauthorized cross-gender access to ${room} from ${clampString(source, 48)} (status=${user.gender_verified_status || 'unverified'}).`,
  });
}

export async function logAdminGenderOverride(
  actor: User,
  previousOverride: boolean,
  nextOverride: boolean
): Promise<AuditLogItem | null> {
  return logAdminAction({
    actorId: actor.id,
    targetUserId: actor.id,
    actionType: 'admin_gender_override',
    oldValue: previousOverride ? 'override_enabled' : 'override_disabled',
    newValue: nextOverride ? 'override_enabled' : 'override_disabled',
    actorName: actor.full_name,
    actorEmail: actor.email,
    targetType: 'gender_rooms',
    metadata: `Admin ${nextOverride ? 'enabled' : 'disabled'} gender-group override (Male-Only & Female-Only moderation ${
      nextOverride ? 'unlocked' : 'locked'
    }).`,
  });
}

export async function logAdminGenderRoomAccess(
  actor: User,
  room: 'male_group' | 'female_group'
): Promise<AuditLogItem | null> {
  return logAdminAction({
    actorId: actor.id,
    targetUserId: actor.id,
    actionType: 'admin_gender_room_override',
    oldValue: actor.gender || 'unset',
    newValue: room === 'male_group' ? 'male_group_view' : 'female_group_view',
    actorName: actor.full_name,
    actorEmail: actor.email,
    targetType: 'gender_room',
    metadata: `Admin (${actor.full_name}) opened ${room === 'male_group' ? 'Male-Only Group' : 'Female-Only Group'} via admin override access.`,
  });
}

async function seedInitialPlatformDataIfNeeded(
  adminUid: string,
  adminName: string,
  adminAvatar: string
): Promise<void> {
  try {
    const [welcomeSnap, inviteSnap] = await Promise.all([
      getDoc(doc(db, 'notices', 'notice_welcome')),
      getDoc(doc(db, 'invite_codes', 'HSC2027JOIN')),
    ]);
    if (welcomeSnap.exists() || inviteSnap.exists()) return;

    const ts = nowIso();
    const batch = writeBatch(db);

    batch.set(doc(db, 'invite_codes', 'HSC2027JOIN'), {
      code: 'HSC2027JOIN',
      label: 'HSC Bangladesh General Invite',
      max_uses: 1000,
      uses_count: 0,
      active: true,
      creator_name: clampString(adminName, 120),
      created_at: ts,
    });

    batch.set(doc(db, 'notices', 'notice_welcome'), {
      author_id: adminUid,
      title: 'Welcome to HSC ULTIMATE OS — Bangladesh HSC Academic Platform',
      content:
        'Connect across Science, Arts / Humanities, and Commerce / Business Studies. Share study notes, external links, PDFs and documents in chat, organize chapters in Academic Hub, and stay updated on board exam notices.',
      category: 'General Notice',
      pinned: true,
      image_url: '',
      author_name: clampString(adminName, 120),
      author_avatar: clampString(adminAvatar, 1024),
      created_at: ts,
      updated_at: ts,
    });

    const pollDeadline = new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString();
    batch.set(doc(db, 'polls', 'poll_study_format'), {
      created_by: adminUid,
      creator_name: clampString(adminName, 120),
      question: 'Which weekly HSC study session format helps your board prep most?',
      description: 'Community poll across Science, Arts / Humanities, and Commerce students — 1 vote per student.',
      deadline_at: pollDeadline,
      is_closed: false,
      options: [
        { id: 'opt_cq_solve', label: 'Creative Question (CQ) Group Solving', sort_order: 0, votes_count: 0 },
        { id: 'opt_mcq_drill', label: 'Timed MCQ Chapter Drills', sort_order: 1, votes_count: 0 },
        { id: 'opt_pdf_share', label: 'Lecture PDF & Handnote Exchange', sort_order: 2, votes_count: 0 },
      ],
      total_votes: 0,
      created_at: ts,
    });

    await batch.commit();
  } catch (err) {
    console.warn('Initial platform seed skipped:', err);
  }
}

export async function syncAuthenticatedUser(
  fbUser: FirebaseUser,
  inviteCode?: string,
  selectedGender?: UserGender | ''
): Promise<User> {
  const uid = fbUser.uid;
  const validatedIdentity = validatePrimaryIdentityProvider(fbUser);
  const email = validatedIdentity.email;
  const isFounder = email === PERMANENT_ADMIN_EMAIL;
  const ts = nowIso();

  const profileRef = doc(db, 'profiles', uid);
  const privRef = doc(db, 'user_private', uid);

  let profileSnap;
  let privSnap;
  try {
    [profileSnap, privSnap] = await Promise.all([getDoc(profileRef), getDoc(privRef)]);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `profiles/${uid}`);
  }

  const googleDisplayName = validatedIdentity.displayName;
  const googlePhotoUrl = validatedIdentity.photoURL;
  const googleEmailVerified = validatedIdentity.emailVerified;

  if (profileSnap.exists()) {
    const existingData = profileSnap.data() as Record<string, unknown>;
    let existingPriv = privSnap.exists() ? (privSnap.data() as Record<string, unknown>) : null;
    const rawLegacyDob = typeof existingData.date_of_birth === 'string' ? existingData.date_of_birth.trim() : '';
    const legacyDob = isValidDateOfBirth(rawLegacyDob) ? rawLegacyDob : '';

    if (!existingPriv) {
      const createdPriv = {
        uid,
        email: clampString(email, 160),
        date_of_birth: legacyDob,
        status_reason: '',
        google_display_name: googleDisplayName,
        google_photo_url: googlePhotoUrl,
        google_email_verified: googleEmailVerified,
        created_at: String(existingData.created_at || ts),
      };
      try {
        await setDoc(privRef, createdPriv);
        existingPriv = createdPriv;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `user_private/${uid}`);
      }
    } else {
      const privPatch: Record<string, unknown> = {};
      if (
        existingPriv.google_display_name === undefined ||
        existingPriv.google_display_name !== googleDisplayName ||
        existingPriv.google_photo_url !== googlePhotoUrl ||
        existingPriv.google_email_verified !== googleEmailVerified
      ) {
        privPatch.google_display_name = googleDisplayName;
        privPatch.google_photo_url = googlePhotoUrl;
        privPatch.google_email_verified = googleEmailVerified;
      }
      if (legacyDob && !existingPriv.date_of_birth) {
        privPatch.date_of_birth = legacyDob;
      }
      if (Object.keys(privPatch).length > 0) {
        try {
          await updateDoc(privRef, privPatch);
          existingPriv = { ...existingPriv, ...privPatch };
        } catch {
          // non-fatal private metadata sync
        }
      }
    }

    if ('date_of_birth' in existingData) {
      await updateDoc(profileRef, { date_of_birth: deleteField() }).catch(() => {});
    }

    if (isFounder) {
      try {
        await setDoc(doc(db, 'admins', uid), {
          uid,
          email: clampString(email, 160),
          granted_by: 'system_founder',
          created_at: String(existingData.created_at || ts),
        });
        if (
          existingData.role !== 'admin' ||
          existingData.status !== 'approved' ||
          existingData.is_permanent_admin !== true
        ) {
          await updateDoc(profileRef, {
            role: 'admin',
            status: 'approved',
            is_permanent_admin: true,
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `profiles/${uid}`);
      }
      await seedInitialPlatformDataIfNeeded(
        uid,
        String(existingData.full_name || fbUser.displayName || 'Founder Admin'),
        String(existingData.avatar_url || fbUser.photoURL || '')
      );
      return mapProfileToUser(
        uid,
        { ...existingData, role: 'admin', status: 'approved', is_permanent_admin: true },
        { ...(existingPriv || {}), email }
      );
    }

    return mapProfileToUser(uid, existingData, existingPriv || { email, status_reason: '' });
  }

  // Brand-new account creation in permanent Firestore
  const normalizedCode = (inviteCode || '').trim().toUpperCase();
  let initialStatus: UserStatus = isFounder ? 'approved' : 'pending';
  let usedCode = '';

  if (!isFounder && normalizedCode) {
    let invSnap;
    try {
      invSnap = await getDoc(doc(db, 'invite_codes', normalizedCode));
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, `invite_codes/${normalizedCode}`);
    }
    if (!invSnap.exists()) {
      throw new Error('Invitation code not found. Leave the code blank to request Admin approval.');
    }
    const inv = invSnap.data();
    if (!inv.active || Number(inv.uses_count || 0) >= Number(inv.max_uses || 0)) {
      throw new Error('This invitation code has expired or reached its usage limit.');
    }
    initialStatus = 'approved';
    usedCode = normalizedCode;
  }

  const displayName = clampString(fbUser.displayName || email.split('@')[0] || 'HSC Student', 120);
  const photoUrl = clampString(fbUser.photoURL || '', 1024);

  const newProfile = {
    uid,
    full_name: displayName,
    nickname: '',
    section: '',
    gender: normalizeUserGender(selectedGender),
    gender_verified_status: 'unverified' as GenderVerifiedStatus,
    hsc_batch: '',
    college_name: '',
    bio: '',
    avatar_url: photoUrl,
    tshirt_size: 'N/A',
    role: isFounder ? 'admin' : 'student',
    status: initialStatus,
    is_permanent_admin: isFounder,
    profile_completed: 0,
    invite_code_used: usedCode,
    last_seen_at: ts,
    created_at: ts,
  };

  const newPriv = {
    uid,
    email: clampString(email, 160),
    date_of_birth: '',
    status_reason: '',
    google_display_name: googleDisplayName,
    google_photo_url: googlePhotoUrl,
    google_email_verified: googleEmailVerified,
    created_at: ts,
  };

  try {
    await setDoc(profileRef, newProfile);
    await setDoc(privRef, newPriv);
    if (usedCode) {
      await updateDoc(doc(db, 'invite_codes', usedCode), {
        uses_count: increment(1),
      });
    }
    if (isFounder) {
      await setDoc(doc(db, 'admins', uid), {
        uid,
        email: clampString(email, 160),
        granted_by: 'system_founder',
        created_at: ts,
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `profiles/${uid}`);
  }

  if (isFounder) {
    await seedInitialPlatformDataIfNeeded(uid, displayName, photoUrl);
  }

  if (isValidGender(newProfile.gender)) {
    await writeAuditLog(
      { id: uid, full_name: displayName, email },
      'gender_selected',
      'user',
      uid,
      `Initial gender selected during signup: unset -> ${newProfile.gender}`,
      {
        userId: uid,
        previousValue: 'unset',
        newValue: newProfile.gender,
        timestamp: ts,
      }
    );
  }

  return mapProfileToUser(uid, newProfile, newPriv);
}

export async function redeemInviteCodeForPendingUser(uid: string, code: string): Promise<User> {
  const normalizedCode = code.trim().toUpperCase();
  if (!normalizedCode) throw new Error('Enter an invitation code.');

  const invRef = doc(db, 'invite_codes', normalizedCode);
  let invSnap;
  try {
    invSnap = await getDoc(invRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `invite_codes/${normalizedCode}`);
  }
  if (!invSnap.exists()) {
    throw new Error('Invitation code not found.');
  }
  const inv = invSnap.data();
  if (!inv.active || Number(inv.uses_count || 0) >= Number(inv.max_uses || 0)) {
    throw new Error('This invitation code is inactive or full.');
  }

  try {
    await updateDoc(doc(db, 'profiles', uid), {
      status: 'approved',
      invite_code_used: normalizedCode,
    });
    await updateDoc(invRef, { uses_count: increment(1) });
    const [pSnap, privSnap] = await Promise.all([
      getDoc(doc(db, 'profiles', uid)),
      getDoc(doc(db, 'user_private', uid)),
    ]);
    return mapProfileToUser(uid, pSnap.data() || {}, privSnap.data() || null);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `profiles/${uid}`);
  }
}

export async function saveProfileData(
  uid: string,
  payload: {
    fullName: string;
    nickname: string;
    section: string;
    gender?: UserGender | '';
    dateOfBirth: string;
    hscBatch: string;
    collegeName: string;
    bio: string;
    avatarUrl: string;
  }
): Promise<User> {
  const canonicalSection = normalizeAcademicGroup(payload.section);
  if (!isOfficialAcademicGroup(canonicalSection)) {
    throw new Error('Please select your HSC academic group (Science, Arts / Humanities, or Commerce / Business Studies).');
  }
  const cleanName = clampString(payload.fullName, 120);
  if (!cleanName) {
    throw new Error('Full name is required.');
  }
  const cleanDob = clampString(payload.dateOfBirth, 16);
  if (!isValidDateOfBirth(cleanDob)) {
    throw new Error('Please enter a valid Date of Birth.');
  }
  const cleanBatch = clampString(payload.hscBatch, 24);
  if (!isValidHscBatch(cleanBatch)) {
    throw new Error('Please select your HSC Batch (e.g. HSC 2027).');
  }
  const cleanCollege = clampString(payload.collegeName, 140);
  if (!cleanCollege) {
    throw new Error('College name is required.');
  }

  try {
    const existingSnap = await getDoc(doc(db, 'profiles', uid));
    const existingData = existingSnap.exists() ? (existingSnap.data() as Record<string, unknown>) : {};
    const existingGender = normalizeUserGender(existingData.gender);
    const requestedGender = normalizeUserGender(payload.gender);

    // Gender is permanently locked once chosen for every user (no switching allowed).
    let resolvedGender: UserGender | '' = existingGender;
    if (isValidGender(existingGender)) {
      resolvedGender = existingGender;
    } else if (isValidGender(requestedGender)) {
      resolvedGender = requestedGender;
    }

    if (!isValidGender(resolvedGender)) {
      throw new Error('Please select Male or Female to continue.');
    }

    await updateDoc(doc(db, 'profiles', uid), {
      full_name: cleanName,
      nickname: clampString(payload.nickname, 60),
      section: canonicalSection,
      gender: resolvedGender,
      date_of_birth: deleteField(),
      hsc_batch: cleanBatch,
      college_name: cleanCollege,
      bio: clampString(payload.bio, 300),
      tshirt_size: 'N/A',
      avatar_url: clampString(payload.avatarUrl, 1024),
      profile_completed: 1,
      last_seen_at: nowIso(),
    });
    const privRef = doc(db, 'user_private', uid);
    const existingPrivSnap = await getDoc(privRef).catch(() => null);
    if (existingPrivSnap?.exists()) {
      await updateDoc(privRef, { date_of_birth: cleanDob });
    } else {
      const authEmail = clampString(firebaseAuth.currentUser?.email || '', 160) || `${uid}@hsc-os.local`;
      await setDoc(privRef, {
        uid,
        email: authEmail,
        date_of_birth: cleanDob,
        status_reason: '',
        created_at: String(existingData.created_at || nowIso()),
      });
    }
    const [pSnap, privSnap] = await Promise.all([
      getDoc(doc(db, 'profiles', uid)),
      getDoc(privRef),
    ]);

    const privData = privSnap.exists() ? (privSnap.data() as Record<string, unknown>) : null;
    const actorEmail = clampString(
      String(privData?.email || firebaseAuth.currentUser?.email || ''),
      160
    );

    if (existingGender !== resolvedGender) {
      await logAdminAction({
        actorId: uid,
        targetUserId: uid,
        actionType: existingGender ? 'gender_changed' : 'gender_selected',
        oldValue: existingGender || 'unset',
        newValue: resolvedGender,
        actorName: cleanName,
        actorEmail,
        targetType: 'user',
        metadata: `Gender ${existingGender ? 'changed' : 'selected'}: ${existingGender || 'unset'} -> ${resolvedGender}`,
      });
    } else {
      const oldSummary = `${String(existingData.full_name || 'Student')} · ${String(existingData.section || 'unset')} · ${String(existingData.hsc_batch || 'unset')}`;
      const newSummary = `${cleanName} · ${canonicalSection} · ${cleanBatch}`;
      await logAdminAction({
        actorId: uid,
        targetUserId: uid,
        actionType: 'profile_updated',
        oldValue: clampString(oldSummary, 120),
        newValue: clampString(newSummary, 120),
        actorName: cleanName,
        actorEmail,
        targetType: 'user',
        metadata: `Profile updated (${canonicalSection}, ${cleanBatch}, ${cleanCollege})`,
      });
    }

    return mapProfileToUser(uid, pSnap.data() || {}, privSnap.data() || null);
  } catch (err) {
    if (
      err instanceof Error &&
      (err.message === 'Please select Male or Female to continue.' ||
        err.message.startsWith('Please enter') ||
        err.message.startsWith('Please select') ||
        err.message.endsWith('required.'))
    ) {
      throw err;
    }
    handleFirestoreError(err, OperationType.UPDATE, `profiles/${uid}`);
  }
}

export async function updateLastSeenHeartbeat(uid: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'profiles', uid), { last_seen_at: nowIso() });
  } catch {
    // non-fatal heartbeat
  }
}

// ---------------------------------------------------------------------------
// Approved Students Directory & Presence
// ---------------------------------------------------------------------------
export function subscribeToApprovedStudents(
  onUpdate: (students: User[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  return subscribeSharedStream<User[]>(
    'approved_students',
    (emit, emitError) => {
      const q = query(collection(db, 'profiles'), where('status', '==', 'approved'));
      return onSnapshot(
        q,
        (snap) => {
          const list = snap.docs
            .map((d) => mapProfileToUser(d.id, d.data()))
            .sort((a, b) => a.full_name.localeCompare(b.full_name));
          emit(list);
        },
        (err) => {
          console.error('Students subscription error:', err);
          emitError(err);
        }
      );
    },
    onUpdate,
    onErr
  );
}

export async function fetchStudentProfile(
  uid: string,
  viewerIsAdmin = false
): Promise<{ student: User; postsCount: number }> {
  try {
    const canReadPrivate = viewerIsAdmin || firebaseAuth.currentUser?.uid === uid;
    const [pSnap, postsSnap, privSnap] = await Promise.all([
      getDoc(doc(db, 'profiles', uid)),
      getDocs(query(collection(db, 'posts'), where('user_id', '==', uid))),
      canReadPrivate ? getDoc(doc(db, 'user_private', uid)).catch(() => null) : Promise.resolve(null),
    ]);
    if (!pSnap.exists()) {
      throw new Error('Student profile not found.');
    }
    const privData = privSnap && privSnap.exists() ? (privSnap.data() as Record<string, unknown>) : null;
    const student = mapProfileToUser(pSnap.id, pSnap.data(), privData);
    student.posts_count = postsSnap.size;
    return { student, postsCount: postsSnap.size };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `profiles/${uid}`);
  }
}

// ---------------------------------------------------------------------------
// Social Study Feed Posts & Comments
// ---------------------------------------------------------------------------
export function subscribeToFeedPosts(
  currentUid: string,
  authorUid: string | null,
  onUpdate: (posts: Post[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const baseQuery = authorUid
    ? query(collection(db, 'posts'), where('user_id', '==', authorUid), orderBy('created_at', 'desc'), limit(50))
    : query(collection(db, 'posts'), orderBy('created_at', 'desc'), limit(60));

  return onSnapshot(
    baseQuery,
    async (snap) => {
      try {
        const posts = await Promise.all(
          snap.docs.map(async (d) => {
            const data = d.data();
            const cacheKey = `${currentUid}__${d.id}`;
            let liked = postLikeCache.get(cacheKey);
            if (liked === undefined) {
              try {
                const likeSnap = await getDoc(doc(db, 'posts', d.id, 'likes', currentUid));
                liked = likeSnap.exists();
              } catch {
                liked = false;
              }
              postLikeCache.set(cacheKey, liked);
            }
            return {
              id: d.id,
              user_id: String(data.user_id || ''),
              content: String(data.content || ''),
              image_url: String(data.image_url || ''),
              voice_url: String(data.voice_url || ''),
              voice_duration: Number(data.voice_duration || 0),
              shares_count: Number(data.shares_count || 0),
              likes_count: Number(data.likes_count || 0),
              comments_count: Number(data.comments_count || 0),
              created_at: String(data.created_at || ''),
              author_name: String(data.author_name || 'HSC Student'),
              author_nickname: String(data.author_nickname || ''),
              author_section: normalizeAcademicGroup(String(data.author_section || '')),
              author_avatar: String(data.author_avatar || ''),
              author_role: (data.author_role === 'admin' ? 'admin' : 'student') as UserRole,
              liked_by_me: liked,
            } satisfies Post;
          })
        );
        onUpdate(posts);
      } catch (err) {
        onErr?.(err instanceof Error ? err : new Error('Failed to read feed posts.'));
      }
    },
    (err) => {
      console.error('Posts subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function createPost(
  author: User,
  payload: { content: string; imageUrl: string; voiceUrl: string; voiceDuration: number }
): Promise<Post> {
  const id = makeId('post');
  const ts = nowIso();
  const docData = {
    user_id: author.id,
    content: clampString(payload.content, 4000),
    image_url: clampString(payload.imageUrl, 1024),
    voice_url: clampString(payload.voiceUrl, 1024),
    voice_duration: Math.max(0, Math.min(600, Number(payload.voiceDuration || 0))),
    shares_count: 0,
    likes_count: 0,
    comments_count: 0,
    author_name: clampString(author.full_name, 120),
    author_nickname: clampString(author.nickname, 60),
    author_section: clampString(normalizeAcademicGroup(author.section), 60),
    author_avatar: clampString(author.avatar_url, 1024),
    author_role: author.role,
    created_at: ts,
  };
  try {
    await setDoc(doc(db, 'posts', id), docData);
    const snippet = clampString(payload.content, 160);
    void sendRemotePushAlert({
      kind: 'post',
      title: `${author.full_name} posted in HSC Study Feed`,
      body: snippet || (payload.imageUrl ? 'Shared a study photo in the feed' : 'Shared a new voice note'),
      tag: `post_${id}`,
      tab: 'feed',
    });
    return { id, ...docData, liked_by_me: false };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `posts/${id}`);
  }
}

export async function togglePostLike(
  postId: string,
  uid: string
): Promise<{ liked: boolean; likes_count: number }> {
  const postRef = doc(db, 'posts', postId);
  const likeRef = doc(db, 'posts', postId, 'likes', uid);
  try {
    const result = await runTransaction(db, async (tx) => {
      const [postSnap, likeSnap] = await Promise.all([tx.get(postRef), tx.get(likeRef)]);
      if (!postSnap.exists()) throw new Error('Post no longer exists.');
      const currentCount = Number(postSnap.data().likes_count || 0);
      if (likeSnap.exists()) {
        const next = Math.max(0, currentCount - 1);
        tx.delete(likeRef);
        tx.update(postRef, { likes_count: next });
        return { liked: false, likes_count: next };
      } else {
        const next = currentCount + 1;
        tx.set(likeRef, { uid, created_at: nowIso() });
        tx.update(postRef, { likes_count: next });
        return { liked: true, likes_count: next };
      }
    });
    postLikeCache.set(`${uid}__${postId}`, result.liked);
    return result;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `posts/${postId}/likes/${uid}`);
  }
}

export async function incrementPostShare(postId: string): Promise<number> {
  const postRef = doc(db, 'posts', postId);
  try {
    return await runTransaction(db, async (tx) => {
      const snap = await tx.get(postRef);
      if (!snap.exists()) return 0;
      const next = Number(snap.data().shares_count || 0) + 1;
      tx.update(postRef, { shares_count: next });
      return next;
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `posts/${postId}`);
  }
}

export async function deletePost(postId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'posts', postId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `posts/${postId}`);
  }
}

export async function fetchPostComments(postId: string): Promise<PostComment[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'posts', postId, 'comments'), orderBy('created_at', 'asc'))
    );
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        post_id: postId,
        user_id: String(data.user_id || ''),
        content: String(data.content || ''),
        created_at: String(data.created_at || ''),
        author_name: String(data.author_name || 'HSC Student'),
        author_nickname: String(data.author_nickname || ''),
        author_section: normalizeAcademicGroup(String(data.author_section || '')),
        author_avatar: String(data.author_avatar || ''),
        author_role: (data.author_role === 'admin' ? 'admin' : 'student') as UserRole,
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `posts/${postId}/comments`);
  }
}

export async function addPostComment(
  postId: string,
  author: User,
  content: string
): Promise<{ comment: PostComment; comments_count: number }> {
  const commentId = makeId('cmt');
  const postRef = doc(db, 'posts', postId);
  const commentRef = doc(db, 'posts', postId, 'comments', commentId);
  const ts = nowIso();
  const docData = {
    post_id: postId,
    user_id: author.id,
    content: clampString(content, 1500),
    author_name: clampString(author.full_name, 120),
    author_nickname: clampString(author.nickname, 60),
    author_section: clampString(normalizeAcademicGroup(author.section), 60),
    author_avatar: clampString(author.avatar_url, 1024),
    author_role: author.role,
    created_at: ts,
  };
  try {
    const nextCount = await runTransaction(db, async (tx) => {
      const pSnap = await tx.get(postRef);
      if (!pSnap.exists()) throw new Error('Post not found.');
      const next = Number(pSnap.data().comments_count || 0) + 1;
      tx.set(commentRef, docData);
      tx.update(postRef, { comments_count: next });
      return next;
    });
    return { comment: { id: commentId, ...docData }, comments_count: nextCount };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `posts/${postId}/comments/${commentId}`);
  }
}

export async function deletePostComment(postId: string, commentId: string): Promise<number> {
  const postRef = doc(db, 'posts', postId);
  const commentRef = doc(db, 'posts', postId, 'comments', commentId);
  try {
    return await runTransaction(db, async (tx) => {
      const pSnap = await tx.get(postRef);
      const next = Math.max(0, Number(pSnap.data()?.comments_count || 1) - 1);
      tx.delete(commentRef);
      if (pSnap.exists()) {
        tx.update(postRef, { comments_count: next });
      }
      return next;
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `posts/${postId}/comments/${commentId}`);
  }
}

// ---------------------------------------------------------------------------
// Messaging (Real-time Group Chat & Private 1:1 DMs + Document Attachments)
// ---------------------------------------------------------------------------
export function getDmThreadId(uidA: string, uidB: string): string {
  return [uidA, uidB].sort().join('__');
}

function mapChatMessageDoc(
  id: string,
  data: Record<string, unknown>,
  room: ChatRoomKind
): ChatMessage {
  return {
    id,
    sender_id: String(data.sender_id || ''),
    recipient_id: room === 'dm' ? String(data.recipient_id || '') : null,
    room,
    content: String(data.content || ''),
    image_url: String(data.image_url || ''),
    voice_url: String(data.voice_url || ''),
    voice_duration: Number(data.voice_duration || 0),
    attachment_url: String(data.attachment_url || ''),
    attachment_name: data.attachment_name ? sanitizeFilename(String(data.attachment_name)) : '',
    attachment_type: String(data.attachment_type || ''),
    attachment_size: Number(data.attachment_size || 0),
    read_at: room === 'dm' && data.read_at ? String(data.read_at) : null,
    created_at: String(data.created_at || ''),
    sender_name: String(data.sender_name || 'HSC Student'),
    sender_nickname: String(data.sender_nickname || ''),
    sender_section: normalizeAcademicGroup(String(data.sender_section || '')),
    sender_avatar: String(data.sender_avatar || ''),
    sender_role: (data.sender_role === 'admin' ? 'admin' : 'student') as UserRole,
  };
}

export function subscribeToBatchMessages(
  onUpdate: (messages: ChatMessage[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'batch_messages'), orderBy('created_at', 'asc'), limit(150));
  return onSnapshot(
    q,
    (snap) => {
      const msgs = snap.docs.map((d) => mapChatMessageDoc(d.id, d.data(), 'batch'));
      onUpdate(msgs);
    },
    (err) => {
      console.error('Group chat error:', err);
      onErr?.(err);
    }
  );
}

export async function sendBatchMessage(
  sender: User,
  payload: {
    content: string;
    imageUrl: string;
    voiceUrl: string;
    voiceDuration: number;
    attachment?: ChatAttachment | null;
  }
): Promise<void> {
  const id = makeId('bmsg');
  const att = payload.attachment;
  try {
    await setDoc(doc(db, 'batch_messages', id), {
      sender_id: sender.id,
      room: 'batch',
      content: clampString(payload.content, 3000),
      image_url: clampString(payload.imageUrl, 1024),
      voice_url: clampString(payload.voiceUrl, 1024),
      voice_duration: Math.max(0, Math.min(600, Number(payload.voiceDuration || 0))),
      attachment_url: att ? clampString(att.url, 2048) : '',
      attachment_name: att ? clampString(sanitizeFilename(att.name), 160) : '',
      attachment_type: att ? clampString(att.mimeType, 120) : '',
      attachment_size: att ? Math.max(0, Math.min(15 * 1024 * 1024, Math.round(att.size))) : 0,
      sender_name: clampString(sender.full_name, 120),
      sender_nickname: clampString(sender.nickname, 60),
      sender_section: clampString(normalizeAcademicGroup(sender.section), 60),
      sender_avatar: clampString(sender.avatar_url, 1024),
      sender_role: sender.role,
      created_at: nowIso(),
    });
    const snippet = clampString(payload.content, 160);
    const fallbackBody = att
      ? `Shared file: ${sanitizeFilename(att.name)}`
      : payload.voiceUrl
        ? 'Sent a voice message'
        : 'Sent a photo';
    void sendRemotePushAlert({
      kind: 'batch',
      title: `${sender.full_name} · HSC Group Chat`,
      body: snippet || fallbackBody,
      tag: `bmsg_${id}`,
      tab: 'messages',
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `batch_messages/${id}`);
  }
}

export async function deleteBatchMessage(msgId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'batch_messages', msgId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `batch_messages/${msgId}`);
  }
}

function getGenderGroupCollection(room: 'male_group' | 'female_group'): string {
  return room === 'male_group' ? 'male_group_messages' : 'female_group_messages';
}

export function subscribeToGenderGroupMessages(
  room: 'male_group' | 'female_group',
  onUpdate: (messages: ChatMessage[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const colName = getGenderGroupCollection(room);
  const q = query(collection(db, colName), orderBy('created_at', 'asc'), limit(150));
  return onSnapshot(
    q,
    (snap) => {
      const msgs = snap.docs.map((d) => mapChatMessageDoc(d.id, d.data(), room));
      onUpdate(msgs);
    },
    (err) => {
      console.error(`${room} chat error:`, err);
      onErr?.(err);
    }
  );
}

export async function sendGenderGroupMessage(
  sender: User,
  room: 'male_group' | 'female_group',
  payload: {
    content: string;
    imageUrl: string;
    voiceUrl: string;
    voiceDuration: number;
    attachment?: ChatAttachment | null;
  }
): Promise<void> {
  const accessCheck = verifyGenderGroupAccess(sender, room);
  if (!accessCheck.allowed) {
    void logCrossGenderAccessAttempt(sender, room, 'sendGenderGroupMessage');
    throw new Error(accessCheck.reason);
  }
  const colName = getGenderGroupCollection(room);
  const id = makeId(room === 'male_group' ? 'mmsg' : 'fmsg');
  const att = payload.attachment;
  try {
    await setDoc(doc(db, colName, id), {
      sender_id: sender.id,
      room,
      content: clampString(payload.content, 3000),
      image_url: clampString(payload.imageUrl, 1024),
      voice_url: clampString(payload.voiceUrl, 1024),
      voice_duration: Math.max(0, Math.min(600, Number(payload.voiceDuration || 0))),
      attachment_url: att ? clampString(att.url, 2048) : '',
      attachment_name: att ? clampString(sanitizeFilename(att.name), 160) : '',
      attachment_type: att ? clampString(att.mimeType, 120) : '',
      attachment_size: att ? Math.max(0, Math.min(15 * 1024 * 1024, Math.round(att.size))) : 0,
      sender_name: clampString(sender.full_name, 120),
      sender_nickname: clampString(sender.nickname, 60),
      sender_section: clampString(normalizeAcademicGroup(sender.section), 60),
      sender_avatar: clampString(sender.avatar_url, 1024),
      sender_role: sender.role,
      created_at: nowIso(),
    });
    const snippet = clampString(payload.content, 160);
    const fallbackBody = att
      ? `Shared file: ${sanitizeFilename(att.name)}`
      : payload.voiceUrl
        ? 'Sent a voice message'
        : 'Sent a photo';
    const roomTitle = room === 'male_group' ? 'Male-Only Group' : 'Female-Only Group';
    void sendRemotePushAlert({
      kind: 'batch',
      title: `${sender.full_name} · ${roomTitle}`,
      body: snippet || fallbackBody,
      tag: `${room}_${id}`,
      tab: 'messages',
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `${colName}/${id}`);
  }
}

export async function deleteGenderGroupMessage(
  room: 'male_group' | 'female_group',
  msgId: string
): Promise<void> {
  const colName = getGenderGroupCollection(room);
  try {
    await deleteDoc(doc(db, colName, msgId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${colName}/${msgId}`);
  }
}

export function subscribeToDmThreads(
  currentUid: string,
  onUpdate: (threadsByPeer: Record<string, {
    unread_count: number;
    last_message: ConversationPeer['last_message'];
  }>) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  return subscribeSharedStream<Record<string, {
    unread_count: number;
    last_message: ConversationPeer['last_message'];
  }>>(
    `dm_threads:${currentUid}`,
    (emit, emitError) => {
      const q = query(
        collection(db, 'dm_threads'),
        where('participants', 'array-contains', currentUid)
      );
      return onSnapshot(
        q,
        (snap) => {
          const map: Record<string, { unread_count: number; last_message: ConversationPeer['last_message'] }> = {};
          for (const d of snap.docs) {
            const data = d.data();
            const participants = Array.isArray(data.participants) ? (data.participants as string[]) : [];
            const peerId = participants.find((p) => p !== currentUid);
            if (!peerId) continue;
            const unreadBy = (data.unread_by || {}) as Record<string, number>;
            const lastAt = String(data.last_message_at || '');
            const lastText = String(data.last_message_text || '');
            const lastImage = String(data.last_message_image || '');
            const lastVoice = String(data.last_message_voice || '');
            const lastAttName = String(data.last_message_attachment_name || '');
            const lastAttType = String(data.last_message_attachment_type || '');
            const lastSender = String(data.last_sender_id || '');
            map[peerId] = {
              unread_count: Number(unreadBy[currentUid] || 0),
              last_message: lastAt
                ? {
                    id: d.id,
                    sender_id: lastSender,
                    recipient_id: lastSender === currentUid ? peerId : currentUid,
                    content: lastText,
                    image_url: lastImage,
                    voice_url: lastVoice,
                    attachment_name: lastAttName ? sanitizeFilename(lastAttName) : undefined,
                    attachment_type: lastAttType || undefined,
                    read_at: null,
                    created_at: lastAt,
                  }
                : null,
            };
          }
          emit(map);
        },
        (err) => {
          console.error('DM threads subscription error:', err);
          emitError(err);
        }
      );
    },
    onUpdate,
    onErr
  );
}

export async function ensureDmThread(uidA: string, uidB: string): Promise<string> {
  const threadId = getDmThreadId(uidA, uidB);
  const threadRef = doc(db, 'dm_threads', threadId);
  try {
    const snap = await getDoc(threadRef);
    if (!snap.exists()) {
      const sorted = [uidA, uidB].sort();
      await setDoc(threadRef, {
        participants: sorted,
        last_message_text: '',
        last_message_image: '',
        last_message_voice: '',
        last_message_attachment_name: '',
        last_message_attachment_type: '',
        last_sender_id: '',
        last_message_at: '',
        unread_by: { [uidA]: 0, [uidB]: 0 },
        created_at: nowIso(),
      });
    }
    return threadId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `dm_threads/${threadId}`);
  }
}

export function subscribeToDmMessages(
  threadId: string,
  onUpdate: (messages: ChatMessage[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(
    collection(db, 'dm_threads', threadId, 'messages'),
    orderBy('created_at', 'asc'),
    limit(150)
  );
  return onSnapshot(
    q,
    (snap) => {
      const msgs = snap.docs.map((d) => mapChatMessageDoc(d.id, d.data(), 'dm'));
      onUpdate(msgs);
    },
    (err) => {
      console.error('DM messages subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function sendDmMessage(
  sender: User,
  recipientId: string,
  payload: {
    content: string;
    imageUrl: string;
    voiceUrl: string;
    voiceDuration: number;
    attachment?: ChatAttachment | null;
  }
): Promise<void> {
  const threadId = await ensureDmThread(sender.id, recipientId);
  const msgId = makeId('dmsg');
  const ts = nowIso();
  const threadRef = doc(db, 'dm_threads', threadId);
  const msgRef = doc(db, 'dm_threads', threadId, 'messages', msgId);
  const att = payload.attachment;
  const attName = att ? clampString(sanitizeFilename(att.name), 160) : '';
  const attType = att ? clampString(att.mimeType, 120) : '';

  try {
    await runTransaction(db, async (tx) => {
      const tSnap = await tx.get(threadRef);
      const unread = { ...((tSnap.data()?.unread_by || {}) as Record<string, number>) };
      unread[recipientId] = Number(unread[recipientId] || 0) + 1;
      unread[sender.id] = 0;

      tx.set(msgRef, {
        sender_id: sender.id,
        recipient_id: recipientId,
        room: 'dm',
        content: clampString(payload.content, 3000),
        image_url: clampString(payload.imageUrl, 1024),
        voice_url: clampString(payload.voiceUrl, 1024),
        voice_duration: Math.max(0, Math.min(600, Number(payload.voiceDuration || 0))),
        attachment_url: att ? clampString(att.url, 2048) : '',
        attachment_name: attName,
        attachment_type: attType,
        attachment_size: att ? Math.max(0, Math.min(15 * 1024 * 1024, Math.round(att.size))) : 0,
        read_at: '',
        sender_name: clampString(sender.full_name, 120),
        sender_nickname: clampString(sender.nickname, 60),
        sender_section: clampString(normalizeAcademicGroup(sender.section), 60),
        sender_avatar: clampString(sender.avatar_url, 1024),
        sender_role: sender.role,
        created_at: ts,
      });

      tx.update(threadRef, {
        last_message_text: clampString(payload.content, 500),
        last_message_image: clampString(payload.imageUrl, 1024),
        last_message_voice: clampString(payload.voiceUrl, 1024),
        last_message_attachment_name: attName,
        last_message_attachment_type: attType,
        last_sender_id: sender.id,
        last_message_at: ts,
        unread_by: unread,
      });
    });
    const snippet = clampString(payload.content, 160);
    const fallbackBody = att
      ? `Sent you a file: ${attName}`
      : payload.voiceUrl
        ? 'Sent you a voice message'
        : 'Sent you a photo';
    void sendRemotePushAlert({
      kind: 'dm',
      recipientUid: recipientId,
      title: `New message from ${sender.full_name}`,
      body: snippet || fallbackBody,
      tag: `dm_${sender.id}_${ts}`,
      tab: 'messages',
      peerId: sender.id,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `dm_threads/${threadId}/messages/${msgId}`);
  }
}

export async function markDmThreadRead(
  threadId: string,
  readerUid: string,
  unreadIncomingIds: string[]
): Promise<void> {
  const threadRef = doc(db, 'dm_threads', threadId);
  try {
    const tSnap = await getDoc(threadRef);
    if (!tSnap.exists()) return;
    const unread = { ...((tSnap.data()?.unread_by || {}) as Record<string, number>) };
    const ts = nowIso();
    const batch = writeBatch(db);
    let dirty = false;

    if (Number(unread[readerUid] || 0) > 0) {
      unread[readerUid] = 0;
      batch.update(threadRef, { unread_by: unread });
      dirty = true;
    }

    for (const msgId of unreadIncomingIds.slice(0, 50)) {
      batch.update(doc(db, 'dm_threads', threadId, 'messages', msgId), { read_at: ts });
      dirty = true;
    }

    if (dirty) {
      await batch.commit();
    }
  } catch {
    // non-fatal read receipt update
  }
}

export async function deleteDmMessage(threadId: string, msgId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'dm_threads', threadId, 'messages', msgId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `dm_threads/${threadId}/messages/${msgId}`);
  }
}

// ---------------------------------------------------------------------------
// Academic Notices & Announcements
// ---------------------------------------------------------------------------
export function subscribeToNotices(
  onUpdate: (notices: Notice[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  return subscribeSharedStream<Notice[]>(
    'notices',
    (emit, emitError) => {
      const q = query(collection(db, 'notices'), orderBy('created_at', 'desc'));
      return onSnapshot(
        q,
        (snap) => {
          const list = snap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                author_id: String(data.author_id || ''),
                title: String(data.title || ''),
                content: String(data.content || ''),
                category: normalizeNoticeCategory(data.category),
                pinned: Boolean(data.pinned),
                image_url: String(data.image_url || ''),
                created_at: String(data.created_at || ''),
                updated_at: String(data.updated_at || ''),
                author_name: String(data.author_name || 'Platform Admin'),
                author_avatar: String(data.author_avatar || ''),
              } satisfies Notice;
            })
            .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.created_at.localeCompare(a.created_at));
          emit(list);
        },
        (err) => {
          console.error('Notices subscription error:', err);
          emitError(err);
        }
      );
    },
    onUpdate,
    onErr
  );
}

export async function createNotice(
  author: User,
  payload: { title: string; content: string; category: NoticeCategory; pinned: boolean; imageUrl: string }
): Promise<void> {
  const id = makeId('notice');
  const ts = nowIso();
  try {
    await setDoc(doc(db, 'notices', id), {
      author_id: author.id,
      title: clampString(payload.title, 200),
      content: clampString(payload.content, 5000),
      category: normalizeNoticeCategory(payload.category),
      pinned: Boolean(payload.pinned),
      image_url: clampString(payload.imageUrl, 1024),
      author_name: clampString(author.full_name, 120),
      author_avatar: clampString(author.avatar_url, 1024),
      created_at: ts,
      updated_at: ts,
    });
    await writeAuditLog(author, 'notice_published', 'notice', id, payload.title);
    const snippet = clampString(payload.content, 160);
    void sendRemotePushAlert({
      kind: 'notice',
      title: `Notice: ${clampString(payload.title, 100)}`,
      body: snippet || payload.category,
      tag: `notice_${id}`,
      tab: 'notices',
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `notices/${id}`);
  }
}

export async function toggleNoticePin(noticeId: string, pinned: boolean): Promise<void> {
  try {
    await updateDoc(doc(db, 'notices', noticeId), { pinned, updated_at: nowIso() });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `notices/${noticeId}`);
  }
}

export async function deleteNotice(noticeId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'notices', noticeId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `notices/${noticeId}`);
  }
}

// ---------------------------------------------------------------------------
// Community Polls (Strict One-Vote-Per-Student)
// ---------------------------------------------------------------------------
export function subscribeToPolls(
  currentUid: string,
  onUpdate: (polls: Poll[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  return subscribeSharedStream<Poll[]>(
    `polls:${currentUid}`,
    (emit, emitError) => {
      const q = query(collection(db, 'polls'), orderBy('created_at', 'desc'));
      return onSnapshot(
        q,
        async (snap) => {
          try {
            const polls = await Promise.all(
              snap.docs.map(async (d) => {
                const data = d.data();
                const cacheKey = `${currentUid}__${d.id}`;
                let myOptionId = pollVoteCache.get(cacheKey);
                if (myOptionId === undefined) {
                  myOptionId = null;
                  try {
                    const voteSnap = await getDoc(doc(db, 'polls', d.id, 'votes', currentUid));
                    if (voteSnap.exists()) {
                      myOptionId = String(voteSnap.data().option_id || '');
                    }
                  } catch {
                    myOptionId = null;
                  }
                  pollVoteCache.set(cacheKey, myOptionId);
                }
                const deadline = String(data.deadline_at || '');
                const isClosed = Boolean(data.is_closed);
                const expired = isClosed || (Boolean(deadline) && Date.parse(deadline) <= Date.now());
                const options: PollOption[] = Array.isArray(data.options)
                  ? data.options.map((o: Record<string, unknown>, idx: number) => ({
                      id: String(o.id || `opt_${idx}`),
                      label: String(o.label || ''),
                      sort_order: Number(o.sort_order ?? idx),
                      votes_count: Number(o.votes_count || 0),
                    }))
                  : [];
                return {
                  id: d.id,
                  created_by: String(data.created_by || ''),
                  creator_name: String(data.creator_name || 'Platform Admin'),
                  question: String(data.question || ''),
                  description: String(data.description || ''),
                  deadline_at: deadline,
                  is_closed: isClosed,
                  created_at: String(data.created_at || ''),
                  options,
                  total_votes: Number(data.total_votes || 0),
                  my_option_id: myOptionId,
                  is_expired: expired,
                } satisfies Poll;
              })
            );
            emit(polls);
          } catch (err) {
            emitError(err instanceof Error ? err : new Error('Failed to load polls.'));
          }
        },
        (err) => {
          console.error('Polls subscription error:', err);
          emitError(err);
        }
      );
    },
    onUpdate,
    onErr
  );
}

export async function createPoll(
  creator: User,
  payload: { question: string; description: string; options: string[]; deadlineAt: string }
): Promise<void> {
  const id = makeId('poll');
  const cleanOptions = payload.options
    .map((label, idx) => ({
      id: `opt_${idx}_${Math.random().toString(36).slice(2, 6)}`,
      label: clampString(label, 120),
      sort_order: idx,
      votes_count: 0,
    }))
    .slice(0, 8);

  try {
    await setDoc(doc(db, 'polls', id), {
      created_by: creator.id,
      creator_name: clampString(creator.full_name, 120),
      question: clampString(payload.question, 300),
      description: clampString(payload.description, 600),
      deadline_at: payload.deadlineAt,
      is_closed: false,
      options: cleanOptions,
      total_votes: 0,
      created_at: nowIso(),
    });
    await writeAuditLog(creator, 'poll_created', 'poll', id, payload.question);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `polls/${id}`);
  }
}

export async function voteInPoll(pollId: string, uid: string, optionId: string): Promise<void> {
  const pollRef = doc(db, 'polls', pollId);
  const voteRef = doc(db, 'polls', pollId, 'votes', uid);
  try {
    await runTransaction(db, async (tx) => {
      const [pollSnap, voteSnap] = await Promise.all([tx.get(pollRef), tx.get(voteRef)]);
      if (!pollSnap.exists()) throw new Error('Poll not found.');
      if (voteSnap.exists()) throw new Error('You have already voted in this poll.');

      const data = pollSnap.data();
      if (data.is_closed || (data.deadline_at && Date.parse(String(data.deadline_at)) <= Date.now())) {
        throw new Error('Voting for this poll has closed.');
      }

      const opts = (data.options || []) as Array<Record<string, unknown>>;
      let found = false;
      const nextOptions = opts.map((o) => {
        if (String(o.id) === optionId) {
          found = true;
          return { ...o, votes_count: Number(o.votes_count || 0) + 1 };
        }
        return o;
      });
      if (!found) throw new Error('Selected option not found.');

      tx.set(voteRef, { uid, option_id: optionId, created_at: nowIso() });
      tx.update(pollRef, {
        options: nextOptions,
        total_votes: Number(data.total_votes || 0) + 1,
      });
    });
    pollVoteCache.set(`${uid}__${pollId}`, optionId);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `polls/${pollId}/votes/${uid}`);
  }
}

export async function togglePollClosed(pollId: string, isClosed: boolean): Promise<void> {
  try {
    await updateDoc(doc(db, 'polls', pollId), { is_closed: isClosed });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `polls/${pollId}`);
  }
}

export async function deletePoll(pollId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'polls', pollId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `polls/${pollId}`);
  }
}

// ---------------------------------------------------------------------------
// Moderation Reports
// ---------------------------------------------------------------------------
export async function submitReport(
  reporter: User,
  payload: {
    targetType: 'post' | 'comment' | 'message' | 'profile';
    targetId: string;
    targetParentId?: string;
    targetPreview?: string;
    reason: string;
    details: string;
  }
): Promise<void> {
  const id = makeId('rep');
  try {
    await setDoc(doc(db, 'reports', id), {
      reporter_id: reporter.id,
      reporter_name: clampString(reporter.full_name, 120),
      target_type: payload.targetType,
      target_id: payload.targetId,
      target_parent_id: payload.targetParentId || '',
      target_preview: clampString(payload.targetPreview || `${payload.targetType} #${payload.targetId}`, 400),
      reason: clampString(payload.reason, 200),
      details: clampString(payload.details, 600),
      status: 'open',
      reviewer_name: '',
      reviewed_at: '',
      created_at: nowIso(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `reports/${id}`);
  }
}

// ---------------------------------------------------------------------------
// Admin Console Aggregation & Actions
// ---------------------------------------------------------------------------
export async function fetchAdminDashboardData(): Promise<{
  stats: AdminStats;
  users: User[];
  invites: InviteCode[];
  reports: ReportItem[];
  moderation: ModerationBundle;
  groupRows: GroupEnrollmentRow[];
  auditLogs: AuditLogItem[];
}> {
  try {
    const [
      profilesSnap,
      privSnap,
      invitesSnap,
      reportsSnap,
      postsSnap,
      messagesSnap,
      maleMessagesSnap,
      femaleMessagesSnap,
      auditSnap,
    ] = await Promise.all([
      getDocs(collection(db, 'profiles')),
      getDocs(collection(db, 'user_private')),
      getDocs(query(collection(db, 'invite_codes'), orderBy('created_at', 'desc'))),
      getDocs(query(collection(db, 'reports'), orderBy('created_at', 'desc'), limit(100))),
      getDocs(query(collection(db, 'posts'), orderBy('created_at', 'desc'), limit(60))),
      getDocs(query(collection(db, 'batch_messages'), orderBy('created_at', 'desc'), limit(80))),
      getDocs(query(collection(db, 'male_group_messages'), orderBy('created_at', 'desc'), limit(60))),
      getDocs(query(collection(db, 'female_group_messages'), orderBy('created_at', 'desc'), limit(60))),
      getDocs(query(collection(db, 'audit_logs'), orderBy('created_at', 'desc'), limit(100))),
    ]);

    const privByUid = new Map<string, Record<string, unknown>>();
    for (const d of privSnap.docs) {
      privByUid.set(d.id, d.data());
    }

    const users = profilesSnap.docs
      .map((d) => mapProfileToUser(d.id, d.data(), privByUid.get(d.id)))
      .sort((a, b) => b.created_at.localeCompare(a.created_at));

    const userMap = new Map(users.map((u) => [u.id, u]));

    const commentSnapshots = await Promise.all(
      postsSnap.docs.slice(0, 20).map((p) =>
        getDocs(query(collection(db, 'posts', p.id, 'comments'), orderBy('created_at', 'desc'), limit(20)))
      )
    );

    const modComments: ModerationBundle['comments'] = [];
    commentSnapshots.forEach((cSnap, idx) => {
      const postId = postsSnap.docs[idx].id;
      for (const cd of cSnap.docs) {
        const c = cd.data();
        const u = userMap.get(String(c.user_id || ''));
        modComments.push({
          id: cd.id,
          post_id: postId,
          user_id: String(c.user_id || ''),
          content: String(c.content || ''),
          created_at: String(c.created_at || ''),
          author_name: String(c.author_name || u?.full_name || 'HSC Student'),
          author_section: normalizeAcademicGroup(String(c.author_section || u?.section || '')),
          author_status: u?.status || 'approved',
          author_is_permanent: Boolean(u?.is_permanent_admin),
        });
      }
    });
    modComments.sort((a, b) => b.created_at.localeCompare(a.created_at));

    const modPosts: ModerationBundle['posts'] = postsSnap.docs.map((d) => {
      const p = d.data();
      const u = userMap.get(String(p.user_id || ''));
      return {
        id: d.id,
        user_id: String(p.user_id || ''),
        content: String(p.content || ''),
        image_url: String(p.image_url || ''),
        voice_url: String(p.voice_url || ''),
        created_at: String(p.created_at || ''),
        author_name: String(p.author_name || u?.full_name || 'HSC Student'),
        author_section: normalizeAcademicGroup(String(p.author_section || u?.section || '')),
        author_status: u?.status || 'approved',
        author_is_permanent: Boolean(u?.is_permanent_admin),
      };
    });

    const mapModMsg = (d: { id: string; data: () => Record<string, unknown> }, fallbackRoom: string) => {
      const m = d.data();
      const u = userMap.get(String(m.sender_id || ''));
      return {
        id: d.id,
        sender_id: String(m.sender_id || ''),
        room: String(m.room || fallbackRoom),
        content: String(m.content || ''),
        image_url: String(m.image_url || ''),
        voice_url: String(m.voice_url || ''),
        attachment_name: m.attachment_name ? sanitizeFilename(String(m.attachment_name)) : undefined,
        created_at: String(m.created_at || ''),
        sender_name: String(m.sender_name || u?.full_name || 'HSC Student'),
        sender_section: normalizeAcademicGroup(String(m.sender_section || u?.section || '')),
        sender_status: u?.status || 'approved',
        author_is_permanent: Boolean(u?.is_permanent_admin),
      };
    };

    const modMessages: ModerationBundle['messages'] = [
      ...messagesSnap.docs.map((d) => mapModMsg(d, 'batch')),
      ...maleMessagesSnap.docs.map((d) => mapModMsg(d, 'male_group')),
      ...femaleMessagesSnap.docs.map((d) => mapModMsg(d, 'female_group')),
    ].sort((a, b) => b.created_at.localeCompare(a.created_at));

    const invites: InviteCode[] = invitesSnap.docs.map((d) => {
      const i = d.data();
      return {
        id: d.id,
        code: String(i.code || d.id),
        label: String(i.label || ''),
        max_uses: Number(i.max_uses || 0),
        uses_count: Number(i.uses_count || 0),
        active: Boolean(i.active),
        creator_name: i.creator_name ? String(i.creator_name) : null,
        created_at: String(i.created_at || ''),
      };
    });

    const reports: ReportItem[] = reportsSnap.docs
      .filter((d) => {
        const tt = String(d.data().target_type || '');
        return tt === 'post' || tt === 'comment' || tt === 'message' || tt === 'profile';
      })
      .map((d) => {
        const r = d.data();
        return {
          id: d.id,
          reporter_id: String(r.reporter_id || ''),
          reporter_name: String(r.reporter_name || 'HSC Student'),
          target_type: (r.target_type || 'post') as ReportItem['target_type'],
          target_id: String(r.target_id || ''),
          target_parent_id: r.target_parent_id ? String(r.target_parent_id) : undefined,
          target_preview: String(r.target_preview || ''),
          reason: String(r.reason || ''),
          details: String(r.details || ''),
          status: (r.status || 'open') as ReportItem['status'],
          reviewer_name: r.reviewer_name ? String(r.reviewer_name) : null,
          reviewed_at: r.reviewed_at ? String(r.reviewed_at) : null,
          created_at: String(r.created_at || ''),
        };
      });

    const auditLogs: AuditLogItem[] = auditSnap.docs.map((d) => {
      const l = d.data();
      return {
        id: d.id,
        user_id: l.user_id ? String(l.user_id) : l.target_id ? String(l.target_id) : null,
        previous_value: String(l.previous_value || ''),
        new_value: String(l.new_value || ''),
        timestamp: String(l.timestamp || l.created_at || ''),
        actor_id: l.actor_id ? String(l.actor_id) : null,
        actor_name: l.actor_name ? String(l.actor_name) : null,
        actor_email: l.actor_email ? String(l.actor_email) : null,
        action: String(l.action || ''),
        target_type: String(l.target_type || ''),
        target_id: l.target_id ? String(l.target_id) : null,
        metadata: String(l.metadata || ''),
        created_at: String(l.created_at || ''),
      };
    });

    const approvedUsers = users.filter((u) => u.status === 'approved');
    const groupRows: GroupEnrollmentRow[] = BATCH_SECTIONS.map((sec) => ({
      section: sec,
      total: approvedUsers.filter((u) => normalizeAcademicGroup(u.section) === sec).length,
    }));
    const unassignedTotal = approvedUsers.filter((u) => !isOfficialAcademicGroup(u.section)).length;
    if (unassignedTotal > 0) {
      groupRows.push({ section: 'Onboarding / Unassigned', total: unassignedTotal });
    }

    const now = Date.now();
    const stats: AdminStats = {
      totalStudents: approvedUsers.length,
      pendingApprovals: users.filter((u) => u.status === 'pending').length,
      activeLast24h: approvedUsers.filter((u) => {
        const t = Date.parse(u.last_seen_at);
        return !Number.isNaN(t) && now - t < 24 * 3600 * 1000;
      }).length,
      onlineNow: approvedUsers.filter((u) => isUserOnline(u.last_seen_at)).length,
      openReports: reports.filter((r) => r.status === 'open').length,
      totalPosts: postsSnap.size,
      totalMessages: messagesSnap.size + maleMessagesSnap.size + femaleMessagesSnap.size,
    };

    return {
      stats,
      users,
      invites,
      reports,
      moderation: {
        posts: modPosts,
        comments: modComments,
        messages: modMessages,
      },
      groupRows,
      auditLogs,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'admin_dashboard');
  }
}

export async function adminUpdateUser(
  actor: User,
  targetUser: User,
  patch: { status?: UserStatus; role?: UserRole; statusReason?: string }
): Promise<void> {
  if (targetUser.is_permanent_admin || targetUser.email.toLowerCase() === PERMANENT_ADMIN_EMAIL) {
    throw new Error('Permanent Founder Admin cannot be modified, demoted, suspended, or banned.');
  }

  const profilePatch: Record<string, unknown> = {};
  if (patch.status) profilePatch.status = patch.status;
  if (patch.role) profilePatch.role = patch.role;

  try {
    if (Object.keys(profilePatch).length > 0) {
      await updateDoc(doc(db, 'profiles', targetUser.id), profilePatch);
    }

    if (patch.role === 'admin') {
      await setDoc(doc(db, 'admins', targetUser.id), {
        uid: targetUser.id,
        email: clampString(targetUser.email, 160),
        granted_by: actor.id,
        created_at: nowIso(),
      });
    } else if (patch.role === 'student') {
      await deleteDoc(doc(db, 'admins', targetUser.id)).catch(() => {});
    }

    if (patch.statusReason !== undefined) {
      await updateDoc(doc(db, 'user_private', targetUser.id), {
        status_reason: clampString(patch.statusReason, 300),
      });
    }

    const prevAuditVal = patch.status
      ? targetUser.status
      : patch.role
        ? targetUser.role
        : targetUser.status;
    const nextAuditVal = patch.status || patch.role || targetUser.status;

    await writeAuditLog(
      actor,
      `user_${patch.status || patch.role || 'updated'}`,
      'user',
      targetUser.id,
      `${targetUser.full_name} (${patch.statusReason || patch.role || patch.status || ''})`,
      {
        userId: targetUser.id,
        previousValue: prevAuditVal,
        newValue: nextAuditVal,
      }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `profiles/${targetUser.id}`);
  }
}

export async function adminDeleteUser(actor: User, targetUser: User): Promise<void> {
  if (targetUser.is_permanent_admin || targetUser.email.toLowerCase() === PERMANENT_ADMIN_EMAIL) {
    throw new Error('Permanent Founder Admin cannot be deleted.');
  }
  if (targetUser.id === actor.id) {
    throw new Error('You cannot delete your own account from Admin Console.');
  }

  try {
    await deleteDoc(doc(db, 'profiles', targetUser.id));
    await deleteDoc(doc(db, 'user_private', targetUser.id)).catch(() => {});
    await deleteDoc(doc(db, 'admins', targetUser.id)).catch(() => {});
    await writeAuditLog(actor, 'user_deleted', 'user', targetUser.id, targetUser.full_name);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `profiles/${targetUser.id}`);
  }
}

export async function adminCreateInvite(
  actor: User,
  payload: { code: string; label: string; maxUses: number }
): Promise<void> {
  const code =
    payload.code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '') ||
    `HSC-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

  try {
    await setDoc(doc(db, 'invite_codes', code), {
      code,
      label: clampString(payload.label || 'HSC Student Invite', 120),
      max_uses: Math.max(1, Math.min(5000, Math.round(payload.maxUses || 50))),
      uses_count: 0,
      active: true,
      creator_name: clampString(actor.full_name, 120),
      created_at: nowIso(),
    });
    await writeAuditLog(actor, 'invite_created', 'invite_code', code, payload.label);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `invite_codes/${code}`);
  }
}

export async function adminDeleteInvite(actor: User, codeId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'invite_codes', codeId));
    await writeAuditLog(actor, 'invite_deleted', 'invite_code', codeId);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `invite_codes/${codeId}`);
  }
}

export async function adminModerateDelete(
  actor: User,
  type: 'post' | 'comment' | 'message',
  id: string,
  parentId?: string
): Promise<void> {
  try {
    if (type === 'post') await deletePost(id);
    else if (type === 'comment' && parentId) await deletePostComment(parentId, id);
    else if (type === 'message') {
      if (parentId === 'male_group') await deleteGenderGroupMessage('male_group', id);
      else if (parentId === 'female_group') await deleteGenderGroupMessage('female_group', id);
      else await deleteBatchMessage(id);
    }
    await writeAuditLog(actor, `moderated_delete_${type}`, type, id);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${type}/${id}`);
  }
}

export async function adminResolveReport(
  actor: User,
  report: ReportItem,
  action: 'dismiss' | 'remove_content'
): Promise<void> {
  try {
    if (action === 'remove_content') {
      if (report.target_type === 'profile') {
        await updateDoc(doc(db, 'profiles', report.target_id), {
          gender_verified_status: 'flagged',
        }).catch(() => {});
      } else {
        await adminModerateDelete(actor, report.target_type, report.target_id, report.target_parent_id).catch(
          () => {}
        );
      }
    }
    await updateDoc(doc(db, 'reports', report.id), {
      status: action === 'remove_content' ? 'resolved_removed' : 'dismissed',
      reviewer_name: clampString(actor.full_name, 120),
      reviewed_at: nowIso(),
    });
    await writeAuditLog(actor, `report_${action}`, report.target_type, report.target_id, report.reason);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `reports/${report.id}`);
  }
}

export async function submitGenderVerificationSelfie(uid: string, selfieUrl: string): Promise<User> {
  const cleanUrl = clampString(selfieUrl, 256);
  if (!/^\/api\/files\/f_[0-9]+_[a-fA-F0-9]+\/[a-zA-Z0-9._-]+$/.test(cleanUrl)) {
    throw new Error('Invalid verification selfie path.');
  }
  const ts = nowIso();
  try {
    await updateDoc(doc(db, 'user_private', uid), {
      verification_selfie_url: cleanUrl,
      verification_submitted_at: ts,
    });
    await updateDoc(doc(db, 'profiles', uid), {
      gender_verified_status: 'pending',
    });
    const [pSnap, privSnap] = await Promise.all([
      getDoc(doc(db, 'profiles', uid)),
      getDoc(doc(db, 'user_private', uid)),
    ]);
    return mapProfileToUser(uid, pSnap.data() || {}, privSnap.data() || null);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `profiles/${uid}`);
  }
}

export async function adminUpdateGenderVerification(
  actor: User,
  targetUser: User,
  nextStatus: GenderVerifiedStatus,
  note = ''
): Promise<void> {
  if (targetUser.is_permanent_admin || targetUser.email.toLowerCase() === PERMANENT_ADMIN_EMAIL) {
    throw new Error('Permanent Founder Admin cannot be modified.');
  }
  try {
    await updateDoc(doc(db, 'profiles', targetUser.id), {
      gender_verified_status: nextStatus,
    });
    await updateDoc(doc(db, 'user_private', targetUser.id), {
      verification_note: clampString(note, 300),
    });
    await writeAuditLog(
      actor,
      `gender_verification_${nextStatus}`,
      'user',
      targetUser.id,
      `${targetUser.full_name}${note ? ` — ${note}` : ''}`,
      {
        userId: targetUser.id,
        previousValue: targetUser.gender_verified_status || 'unverified',
        newValue: nextStatus,
      }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `profiles/${targetUser.id}`);
  }
}

// ---------------------------------------------------------------------------
// Focus Break Arena (Leaderboards)
// ---------------------------------------------------------------------------
export function subscribeToGameLeaderboard(
  gameId: GameId,
  onUpdate: (scores: GameScore[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'game_scores'), where('game_id', '==', gameId), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => {
          const data = d.data();
          return {
            id: d.id,
            game_id: (data.game_id || gameId) as GameId,
            user_id: String(data.user_id || ''),
            player_name: String(data.player_name || 'HSC Student'),
            player_section: normalizeAcademicGroup(String(data.player_section || '')),
            player_avatar: String(data.player_avatar || ''),
            score: Number(data.score || 0),
            metric_label: String(data.metric_label || `${data.score || 0} pts`),
            updated_at: String(data.updated_at || ''),
          } satisfies GameScore;
        })
        .sort((a, b) => b.score - a.score || a.updated_at.localeCompare(b.updated_at));
      onUpdate(list);
    },
    (err) => {
      console.error('Game leaderboard subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function submitGameScore(
  player: User,
  gameId: GameId,
  score: number,
  metricLabel: string
): Promise<{ isNewBest: boolean; bestScore: number }> {
  const cleanScore = Math.max(0, Math.min(1_000_000, Math.round(score)));
  const scoreId = `${gameId}__${player.id}`;
  const scoreRef = doc(db, 'game_scores', scoreId);
  try {
    return await runTransaction(db, async (tx) => {
      const existingSnap = await tx.get(scoreRef);
      const prevScore = existingSnap.exists() ? Number(existingSnap.data().score || 0) : -1;
      if (existingSnap.exists() && cleanScore <= prevScore) {
        return { isNewBest: false, bestScore: prevScore };
      }

      const payload = {
        game_id: gameId,
        user_id: player.id,
        player_name: clampString(player.full_name || 'HSC Student', 120),
        player_section: clampString(normalizeAcademicGroup(player.section), 60),
        player_avatar: clampString(player.avatar_url, 1024),
        score: cleanScore,
        metric_label: clampString(metricLabel || `${cleanScore} pts`, 80),
        updated_at: nowIso(),
      };

      if (existingSnap.exists()) {
        tx.update(scoreRef, {
          player_name: payload.player_name,
          player_section: payload.player_section,
          player_avatar: payload.player_avatar,
          score: payload.score,
          metric_label: payload.metric_label,
          updated_at: payload.updated_at,
        });
      } else {
        tx.set(scoreRef, payload);
      }

      return { isNewBest: true, bestScore: cleanScore };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `game_scores/${scoreId}`);
  }
}

// ---------------------------------------------------------------------------
// Real-Time Activity Notification Signals (Posts & Group Messages)
// ---------------------------------------------------------------------------
export function subscribeToNewPostsSignal(
  currentUid: string,
  onNewPost: (post: { id: string; authorName: string; content: string; hasImage: boolean; hasVoice: boolean }) => void
): Unsubscribe {
  let initialized = false;
  const seenIds = new Set<string>();
  const q = query(collection(db, 'posts'), orderBy('created_at', 'desc'), limit(5));

  return onSnapshot(
    q,
    (snap) => {
      if (!initialized) {
        snap.docs.forEach((d) => seenIds.add(d.id));
        initialized = true;
        return;
      }
      for (const change of snap.docChanges()) {
        if (change.type !== 'added') continue;
        const id = change.doc.id;
        if (seenIds.has(id)) continue;
        seenIds.add(id);
        const data = change.doc.data();
        if (String(data.user_id || '') === currentUid) continue;
        onNewPost({
          id,
          authorName: String(data.author_name || 'HSC Student'),
          content: String(data.content || ''),
          hasImage: Boolean(data.image_url),
          hasVoice: Boolean(data.voice_url),
        });
      }
    },
    () => {}
  );
}

export function subscribeToNewBatchMessagesSignal(
  currentUid: string,
  onNewMessage: (msg: {
    id: string;
    senderName: string;
    content: string;
    hasImage: boolean;
    hasVoice: boolean;
    attachmentName?: string;
  }) => void
): Unsubscribe {
  let initialized = false;
  const seenIds = new Set<string>();
  const q = query(collection(db, 'batch_messages'), orderBy('created_at', 'desc'), limit(5));

  return onSnapshot(
    q,
    (snap) => {
      if (!initialized) {
        snap.docs.forEach((d) => seenIds.add(d.id));
        initialized = true;
        return;
      }
      for (const change of snap.docChanges()) {
        if (change.type !== 'added') continue;
        const id = change.doc.id;
        if (seenIds.has(id)) continue;
        seenIds.add(id);
        const data = change.doc.data();
        if (String(data.sender_id || '') === currentUid) continue;
        onNewMessage({
          id,
          senderName: String(data.sender_name || 'HSC Student'),
          content: String(data.content || ''),
          hasImage: Boolean(data.image_url),
          hasVoice: Boolean(data.voice_url),
          attachmentName: data.attachment_name ? sanitizeFilename(String(data.attachment_name)) : undefined,
        });
      }
    },
    () => {}
  );
}

// ---------------------------------------------------------------------------
// Student Bookmarks & Shared Resource Library Documents
// ---------------------------------------------------------------------------
function sanitizeBookmarkItemId(raw: string): string {
  const cleaned = String(raw || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 110);
  return cleaned || 'item';
}

export function subscribeToUserBookmarks(
  uid: string,
  onUpdate: (bookmarks: BookmarkItem[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(
    collection(db, 'profiles', uid, 'bookmarks'),
    where('user_id', '==', uid),
    limit(200)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list: BookmarkItem[] = snap.docs
        .map((d) => {
          const data = d.data();
          const itemType: BookmarkItemType = data.item_type === 'resource' ? 'resource' : 'post';
          return {
            id: d.id,
            user_id: String(data.user_id || uid),
            item_type: itemType,
            item_id: String(data.item_id || ''),
            title: String(data.title || 'Saved item'),
            subtitle: String(data.subtitle || ''),
            snippet: String(data.snippet || ''),
            url: validateSafeAttachmentUrl(String(data.url || '')) || '',
            media_url: String(data.media_url || ''),
            attachment_name: data.attachment_name ? sanitizeFilename(String(data.attachment_name)) : '',
            attachment_type: String(data.attachment_type || ''),
            attachment_size: Number(data.attachment_size || 0),
            created_at: String(data.created_at || ''),
          };
        })
        .sort((a, b) => b.created_at.localeCompare(a.created_at));
      onUpdate(list);
    },
    (err) => {
      console.error('Bookmarks subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function togglePostBookmark(uid: string, post: Post): Promise<boolean> {
  const itemId = sanitizeBookmarkItemId(post.id);
  const bookmarkId = `post__${itemId}`;
  const ref = doc(db, 'profiles', uid, 'bookmarks', bookmarkId);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await deleteDoc(ref);
      return false;
    }
    const fallbackSnippet = post.image_url
      ? 'Shared a study photo'
      : post.voice_url
        ? 'Shared a voice note'
        : 'Study Feed post';
    await setDoc(ref, {
      user_id: uid,
      item_type: 'post',
      item_id: itemId,
      title: clampString(post.author_name || 'HSC Student', 200),
      subtitle: clampString(normalizeAcademicGroup(post.author_section) || 'Study Feed', 160),
      snippet: clampString(post.content || fallbackSnippet, 500),
      url: '',
      media_url: clampString(post.image_url || '', 1024),
      attachment_name: '',
      attachment_type: '',
      attachment_size: 0,
      created_at: nowIso(),
    });
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `profiles/${uid}/bookmarks/${bookmarkId}`);
  }
}

export async function toggleResourceBookmark(
  uid: string,
  resource: {
    id: string;
    title: string;
    subtitle: string;
    snippet: string;
    url: string;
    attachmentName?: string;
    attachmentType?: string;
    attachmentSize?: number;
  }
): Promise<boolean> {
  const itemId = sanitizeBookmarkItemId(resource.id);
  const bookmarkId = `resource__${itemId}`;
  const ref = doc(db, 'profiles', uid, 'bookmarks', bookmarkId);
  const safeUrl = validateSafeAttachmentUrl(resource.url) || '';
  const safeType = clampString(resource.attachmentType || '', 120);
  if (/(html|svg|javascript)/i.test(safeType)) {
    throw new Error('Unsupported document type for bookmarking.');
  }

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await deleteDoc(ref);
      return false;
    }
    await setDoc(ref, {
      user_id: uid,
      item_type: 'resource',
      item_id: itemId,
      title: clampString(resource.title || 'Study Resource', 200),
      subtitle: clampString(resource.subtitle || 'Resource Library', 160),
      snippet: clampString(resource.snippet || '', 500),
      url: clampString(safeUrl, 2048),
      media_url: '',
      attachment_name: resource.attachmentName ? clampString(sanitizeFilename(resource.attachmentName), 160) : '',
      attachment_type: safeType,
      attachment_size: Math.max(0, Math.min(15 * 1024 * 1024, Math.round(resource.attachmentSize || 0))),
      created_at: nowIso(),
    });
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `profiles/${uid}/bookmarks/${bookmarkId}`);
  }
}

export async function removeBookmark(uid: string, bookmarkId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'profiles', uid, 'bookmarks', bookmarkId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `profiles/${uid}/bookmarks/${bookmarkId}`);
  }
}

export async function fetchPostsByIds(
  currentUid: string,
  postIds: string[]
): Promise<Record<string, Post | null>> {
  const uniqueIds = Array.from(new Set(postIds.filter(Boolean))).slice(0, 60);
  const entries = await Promise.all(
    uniqueIds.map(async (postId): Promise<[string, Post | null]> => {
      try {
        const snap = await getDoc(doc(db, 'posts', postId));
        if (!snap.exists()) return [postId, null];
        const data = snap.data();
        const cacheKey = `${currentUid}__${postId}`;
        let liked = postLikeCache.get(cacheKey);
        if (liked === undefined) {
          try {
            const likeSnap = await getDoc(doc(db, 'posts', postId, 'likes', currentUid));
            liked = likeSnap.exists();
          } catch {
            liked = false;
          }
          postLikeCache.set(cacheKey, liked);
        }
        return [
          postId,
          {
            id: snap.id,
            user_id: String(data.user_id || ''),
            content: String(data.content || ''),
            image_url: String(data.image_url || ''),
            voice_url: String(data.voice_url || ''),
            voice_duration: Number(data.voice_duration || 0),
            shares_count: Number(data.shares_count || 0),
            likes_count: Number(data.likes_count || 0),
            comments_count: Number(data.comments_count || 0),
            created_at: String(data.created_at || ''),
            author_name: String(data.author_name || 'HSC Student'),
            author_nickname: String(data.author_nickname || ''),
            author_section: normalizeAcademicGroup(String(data.author_section || '')),
            author_avatar: String(data.author_avatar || ''),
            author_role: (data.author_role === 'admin' ? 'admin' : 'student') as UserRole,
            liked_by_me: liked,
          },
        ];
      } catch {
        return [postId, null];
      }
    })
  );
  return Object.fromEntries(entries);
}

export function subscribeToSharedResourceDocuments(
  onUpdate: (docs: SharedStudyDocument[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'batch_messages'), orderBy('created_at', 'desc'), limit(120));
  return onSnapshot(
    q,
    (snap) => {
      const docs: SharedStudyDocument[] = [];
      for (const d of snap.docs) {
        const data = d.data();
        const rawUrl = String(data.attachment_url || '');
        const safeUrl = validateSafeAttachmentUrl(rawUrl);
        const attType = String(data.attachment_type || '');
        if (!safeUrl || /(html|svg|javascript)/i.test(attType)) continue;
        const safeName = sanitizeFilename(String(data.attachment_name || 'study-document'));
        docs.push({
          id: d.id,
          title: safeName,
          url: safeUrl,
          name: safeName,
          mimeType: attType,
          size: Number(data.attachment_size || 0),
          sender_name: String(data.sender_name || 'HSC Student'),
          sender_section: normalizeAcademicGroup(String(data.sender_section || '')),
          created_at: String(data.created_at || ''),
        });
      }
      onUpdate(docs);
    },
    (err) => {
      console.error('Shared documents subscription error:', err);
      onErr?.(err);
    }
  );
}

// ---------------------------------------------------------------------------
// Student Flashcards (Custom Decks + Spaced Repetition)
// ---------------------------------------------------------------------------
function sanitizeFlashcardItem(raw: Record<string, unknown>, fallbackIdx: number): FlashcardItem | null {
  const front = clampString(String(raw.front || ''), 600);
  const back = clampString(String(raw.back || ''), 1200);
  if (!front || !back) return null;
  const now = nowIso();
  return {
    id: clampString(String(raw.id || `fc_${fallbackIdx}`), 80) || `fc_${fallbackIdx}`,
    front,
    back,
    hint: clampString(String(raw.hint || ''), 240),
    repetitions: Math.max(0, Math.min(1000, Math.round(Number(raw.repetitions || 0)))),
    intervalDays: Math.max(0, Math.min(3650, Math.round(Number(raw.intervalDays || 0)))),
    easeFactor: Number.isFinite(Number(raw.easeFactor))
      ? Math.max(1.3, Math.min(3.5, Number(Number(raw.easeFactor).toFixed(2))))
      : 2.5,
    lapses: Math.max(0, Math.min(1000, Math.round(Number(raw.lapses || 0)))),
    dueAt: clampString(String(raw.dueAt || now), 64) || now,
    lastReviewedAt: clampString(String(raw.lastReviewedAt || ''), 64),
    createdAt: clampString(String(raw.createdAt || now), 64) || now,
  };
}

export function subscribeToUserFlashcardDecks(
  uid: string,
  onUpdate: (decks: FlashcardDeck[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(
    collection(db, 'profiles', uid, 'flashcard_decks'),
    where('user_id', '==', uid),
    limit(100)
  );
  return onSnapshot(
    q,
    (snap) => {
      const decks: FlashcardDeck[] = snap.docs
        .map((d) => {
          const data = d.data();
          const rawCards = Array.isArray(data.cards) ? data.cards : [];
          const cards: FlashcardItem[] = [];
          rawCards.slice(0, 150).forEach((entry, idx) => {
            if (entry && typeof entry === 'object') {
              const clean = sanitizeFlashcardItem(entry as Record<string, unknown>, idx);
              if (clean) cards.push(clean);
            }
          });
          return {
            id: d.id,
            user_id: String(data.user_id || uid),
            title: String(data.title || 'Untitled Deck'),
            subject: String(data.subject || 'General'),
            description: String(data.description || ''),
            cards,
            created_at: String(data.created_at || ''),
            updated_at: String(data.updated_at || data.created_at || ''),
          } satisfies FlashcardDeck;
        })
        .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
      onUpdate(decks);
    },
    (err) => {
      console.error('Flashcard decks subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function createFlashcardDeck(
  uid: string,
  payload: {
    title: string;
    subject: string;
    description: string;
    cards?: FlashcardItem[];
  }
): Promise<FlashcardDeck> {
  const title = clampString(payload.title, 120);
  if (!title) {
    throw new Error('Deck title is required.');
  }
  const deckId = makeId('deck');
  const ts = nowIso();
  const cleanCards: FlashcardItem[] = (payload.cards || [])
    .slice(0, 150)
    .map((c, idx) => sanitizeFlashcardItem(c as unknown as Record<string, unknown>, idx))
    .filter((c): c is FlashcardItem => Boolean(c));

  const docBody = {
    user_id: uid,
    title,
    subject: clampString(payload.subject || 'General', 80),
    description: clampString(payload.description || '', 300),
    cards: cleanCards,
    created_at: ts,
    updated_at: ts,
  };

  try {
    await setDoc(doc(db, 'profiles', uid, 'flashcard_decks', deckId), docBody);
    return {
      id: deckId,
      ...docBody,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `profiles/${uid}/flashcard_decks/${deckId}`);
  }
}

export async function updateFlashcardDeck(
  uid: string,
  deckId: string,
  patch: {
    title: string;
    subject: string;
    description: string;
    cards: FlashcardItem[];
  }
): Promise<void> {
  const title = clampString(patch.title, 120);
  if (!title) {
    throw new Error('Deck title cannot be empty.');
  }
  if (patch.cards.length > 150) {
    throw new Error('Each deck supports up to 150 cards.');
  }
  const cleanCards: FlashcardItem[] = patch.cards
    .slice(0, 150)
    .map((c, idx) => sanitizeFlashcardItem(c as unknown as Record<string, unknown>, idx))
    .filter((c): c is FlashcardItem => Boolean(c));

  try {
    await updateDoc(doc(db, 'profiles', uid, 'flashcard_decks', deckId), {
      title,
      subject: clampString(patch.subject || 'General', 80),
      description: clampString(patch.description || '', 300),
      cards: cleanCards,
      updated_at: nowIso(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `profiles/${uid}/flashcard_decks/${deckId}`);
  }
}

export async function deleteFlashcardDeck(uid: string, deckId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'profiles', uid, 'flashcard_decks', deckId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `profiles/${uid}/flashcard_decks/${deckId}`);
  }
}

// =============================================================================
// Monetization: AdSense Config, Direct Sponsors, Affiliates & HSC Pro Orders
// =============================================================================

export function maskWalletNumber(raw: string): string {
  const clean = (raw || '').replace(/\s+/g, '').trim();
  if (!clean) return '';
  if (clean.length <= 6) return '••••';
  return `${clean.slice(0, 3)}••••${clean.slice(-4)}`;
}

// DEFAULT_MONETIZATION_SETTINGS imported and re-exported from ./publicDefaults

export function isProPassActive(pass: ProPass | null | undefined): boolean {
  if (!pass?.expires_at) return false;
  const ts = Date.parse(pass.expires_at);
  return Number.isFinite(ts) && ts > Date.now();
}

export function subscribeToMonetizationSettings(
  onUpdate: (settings: MonetizationSettings) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  const ref = doc(db, 'monetization_settings', 'global');
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        onUpdate(DEFAULT_MONETIZATION_SETTINGS);
        return;
      }
      const d = snap.data() as Record<string, unknown>;
      const rawSourceMode = String(d.ad_source_mode || 'auto');
      const adSourceMode: MonetizationSettings['ad_source_mode'] =
        rawSourceMode === 'adsense_first' || rawSourceMode === 'sponsors_first'
          ? rawSourceMode
          : 'auto';
      const rawRotation = Math.round(Number(d.ad_rotation_seconds || 45));
      const rotationSec = Number.isFinite(rawRotation)
        ? Math.max(15, Math.min(300, rawRotation))
        : 45;

      onUpdate({
        ads_enabled: d.ads_enabled !== false,
        adsense_client_id: String(d.adsense_client_id || 'ca-pub-2880234657225511'),
        adsense_slot_feed: String(d.adsense_slot_feed || ''),
        adsense_slot_rail: String(d.adsense_slot_rail || ''),
        adsense_slot_interstitial: String(d.adsense_slot_interstitial || ''),
        interstitial_enabled: d.interstitial_enabled !== false,
        auto_sync_enabled: d.auto_sync_enabled !== false,
        adsense_auto_ads: d.adsense_auto_ads !== false,
        ad_rotation_seconds: rotationSec,
        ad_source_mode: adSourceMode,
        auto_hide_unfilled: Boolean(d.auto_hide_unfilled),
        ad_feed_url: String(d.ad_feed_url || ''),
        bkash_enabled: d.bkash_enabled !== false,
        nagad_enabled: d.nagad_enabled !== false,
        rocket_enabled: Boolean(d.rocket_enabled),
        bkash_masked: String(d.bkash_masked || '018••••4505'),
        nagad_masked: String(d.nagad_masked || '018••••4505'),
        rocket_masked: String(d.rocket_masked || ''),
        hosted_bkash_url: String(d.hosted_bkash_url || ''),
        hosted_nagad_url: String(d.hosted_nagad_url || ''),
        pro_monthly_bdt: Math.max(1, Math.round(Number(d.pro_monthly_bdt || 99))),
        pro_season_bdt: Math.max(1, Math.round(Number(d.pro_season_bdt || 499))),
        rewarded_pass_hours: Math.max(1, Math.min(168, Math.round(Number(d.rewarded_pass_hours || 24)))),
        updated_at: String(d.updated_at || ''),
      });
    },
    (err) => {
      console.error('Monetization settings subscription error:', err);
      onErr?.(err);
    }
  );
}

function normalizeHttpsUrl(raw: string, label = 'URL'): string {
  const trimmed = clampString(raw, 512);
  if (!trimmed) return '';
  if (!trimmed.startsWith('https://')) {
    throw new Error(`${label} must begin with https://`);
  }
  return trimmed;
}

export async function saveMonetizationSettings(
  actor: User,
  payload: Omit<MonetizationSettings, 'updated_at'>
): Promise<void> {
  const hostedBkash = normalizeHttpsUrl(payload.hosted_bkash_url || '', 'Hosted bKash link');
  const hostedNagad = normalizeHttpsUrl(payload.hosted_nagad_url || '', 'Hosted Nagad link');
  const adFeedUrl = normalizeHttpsUrl(payload.ad_feed_url || '', 'Remote Ad Feed URL');
  const clean: MonetizationSettings = {
    ads_enabled: Boolean(payload.ads_enabled),
    adsense_client_id: clampString(payload.adsense_client_id, 64),
    adsense_slot_feed: clampString(payload.adsense_slot_feed, 64),
    adsense_slot_rail: clampString(payload.adsense_slot_rail, 64),
    adsense_slot_interstitial: clampString(payload.adsense_slot_interstitial, 64),
    interstitial_enabled: Boolean(payload.interstitial_enabled),
    auto_sync_enabled: payload.auto_sync_enabled !== false,
    adsense_auto_ads: payload.adsense_auto_ads !== false,
    ad_rotation_seconds: Math.max(
      15,
      Math.min(300, Math.round(Number(payload.ad_rotation_seconds) || 45))
    ),
    ad_source_mode:
      payload.ad_source_mode === 'adsense_first' || payload.ad_source_mode === 'sponsors_first'
        ? payload.ad_source_mode
        : 'auto',
    auto_hide_unfilled: Boolean(payload.auto_hide_unfilled),
    ad_feed_url: adFeedUrl,
    bkash_enabled: Boolean(payload.bkash_enabled),
    nagad_enabled: Boolean(payload.nagad_enabled),
    rocket_enabled: Boolean(payload.rocket_enabled),
    bkash_masked: clampString(payload.bkash_masked, 32),
    nagad_masked: clampString(payload.nagad_masked, 32),
    rocket_masked: clampString(payload.rocket_masked, 32),
    hosted_bkash_url: hostedBkash,
    hosted_nagad_url: hostedNagad,
    pro_monthly_bdt: Math.max(1, Math.min(100000, Math.round(Number(payload.pro_monthly_bdt) || 99))),
    pro_season_bdt: Math.max(1, Math.min(100000, Math.round(Number(payload.pro_season_bdt) || 499))),
    rewarded_pass_hours: Math.max(1, Math.min(168, Math.round(Number(payload.rewarded_pass_hours) || 24))),
    updated_at: nowIso(),
  };
  try {
    await setDoc(doc(db, 'monetization_settings', 'global'), clean);
    await writeAuditLog(actor, 'update_monetization_settings', 'monetization_settings', 'global');

    const token = await firebaseAuth.currentUser?.getIdToken().catch(() => null);
    if (token) {
      await fetch(resolveApiUrl('/api/support/admin/payout'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          hostedBkashUrl: hostedBkash,
          hostedNagadUrl: hostedNagad,
          adsenseClientId: clean.adsense_client_id,
          adFeedUrl,
        }),
      }).catch(() => {});
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'monetization_settings/global');
  }
}

export function subscribeToPayoutSecrets(
  onUpdate: (secrets: PayoutSecrets) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, 'monetization_payout_secrets', 'global'),
    (snap) => {
      if (!snap.exists()) {
        onUpdate({
          bkash_number: '',
          nagad_number: '',
          rocket_number: '',
          updated_at: '',
        });
        return;
      }
      const d = snap.data() as Record<string, unknown>;
      onUpdate({
        bkash_number: String(d.bkash_number || ''),
        nagad_number: String(d.nagad_number || ''),
        rocket_number: String(d.rocket_number || ''),
        updated_at: String(d.updated_at || ''),
      });
    },
    (err) => {
      console.error('Payout secrets subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function savePayoutSecrets(
  actor: User,
  currentSettings: MonetizationSettings,
  payload: { bkash_number: string; nagad_number: string; rocket_number: string }
): Promise<void> {
  const bkash = clampString(payload.bkash_number, 32);
  const nagad = clampString(payload.nagad_number, 32);
  const rocket = clampString(payload.rocket_number, 32);
  const ts = nowIso();

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'monetization_payout_secrets', 'global'), {
      bkash_number: bkash,
      nagad_number: nagad,
      rocket_number: rocket,
      updated_at: ts,
    });
    batch.set(doc(db, 'monetization_settings', 'global'), {
      ...currentSettings,
      bkash_enabled: Boolean(bkash),
      nagad_enabled: Boolean(nagad),
      rocket_enabled: Boolean(rocket),
      bkash_masked: maskWalletNumber(bkash),
      nagad_masked: maskWalletNumber(nagad),
      rocket_masked: maskWalletNumber(rocket),
      updated_at: ts,
    });
    await batch.commit();
    await writeAuditLog(actor, 'update_payout_secrets', 'monetization_payout_secrets', 'global');

    const token = await firebaseAuth.currentUser?.getIdToken().catch(() => null);
    if (token) {
      await fetch(resolveApiUrl('/api/support/admin/payout'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bkashNumber: bkash, nagadNumber: nagad }),
      }).catch(() => {});
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'monetization_payout_secrets/global');
  }
}

export function subscribeToSupportTransactions(
  actor: User,
  onUpdate: (txs: SupportTransaction[]) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  const colRef = collection(db, 'support_transactions');
  const q =
    actor.role === 'admin'
      ? query(colRef, orderBy('created_at', 'desc'), limit(100))
      : query(colRef, where('user_id', '==', actor.id), orderBy('created_at', 'desc'), limit(40));

  return onSnapshot(
    q,
    (snap) => {
      const list: SupportTransaction[] = snap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          reference_code: String(data.reference_code || ''),
          user_id: String(data.user_id || ''),
          user_name: String(data.user_name || 'HSC Supporter'),
          amount_bdt: Math.max(1, Math.round(Number(data.amount_bdt || 0))),
          payment_method: data.payment_method === 'Nagad' ? 'Nagad' : 'bKash',
          masked_destination: String(data.masked_destination || '018••••4505'),
          gateway_mode: data.gateway_mode === 'hosted_link' ? 'hosted_link' : 'verified_request',
          sender_hint: String(data.sender_hint || ''),
          trx_id: String(data.trx_id || ''),
          note: String(data.note || ''),
          status: (['requested', 'submitted', 'confirmed', 'declined'].includes(String(data.status))
            ? String(data.status)
            : 'requested') as SupportTransaction['status'],
          confirmation_message: String(data.confirmation_message || ''),
          confirmed_by: String(data.confirmed_by || ''),
          confirmed_at: String(data.confirmed_at || ''),
          created_at: String(data.created_at || ''),
          updated_at: String(data.updated_at || ''),
        };
      });
      onUpdate(list);
    },
    (err) => {
      console.error('Support transactions subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function createSupportTransaction(
  user: User,
  payload: {
    reference_code: string;
    amount_bdt: number;
    payment_method: 'bKash' | 'Nagad';
    masked_destination: string;
    gateway_mode: 'hosted_link' | 'verified_request';
    sender_hint?: string;
    note?: string;
  }
): Promise<SupportTransaction> {
  const id = makeId('sup');
  const ts = nowIso();
  const tx: SupportTransaction = {
    id,
    reference_code: clampString(payload.reference_code, 24) || `SUP-${Date.now().toString(36).toUpperCase()}`,
    user_id: user.id,
    user_name: clampString(user.full_name || 'HSC Student', 120),
    amount_bdt: Math.max(1, Math.min(500000, Math.round(Number(payload.amount_bdt) || 50))),
    payment_method: payload.payment_method,
    masked_destination: clampString(payload.masked_destination || '018••••4505', 32),
    gateway_mode: payload.gateway_mode,
    sender_hint: clampString(payload.sender_hint || '', 24),
    trx_id: '',
    note: clampString(payload.note || '', 280),
    status: 'requested',
    confirmation_message: '',
    confirmed_by: '',
    confirmed_at: '',
    created_at: ts,
    updated_at: ts,
  };

  try {
    await setDoc(doc(db, 'support_transactions', id), tx);
    return tx;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `support_transactions/${id}`);
  }
}

export async function submitSupportTrxId(
  txId: string,
  trxId: string,
  senderHint = ''
): Promise<void> {
  const cleanTrx = clampString(trxId, 64);
  if (cleanTrx.length < 4) {
    throw new Error('Please enter a valid bKash/Nagad Transaction ID (minimum 4 characters).');
  }
  try {
    await updateDoc(doc(db, 'support_transactions', txId), {
      trx_id: cleanTrx,
      sender_hint: clampString(senderHint, 24),
      status: 'submitted',
      updated_at: nowIso(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `support_transactions/${txId}`);
  }
}

export async function reviewSupportTransaction(
  actor: User,
  tx: SupportTransaction,
  decision: 'confirmed' | 'declined',
  confirmationMessage = ''
): Promise<void> {
  const ts = nowIso();
  const msg =
    clampString(confirmationMessage, 240) ||
    (decision === 'confirmed'
      ? `Support of ৳${tx.amount_bdt} received via ${tx.payment_method}. Thank you!`
      : 'Payment could not be matched. Please verify your TrxID.');
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, 'support_transactions', tx.id), {
      status: decision,
      confirmation_message: msg,
      confirmed_by: clampString(actor.full_name || 'Batch Admin', 120),
      confirmed_at: ts,
      updated_at: ts,
    });

    if (decision === 'confirmed') {
      let avatar = '';
      try {
        const profileSnap = await getDoc(doc(db, 'profiles', tx.user_id));
        if (profileSnap.exists()) {
          avatar = clampString(String(profileSnap.data()?.avatar_url || ''), 512);
        }
      } catch {
        // optional avatar enrichment
      }
      const wallEntry: SupporterWallEntry = {
        id: tx.id,
        user_id: tx.user_id,
        user_name: clampString(tx.user_name || 'HSC Supporter', 120),
        user_avatar: avatar,
        amount_bdt: tx.amount_bdt,
        payment_method: tx.payment_method,
        note: clampString(tx.note || '', 280),
        confirmed_at: ts,
        created_at: tx.created_at || ts,
      };
      batch.set(doc(db, 'supporters_wall', tx.id), wallEntry);
    } else {
      batch.delete(doc(db, 'supporters_wall', tx.id));
    }

    await batch.commit();
    await writeAuditLog(
      actor,
      decision === 'confirmed' ? 'confirm_support_tx' : 'decline_support_tx',
      'support_transactions',
      tx.id,
      `${tx.user_name} · ${tx.payment_method} ৳${tx.amount_bdt}`
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `support_transactions/${tx.id}`);
  }
}

export function subscribeToSupportersWall(
  onUpdate: (entries: SupporterWallEntry[]) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'supporters_wall'), orderBy('confirmed_at', 'desc'), limit(40));
  return onSnapshot(
    q,
    (snap) => {
      const list: SupporterWallEntry[] = snap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          user_id: String(data.user_id || ''),
          user_name: String(data.user_name || 'HSC Supporter'),
          user_avatar: String(data.user_avatar || ''),
          amount_bdt: Math.max(1, Math.round(Number(data.amount_bdt || 0))),
          payment_method: data.payment_method === 'Nagad' ? 'Nagad' : 'bKash',
          note: String(data.note || ''),
          confirmed_at: String(data.confirmed_at || ''),
          created_at: String(data.created_at || ''),
        };
      });
      onUpdate(list);
    },
    (err) => {
      console.error('Supporters wall subscription error:', err);
      onErr?.(err);
    }
  );
}

function getDhakaDateKey(offsetDays = 0): string {
  const d = new Date(Date.now() + offsetDays * 86_400_000);
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Dhaka',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(d);
  } catch {
    return d.toISOString().slice(0, 10);
  }
}

export function subscribeToStudyStreaks(
  onUpdate: (streaks: StudyStreak[]) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'study_streaks'), orderBy('current_streak', 'desc'), limit(35));
  return onSnapshot(
    q,
    (snap) => {
      const list: StudyStreak[] = snap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        return {
          uid: String(data.uid || d.id),
          user_name: String(data.user_name || 'HSC Student'),
          user_section: String(data.user_section || 'Science'),
          user_avatar: String(data.user_avatar || ''),
          current_streak: Math.max(0, Math.round(Number(data.current_streak || 0))),
          longest_streak: Math.max(0, Math.round(Number(data.longest_streak || 0))),
          total_checkins: Math.max(0, Math.round(Number(data.total_checkins || 0))),
          total_points: Math.max(0, Math.round(Number(data.total_points || 0))),
          last_checkin_date: String(data.last_checkin_date || ''),
          target_exam_name: String(data.target_exam_name || 'HSC Board Exam'),
          target_exam_date: String(data.target_exam_date || '2027-06-30'),
          updated_at: String(data.updated_at || ''),
        };
      });
      onUpdate(list);
    },
    (err) => {
      console.error('Study streaks subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function checkinStudyStreak(
  user: User,
  options?: {
    targetExamName?: string;
    targetExamDate?: string;
    pointsBonus?: number;
  }
): Promise<{ streak: StudyStreak; alreadyCheckedToday: boolean }> {
  const todayKey = getDhakaDateKey(0);
  const yesterdayKey = getDhakaDateKey(-1);
  const ref = doc(db, 'study_streaks', user.id);

  try {
    const snap = await getDoc(ref);
    const existing = snap.exists() ? (snap.data() as Partial<StudyStreak>) : null;
    const alreadyCheckedToday = existing?.last_checkin_date === todayKey;

    let nextCurrent = 1;
    let nextLongest = 1;
    let nextTotalCheckins = 1;
    let nextPoints = options?.pointsBonus ?? 25;

    if (existing) {
      if (alreadyCheckedToday) {
        nextCurrent = Math.max(1, existing.current_streak || 1);
        nextTotalCheckins = Math.max(1, existing.total_checkins || 1);
        nextPoints = Math.min(1000000, (existing.total_points || 0) + (options?.pointsBonus ?? 0));
      } else if (existing.last_checkin_date === yesterdayKey) {
        nextCurrent = Math.min(2000, (existing.current_streak || 0) + 1);
        nextTotalCheckins = Math.min(5000, (existing.total_checkins || 0) + 1);
        nextPoints = Math.min(1000000, (existing.total_points || 0) + (options?.pointsBonus ?? 25));
      } else {
        nextCurrent = 1;
        nextTotalCheckins = Math.min(5000, (existing.total_checkins || 0) + 1);
        nextPoints = Math.min(1000000, (existing.total_points || 0) + (options?.pointsBonus ?? 25));
      }
      nextLongest = Math.max(nextCurrent, existing.longest_streak || nextCurrent);
    }

    const record: StudyStreak = {
      uid: user.id,
      user_name: clampString(user.full_name || 'HSC Student', 120),
      user_section: clampString(user.section || 'Science', 80),
      user_avatar: clampString(user.avatar_url || '', 512),
      current_streak: nextCurrent,
      longest_streak: nextLongest,
      total_checkins: nextTotalCheckins,
      total_points: nextPoints,
      last_checkin_date: todayKey,
      target_exam_name: clampString(
        options?.targetExamName || existing?.target_exam_name || 'HSC Board Exam',
        120
      ),
      target_exam_date: clampString(
        options?.targetExamDate || existing?.target_exam_date || '2027-06-30',
        32
      ),
      updated_at: nowIso(),
    };

    await setDoc(ref, record);
    return { streak: record, alreadyCheckedToday };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `study_streaks/${user.id}`);
  }
}

export async function updateExamTarget(
  user: User,
  targetExamName: string,
  targetExamDate: string
): Promise<void> {
  const ref = doc(db, 'study_streaks', user.id);
  try {
    const snap = await getDoc(ref);
    const existing = snap.exists() ? (snap.data() as Partial<StudyStreak>) : null;
    const current = Math.max(0, existing?.current_streak || 0);
    const longest = Math.max(current, existing?.longest_streak || 0);
    const record: StudyStreak = {
      uid: user.id,
      user_name: clampString(user.full_name || 'HSC Student', 120),
      user_section: clampString(user.section || 'Science', 80),
      user_avatar: clampString(user.avatar_url || '', 512),
      current_streak: current,
      longest_streak: longest,
      total_checkins: Math.max(0, existing?.total_checkins || 0),
      total_points: Math.max(0, existing?.total_points || 0),
      last_checkin_date: clampString(existing?.last_checkin_date || '', 20),
      target_exam_name: clampString(targetExamName || 'HSC Board Exam', 120),
      target_exam_date: clampString(targetExamDate || '2027-06-30', 32),
      updated_at: nowIso(),
    };
    await setDoc(ref, record);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `study_streaks/${user.id}`);
  }
}

export function subscribeToSponsorAds(
  onUpdate: (ads: SponsorAd[]) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'sponsor_ads'), orderBy('created_at', 'desc'), limit(60));
  return onSnapshot(
    q,
    (snap) => {
      const list: SponsorAd[] = snap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          sponsor_name: String(data.sponsor_name || ''),
          title: String(data.title || ''),
          description: String(data.description || ''),
          cta_label: String(data.cta_label || 'Learn More'),
          cta_url: String(data.cta_url || ''),
          video_url: String(data.video_url || ''),
          placement: (['feed', 'rail', 'games', 'formulas', 'interstitial'].includes(String(data.placement))
            ? String(data.placement)
            : 'feed') as SponsorAd['placement'],
          category: (['Sponsor', 'Affiliate', 'Course', 'Video Spotlight'].includes(String(data.category))
            ? String(data.category)
            : 'Sponsor') as SponsorAd['category'],
          price_badge: String(data.price_badge || ''),
          active: data.active !== false,
          impressions: Math.max(0, Math.round(Number(data.impressions || 0))),
          clicks: Math.max(0, Math.round(Number(data.clicks || 0))),
          estimated_cpm_bdt: Math.max(0, Number(data.estimated_cpm_bdt || 0)),
          created_by: String(data.created_by || ''),
          created_at: String(data.created_at || ''),
          updated_at: String(data.updated_at || ''),
        };
      });
      onUpdate(list);
    },
    (err) => {
      console.error('Sponsor ads subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function createSponsorAd(
  actor: User,
  payload: {
    sponsor_name: string;
    title: string;
    description: string;
    cta_label: string;
    cta_url: string;
    video_url?: string;
    placement: SponsorAd['placement'];
    category: SponsorAd['category'];
    price_badge: string;
    estimated_cpm_bdt: number;
  }
): Promise<SponsorAd> {
  const sponsorName = clampString(payload.sponsor_name, 80);
  const title = clampString(payload.title, 140);
  const description = clampString(payload.description, 320);
  const ctaLabel = clampString(payload.cta_label || 'Learn More', 40);
  const safeUrl = validateSafeExternalUrl(payload.cta_url);
  const rawVideo = clampString(payload.video_url || '', 512);
  if (rawVideo && !rawVideo.startsWith('https://')) {
    throw new Error('Optional video/media URL must begin with https://');
  }
  if (!sponsorName || !title || !description || !safeUrl) {
    throw new Error('Sponsor name, title, description, and a valid https:// URL are required.');
  }

  const adId = makeId('ad');
  const ts = nowIso();
  const docBody: SponsorAd = {
    id: adId,
    sponsor_name: sponsorName,
    title,
    description,
    cta_label: ctaLabel,
    cta_url: safeUrl,
    video_url: rawVideo,
    placement: payload.placement,
    category: payload.category,
    price_badge: clampString(payload.price_badge, 40),
    active: true,
    impressions: 0,
    clicks: 0,
    estimated_cpm_bdt: Math.max(0, Math.min(100000, Number(payload.estimated_cpm_bdt) || 0)),
    created_by: actor.id,
    created_at: ts,
    updated_at: ts,
  };

  try {
    await setDoc(doc(db, 'sponsor_ads', adId), docBody);
    await writeAuditLog(actor, 'create_sponsor_ad', 'sponsor_ads', adId, title);
    return docBody;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `sponsor_ads/${adId}`);
  }
}

export async function toggleSponsorAdActive(
  actor: User,
  adId: string,
  active: boolean
): Promise<void> {
  try {
    await updateDoc(doc(db, 'sponsor_ads', adId), {
      active,
      updated_at: nowIso(),
    });
    await writeAuditLog(actor, active ? 'activate_sponsor_ad' : 'pause_sponsor_ad', 'sponsor_ads', adId);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `sponsor_ads/${adId}`);
  }
}

export async function deleteSponsorAd(actor: User, adId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'sponsor_ads', adId));
    await writeAuditLog(actor, 'delete_sponsor_ad', 'sponsor_ads', adId);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `sponsor_ads/${adId}`);
  }
}

export async function recordSponsorImpression(adId: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'sponsor_ads', adId), {
      impressions: increment(1),
    });
  } catch {
    // Non-blocking telemetry increment
  }
}

export async function recordSponsorClick(adId: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'sponsor_ads', adId), {
      clicks: increment(1),
    });
  } catch {
    // Non-blocking telemetry increment
  }
}

export function subscribeToMyProPass(
  uid: string,
  onUpdate: (pass: ProPass | null) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, 'pro_passes', uid),
    (snap) => {
      if (!snap.exists()) {
        onUpdate(null);
        return;
      }
      const d = snap.data() as Record<string, unknown>;
      onUpdate({
        uid: String(d.uid || uid),
        plan_tier: (['reward_pass', 'pro_monthly', 'pro_season'].includes(String(d.plan_tier))
          ? String(d.plan_tier)
          : 'reward_pass') as ProPass['plan_tier'],
        source: (['rewarded_ad', 'bkash_order', 'admin_grant'].includes(String(d.source))
          ? String(d.source)
          : 'rewarded_ad') as ProPass['source'],
        expires_at: String(d.expires_at || ''),
        updated_at: String(d.updated_at || ''),
      });
    },
    (err) => {
      console.error('Pro pass subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function activateRewardedProPass(uid: string, hours = 24): Promise<ProPass> {
  const safeHours = Math.max(1, Math.min(168, Math.round(hours || 24)));
  const ts = nowIso();
  const expiresAt = new Date(Date.now() + safeHours * 60 * 60 * 1000).toISOString();
  const body: ProPass = {
    uid,
    plan_tier: 'reward_pass',
    source: 'rewarded_ad',
    expires_at: expiresAt,
    updated_at: ts,
  };
  try {
    await setDoc(doc(db, 'pro_passes', uid), body);
    return body;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `pro_passes/${uid}`);
  }
}

export function subscribeToProOrders(
  actor: User,
  onUpdate: (orders: ProOrder[]) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  const colRef = collection(db, 'pro_orders');
  const q =
    actor.role === 'admin'
      ? query(colRef, orderBy('created_at', 'desc'), limit(80))
      : query(colRef, where('user_id', '==', actor.id), orderBy('created_at', 'desc'), limit(25));

  return onSnapshot(
    q,
    (snap) => {
      const list: ProOrder[] = snap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          user_id: String(data.user_id || ''),
          user_name: String(data.user_name || 'Student'),
          plan_id: data.plan_id === 'season' ? 'season' : 'monthly',
          amount_bdt: Math.max(0, Math.round(Number(data.amount_bdt || 0))),
          payment_method: (['bKash', 'Nagad', 'Rocket', 'Bank/Card'].includes(String(data.payment_method))
            ? String(data.payment_method)
            : 'bKash') as ProOrder['payment_method'],
          sender_number: String(data.sender_number || ''),
          trx_id: String(data.trx_id || ''),
          status: (['pending', 'approved', 'rejected'].includes(String(data.status))
            ? String(data.status)
            : 'pending') as ProOrder['status'],
          admin_note: String(data.admin_note || ''),
          reviewed_at: String(data.reviewed_at || ''),
          created_at: String(data.created_at || ''),
        };
      });
      onUpdate(list);
    },
    (err) => {
      console.error('Pro orders subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function submitProOrder(
  user: User,
  payload: {
    plan_id: 'monthly' | 'season';
    amount_bdt: number;
    payment_method: ProOrder['payment_method'];
    sender_number: string;
    trx_id: string;
  }
): Promise<ProOrder> {
  const senderNumber = clampString(payload.sender_number, 24);
  const trxId = clampString(payload.trx_id, 64);
  if (senderNumber.length < 6 || trxId.length < 4) {
    throw new Error('Please enter a valid sender number and Transaction ID (TrxID).');
  }
  const orderId = makeId('ord');
  const order: ProOrder = {
    id: orderId,
    user_id: user.id,
    user_name: clampString(user.full_name || 'HSC Student', 120),
    plan_id: payload.plan_id,
    amount_bdt: Math.max(1, Math.min(100000, Math.round(Number(payload.amount_bdt) || 99))),
    payment_method: payload.payment_method,
    sender_number: senderNumber,
    trx_id: trxId,
    status: 'pending',
    admin_note: '',
    reviewed_at: '',
    created_at: nowIso(),
  };

  try {
    await setDoc(doc(db, 'pro_orders', orderId), order);
    return order;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `pro_orders/${orderId}`);
  }
}

export async function reviewProOrder(
  actor: User,
  order: ProOrder,
  decision: 'approved' | 'rejected',
  adminNote = ''
): Promise<void> {
  const ts = nowIso();
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, 'pro_orders', order.id), {
      status: decision,
      admin_note: clampString(adminNote, 240),
      reviewed_at: ts,
    });
    if (decision === 'approved') {
      const days = order.plan_id === 'season' ? 180 : 30;
      const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
      batch.set(doc(db, 'pro_passes', order.user_id), {
        uid: order.user_id,
        plan_tier: order.plan_id === 'season' ? 'pro_season' : 'pro_monthly',
        source: 'bkash_order',
        expires_at: expiresAt,
        updated_at: ts,
      });
    }
    await batch.commit();
    await writeAuditLog(
      actor,
      decision === 'approved' ? 'approve_pro_order' : 'reject_pro_order',
      'pro_orders',
      order.id,
      `${order.user_name} · ${order.amount_bdt} BDT`
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `pro_orders/${order.id}`);
  }
}

// =============================================================================
// Academic Hub: HSC Pro Mock Test Scores & Live Subject Leaderboard
// =============================================================================

export function subscribeToMockTestScores(
  onUpdate: (scores: MockTestScore[]) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'mock_test_scores'), orderBy('rating_points', 'desc'), limit(250));
  return onSnapshot(
    q,
    (snap) => {
      const list: MockTestScore[] = snap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          subject_id: String(data.subject_id || 'physics') as MockTestSubjectId,
          subject_name: String(data.subject_name || 'Physics'),
          user_id: String(data.user_id || ''),
          student_name: String(data.student_name || 'HSC Student'),
          student_section: normalizeAcademicGroup(String(data.student_section || 'Science')),
          student_avatar: String(data.student_avatar || ''),
          best_score: Math.max(0, Math.round(Number(data.best_score || 0))),
          total_questions: Math.max(1, Math.round(Number(data.total_questions || 1))),
          accuracy_pct: Math.max(0, Math.min(100, Math.round(Number(data.accuracy_pct || 0)))),
          time_taken_sec: Math.max(0, Math.round(Number(data.time_taken_sec || 0))),
          rating_points: Math.max(0, Math.round(Number(data.rating_points || 0))),
          attempts: Math.max(1, Math.round(Number(data.attempts || 1))),
          updated_at: String(data.updated_at || ''),
        };
      });
      onUpdate(list);
    },
    (err) => {
      console.error('Mock test leaderboard subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function submitMockTestScore(
  user: User,
  payload: {
    subject_id: MockTestSubjectId;
    subject_name: string;
    score: number;
    total_questions: number;
    accuracy_pct: number;
    time_taken_sec: number;
    rating_points: number;
  }
): Promise<{ record: MockTestScore; isNewPersonalBest: boolean }> {
  const scoreId = `${payload.subject_id}__${user.id}`;
  const ref = doc(db, 'mock_test_scores', scoreId);
  const ts = nowIso();

  try {
    const existingSnap = await getDoc(ref);
    const prev = existingSnap.exists() ? (existingSnap.data() as Partial<MockTestScore>) : null;
    const prevRating = Number(prev?.rating_points || 0);
    const isNewPersonalBest = !prev || payload.rating_points >= prevRating;

    const record: MockTestScore = {
      id: scoreId,
      subject_id: payload.subject_id,
      subject_name: clampString(payload.subject_name, 60) || 'HSC Mock Test',
      user_id: user.id,
      student_name: clampString(user.full_name || 'HSC Student', 120),
      student_section: clampString(normalizeAcademicGroup(user.section) || 'Science', 80),
      student_avatar: clampString(user.avatar_url || '', 1024),
      best_score: isNewPersonalBest
        ? Math.max(0, Math.min(50, Math.round(payload.score)))
        : Math.max(0, Math.min(50, Math.round(Number(prev?.best_score || payload.score)))),
      total_questions: isNewPersonalBest
        ? Math.max(1, Math.min(50, Math.round(payload.total_questions)))
        : Math.max(1, Math.min(50, Math.round(Number(prev?.total_questions || payload.total_questions)))),
      accuracy_pct: isNewPersonalBest
        ? Math.max(0, Math.min(100, Math.round(payload.accuracy_pct)))
        : Math.max(0, Math.min(100, Math.round(Number(prev?.accuracy_pct || payload.accuracy_pct)))),
      time_taken_sec: isNewPersonalBest
        ? Math.max(0, Math.min(7200, Math.round(payload.time_taken_sec)))
        : Math.max(0, Math.min(7200, Math.round(Number(prev?.time_taken_sec || payload.time_taken_sec)))),
      rating_points: Math.max(0, Math.min(10000, Math.round(Math.max(prevRating, payload.rating_points)))),
      attempts: Math.min(10000, Math.max(1, Number(prev?.attempts || 0) + 1)),
      updated_at: ts,
    };

    const { id: _ignoredId, ...firestoreBody } = record;
    await setDoc(ref, firestoreBody);
    return { record, isNewPersonalBest };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `mock_test_scores/${scoreId}`);
  }
}

// =============================================================================
// Messaging: Virtual Study Rooms (Synced Timer, Synced Music & Accountability)
// =============================================================================

function mapStudyRoomDoc(id: string, data: Record<string, unknown>): StudyRoom {
  const roomMode = data.room_mode === 'silent' ? 'silent' : 'music';
  const controlMode = data.control_mode === 'host' ? 'host' : 'everyone';
  const timerStatus = ['idle', 'running', 'paused'].includes(String(data.timer_status))
    ? (String(data.timer_status) as StudyRoomTimerStatus)
    : 'idle';
  const timerPhase = data.timer_phase === 'break' ? 'break' : 'focus';
  const trackId = [
    'lofi_rain',
    'piano_night',
    'synth_focus',
    'brown_noise',
    'silent',
  ].includes(String(data.music_track_id))
    ? (String(data.music_track_id) as StudyRoomTrackId)
    : 'lofi_rain';

  return {
    id,
    name: String(data.name || 'HSC Study Room'),
    topic: String(data.topic || ''),
    room_mode: roomMode,
    control_mode: controlMode,
    host_uid: String(data.host_uid || ''),
    host_name: String(data.host_name || 'Student Host'),
    is_active: Boolean(data.is_active ?? true),
    timer_status: timerStatus,
    timer_phase: timerPhase,
    timer_duration_sec: Math.max(60, Math.min(7200, Math.round(Number(data.timer_duration_sec || 1500)))),
    timer_remaining_sec: Math.max(0, Math.min(7200, Math.round(Number(data.timer_remaining_sec ?? 1500)))),
    timer_started_at_ms: Math.max(0, Math.round(Number(data.timer_started_at_ms || 0))),
    music_track_id: trackId,
    music_is_playing: Boolean(data.music_is_playing),
    music_started_at_ms: Math.max(0, Math.round(Number(data.music_started_at_ms || 0))),
    music_offset_sec: Math.max(0, Math.min(36000, Math.round(Number(data.music_offset_sec || 0)))),
    created_at: String(data.created_at || ''),
    updated_at: String(data.updated_at || ''),
  };
}

export function subscribeToActiveStudyRooms(
  onUpdate: (rooms: StudyRoom[]) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  const q = query(
    collection(db, 'study_rooms'),
    where('is_active', '==', true),
    limit(40)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => mapStudyRoomDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
      onUpdate(list);
    },
    (err) => {
      console.error('Study rooms subscription error:', err);
      onErr?.(err);
    }
  );
}

export function subscribeToStudyRoom(
  roomId: string,
  onUpdate: (room: StudyRoom | null) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, 'study_rooms', roomId),
    (snap) => {
      if (!snap.exists()) {
        onUpdate(null);
        return;
      }
      onUpdate(mapStudyRoomDoc(snap.id, snap.data() as Record<string, unknown>));
    },
    (err) => {
      console.error('Study room detail subscription error:', err);
      onErr?.(err);
    }
  );
}

export function subscribeToStudyRoomParticipants(
  roomId: string,
  onUpdate: (participants: StudyRoomParticipant[]) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'study_rooms', roomId, 'participants'), limit(100));
  return onSnapshot(
    q,
    (snap) => {
      const list: StudyRoomParticipant[] = snap.docs
        .map((d) => {
          const data = d.data() as Record<string, unknown>;
          const focusStatus = ['focusing', 'break', 'away'].includes(String(data.focus_status))
            ? (String(data.focus_status) as StudyRoomFocusStatus)
            : 'focusing';
          return {
            uid: String(data.uid || d.id),
            room_id: String(data.room_id || roomId),
            student_name: String(data.student_name || 'HSC Student'),
            student_section: String(data.student_section || 'Science'),
            student_avatar: String(data.student_avatar || ''),
            study_goal: String(data.study_goal || ''),
            focus_status: focusStatus,
            pomodoros_completed: Math.max(0, Math.min(500, Math.round(Number(data.pomodoros_completed || 0)))),
            joined_at: String(data.joined_at || ''),
            last_heartbeat_at_ms: Math.max(0, Math.round(Number(data.last_heartbeat_at_ms || 0))),
          };
        })
        .sort((a, b) => b.last_heartbeat_at_ms - a.last_heartbeat_at_ms);
      onUpdate(list);
    },
    (err) => {
      console.error('Study room participants subscription error:', err);
      onErr?.(err);
    }
  );
}

export function subscribeToStudyRoomCheckins(
  roomId: string,
  onUpdate: (checkins: StudyRoomCheckin[]) => void,
  onErr?: (err: Error) => void
): Unsubscribe {
  const q = query(
    collection(db, 'study_rooms', roomId, 'checkins'),
    orderBy('created_at', 'desc'),
    limit(40)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list: StudyRoomCheckin[] = snap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        const kind = ['joined', 'goal', 'completed', 'timer', 'music'].includes(String(data.kind))
          ? (String(data.kind) as StudyRoomCheckinKind)
          : 'goal';
        return {
          id: d.id,
          room_id: String(data.room_id || roomId),
          user_id: String(data.user_id || ''),
          user_name: String(data.user_name || 'HSC Student'),
          user_avatar: String(data.user_avatar || ''),
          kind,
          message: String(data.message || ''),
          created_at: String(data.created_at || ''),
        };
      });
      onUpdate(list);
    },
    (err) => {
      console.error('Study room checkins subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function createStudyRoom(
  user: User,
  payload: {
    name: string;
    topic: string;
    room_mode: StudyRoomMode;
    control_mode: StudyRoomControlMode;
    durationMinutes: number;
    trackId: StudyRoomTrackId;
  }
): Promise<StudyRoom> {
  const name = clampString(payload.name, 80);
  if (!name) {
    throw new Error('Study room name is required.');
  }
  const roomId = makeId('room');
  const ts = nowIso();
  const durationSec = Math.max(60, Math.min(7200, Math.round((payload.durationMinutes || 25) * 60)));
  const safeTrack: StudyRoomTrackId =
    payload.room_mode === 'silent' ? 'silent' : payload.trackId === 'silent' ? 'lofi_rain' : payload.trackId;

  const roomBody: StudyRoom = {
    id: roomId,
    name,
    topic: clampString(payload.topic || '', 140),
    room_mode: payload.room_mode,
    control_mode: payload.control_mode,
    host_uid: user.id,
    host_name: clampString(user.full_name || 'HSC Student', 120),
    is_active: true,
    timer_status: 'idle',
    timer_phase: 'focus',
    timer_duration_sec: durationSec,
    timer_remaining_sec: durationSec,
    timer_started_at_ms: 0,
    music_track_id: safeTrack,
    music_is_playing: false,
    music_started_at_ms: 0,
    music_offset_sec: 0,
    created_at: ts,
    updated_at: ts,
  };

  try {
    await setDoc(doc(db, 'study_rooms', roomId), roomBody);
    return roomBody;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `study_rooms/${roomId}`);
  }
}

export async function updateStudyRoomSyncState(
  roomId: string,
  patch: Partial<
    Pick<
      StudyRoom,
      | 'room_mode'
      | 'is_active'
      | 'timer_status'
      | 'timer_phase'
      | 'timer_duration_sec'
      | 'timer_remaining_sec'
      | 'timer_started_at_ms'
      | 'music_track_id'
      | 'music_is_playing'
      | 'music_started_at_ms'
      | 'music_offset_sec'
    >
  >
): Promise<void> {
  const cleanPatch: Record<string, unknown> = {
    updated_at: nowIso(),
  };
  if (patch.room_mode !== undefined) cleanPatch.room_mode = patch.room_mode;
  if (patch.is_active !== undefined) cleanPatch.is_active = Boolean(patch.is_active);
  if (patch.timer_status !== undefined) cleanPatch.timer_status = patch.timer_status;
  if (patch.timer_phase !== undefined) cleanPatch.timer_phase = patch.timer_phase;
  if (patch.timer_duration_sec !== undefined) {
    cleanPatch.timer_duration_sec = Math.max(60, Math.min(7200, Math.round(patch.timer_duration_sec)));
  }
  if (patch.timer_remaining_sec !== undefined) {
    cleanPatch.timer_remaining_sec = Math.max(0, Math.min(7200, Math.round(patch.timer_remaining_sec)));
  }
  if (patch.timer_started_at_ms !== undefined) {
    cleanPatch.timer_started_at_ms = Math.max(0, Math.round(patch.timer_started_at_ms));
  }
  if (patch.music_track_id !== undefined) cleanPatch.music_track_id = patch.music_track_id;
  if (patch.music_is_playing !== undefined) cleanPatch.music_is_playing = Boolean(patch.music_is_playing);
  if (patch.music_started_at_ms !== undefined) {
    cleanPatch.music_started_at_ms = Math.max(0, Math.round(patch.music_started_at_ms));
  }
  if (patch.music_offset_sec !== undefined) {
    cleanPatch.music_offset_sec = Math.max(0, Math.min(36000, Math.round(patch.music_offset_sec)));
  }

  try {
    await updateDoc(doc(db, 'study_rooms', roomId), cleanPatch);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `study_rooms/${roomId}`);
  }
}

export async function closeStudyRoom(roomId: string): Promise<void> {
  await updateStudyRoomSyncState(roomId, {
    is_active: false,
    timer_status: 'idle',
    music_is_playing: false,
  });
}

export async function upsertStudyRoomParticipant(
  roomId: string,
  user: User,
  payload: {
    study_goal?: string;
    focus_status?: StudyRoomFocusStatus;
    pomodoros_completed?: number;
  }
): Promise<void> {
  const ref = doc(db, 'study_rooms', roomId, 'participants', user.id);
  const nowMs = Math.min(9999999999999, Date.now());
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const existingData = snap.data() as Partial<StudyRoomParticipant>;
      await updateDoc(ref, {
        student_name: clampString(user.full_name || 'HSC Student', 120),
        student_section: clampString(normalizeAcademicGroup(user.section) || 'Science', 80),
        student_avatar: clampString(user.avatar_url || '', 1024),
        study_goal:
          payload.study_goal !== undefined
            ? clampString(payload.study_goal, 160)
            : clampString(existingData.study_goal || '', 160),
        focus_status: payload.focus_status || existingData.focus_status || 'focusing',
        pomodoros_completed:
          payload.pomodoros_completed !== undefined
            ? Math.max(0, Math.min(500, Math.round(payload.pomodoros_completed)))
            : Math.max(0, Math.min(500, Math.round(Number(existingData.pomodoros_completed || 0)))),
        last_heartbeat_at_ms: nowMs,
      });
    } else {
      const initial: StudyRoomParticipant = {
        uid: user.id,
        room_id: roomId,
        student_name: clampString(user.full_name || 'HSC Student', 120),
        student_section: clampString(normalizeAcademicGroup(user.section) || 'Science', 80),
        student_avatar: clampString(user.avatar_url || '', 1024),
        study_goal: clampString(payload.study_goal || '', 160),
        focus_status: payload.focus_status || 'focusing',
        pomodoros_completed: Math.max(0, Math.min(500, Math.round(payload.pomodoros_completed || 0))),
        joined_at: nowIso(),
        last_heartbeat_at_ms: nowMs,
      };
      await setDoc(ref, initial);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `study_rooms/${roomId}/participants/${user.id}`);
  }
}

export async function leaveStudyRoomParticipant(roomId: string, uid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'study_rooms', roomId, 'participants', uid));
  } catch {
    // Non-fatal cleanup when leaving room
  }
}

export async function postStudyRoomCheckin(
  roomId: string,
  user: User,
  kind: StudyRoomCheckinKind,
  message: string
): Promise<void> {
  const cleanMsg = clampString(message, 240);
  if (!cleanMsg) return;
  const checkinId = makeId('chk');
  const body = {
    room_id: roomId,
    user_id: user.id,
    user_name: clampString(user.full_name || 'HSC Student', 120),
    user_avatar: clampString(user.avatar_url || '', 1024),
    kind,
    message: cleanMsg,
    created_at: nowIso(),
  };
  try {
    await setDoc(doc(db, 'study_rooms', roomId, 'checkins', checkinId), body);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `study_rooms/${roomId}/checkins/${checkinId}`);
  }
}

// ---------------------------------------------------------------------------
// Friendships (Call Gating Between Students)
// ---------------------------------------------------------------------------
export function getFriendshipId(uidA: string, uidB: string): string {
  return [uidA, uidB].sort().join('__');
}

function mapFriendshipDoc(id: string, data: Record<string, unknown>): Friendship {
  const statusRaw = String(data.status || 'pending');
  const status: FriendshipStatus =
    statusRaw === 'accepted' || statusRaw === 'declined' ? statusRaw : 'pending';
  return {
    id,
    users: Array.isArray(data.users) ? data.users.map((u) => String(u)) : [],
    requester_id: String(data.requester_id || ''),
    recipient_id: String(data.recipient_id || ''),
    status,
    created_at: String(data.created_at || ''),
    updated_at: String(data.updated_at || ''),
  };
}

export function subscribeToFriendships(
  currentUid: string,
  onUpdate: (friendships: Friendship[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'friendships'), where('users', 'array-contains', currentUid));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => mapFriendshipDoc(d.id, d.data()))
        .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
      onUpdate(list);
    },
    (err) => {
      console.error('Friendships subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function sendFriendRequest(sender: User, recipient: User): Promise<void> {
  if (sender.id === recipient.id) {
    throw new Error('You cannot send a friend request to yourself.');
  }
  const fid = getFriendshipId(sender.id, recipient.id);
  const blockIdA = getUserBlockId(sender.id, recipient.id);
  const blockIdB = getUserBlockId(recipient.id, sender.id);

  try {
    const [bA, bB, existingSnap] = await Promise.all([
      getDoc(doc(db, 'user_blocks', blockIdA)),
      getDoc(doc(db, 'user_blocks', blockIdB)),
      getDoc(doc(db, 'friendships', fid)),
    ]);

    if (bA.exists() || bB.exists()) {
      throw new Error('Friend request unavailable because one user has blocked the other.');
    }

    const ts = nowIso();
    if (existingSnap.exists()) {
      const existingData = existingSnap.data();
      if (existingData.status === 'accepted') {
        throw new Error('You are already friends with this student.');
      }
      if (existingData.status === 'pending') {
        if (existingData.recipient_id === sender.id) {
          await updateDoc(doc(db, 'friendships', fid), {
            status: 'accepted',
            updated_at: ts,
          });
          return;
        }
        throw new Error('Friend request already sent.');
      }
      // Previously declined -> re-open as pending
      await updateDoc(doc(db, 'friendships', fid), {
        requester_id: sender.id,
        recipient_id: recipient.id,
        status: 'pending',
        updated_at: ts,
      });
      return;
    }

    await setDoc(doc(db, 'friendships', fid), {
      id: fid,
      users: [sender.id, recipient.id].sort(),
      requester_id: sender.id,
      recipient_id: recipient.id,
      status: 'pending',
      created_at: ts,
      updated_at: ts,
    });

    void sendRemotePushAlert({
      kind: 'dm',
      recipientUid: recipient.id,
      title: `New Friend Request from ${sender.full_name}`,
      body: 'Accept their friend request to enable voice and video calls.',
      tag: `fr_${fid}`,
      tab: 'messages',
      peerId: sender.id,
    });
  } catch (err) {
    if (
      err instanceof Error &&
      (err.message.includes('blocked') ||
        err.message.includes('already friends') ||
        err.message.includes('already sent'))
    ) {
      throw err;
    }
    handleFirestoreError(err, OperationType.WRITE, `friendships/${fid}`);
  }
}

export async function respondToFriendRequest(
  friendshipId: string,
  _responderUid: string,
  decision: 'accepted' | 'declined'
): Promise<void> {
  try {
    await updateDoc(doc(db, 'friendships', friendshipId), {
      status: decision,
      updated_at: nowIso(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `friendships/${friendshipId}`);
  }
}

export async function removeFriendship(friendshipId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'friendships', friendshipId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `friendships/${friendshipId}`);
  }
}

// ---------------------------------------------------------------------------
// User Blocks (Admin Accounts Cannot Be Blocked)
// ---------------------------------------------------------------------------
export function getUserBlockId(blockerUid: string, blockedUid: string): string {
  return `${blockerUid}__${blockedUid}`;
}

export function subscribeToUserBlocks(
  currentUid: string,
  onUpdate: (blocks: UserBlock[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const byMeMap = new Map<string, UserBlock>();
  const againstMeMap = new Map<string, UserBlock>();

  const emit = () => {
    const merged = new Map<string, UserBlock>();
    byMeMap.forEach((v, k) => merged.set(k, v));
    againstMeMap.forEach((v, k) => merged.set(k, v));
    onUpdate(Array.from(merged.values()));
  };

  const mapBlock = (id: string, data: Record<string, unknown>): UserBlock => ({
    id,
    blocker_uid: String(data.blocker_uid || ''),
    blocked_uid: String(data.blocked_uid || ''),
    created_at: String(data.created_at || ''),
  });

  const qByMe = query(collection(db, 'user_blocks'), where('blocker_uid', '==', currentUid));
  const qAgainstMe = query(collection(db, 'user_blocks'), where('blocked_uid', '==', currentUid));

  const unsub1 = onSnapshot(
    qByMe,
    (snap) => {
      byMeMap.clear();
      snap.docs.forEach((d) => byMeMap.set(d.id, mapBlock(d.id, d.data())));
      emit();
    },
    (err) => {
      console.error('User blocks (outgoing) subscription error:', err);
      onErr?.(err);
    }
  );

  const unsub2 = onSnapshot(
    qAgainstMe,
    (snap) => {
      againstMeMap.clear();
      snap.docs.forEach((d) => againstMeMap.set(d.id, mapBlock(d.id, d.data())));
      emit();
    },
    (err) => {
      console.error('User blocks (incoming) subscription error:', err);
      onErr?.(err);
    }
  );

  return () => {
    unsub1();
    unsub2();
  };
}

export async function blockUser(blocker: User, target: User): Promise<void> {
  if (blocker.id === target.id) {
    throw new Error('You cannot block yourself.');
  }
  if (isAdminAccount(target)) {
    throw new Error('Platform Admins cannot be blocked.');
  }
  const blockId = getUserBlockId(blocker.id, target.id);
  try {
    await setDoc(doc(db, 'user_blocks', blockId), {
      id: blockId,
      blocker_uid: blocker.id,
      blocked_uid: target.id,
      created_at: nowIso(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `user_blocks/${blockId}`);
  }
}

export async function unblockUser(blockerUid: string, blockedUid: string): Promise<void> {
  const blockId = getUserBlockId(blockerUid, blockedUid);
  try {
    await deleteDoc(doc(db, 'user_blocks', blockId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `user_blocks/${blockId}`);
  }
}

// ---------------------------------------------------------------------------
// Voice & Video Call Signaling (WebRTC via Firestore)
// ---------------------------------------------------------------------------
function mapCallSessionDoc(id: string, data: Record<string, unknown>): CallSession {
  const typeRaw = String(data.call_type || 'audio');
  const statusRaw = String(data.status || 'ringing');
  const callType: CallType = typeRaw === 'video' ? 'video' : 'audio';
  const status: CallStatus =
    statusRaw === 'active' ||
    statusRaw === 'ended' ||
    statusRaw === 'declined' ||
    statusRaw === 'missed'
      ? statusRaw
      : 'ringing';

  return {
    id,
    caller_id: String(data.caller_id || ''),
    caller_name: String(data.caller_name || 'HSC Student'),
    caller_avatar: String(data.caller_avatar || ''),
    callee_id: String(data.callee_id || ''),
    callee_name: String(data.callee_name || 'HSC Student'),
    callee_avatar: String(data.callee_avatar || ''),
    call_type: callType,
    status,
    offer_sdp: String(data.offer_sdp || ''),
    answer_sdp: String(data.answer_sdp || ''),
    started_at: String(data.started_at || ''),
    answered_at: String(data.answered_at || ''),
    ended_at: String(data.ended_at || ''),
    updated_at: String(data.updated_at || ''),
  };
}

export function subscribeToIncomingCalls(
  currentUid: string,
  onUpdate: (calls: CallSession[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'calls'), where('callee_id', '==', currentUid));
  return onSnapshot(
    q,
    (snap) => {
      const nowMs = Date.now();
      const ringing = snap.docs
        .map((d) => mapCallSessionDoc(d.id, d.data()))
        .filter((c) => {
          if (c.status !== 'ringing') return false;
          const startedMs = Date.parse(c.started_at);
          return Number.isNaN(startedMs) || nowMs - startedMs < 120_000;
        })
        .sort((a, b) => b.started_at.localeCompare(a.started_at));
      onUpdate(ringing);
    },
    (err) => {
      console.error('Incoming calls subscription error:', err);
      onErr?.(err);
    }
  );
}

export function subscribeToCallSession(
  callId: string,
  onUpdate: (session: CallSession | null) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, 'calls', callId),
    (snap) => {
      if (!snap.exists()) {
        onUpdate(null);
        return;
      }
      onUpdate(mapCallSessionDoc(snap.id, snap.data()));
    },
    (err) => {
      console.error('Call session subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function createCallSession(
  caller: User,
  callee: User,
  callType: CallType,
  offerSdp: string
): Promise<CallSession> {
  if (caller.id === callee.id) {
    throw new Error('You cannot call yourself.');
  }
  const callId = makeId('call');
  const ts = nowIso();
  const isAdminCaller = isAdminAccount(caller);

  try {
    if (!isAdminCaller) {
      const fid = getFriendshipId(caller.id, callee.id);
      const [bA, bB, fSnap] = await Promise.all([
        getDoc(doc(db, 'user_blocks', getUserBlockId(caller.id, callee.id))),
        getDoc(doc(db, 'user_blocks', getUserBlockId(callee.id, caller.id))),
        getDoc(doc(db, 'friendships', fid)),
      ]);
      if (bA.exists() || bB.exists()) {
        throw new Error('Cannot call because one user has blocked the other.');
      }
      if (!fSnap.exists() || fSnap.data().status !== 'accepted') {
        throw new Error('Friend request must be accepted before calling this student.');
      }
    }

    const session: CallSession = {
      id: callId,
      caller_id: caller.id,
      caller_name: clampString(caller.full_name || 'HSC Student', 120),
      caller_avatar: clampString(caller.avatar_url || '', 1024),
      callee_id: callee.id,
      callee_name: clampString(callee.full_name || 'HSC Student', 120),
      callee_avatar: clampString(callee.avatar_url || '', 1024),
      call_type: callType,
      status: 'ringing',
      offer_sdp: offerSdp.slice(0, 25000),
      answer_sdp: '',
      started_at: ts,
      answered_at: '',
      ended_at: '',
      updated_at: ts,
    };

    await setDoc(doc(db, 'calls', callId), session);

    void sendRemotePushAlert({
      kind: 'dm',
      recipientUid: callee.id,
      title: `Incoming ${callType === 'video' ? 'Video' : 'Voice'} Call from ${caller.full_name}`,
      body: 'Open HSC ULTIMATE OS to answer.',
      tag: `call_${callId}`,
      tab: 'messages',
      peerId: caller.id,
    });

    return session;
  } catch (err) {
    if (
      err instanceof Error &&
      (err.message.includes('blocked') || err.message.includes('Friend request must be accepted'))
    ) {
      throw err;
    }
    handleFirestoreError(err, OperationType.CREATE, `calls/${callId}`);
  }
}

export async function updateCallSession(
  callId: string,
  patch: Partial<Pick<CallSession, 'status' | 'answer_sdp' | 'answered_at' | 'ended_at'>>
): Promise<void> {
  const cleanPatch: Record<string, unknown> = {
    updated_at: nowIso(),
  };
  if (patch.status !== undefined) cleanPatch.status = patch.status;
  if (patch.answer_sdp !== undefined) cleanPatch.answer_sdp = patch.answer_sdp.slice(0, 25000);
  if (patch.answered_at !== undefined) cleanPatch.answered_at = clampString(patch.answered_at, 64);
  if (patch.ended_at !== undefined) cleanPatch.ended_at = clampString(patch.ended_at, 64);

  try {
    await updateDoc(doc(db, 'calls', callId), cleanPatch);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `calls/${callId}`);
  }
}

export async function addCallIceCandidate(
  callId: string,
  role: 'caller' | 'callee',
  senderId: string,
  candidateInit: RTCIceCandidateInit
): Promise<void> {
  const candStr = String(candidateInit.candidate || '');
  if (!candStr) return;
  const subCol = role === 'caller' ? 'caller_candidates' : 'callee_candidates';
  const candId = makeId('ice');
  try {
    await setDoc(doc(db, 'calls', callId, subCol, candId), {
      sender_id: senderId,
      role,
      candidate: candStr.slice(0, 2048),
      sdp_mid: candidateInit.sdpMid !== undefined && candidateInit.sdpMid !== null ? String(candidateInit.sdpMid).slice(0, 64) : null,
      sdp_mline_index:
        typeof candidateInit.sdpMLineIndex === 'number' &&
        candidateInit.sdpMLineIndex >= 0 &&
        candidateInit.sdpMLineIndex <= 32
          ? Math.round(candidateInit.sdpMLineIndex)
          : null,
      created_at: nowIso(),
    });
  } catch (err) {
    console.warn('ICE candidate write skipped:', err);
  }
}

export function subscribeToCallIceCandidates(
  callId: string,
  role: 'caller' | 'callee',
  onAdd: (cand: CallIceCandidate) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const subCol = role === 'caller' ? 'caller_candidates' : 'callee_candidates';
  const seen = new Set<string>();
  const q = query(collection(db, 'calls', callId, subCol), orderBy('created_at', 'asc'));
  return onSnapshot(
    q,
    (snap) => {
      snap.docChanges().forEach((change) => {
        if (change.type === 'added' && !seen.has(change.doc.id)) {
          seen.add(change.doc.id);
          const d = change.doc.data();
          onAdd({
            id: change.doc.id,
            sender_id: String(d.sender_id || ''),
            role,
            candidate: String(d.candidate || ''),
            sdp_mid: d.sdp_mid !== undefined && d.sdp_mid !== null ? String(d.sdp_mid) : null,
            sdp_mline_index:
              typeof d.sdp_mline_index === 'number' ? d.sdp_mline_index : null,
            created_at: String(d.created_at || ''),
          });
        }
      });
    },
    (err) => {
      console.error('ICE candidates subscription error:', err);
      onErr?.(err);
    }
  );
}

// ---------------------------------------------------------------------------
// Admin Curriculum CMS Modules (HSC Study Notes & Practice MCQs)
// ---------------------------------------------------------------------------
function mapCurriculumModuleDoc(id: string, data: Record<string, unknown>): CurriculumModule {
  const rawStream = String(data.stream || 'Science');
  const stream: CurriculumStream =
    rawStream === 'Arts / Humanities' ||
    rawStream === 'Commerce / Business Studies' ||
    rawStream === 'Common'
      ? rawStream
      : 'Science';
  const moduleType: CurriculumModuleType =
    data.module_type === 'mcq_practice' ? 'mcq_practice' : 'note';
  const sourceLabel =
    moduleType === 'mcq_practice' ? 'Admin Practice MCQ' : 'Admin Curated Note';

  return {
    id,
    title: String(data.title || ''),
    subject: String(data.subject || ''),
    stream,
    module_type: moduleType,
    summary: String(data.summary || ''),
    content: String(data.content || ''),
    mcq_question: typeof data.mcq_question === 'string' ? data.mcq_question : undefined,
    mcq_options: Array.isArray(data.mcq_options)
      ? data.mcq_options.map((item) => String(item))
      : undefined,
    mcq_correct_index:
      typeof data.mcq_correct_index === 'number' ? data.mcq_correct_index : undefined,
    mcq_explanation: typeof data.mcq_explanation === 'string' ? data.mcq_explanation : undefined,
    source_label: sourceLabel,
    author_id: String(data.author_id || ''),
    author_name: String(data.author_name || 'Platform Admin'),
    created_at: String(data.created_at || ''),
    updated_at: String(data.updated_at || ''),
  };
}

export function subscribeToCurriculumModules(
  onUpdate: (items: CurriculumModule[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'curriculum_modules'), orderBy('created_at', 'desc'), limit(120));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => mapCurriculumModuleDoc(d.id, d.data()));
      onUpdate(list);
    },
    (err) => {
      console.error('Curriculum modules subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function createCurriculumModule(
  author: User,
  input: {
    title: string;
    subject: string;
    stream: CurriculumStream;
    moduleType: CurriculumModuleType;
    summary: string;
    content: string;
    mcqQuestion?: string;
    mcqOptions?: string[];
    mcqCorrectIndex?: number;
    mcqExplanation?: string;
  }
): Promise<CurriculumModule> {
  if (!isAdminAccount(author)) {
    throw new Error('Admin access required to publish curriculum modules.');
  }
  const moduleId = makeId('cur');
  const ts = nowIso();
  const cleanTitle = clampString(input.title, 180);
  const cleanSubject = clampString(input.subject, 80);
  const cleanSummary = clampString(input.summary, 320);
  const cleanContent = clampString(input.content, 6000);
  if (!cleanTitle || !cleanSubject || !cleanContent) {
    throw new Error('Title, subject, and study content are required.');
  }

  const payload: Record<string, unknown> = {
    id: moduleId,
    title: cleanTitle,
    subject: cleanSubject,
    stream: input.stream,
    module_type: input.moduleType,
    summary: cleanSummary || cleanTitle,
    content: cleanContent,
    source_label: input.moduleType === 'mcq_practice' ? 'Admin Practice MCQ' : 'Admin Curated Note',
    author_id: author.id,
    author_name: clampString(author.full_name || 'Platform Admin', 120),
    created_at: ts,
    updated_at: ts,
  };

  if (input.moduleType === 'mcq_practice') {
    const cleanQ = clampString(input.mcqQuestion || '', 400);
    const cleanOpts = (input.mcqOptions || []).map((o) => clampString(o, 180)).filter(Boolean);
    if (!cleanQ || cleanOpts.length < 2 || cleanOpts.length > 4) {
      throw new Error('Practice MCQ requires a question and 2–4 options.');
    }
    const idx =
      typeof input.mcqCorrectIndex === 'number' &&
      input.mcqCorrectIndex >= 0 &&
      input.mcqCorrectIndex < cleanOpts.length
        ? Math.round(input.mcqCorrectIndex)
        : 0;
    payload.mcq_question = cleanQ;
    payload.mcq_options = cleanOpts;
    payload.mcq_correct_index = idx;
    payload.mcq_explanation = clampString(input.mcqExplanation || '', 600);
  }

  try {
    await setDoc(doc(db, 'curriculum_modules', moduleId), payload);
    return mapCurriculumModuleDoc(moduleId, payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `curriculum_modules/${moduleId}`);
  }
}

export async function deleteCurriculumModule(moduleId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'curriculum_modules', moduleId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `curriculum_modules/${moduleId}`);
  }
}



