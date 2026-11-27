# HSC ULTIMATE OS — Google AI Studio & Cloud Run Deployment Guide

## Architecture
- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS + Firebase Authentication, Firestore, and Firebase Storage.
- **Server (`server.ts`)**: Express server binding `0.0.0.0:${PORT || 3000}` serving Vite middleware in dev (`npm run dev`) or built `dist/` assets in production (`NODE_ENV=production npm start`), plus Web Push routes (`/api/push/*`), `/robots.txt`, and `/sitemap.xml`.

## 1. Local / Google AI Studio Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Optional `.env` server variables (never put private keys in `VITE_*`):
   - `APP_URL`: Public URL of your deployed service.
   - `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY`: Static Web Push VAPID pair (recommended for multi-instance Cloud Run so push subscriptions remain valid across restarts).
   - `VAPID_SUBJECT`: Contact `mailto:` for VAPID headers.
3. Run typecheck, build, and dev server:
   ```bash
   npm run lint
   npm run build
   npm run dev
   ```

## 2. Firebase Console Actions Required
1. **Deploy Storage Rules**: Publish `/storage.rules` to your Firebase Storage bucket (`applied-argon-bq7xb.firebasestorage.app`) via the Firebase Console (**Storage → Rules**) or `firebase deploy --only storage`.
2. **Deploy Firestore Rules**: `/firestore.rules` is validated via `npx eslint firestore.rules` and deployed via Firebase rules tooling (`firebase deploy --only firestore:rules` if deploying externally).
3. **Authorized Domains**: Under **Firebase Authentication → Settings → Authorized domains**, ensure your AI Studio preview domain and Cloud Run `.run.app` domain are listed so Google Sign-In works.
4. **Firebase Storage Enabled**: Confirm Firebase Storage is initialized in project `applied-argon-bq7xb` so chat PDF/document uploads succeed.

## 3. Deploying to Google Cloud Run
1. Build production assets with `npm run build` and start with `NODE_ENV=production npm start` (binds to `0.0.0.0` and `process.env.PORT`).
2. Configure `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`, and `APP_URL` as Cloud Run environment variables / Secret Manager secrets.
3. **Stateless Container Caveat**: Local SQLite storage (`data/push.sqlite`) is ephemeral on Cloud Run container restarts/scaling. Set static `VAPID_*` environment variables on Cloud Run; cross-instance Web Push device tokens are synced from Firestore `push_devices`.
4. **Google Cloud CLI deploy example**:
   ```bash
   gcloud run deploy hsc-ultimate-os \
     --source . \
     --region asia-south1 \
     --allow-unauthenticated \
     --set-env-vars NODE_ENV=production
   ```
