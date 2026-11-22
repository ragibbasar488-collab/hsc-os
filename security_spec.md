# RAGVERSE 27 Firestore Security Specification

## Core Invariants
1. Default-deny catch-all at top of rules (`match /{document=**} { allow read, write: if false; }`).
2. Strict email-verified Firebase Authentication (`request.auth != null && request.auth.token.email_verified == true`) for all user operations.
3. Permanent Founder Admin lock: `ragibbasar488@gmail.com` (email verified) is permanently an admin (`isAdmin()`) and their profile/admin status cannot be demoted, suspended, banned, or deleted by any client or admin.
4. Active member gate (`isApprovedMember()`): Only accounts whose `profiles/{uid}.status == 'approved'` can read/write batch social feeds, chats, polls, notices, memories, or farewell notes. Suspended/banned/pending/rejected users are blocked at the database layer.
5. PII Isolation: Emails and moderation `status_reason` live in `user_private/{uid}` (strictly readable by owner or admin), never in `profiles/{uid}`.
6. Invite-only self-approval gate: New non-founder accounts can only create `profiles/{uid}` with `status == 'approved'` if they provide an existing active `invite_codes/{code}` with `uses_count < max_uses`; otherwise `status` must be `'pending'` and `role` must be `'student'`.
7. Private 1:1 DM isolation: `dm_threads/{threadId}` and `dm_threads/{threadId}/messages/{msgId}` restrict reads and writes exclusively to the two `participants` (plus admin moderation).
8. Strict one-vote-per-student enforcement: `polls/{pollId}/votes/{uid}` uses `!exists(...)` and immutable write-once rules.
9. Append-only `audit_logs`: Only admins may create audit entries; updates and deletes are denied.
10. All string lengths, array sizes, media payload sizes (`<= 900,000` chars), and update `affectedKeys()` are strictly bounded.
11. Gaming Zone leaderboard ownership: `game_scores/{gameId}__{uid}` documents may only be created or updated by their verified `user_id == request.auth.uid` owner with bounded numeric scores (`0..1,000,000`), and updates can only improve personal bests (except Admin moderation deletes).

## Red-Team Test Payloads
1. Unauthenticated read on `/profiles/uid1`, `/posts/p1`, `/batch_messages/m1` -> DENY.
2. Pending/suspended/banned user reading `/posts` or creating a post -> DENY.
3. Normal student registering with `role: 'admin'` or `is_permanent_admin: true` -> DENY.
4. Normal student registering with `status: 'approved'` and empty/invalid/exhausted `invite_code_used` -> DENY.
5. Non-founder admin attempting to ban, suspend, demote, or delete permanent admin (`ragibbasar488@gmail.com`) -> DENY.
6. User A attempting to read or write `dm_threads/{threadBC}/messages/{msg}` between User B and User C -> DENY.
7. User A attempting to read `user_private/{uidB}` (email/PII leak) -> DENY.
8. User A attempting to vote twice on `polls/{pollId}` or overwrite `polls/{pollId}/votes/{uidA}` -> DENY.
9. Non-admin creating or deleting `notices`, `polls`, `schedule_items`, `invite_codes`, or `event_settings` -> DENY.
10. Oversized media payload (`data_url.size() > 900000`) in `/media/{mediaId}` -> DENY.
11. User updating own `profiles/{uid}` to escalate `role` or `status` -> DENY.
12. Anyone updating or deleting `audit_logs/{logId}` -> DENY.
13. Student A trying to overwrite or forge `game_scores/snake__{uidB}` with `score: 999999999` -> DENY.
