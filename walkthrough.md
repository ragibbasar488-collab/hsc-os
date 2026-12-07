# Security Summary

During the security and privacy audit of **HSC ULTIMATE OS**, four high-impact security gaps were identified and closed across the Express server, Firestore rules, Firebase Storage rules, and client media handling:

1. **Scoped Student Attachment Authorization & Magic-Byte Inspection**
   - **Finding**: Chat and resource uploads stored in `/api/files/*` previously defaulted non-private uploads to `'public'` visibility, letting unauthenticated requests fetch batch, group, or private DM attachments if they possessed the URL, and relied only on file extension + client MIME strings rather than verifying file headers.
   - **Fix**: Updated `POST /api/files/upload` and `GET /api/files/:fileId/:safeName` in `server.ts` (along with `src/lib/media.ts`, `MessagingView.tsx`, `ResourceLibraryView.tsx`, and `FilePreviewModal.tsx`) so:
     - Every uploaded file is verified against real binary magic bytes (PDF, PNG, JPEG, WebP, Office ZIP/OLE, clean UTF-8 TXT without embedded HTML/SVG/scripts).
     - Uploads record explicit scope (`batch`, `male_group`, `female_group`, `dm`, or `private`) and DM `threadId`.
     - Every file download requires a verified Firebase ID token (`Authorization: Bearer <token>`) *before* reading file metadata from disk, and verifies the caller's live Firestore profile (`approved` status, `gender` + unflagged verification for gender rooms, DM thread participation, or owner/Admin for private verification files).
     - Client preview and download controls fetch authenticated Blob URLs cleanly inside `FilePreviewModal` and `downloadCloudMedia` without unauthenticated `target="_blank"` requests.

2. **Push Subscription Key Isolation & Notification Permission Gate**
   - **Finding**: `firestore.rules` allowed any approved student to `get` or `list` all `push_devices` documents, exposing other students' Web Push subscription endpoints and encryption keys, and `/api/push/notify` did not verify `approved` status or Admin permission for official notice broadcasts.
   - **Fix**: Restricted `push_devices/{deviceId}` reads (`get` and `list`) to the device owner or an Admin while keeping cross-user push delivery routed through the server's private SQLite store; updated `/api/push/notify` in `server.ts` to enforce `approved` membership (and Admin authorization for `notice` alerts).

3. **Anti-Spoofing Enforcement for Admin Badges**
   - **Finding**: Client writes to `posts`, `comments`, `batch_messages`, `male_group_messages`, `female_group_messages`, and `dm_threads/*/messages` allowed any student to pass `author_role: 'admin'` or `sender_role: 'admin'`.
   - **Fix**: Tightened `firestore.rules` so `author_role == 'admin'` and `sender_role == 'admin'` are rejected unless `isAdmin()` evaluates true at the rule layer.

4. **Storage Path & Filename Hardening**
   - **Finding**: `storage.rules` lacked dedicated `male_group`, `female_group`, and `private` rules and did not enforce safe filename character constraints.
   - **Fix**: Added strict `^[a-zA-Z0-9._-]+$` filename validation across all `/student-files/*` rules, added `male_group`, `female_group`, and owner-only `private` paths while maintaining global default-deny at the top of `storage.rules` and `firestore.rules`.

---

## PoC Verification

Each fix was tested and verified against the running Express server, Firestore ESLint security-rules analyzer, and Vite production build:

- **Unauthenticated File Access & Upload Rejection**:
  - `POST /api/files/upload` without a Bearer token returns HTTP `401 Authentication required`.
  - `GET /api/files/f_1700000000000_abcdef012345/notes.pdf` without a Bearer token returns HTTP `401 Authentication required to access student files` prior to any disk lookup (preventing both unauthorized file reads and file-ID probing).
- **Protected AI Route Rejection**:
  - `POST /api/ai/solve` without a Bearer token returns HTTP `401 Authentication required`.
- **Firestore Security Rules Validation**:
  - `npx eslint firestore.rules` validates all collection rules (including anti-spoofing role checks, `push_devices` owner isolation, and `curriculum_modules` Admin write locks) with 0 errors and 0 warnings, and updated rules are deployed to the live Firebase project.
- **Authenticated Client Attachment Preview & Download**:
  - Chat attachments (`MessagingView.tsx`) and shared resources (`ResourceLibraryView.tsx`) open through `FilePreviewModal` using `fetchAuthenticatedFileUrl`, and downloads send the caller's Firebase ID token in the `Authorization` header.
