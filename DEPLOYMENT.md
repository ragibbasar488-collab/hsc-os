# RAGVERSE 27 — Deployment Guide (Netlify, Supabase & GitHub)

## Architecture Included
- **Immediate Full-Stack Runtime (`server.ts`)**: Express + WebSockets (`ws`) + SQLite (`better-sqlite3`) + Local Media Storage (`/uploads`). Every feature (auth, invites, feed, voice notes, 1:1 DMs, batch chat, pinned notices, live polls, memories gallery, admin dashboard, and audit logs) runs out of the box on port `3000`.
- **Supabase Migration Ready (`/supabase/migrations/001_ragverse_schema.sql`)**: Full PostgreSQL schema with Row Level Security (RLS), `ragverse-media` Storage bucket policies, and Realtime publications.

---

## 1. Environment Variables
Configure the following in your server secrets / hosting environment (never commit real secrets to Git):
- `SESSION_SECRET`: Strong random 32+ byte secret for signing session tokens.
- `ADMIN_PASSCODE`: Optional passcode enabling verified committee members to register directly as Admin.
- `INVITE_CODE`: Optional default HSC Batch 27 invitation code (admins can also generate & revoke codes inside the Admin Dashboard).
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`: Google Cloud OAuth 2.0 credentials with redirect URI `<YOUR_APP_URL>/api/auth/google/callback`.
- `APP_URL`: Public base URL of your deployed app.

---

## 2. Supabase Database & Storage Setup
1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and execute `/supabase/migrations/001_ragverse_schema.sql`.
3. Enable **Google** under **Authentication → Providers** and set your Netlify URL as the redirect URL.
4. Never expose `SUPABASE_SERVICE_ROLE_KEY` in `VITE_*` frontend variables. Keep only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in client builds.

---

## 3. GitHub & Netlify Deployment
1. Push this repository to GitHub (`git init`, `git add .`, `git commit -m "Initial RAGVERSE 27"`).
2. In **Netlify**, select **Add new site → Import an existing project** and connect your GitHub repository.
3. Netlify reads `netlify.toml` automatically (`npm run build`, publish directory `dist`).
4. For the Express + WebSocket backend (`server.ts`), deploy the Node service to Cloud Run / Render / Railway and proxy `/api/*` and `/ws` in `netlify.toml`, or connect directly to your Supabase project using the provided SQL schema and RLS rules.
