# Security Summary

During the initial audit and post-update security review of **HSC ULTIMATE OS**, the following security and privacy protections were implemented across the Express server (`server.ts`), Firestore rules (`firestore.rules`), Firebase Storage rules (`storage.rules`), and client media helpers:

1. **Firebase Storage Security (`storage.rules` — Needs Follow-Up Deployment)**
   - **Finding**: Earlier Storage rules permitted any email-verified user (`isSignedIn()`) to read `student-files/batch/*`, `male_group/*`, and `female_group/*` (ignoring account approval and gender verification status), and trusted the `threadId` path parameter alone for `student-files/dm/*`. Note also that Firebase Storage cross-service `firestore.get()` only supports the `(default)` Firestore database and cannot query this app's named Firestore database.
   - **Fix**: Updated `storage.rules` so:
     - Global default-deny (`allow read, write: if false;`) remains enforced at the top.
     - `student-files/batch/{ownerUid}/{fileName}` requires `isApprovedClaim()` (`approved == true` or Admin).
     - `student-files/male_group/*` and `student-files/female_group/*` require `hasVerifiedGenderClaim(...)` (`approved == true`, matching `gender`, and `gender_verified_status == 'verified'`) or `isAdminClaim()`.
     - `student-files/private/{ownerUid}/{fileName}` restricts reads strictly to `request.auth.uid == ownerUid || isAdminClaim()`.
     - `student-files/dm/{threadId}/{ownerUid}/{fileName}` requires `isAdminClaim()` or `isApprovedClaim()` plus a server-issued `dm_threads` list claim matching `threadId`.
   - **Deployment Status**: **Needs Follow-Up** — `storage.rules` cannot be deployed via the automated AI Studio rules RPC (`DeployRules` only deploys `firestore.rules`). You must deploy `storage.rules` manually via `firebase deploy --only storage` or Firebase Console -> Storage -> Rules before direct Cloud Storage protections take effect in production.

2. **Strict Gender Group Verification (`server.ts` — Fixed)**
   - **Finding**: `POST /api/files/upload` and `GET /api/files/:fileId/:safeName` for `male_group` and `female_group` previously checked `genderVerifiedStatus !== 'flagged'`, which allowed unverified or verification-pending accounts to upload or read restricted gender-group attachments.
   - **Fix**: Updated both upload and download authorization in `server.ts` to require **all three** conditions for non-admin callers: `callerCtx.isApproved === true`, matching `callerCtx.gender` (`'male'` or `'female'`), and `callerCtx.genderVerifiedStatus === 'verified'`. Authorized Admin moderation access is preserved.

3. **Trusted DM Membership Verification (`server.ts` — Fixed)**
   - **Finding**: DM attachment upload only inspected the client-supplied `threadId` string pattern, and DM attachment download trusted `meta.ownerUid` or `meta.threadId` without verifying active membership in Firestore `dm_threads/{threadId}`.
   - **Fix**: Added `verifyFirestoreDmThreadMembership(authCtx, threadId)` in `server.ts`, querying Firestore REST (`dm_threads/{threadId}`) with the caller's Bearer token to confirm that the thread exists, contains two valid distinct UIDs matching the canonical sorted `threadId`, and includes `authCtx.uid`. Removed the `ownerUid` bypass on DM downloads; Admins retain explicit moderation access.

4. **Server-Side Admin Verification Consistency (`server.ts` & `firestore.rules` — Fixed)**
   - **Finding**: `server.ts` previously trusted `admins/{uid}` even if a user's `profiles/{uid}.status` was suspended/banned, or trusted `profiles/{uid}.role == 'admin'` without verifying `admins/{uid}`.
   - **Fix**: Aligned `fetchCallerFirestoreContext` and `isCallerAdmin` in `server.ts` with `firestore.rules` `isAdmin()`: permanent founder email (`ragibbasar488@gmail.com`) is authorized directly, while all other promoted admins must hold **both** an `admins/{uid}` document and `profiles/{uid}.status === 'approved'`.

5. **Scoped Attachment Access, Magic-Byte Inspection & Push Isolation (`server.ts`, `firestore.rules` — Fixed)**
   - Enforced binary magic-byte inspection on all uploads, rejected SVG/HTML/JS disguised files, authenticated `/api/files/*` downloads via Bearer headers in `FilePreviewModal` and `downloadCloudMedia`, isolated `push_devices/{deviceId}` reads in `firestore.rules`, and blocked client `author_role` / `sender_role` admin badge spoofing in `firestore.rules`.

---

## PoC Verification

The security fixes and Lighthouse performance/accessibility/SEO optimizations were verified across live localhost HTTP checks (`http://127.0.0.1:3000`), controlled server authorization regression tests, Firestore rules linting, and production bundling:

- **Live HTTP Verification (`http://127.0.0.1:3000`)**:
  - `GET /api/files/f_1700000000000_abcdef012345/notes.pdf` (no auth) -> **HTTP 401** (`Authentication required to access student files.`).
  - `POST /api/files/upload` (no auth) -> **HTTP 401**.
  - `POST /api/support/admin/payout` (no auth) -> **HTTP 401**.
  - `POST /api/push/notify` (no auth) -> **HTTP 401**.
  - `POST /api/ai/solve` (no auth) -> **HTTP 401**.
  - `GET /api/ads/remote-feed?url=https://example.com/ads.json` (no auth) -> **HTTP 401**.
  - `GET /` -> **HTTP 200** with responsive hero WebP `<link rel="preload" ... fetchpriority="high">`, non-blocking Google Fonts (`media="print"`), clean `<title>HSC Ultimate OS — Bangladesh HSC Notes & Board Results</title>`, and no duplicate `hreflang="en"` / `"bn"` tags.
  - `GET /hsc/board-result` -> **HTTP 200** with the home hero WebP preload stripped.
  - `HEAD /hsc-students-study-768.webp` & `HEAD /hsc-logo.svg` -> **HTTP 200** with `Cache-Control: public, max-age=2592000, stale-while-revalidate=86400` (30 days).

- **8 Security Regression Scenarios (25 Controlled Authorization Assertions + `storage.rules` Structural Checks)**:
  1. Unauthenticated file download & upload -> **401** (verified live & in test harness).
  2. Pending student accessing `batch` / `male_group` files -> **403**.
  3. Unverified (`unverified`) or verification-pending (`pending`) approved student accessing `male_group` / `female_group` upload & download -> **403**.
  4. Flagged account (`flagged`) accessing restricted group upload & download -> **403**.
  5. Verified authorized member (`approved` + matching `gender` + `verified`) accessing their group files -> **200** allowed; cross-gender (`male` -> `female_group`) -> **403**.
  6. Non-participant accessing DM attachments or fabricating a non-existent `threadId` -> **403**.
  7. Actual verified DM participant in `dm_threads/{threadId}` uploading/downloading DM attachments -> **200** allowed.
  8. Ordinary student, tampered `role: 'admin'` profile without `admins/{uid}`, and suspended admin calling admin routes -> **403**; promoted approved admin & permanent founder admin -> **200**.

- **Build, TypeScript & Rules Validation**:
  - `tsc --noEmit` (`lint_applet`) -> passed (0 errors).
  - `compile_applet` -> succeeded.
  - `npx eslint firestore.rules` -> passed (0 errors, 0 warnings).
  - `npm run build` (`vite build`) -> succeeded; verified `dist/index.html` no longer modulepreloads `jspdf` / `html2canvas` on initial entry.
  - `npm audit` -> skipped because `package-lock.json` is not present in this workspace.
  - Firebase Storage Emulator -> not executed locally; `storage.rules` verified by structural rule assertions and awaits `firebase deploy --only storage`.
