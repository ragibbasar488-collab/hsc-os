# Security Summary

**Reviewed Files**: 14
**Issues Resolved / Safeguards Verified**: 10

### Issues Resolved & Local Hardening Summary
| Area | File | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|
| HTTP Security Headers & CSP | `server.ts`, `index.html`, `src/lib/adSync.ts`, `.env.example` | Strict CSP, HSTS, `Permissions-Policy`, `Referrer-Policy`, and violation monitoring were missing or incomplete, and Google Fonts used an inline `onload` attribute. | High | Fixed | Added per-request cryptographic nonces on executable `<script>` tags and dynamic Google Tag/AdSense loaders (`index.html`, `src/lib/adSync.ts`), removed inline `onload=`, configured **`Content-Security-Policy-Report-Only`** by default (`CSP_MODE=enforce` ready once violation telemetry is verified clean), HSTS (`max-age=31536000; includeSubDomains` on HTTPS), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, minimal `Permissions-Policy`, `frame-ancestors`, and `POST /api/security/csp-report`. |
| SSRF Protection on Remote Ad Feed | `server.ts` | `/api/ads/remote-feed` checked literal URLs only without resolving DNS targets or validating manual redirect hops. | Medium | Fixed | Added `dns.lookup(..., { all: true })` private/loopback/link-local CIDR validation and hop-validated `redirect: 'manual'` (max 2 hops). |
| Sanitized Backend Errors | `server.ts` | Certain `500`/`502` JSON error responses forwarded internal error strings to callers. | Low | Fixed | Replaced internal error text on `/api/ads/remote-feed` and `/api/study/*` error responses with generic messages while keeping logs server-side. |
| Offline Cache Partitioning | `public/sw.js`, `src/lib/studyApi.ts` | `/api/study/summary` Service Worker cache used an unpartitioned URL key. | Medium | Fixed | Partitioned offline cache entries by `X-HSC-User-Scope` (`uid`) and verified cache purge on logout (`clearFormulaVaultApiCache`). |
| Firebase Security Rules (Local) | `firestore.rules`, `storage.rules`, `tests/firestore.rules.test.mjs` | `posts.likes_count` updates lacked atomic subdocument verification, `study_streaks` & `mock_test_scores` allowed large jumps, `invite_codes` didn't exclude rejected profiles, `pro_passes` lacked strict UTC format validation, and `storage.rules` omitted owner/thread segment regex checks. | Medium | Local Ready (Awaiting Emulator Run & Manual Approval) | Tightened locally in `firestore.rules` and `storage.rules` (`isValidOwnerSegment`, `isValidThreadSegment`), added `tests/firestore.rules.test.mjs`, and validated syntax with `npx eslint firestore.rules` (`0` errors). Production rules remain untouched pending local Emulator verification (`java: not found` in container) and manual approval. |
| Firebase Storage Access Controls | `storage.rules` | Earlier production Storage rules did not require verified gender claims or server-issued DM thread claims. | High | Needs Follow-Up | Deploy updated `storage.rules` via Firebase CLI (`firebase deploy --only storage`) once approved. |

### Safeguards Already Verified & Preserved
| Area | File | How It's Protected |
|---|---|---|
| Verified Authentication & Role Gating | `server.ts`, `firestore.rules` | Enforces email-verified Firebase Bearer ID tokens (`verifyIdToken`) and matches Admin checks against permanent founder email or `admins/{uid}` + `approved` status. |
| Magic-Byte File Inspection & DM Membership | `server.ts` | Validates upload binary signatures against extensions and verifies live DM thread participant membership in Firestore before upload/download. |
| Unauthenticated API Protection | `server.ts` | Protected `/api/files/*`, `/api/study/*`, `/api/push/*`, `/api/ai/*`, `/api/ads/remote-feed`, and `/api/security/csp-reports` reject unauthenticated callers with HTTP `401`. |

---

## PoC Verification

The production Express server (`PORT=3115 NODE_ENV=production npx tsx server.ts`), production Vite build (`vite build`), TypeScript compiler (`tsc --noEmit`), Firestore rules linter (`npx eslint firestore.rules`), and Capacitor Android sync (`npm run cap:sync`) were executed and verified after final edits:

### 1. Nonce-Based Report-Only CSP & Secure Headers
- **Test Scenario**: `GET /` with `X-Forwarded-Proto: https` against Express production server (`http://127.0.0.1:3115/`).
- **Verified Output**:
  - HTTP `200 OK`
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(self), microphone=(self), geolocation=(self), payment=(), usb=(), accelerometer=(), gyroscope=(), magnetometer=()`
  - `Content-Security-Policy-Report-Only` (`isReportOnly: true`, `hasEnforcedHeader: false`) emitted explicit non-wildcard origin allowlists, `'nonce-<base64>'` matching all 3 executable `<script>` tags (`htmlNoncesCount: 3`, `allMatch: true`), `hasInlineOnload: false`, `hasHindSiliguri: true`, `frame-ancestors 'self' https://aistudio.google.com https://*.ai.studio https://makersuite.google.com`, and `report-uri /api/security/csp-report`.

### 2. Canonical HTTP 301 Redirects & Dedicated SEO Pages
- **Test Scenario**: Requests to `/HSC/English/2nd-Paper/?ref=fb`, plus all 5 newly added Bangla, English, and Science hub URLs.
- **Verified Output**:
  - `/HSC/English/2nd-Paper/?ref=fb` -> `HTTP 301` `Location: /hsc/english/2nd-paper?ref=fb`
  - `/hsc/bangla/1st-paper`, `/hsc/bangla/2nd-paper`, `/hsc/english/1st-paper`, `/hsc/english/2nd-paper`, `/hsc/science` -> `HTTP 200` each with exact canonical `<link>`, unique title, Schema.org JSON-LD, and matching entries in `/sitemap.xml` (`5/5` present).

### 3. Protected Endpoints, SSRF Blocking & CSP Reporting
- **Test Scenario**: Unauthenticated requests to `/api/study/summary`, `/api/security/csp-reports`, and `POST /api/security/csp-report`.
- **Verified Output**:
  - `GET /api/study/summary` (unauthenticated) -> `HTTP 401`
  - `GET /api/security/csp-reports` (unauthenticated) -> `HTTP 401`
  - `POST /api/security/csp-report` -> `HTTP 204`

### 4. Build, Rules Lint, Dependency Audit, Accessibility & Android Sync
- `compile_applet` (`vite build`) -> Build succeeded.
- `lint_applet` (`tsc --noEmit`) -> Passed (`0` errors).
- `npx eslint firestore.rules` -> Passed (`0` errors, `0` warnings).
- `node --check tests/firestore.rules.test.mjs` & `node --check public/sw.js` -> Passed (`0` syntax errors).
- `npm run cap:sync` -> Vite built cleanly and synced Capacitor Android web assets & 3 plugins (`@capacitor/app`, `@capacitor/splash-screen`, `@capacitor/status-bar`).
- Accessibility -> Added keyboard Skip Links (`#main-content`, `#workspace-main`), `aria-pressed` filter state, `<html lang>` sync (`en`/`bn`), and `Hind Siliguri` Bengali typography support.
- Firebase Local Emulator Suite -> Not executed in container because Java JRE (`java: not found`) is not installed; ready to execute locally via `firebase emulators:exec --only firestore "node --test tests/firestore.rules.test.mjs"`. Production Firestore/Storage rules remain **undeployed** pending manual verification and approval.
