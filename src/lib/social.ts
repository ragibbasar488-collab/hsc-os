import { PERMANENT_ADMIN_EMAIL } from './api';
import type { Friendship, User, UserBlock, UserGender } from '../types';

export function isValidGender(g: unknown): g is UserGender {
  return g === 'male' || g === 'female';
}

export function formatGenderLabel(g: unknown, bn = false): string {
  if (g === 'male') return bn ? 'পুরুষ (Male)' : 'Male';
  if (g === 'female') return bn ? 'নারী (Female)' : 'Female';
  return bn ? 'অনির্ধারিত' : 'Not Set';
}

export function isAdminAccount(
  user: Pick<User, 'role' | 'is_permanent_admin' | 'email'> | null | undefined
): boolean {
  if (!user) return false;
  return (
    user.role === 'admin' ||
    Boolean(user.is_permanent_admin) ||
    (user.email || '').trim().toLowerCase() === PERMANENT_ADMIN_EMAIL
  );
}

export interface FriendRelation {
  status: 'none' | 'pending_sent' | 'pending_received' | 'accepted' | 'declined';
  friendship: Friendship | null;
}

export function getFriendRelation(
  currentUid: string,
  peerId: string,
  friendships: Friendship[]
): FriendRelation {
  const match = friendships.find(
    (f) => f.users.includes(currentUid) && f.users.includes(peerId)
  );
  if (!match) return { status: 'none', friendship: null };
  if (match.status === 'accepted') return { status: 'accepted', friendship: match };
  if (match.status === 'declined') return { status: 'declined', friendship: match };
  if (match.requester_id === currentUid) {
    return { status: 'pending_sent', friendship: match };
  }
  return { status: 'pending_received', friendship: match };
}

export interface BlockRelation {
  blockedByMe: boolean;
  blockedMe: boolean;
  anyBlocked: boolean;
}

export function getBlockRelation(
  currentUid: string,
  peerId: string,
  userBlocks: UserBlock[]
): BlockRelation {
  const blockedByMe = userBlocks.some(
    (b) => b.blocker_uid === currentUid && b.blocked_uid === peerId
  );
  const blockedMe = userBlocks.some(
    (b) => b.blocker_uid === peerId && b.blocked_uid === currentUid
  );
  return {
    blockedByMe,
    blockedMe,
    anyBlocked: blockedByMe || blockedMe,
  };
}

export function canBlockPeer(
  currentUser: User,
  target: Pick<User, 'id' | 'role' | 'is_permanent_admin' | 'email'>
): boolean {
  if (target.id === currentUser.id) return false;
  if (isAdminAccount(target)) return false;
  return true;
}

export function canCallPeer(
  currentUser: User,
  target: Pick<User, 'id' | 'role' | 'is_permanent_admin' | 'email'>,
  friendships: Friendship[],
  userBlocks: UserBlock[]
): { allowed: boolean; reason: string } {
  if (target.id === currentUser.id) {
    return { allowed: false, reason: 'Cannot call yourself.' };
  }
  if (isAdminAccount(currentUser)) {
    return { allowed: true, reason: '' };
  }
  const block = getBlockRelation(currentUser.id, target.id, userBlocks);
  if (block.blockedByMe) {
    return { allowed: false, reason: 'Unblock this student before calling.' };
  }
  if (block.blockedMe) {
    return { allowed: false, reason: 'You cannot call this user.' };
  }
  const rel = getFriendRelation(currentUser.id, target.id, friendships);
  if (rel.status === 'accepted') {
    return { allowed: true, reason: '' };
  }
  if (rel.status === 'pending_sent') {
    return {
      allowed: false,
      reason: 'Waiting for friend request acceptance before calling.',
    };
  }
  if (rel.status === 'pending_received') {
    return {
      allowed: false,
      reason: 'Accept their friend request to unlock voice & video calls.',
    };
  }
  return {
    allowed: false,
    reason: 'Send and accept a friend request to call this student.',
  };
}
