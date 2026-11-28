# HSC ULTIMATE OS Security Specification

## Core Invariants
1. Default-deny catch-all at top of Firestore rules (`match /{document=**} { allow read, write: if false; }`) and Firebase Storage rules.
2. Strict email-verified Firebase Authentication (`request.auth != null && request.auth.token.email_verified == true`) across Firestore, Storage, and Express `/api/push/*` bearer verification.
3. Permanent Founder Admin lock: `ragibbasar488@gmail.com` (email verified) is permanently an admin (`isAdmin()`) and cannot be demoted, suspended, banned, or deleted.
4. Active member gate (`isApprovedMember()`): Only accounts whose `profiles/{uid}.status == 'approved'` can read/write study feeds, chats, polls, notices, reports, and leaderboards.
5. PII Isolation: Emails and moderation `status_reason` live in `user_private/{uid}` (readable only by owner or admin), never in public `profiles/{uid}`.
6. Invite-only self-approval gate: Non-founder accounts can only create `profiles/{uid}` with `status == 'approved'` when presenting an active `invite_codes/{code}` with `uses_count < max_uses`.
7. Private 1:1 DM & Storage Attachment isolation:
   - `dm_threads/{threadId}` and `dm_threads/{threadId}/messages/{msgId}` restrict access to thread `participants` (plus admin moderation).
   - `storage.rules` enforces participant-only read/write on `/student-files/dm/{threadId}/{ownerUid}/{fileName}`, authenticates group uploads on `/student-files/batch/{ownerUid}/{fileName}`, caps size at `15 MB`, allows only PDF/DOC/DOCX/PPT/PPTX/XLS/XLSX/TXT/JPG/PNG/WEBP, and rejects HTML/SVG/JS uploads.
8. Strict one-vote-per-student enforcement on `polls/{pollId}/votes/{uid}` and append-only `audit_logs`.
9. Legacy Rag Day archive collections (`memories`, `memory_albums`, `farewell_notes`, `schedule_items`, `event_settings`) are locked to admin-read-only with client writes disabled.
10. Push server endpoints (`/api/push/*`) enforce per-IP and per-UID rate limits (`429`), security response headers, scheme/length sanitization, and zero token/DM content logging.
11. Student bookmarks (`/profiles/{uid}/bookmarks/{bookmarkId}`) are strictly owner-only (`isOwner(uid) && existing().user_id == request.auth.uid`) with deterministic IDs (`{item_type}__{item_id}`) and URL/attachment-type validation.
12. Student flashcard decks (`/profiles/{uid}/flashcard_decks/{deckId}`) are strictly owner-only (`isApprovedMember() && isOwner(uid) && existing().user_id == request.auth.uid`), bounded to 150 cards per deck, with immutable `user_id`/`created_at` and allowlisted updates (`title`, `subject`, `description`, `cards`, `updated_at`).

