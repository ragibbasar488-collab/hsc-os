import type { User as FirebaseUser } from 'firebase/auth';
import {
  collection,
  deleteDoc,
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
import { BATCH_SECTIONS, isUserOnline, PERMANENT_ADMIN_EMAIL, TSHIRT_SIZES } from './api';
import { db, handleFirestoreError, OperationType } from './firebase';
import { sendRemotePushAlert } from './pushClient';
import type {
  AdminStats,
  AuditLogItem,
  ChatMessage,
  ConversationPeer,
  FarewellNote,
  GameId,
  GameScore,
  InviteCode,
  MemoryAlbum,
  MemoryItem,
  ModerationBundle,
  Notice,
  NoticeCategory,
  Poll,
  PollOption,
  Post,
  PostComment,
  RagDayEventConfig,
  ReportItem,
  ScheduleItem,
  TShirtSummaryRow,
  User,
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

const postLikeCache = new Map<string, boolean>();
const memoryLikeCache = new Map<string, boolean>();
const pollVoteCache = new Map<string, string | null>();

function mapProfileToUser(
  uid: string,
  profile: Record<string, unknown>,
  priv?: Record<string, unknown> | null
): User {
  const lastSeen = String(profile.last_seen_at || '');
  return {
    id: uid,
    email: String(priv?.email || ''),
    full_name: String(profile.full_name || 'Batch 27 Student'),
    nickname: String(profile.nickname || ''),
    section: String(profile.section || ''),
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
  actor: User,
  action: string,
  targetType: string,
  targetId: string,
  metadata = ''
): Promise<void> {
  const id = makeId('log');
  try {
    await setDoc(doc(db, 'audit_logs', id), {
      actor_id: actor.id,
      actor_name: clampString(actor.full_name, 120),
      actor_email: clampString(actor.email, 160),
      action: clampString(action, 100),
      target_type: clampString(targetType, 60),
      target_id: clampString(targetId, 128),
      metadata: clampString(metadata, 400),
      created_at: nowIso(),
    });
  } catch (err) {
    console.warn('Audit log write skipped:', err);
  }
}

async function seedInitialBatchDataIfNeeded(
  adminUid: string,
  adminName: string,
  adminAvatar: string
): Promise<void> {
  try {
    const eventRef = doc(db, 'event_settings', 'rag_day');
    const eventSnap = await getDoc(eventRef);
    if (eventSnap.exists()) return;

    const ts = nowIso();
    const batch = writeBatch(db);

    batch.set(eventRef, {
      title: 'HSC Batch 27 Rag Day',
      eventDate: '2026-12-18T09:00:00.000Z',
      updated_at: ts,
    });

    batch.set(doc(db, 'invite_codes', 'BATCH27-RAG'), {
      code: 'BATCH27-RAG',
      label: 'HSC Batch 27 Official Invite',
      max_uses: 500,
      uses_count: 0,
      active: true,
      creator_name: clampString(adminName, 120),
      created_at: ts,
    });

    const albums = [
      { id: 'album_color_splash', title: 'Color Splash', description: 'Holi powder & campus celebration' },
      { id: 'album_jersey_signing', title: 'Jersey Signing', description: 'T-shirt signatures & farewell quotes' },
      { id: 'album_stage_night', title: 'Stage & Flashmob', description: 'Performances, DJ & group photos' },
      { id: 'album_campus_candid', title: 'Campus Candids', description: 'Classrooms, corridors & squad memories' },
    ];
    for (const a of albums) {
      batch.set(doc(db, 'memory_albums', a.id), {
        title: a.title,
        description: a.description,
        cover_url: '/src/assets/images/ragday_banner_1795273031479.jpg',
        photos_count: 0,
        created_at: ts,
      });
    }

    const schedule = [
      {
        id: 'sched_1',
        time_label: '09:00 AM',
        title: 'Batch 27 Assembly & T-Shirt Signing',
        location: 'Main Campus Courtyard',
        description: 'Pick up official Rag Day jerseys and sign farewell tees across Science, Commerce, and Arts.',
        sort_order: 1,
      },
      {
        id: 'sched_2',
        time_label: '11:30 AM',
        title: 'Color Splash & Group Photoshoot',
        location: 'Central Ground',
        description: 'Section-wise group portraits (ALPHA, BETA, GAMA, Commerce, Arts) followed by Color Splash.',
        sort_order: 2,
      },
      {
        id: 'sched_3',
        time_label: '03:00 PM',
        title: 'Flashmob & Farewell Concert',
        location: 'Auditorium & Open Stage',
        description: 'Batch 27 cultural performances, live music, and final Rag Day memories.',
        sort_order: 3,
      },
    ];
    for (const s of schedule) {
      batch.set(doc(db, 'schedule_items', s.id), {
        time_label: s.time_label,
        title: s.title,
        location: s.location,
        description: s.description,
        sort_order: s.sort_order,
        created_at: ts,
      });
    }

    batch.set(doc(db, 'notices', 'notice_welcome'), {
      author_id: adminUid,
      title: 'Welcome to RAGVERSE 27 — Official HSC Batch 27 Portal',
      content:
        'Share threads, upload voice notes and event photos, coordinate in batch and direct chats, and sign the Digital Farewell Wall. Use invite code BATCH27-RAG to invite verified classmates.',
      category: 'General Notice',
      pinned: true,
      image_url: '',
      author_name: clampString(adminName, 120),
      author_avatar: clampString(adminAvatar, 1024),
      created_at: ts,
      updated_at: ts,
    });

    const pollDeadline = new Date(Date.now() + 14 * 24 * 3600 * 1000).toISOString();
    batch.set(doc(db, 'polls', 'poll_wristband'), {
      created_by: adminUid,
      creator_name: clampString(adminName, 120),
      question: 'Which accent color should we print on Batch 27 Rag Day wristbands?',
      description: 'Official committee poll — 1 vote per student.',
      deadline_at: pollDeadline,
      is_closed: false,
      options: [
        { id: 'opt_violet', label: 'Electric Violet & Black', sort_order: 0, votes_count: 0 },
        { id: 'opt_gold', label: 'Midnight Black & Gold', sort_order: 1, votes_count: 0 },
        { id: 'opt_white', label: 'Pure White & Purple', sort_order: 2, votes_count: 0 },
      ],
      total_votes: 0,
      created_at: ts,
    });

    await batch.commit();
  } catch (err) {
    console.warn('Initial seed check skipped or already exists:', err);
  }
}

export async function syncAuthenticatedUser(
  fbUser: FirebaseUser,
  inviteCode?: string
): Promise<User> {
  const uid = fbUser.uid;
  const email = (fbUser.email || '').trim().toLowerCase();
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

  if (profileSnap.exists()) {
    const existingData = profileSnap.data() as Record<string, unknown>;
    const existingPriv = privSnap.exists() ? (privSnap.data() as Record<string, unknown>) : null;

    if (!existingPriv) {
      try {
        await setDoc(privRef, {
          uid,
          email: clampString(email, 160),
          status_reason: '',
          created_at: String(existingData.created_at || ts),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `user_private/${uid}`);
      }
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
      await seedInitialBatchDataIfNeeded(
        uid,
        String(existingData.full_name || fbUser.displayName || 'Ragib Basar'),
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
      throw new Error('Invitation code not found. Leave the code blank to request Batch Admin approval.');
    }
    const inv = invSnap.data();
    if (!inv.active || Number(inv.uses_count || 0) >= Number(inv.max_uses || 0)) {
      throw new Error('This invitation code has expired or reached its usage limit.');
    }
    initialStatus = 'approved';
    usedCode = normalizedCode;
  }

  const displayName = clampString(fbUser.displayName || email.split('@')[0] || 'Batch 27 Student', 120);
  const photoUrl = clampString(fbUser.photoURL || '', 1024);

  const newProfile = {
    uid,
    full_name: displayName,
    nickname: '',
    section: '',
    bio: '',
    avatar_url: photoUrl,
    tshirt_size: '',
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
    status_reason: '',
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
    await seedInitialBatchDataIfNeeded(uid, displayName, photoUrl);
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
    bio: string;
    tshirtSize: string;
    avatarUrl: string;
  }
): Promise<User> {
  if (!BATCH_SECTIONS.includes(payload.section)) {
    throw new Error('Please select your official Batch 27 section.');
  }
  if (!TSHIRT_SIZES.includes(payload.tshirtSize)) {
    throw new Error('Please select your Rag Day T-shirt size.');
  }
  try {
    await updateDoc(doc(db, 'profiles', uid), {
      full_name: clampString(payload.fullName || 'Batch 27 Student', 120),
      nickname: clampString(payload.nickname, 60),
      section: payload.section,
      bio: clampString(payload.bio, 300),
      tshirt_size: payload.tshirtSize,
      avatar_url: clampString(payload.avatarUrl, 1024),
      profile_completed: 1,
      last_seen_at: nowIso(),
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

export async function updateLastSeenHeartbeat(uid: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'profiles', uid), { last_seen_at: nowIso() });
  } catch {
    // non-fatal heartbeat
  }
}

// ---------------------------------------------------------------------------
// Approved Batchmates Directory & Presence
// ---------------------------------------------------------------------------
export function subscribeToApprovedStudents(
  onUpdate: (students: User[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'profiles'), where('status', '==', 'approved'));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => mapProfileToUser(d.id, d.data()))
        .sort((a, b) => a.full_name.localeCompare(b.full_name));
      onUpdate(list);
    },
    (err) => {
      console.error('Students subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function fetchStudentProfile(uid: string): Promise<{ student: User; memoriesCount: number }> {
  try {
    const [pSnap, memSnap] = await Promise.all([
      getDoc(doc(db, 'profiles', uid)),
      getDocs(query(collection(db, 'memories'), where('user_id', '==', uid))),
    ]);
    if (!pSnap.exists()) {
      throw new Error('Student profile not found.');
    }
    const student = mapProfileToUser(pSnap.id, pSnap.data());
    student.memories_count = memSnap.size;
    return { student, memoriesCount: memSnap.size };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `profiles/${uid}`);
  }
}

// ---------------------------------------------------------------------------
// Social Feed Posts & Comments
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
              author_name: String(data.author_name || 'Student'),
              author_nickname: String(data.author_nickname || ''),
              author_section: String(data.author_section || ''),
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
    author_section: clampString(author.section, 60),
    author_avatar: clampString(author.avatar_url, 1024),
    author_role: author.role,
    created_at: ts,
  };
  try {
    await setDoc(doc(db, 'posts', id), docData);
    const snippet = clampString(payload.content, 160);
    void sendRemotePushAlert({
      kind: 'post',
      title: `${author.full_name} posted in Batch 27`,
      body: snippet || (payload.imageUrl ? 'Shared a new photo in the feed' : 'Shared a new voice note'),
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
        author_name: String(data.author_name || 'Student'),
        author_nickname: String(data.author_nickname || ''),
        author_section: String(data.author_section || ''),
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
    author_section: clampString(author.section, 60),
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
// Messaging (Real-time Batch Chat & Private 1:1 DMs)
// ---------------------------------------------------------------------------
export function getDmThreadId(uidA: string, uidB: string): string {
  return [uidA, uidB].sort().join('__');
}

export function subscribeToBatchMessages(
  onUpdate: (messages: ChatMessage[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'batch_messages'), orderBy('created_at', 'asc'), limit(150));
  return onSnapshot(
    q,
    (snap) => {
      const msgs = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          sender_id: String(data.sender_id || ''),
          recipient_id: null,
          room: 'batch' as const,
          content: String(data.content || ''),
          image_url: String(data.image_url || ''),
          voice_url: String(data.voice_url || ''),
          voice_duration: Number(data.voice_duration || 0),
          read_at: null,
          created_at: String(data.created_at || ''),
          sender_name: String(data.sender_name || 'Student'),
          sender_nickname: String(data.sender_nickname || ''),
          sender_section: String(data.sender_section || ''),
          sender_avatar: String(data.sender_avatar || ''),
          sender_role: (data.sender_role === 'admin' ? 'admin' : 'student') as UserRole,
        } satisfies ChatMessage;
      });
      onUpdate(msgs);
    },
    (err) => {
      console.error('Batch chat error:', err);
      onErr?.(err);
    }
  );
}

export async function sendBatchMessage(
  sender: User,
  payload: { content: string; imageUrl: string; voiceUrl: string; voiceDuration: number }
): Promise<void> {
  const id = makeId('bmsg');
  try {
    await setDoc(doc(db, 'batch_messages', id), {
      sender_id: sender.id,
      room: 'batch',
      content: clampString(payload.content, 3000),
      image_url: clampString(payload.imageUrl, 1024),
      voice_url: clampString(payload.voiceUrl, 1024),
      voice_duration: Math.max(0, Math.min(600, Number(payload.voiceDuration || 0))),
      sender_name: clampString(sender.full_name, 120),
      sender_nickname: clampString(sender.nickname, 60),
      sender_section: clampString(sender.section, 60),
      sender_avatar: clampString(sender.avatar_url, 1024),
      sender_role: sender.role,
      created_at: nowIso(),
    });
    const snippet = clampString(payload.content, 160);
    void sendRemotePushAlert({
      kind: 'batch',
      title: `${sender.full_name} · Batch Group Chat`,
      body: snippet || (payload.voiceUrl ? 'Sent a voice message' : 'Sent a photo'),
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

export function subscribeToDmThreads(
  currentUid: string,
  onUpdate: (threadsByPeer: Record<string, {
    unread_count: number;
    last_message: ConversationPeer['last_message'];
  }>) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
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
                read_at: null,
                created_at: lastAt,
              }
            : null,
        };
      }
      onUpdate(map);
    },
    (err) => {
      console.error('DM threads subscription error:', err);
      onErr?.(err);
    }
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
      const msgs = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          sender_id: String(data.sender_id || ''),
          recipient_id: String(data.recipient_id || ''),
          room: 'dm' as const,
          content: String(data.content || ''),
          image_url: String(data.image_url || ''),
          voice_url: String(data.voice_url || ''),
          voice_duration: Number(data.voice_duration || 0),
          read_at: data.read_at ? String(data.read_at) : null,
          created_at: String(data.created_at || ''),
          sender_name: String(data.sender_name || 'Student'),
          sender_nickname: String(data.sender_nickname || ''),
          sender_section: String(data.sender_section || ''),
          sender_avatar: String(data.sender_avatar || ''),
          sender_role: (data.sender_role === 'admin' ? 'admin' : 'student') as UserRole,
        } satisfies ChatMessage;
      });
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
  payload: { content: string; imageUrl: string; voiceUrl: string; voiceDuration: number }
): Promise<void> {
  const threadId = await ensureDmThread(sender.id, recipientId);
  const msgId = makeId('dmsg');
  const ts = nowIso();
  const threadRef = doc(db, 'dm_threads', threadId);
  const msgRef = doc(db, 'dm_threads', threadId, 'messages', msgId);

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
        read_at: '',
        sender_name: clampString(sender.full_name, 120),
        sender_nickname: clampString(sender.nickname, 60),
        sender_section: clampString(sender.section, 60),
        sender_avatar: clampString(sender.avatar_url, 1024),
        sender_role: sender.role,
        created_at: ts,
      });

      tx.update(threadRef, {
        last_message_text: clampString(payload.content, 500),
        last_message_image: clampString(payload.imageUrl, 1024),
        last_message_voice: clampString(payload.voiceUrl, 1024),
        last_sender_id: sender.id,
        last_message_at: ts,
        unread_by: unread,
      });
    });
    const snippet = clampString(payload.content, 160);
    void sendRemotePushAlert({
      kind: 'dm',
      recipientUid: recipientId,
      title: `New message from ${sender.full_name}`,
      body: snippet || (payload.voiceUrl ? 'Sent you a voice message' : 'Sent you a photo'),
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
// Notices
// ---------------------------------------------------------------------------
export function subscribeToNotices(
  onUpdate: (notices: Notice[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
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
            category: (data.category || 'General Notice') as NoticeCategory,
            pinned: Boolean(data.pinned),
            image_url: String(data.image_url || ''),
            created_at: String(data.created_at || ''),
            updated_at: String(data.updated_at || ''),
            author_name: String(data.author_name || 'Batch Admin'),
            author_avatar: String(data.author_avatar || ''),
          } satisfies Notice;
        })
        .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.created_at.localeCompare(a.created_at));
      onUpdate(list);
    },
    (err) => {
      console.error('Notices subscription error:', err);
      onErr?.(err);
    }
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
      category: payload.category,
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
// Polls (Strict One-Vote-Per-Student)
// ---------------------------------------------------------------------------
export function subscribeToPolls(
  currentUid: string,
  onUpdate: (polls: Poll[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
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
              creator_name: String(data.creator_name || 'Batch Admin'),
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
        onUpdate(polls);
      } catch (err) {
        onErr?.(err instanceof Error ? err : new Error('Failed to load polls.'));
      }
    },
    (err) => {
      console.error('Polls subscription error:', err);
      onErr?.(err);
    }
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
// Memories & Albums
// ---------------------------------------------------------------------------
export function subscribeToAlbums(
  onUpdate: (albums: MemoryAlbum[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'memory_albums'), orderBy('created_at', 'asc'));
  return onSnapshot(
    q,
    (snap) => {
      onUpdate(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: String(data.title || ''),
            description: String(data.description || ''),
            cover_url: String(data.cover_url || ''),
            photos_count: Number(data.photos_count || 0),
            created_at: String(data.created_at || ''),
          };
        })
      );
    },
    (err) => {
      console.error('Albums error:', err);
      onErr?.(err);
    }
  );
}

export async function createAlbum(title: string, description: string): Promise<void> {
  const id = makeId('album');
  try {
    await setDoc(doc(db, 'memory_albums', id), {
      title: clampString(title, 120),
      description: clampString(description, 300),
      cover_url: '/src/assets/images/ragday_banner_1795273031479.jpg',
      photos_count: 0,
      created_at: nowIso(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `memory_albums/${id}`);
  }
}

export function subscribeToMemories(
  currentUid: string,
  onUpdate: (memories: MemoryItem[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'memories'), orderBy('created_at', 'desc'), limit(120));
  return onSnapshot(
    q,
    async (snap) => {
      try {
        const items = await Promise.all(
          snap.docs.map(async (d) => {
            const data = d.data();
            const cacheKey = `${currentUid}__${d.id}`;
            let liked = memoryLikeCache.get(cacheKey);
            if (liked === undefined) {
              try {
                const likeSnap = await getDoc(doc(db, 'memories', d.id, 'likes', currentUid));
                liked = likeSnap.exists();
              } catch {
                liked = false;
              }
              memoryLikeCache.set(cacheKey, liked);
            }
            return {
              id: d.id,
              album_id: String(data.album_id || ''),
              album_title: String(data.album_title || ''),
              user_id: String(data.user_id || ''),
              caption: String(data.caption || ''),
              image_url: String(data.image_url || ''),
              created_at: String(data.created_at || ''),
              author_name: String(data.author_name || 'Student'),
              author_nickname: String(data.author_nickname || ''),
              author_section: String(data.author_section || ''),
              author_avatar: String(data.author_avatar || ''),
              likes_count: Number(data.likes_count || 0),
              liked_by_me: liked,
            } satisfies MemoryItem;
          })
        );
        onUpdate(items);
      } catch (err) {
        onErr?.(err instanceof Error ? err : new Error('Failed to load memories.'));
      }
    },
    (err) => {
      console.error('Memories subscription error:', err);
      onErr?.(err);
    }
  );
}

export async function createMemory(
  author: User,
  payload: { albumId: string; albumTitle: string; caption: string; imageUrl: string }
): Promise<void> {
  const id = makeId('mem');
  const albumRef = doc(db, 'memory_albums', payload.albumId);
  const memRef = doc(db, 'memories', id);
  try {
    await runTransaction(db, async (tx) => {
      const albumSnap = await tx.get(albumRef);
      tx.set(memRef, {
        album_id: payload.albumId,
        album_title: clampString(payload.albumTitle || 'Rag Day', 120),
        user_id: author.id,
        caption: clampString(payload.caption, 500),
        image_url: clampString(payload.imageUrl, 1024),
        author_name: clampString(author.full_name, 120),
        author_nickname: clampString(author.nickname, 60),
        author_section: clampString(author.section, 60),
        author_avatar: clampString(author.avatar_url, 1024),
        likes_count: 0,
        created_at: nowIso(),
      });
      if (albumSnap.exists()) {
        tx.update(albumRef, {
          photos_count: Number(albumSnap.data().photos_count || 0) + 1,
          cover_url: clampString(payload.imageUrl, 1024),
        });
      }
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `memories/${id}`);
  }
}

export async function toggleMemoryLike(
  memoryId: string,
  uid: string
): Promise<{ liked: boolean; likes_count: number }> {
  const memRef = doc(db, 'memories', memoryId);
  const likeRef = doc(db, 'memories', memoryId, 'likes', uid);
  try {
    const result = await runTransaction(db, async (tx) => {
      const [mSnap, lSnap] = await Promise.all([tx.get(memRef), tx.get(likeRef)]);
      if (!mSnap.exists()) throw new Error('Memory not found.');
      const cur = Number(mSnap.data().likes_count || 0);
      if (lSnap.exists()) {
        const next = Math.max(0, cur - 1);
        tx.delete(likeRef);
        tx.update(memRef, { likes_count: next });
        return { liked: false, likes_count: next };
      } else {
        const next = cur + 1;
        tx.set(likeRef, { uid, created_at: nowIso() });
        tx.update(memRef, { likes_count: next });
        return { liked: true, likes_count: next };
      }
    });
    memoryLikeCache.set(`${uid}__${memoryId}`, result.liked);
    return result;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `memories/${memoryId}/likes/${uid}`);
  }
}

export async function deleteMemory(memoryId: string, albumId?: string): Promise<void> {
  const memRef = doc(db, 'memories', memoryId);
  try {
    await runTransaction(db, async (tx) => {
      const mSnap = await tx.get(memRef);
      const resolvedAlbumId = albumId || String(mSnap.data()?.album_id || '');
      tx.delete(memRef);
      if (resolvedAlbumId) {
        const albumRef = doc(db, 'memory_albums', resolvedAlbumId);
        const aSnap = await tx.get(albumRef);
        if (aSnap.exists()) {
          tx.update(albumRef, {
            photos_count: Math.max(0, Number(aSnap.data().photos_count || 1) - 1),
          });
        }
      }
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `memories/${memoryId}`);
  }
}

// ---------------------------------------------------------------------------
// Rag Day Hub (Countdown, Schedule & Digital Farewell Shirt Wall)
// ---------------------------------------------------------------------------
export function subscribeToEventConfig(
  onUpdate: (cfg: RagDayEventConfig) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, 'event_settings', 'rag_day'),
    (snap) => {
      if (!snap.exists()) return;
      const data = snap.data();
      onUpdate({
        title: String(data.title || 'HSC Batch 27 Rag Day'),
        eventDate: String(data.eventDate || '2026-12-18T09:00:00.000Z'),
      });
    },
    (err) => {
      console.error('Event config listener error:', err);
    }
  );
}

export async function updateEventConfig(
  actor: User,
  cfg: RagDayEventConfig
): Promise<RagDayEventConfig> {
  try {
    const clean = {
      title: clampString(cfg.title || 'HSC Batch 27 Rag Day', 120),
      eventDate: cfg.eventDate,
      updated_at: nowIso(),
    };
    await setDoc(doc(db, 'event_settings', 'rag_day'), clean);
    await writeAuditLog(actor, 'event_countdown_updated', 'event_settings', 'rag_day', clean.eventDate);
    return { title: clean.title, eventDate: clean.eventDate };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'event_settings/rag_day');
  }
}

export function subscribeToSchedule(
  onUpdate: (items: ScheduleItem[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'schedule_items'), orderBy('sort_order', 'asc'));
  return onSnapshot(
    q,
    (snap) => {
      onUpdate(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            time_label: String(data.time_label || ''),
            title: String(data.title || ''),
            location: String(data.location || ''),
            description: String(data.description || ''),
            sort_order: Number(data.sort_order || 0),
            created_at: String(data.created_at || ''),
          };
        })
      );
    },
    (err) => {
      console.error('Schedule listener error:', err);
      onErr?.(err);
    }
  );
}

export async function createScheduleItem(
  actor: User,
  payload: { timeLabel: string; title: string; location: string; description: string; sortOrder: number }
): Promise<void> {
  const id = makeId('sched');
  try {
    await setDoc(doc(db, 'schedule_items', id), {
      time_label: clampString(payload.timeLabel, 40),
      title: clampString(payload.title, 160),
      location: clampString(payload.location, 160),
      description: clampString(payload.description, 500),
      sort_order: Math.max(0, Math.round(payload.sortOrder)),
      created_at: nowIso(),
    });
    await writeAuditLog(actor, 'schedule_added', 'schedule_item', id, payload.title);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `schedule_items/${id}`);
  }
}

export async function deleteScheduleItem(actor: User, id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'schedule_items', id));
    await writeAuditLog(actor, 'schedule_deleted', 'schedule_item', id);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `schedule_items/${id}`);
  }
}

export function subscribeToFarewellNotes(
  onUpdate: (notes: FarewellNote[]) => void,
  onErr?: (e: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'farewell_notes'), orderBy('created_at', 'desc'), limit(120));
  return onSnapshot(
    q,
    (snap) => {
      onUpdate(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            author_id: String(data.author_id || ''),
            recipient_name: String(data.recipient_name || 'All Batch 27'),
            message: String(data.message || ''),
            created_at: String(data.created_at || ''),
            author_name: String(data.author_name || 'Student'),
            author_nickname: String(data.author_nickname || ''),
            author_section: String(data.author_section || ''),
            author_avatar: String(data.author_avatar || ''),
          };
        })
      );
    },
    (err) => {
      console.error('Farewell wall error:', err);
      onErr?.(err);
    }
  );
}

export async function createFarewellNote(
  author: User,
  payload: { recipientName: string; message: string }
): Promise<void> {
  const id = makeId('fw');
  try {
    await setDoc(doc(db, 'farewell_notes', id), {
      author_id: author.id,
      recipient_name: clampString(payload.recipientName || 'All Batch 27', 80),
      message: clampString(payload.message, 400),
      author_name: clampString(author.full_name, 120),
      author_nickname: clampString(author.nickname, 60),
      author_section: clampString(author.section, 60),
      author_avatar: clampString(author.avatar_url, 1024),
      created_at: nowIso(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `farewell_notes/${id}`);
  }
}

export async function deleteFarewellNote(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'farewell_notes', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `farewell_notes/${id}`);
  }
}

// ---------------------------------------------------------------------------
// Reports
// ---------------------------------------------------------------------------
export async function submitReport(
  reporter: User,
  payload: {
    targetType: 'post' | 'comment' | 'message' | 'memory' | 'farewell';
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
  tshirtRows: TShirtSummaryRow[];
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
      memoriesSnap,
      farewellsSnap,
      auditSnap,
    ] = await Promise.all([
      getDocs(collection(db, 'profiles')),
      getDocs(collection(db, 'user_private')),
      getDocs(query(collection(db, 'invite_codes'), orderBy('created_at', 'desc'))),
      getDocs(query(collection(db, 'reports'), orderBy('created_at', 'desc'), limit(100))),
      getDocs(query(collection(db, 'posts'), orderBy('created_at', 'desc'), limit(60))),
      getDocs(query(collection(db, 'batch_messages'), orderBy('created_at', 'desc'), limit(80))),
      getDocs(query(collection(db, 'memories'), orderBy('created_at', 'desc'), limit(60))),
      getDocs(query(collection(db, 'farewell_notes'), orderBy('created_at', 'desc'), limit(60))),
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

    // Fetch comments across recent posts for live moderation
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
          author_name: String(c.author_name || u?.full_name || 'Student'),
          author_section: String(c.author_section || u?.section || ''),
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
        author_name: String(p.author_name || u?.full_name || 'Student'),
        author_section: String(p.author_section || u?.section || ''),
        author_status: u?.status || 'approved',
        author_is_permanent: Boolean(u?.is_permanent_admin),
      };
    });

    const modMessages: ModerationBundle['messages'] = messagesSnap.docs.map((d) => {
      const m = d.data();
      const u = userMap.get(String(m.sender_id || ''));
      return {
        id: d.id,
        sender_id: String(m.sender_id || ''),
        room: String(m.room || 'batch'),
        content: String(m.content || ''),
        image_url: String(m.image_url || ''),
        voice_url: String(m.voice_url || ''),
        created_at: String(m.created_at || ''),
        sender_name: String(m.sender_name || u?.full_name || 'Student'),
        sender_section: String(m.sender_section || u?.section || ''),
        sender_status: u?.status || 'approved',
        author_is_permanent: Boolean(u?.is_permanent_admin),
      };
    });

    const modMemories: ModerationBundle['memories'] = memoriesSnap.docs.map((d) => {
      const m = d.data();
      const u = userMap.get(String(m.user_id || ''));
      return {
        id: d.id,
        user_id: String(m.user_id || ''),
        caption: String(m.caption || ''),
        image_url: String(m.image_url || ''),
        album_title: String(m.album_title || ''),
        created_at: String(m.created_at || ''),
        author_name: String(m.author_name || u?.full_name || 'Student'),
        author_section: String(m.author_section || u?.section || ''),
        author_status: u?.status || 'approved',
        author_is_permanent: Boolean(u?.is_permanent_admin),
      };
    });

    const modFarewells: ModerationBundle['farewellNotes'] = farewellsSnap.docs.map((d) => {
      const f = d.data();
      const u = userMap.get(String(f.author_id || ''));
      return {
        id: d.id,
        author_id: String(f.author_id || ''),
        recipient_name: String(f.recipient_name || ''),
        message: String(f.message || ''),
        created_at: String(f.created_at || ''),
        author_name: String(f.author_name || u?.full_name || 'Student'),
        author_section: String(f.author_section || u?.section || ''),
        author_status: u?.status || 'approved',
        author_is_permanent: Boolean(u?.is_permanent_admin),
      };
    });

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

    const reports: ReportItem[] = reportsSnap.docs.map((d) => {
      const r = d.data();
      return {
        id: d.id,
        reporter_id: String(r.reporter_id || ''),
        reporter_name: String(r.reporter_name || 'Student'),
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

    // T-Shirt size summary across all 5 official sections
    const tshirtRows: TShirtSummaryRow[] = BATCH_SECTIONS.map((sec) => {
      const row: TShirtSummaryRow = { section: sec, S: 0, M: 0, L: 0, XL: 0, XXL: 0, Unset: 0, total: 0 };
      for (const u of users) {
        if (u.status !== 'approved' || u.section !== sec) continue;
        row.total += 1;
        if (u.tshirt_size === 'S') row.S += 1;
        else if (u.tshirt_size === 'M') row.M += 1;
        else if (u.tshirt_size === 'L') row.L += 1;
        else if (u.tshirt_size === 'XL') row.XL += 1;
        else if (u.tshirt_size === 'XXL') row.XXL += 1;
        else row.Unset += 1;
      }
      return row;
    });

    const now = Date.now();
    const approvedUsers = users.filter((u) => u.status === 'approved');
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
      totalMessages: messagesSnap.size,
      totalMemories: memoriesSnap.size,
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
        memories: modMemories,
        farewellNotes: modFarewells,
      },
      tshirtRows,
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

    await writeAuditLog(
      actor,
      `user_${patch.status || patch.role || 'updated'}`,
      'user',
      targetUser.id,
      `${targetUser.full_name} (${patch.statusReason || patch.role || patch.status || ''})`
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
    `B27-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

  try {
    await setDoc(doc(db, 'invite_codes', code), {
      code,
      label: clampString(payload.label || 'Batch 27 Invite', 120),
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
  type: 'post' | 'comment' | 'message' | 'memory' | 'farewell',
  id: string,
  parentId?: string
): Promise<void> {
  try {
    if (type === 'post') await deletePost(id);
    else if (type === 'comment' && parentId) await deletePostComment(parentId, id);
    else if (type === 'message') await deleteBatchMessage(id);
    else if (type === 'memory') await deleteMemory(id);
    else if (type === 'farewell') await deleteFarewellNote(id);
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
      await adminModerateDelete(actor, report.target_type, report.target_id, report.target_parent_id).catch(
        () => {}
      );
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

// ---------------------------------------------------------------------------
// Gaming Zone (Batch 27 Leaderboards)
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
            player_name: String(data.player_name || 'Batch 27 Student'),
            player_section: String(data.player_section || ''),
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
        player_name: clampString(player.full_name || 'Batch 27 Student', 120),
        player_section: clampString(player.section, 60),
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
// Real-Time Activity Notification Signals (Posts & Batch Messages)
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
          authorName: String(data.author_name || 'Batch 27 Student'),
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
  onNewMessage: (msg: { id: string; senderName: string; content: string; hasImage: boolean; hasVoice: boolean }) => void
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
          senderName: String(data.sender_name || 'Batch 27 Student'),
          content: String(data.content || ''),
          hasImage: Boolean(data.image_url),
          hasVoice: Boolean(data.voice_url),
        });
      }
    },
    () => {}
  );
}

