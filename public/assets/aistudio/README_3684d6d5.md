# HSC ULTIMATE OS — Bangladesh HSC Student Platform

This is the existing React + TypeScript project adapted for **Google AI Studio** workflows. It is not configured for Netlify. Use the Google AI Studio Build environment to inspect, edit, run and validate the project; use Google Cloud Run only if/when you choose to deploy a hosted version.

## Current features in this project

- HSC-focused branding and student workspace for Science, Arts/Humanities and Commerce/Business Studies.
- Study feed with safe clickable external links (HTTP/HTTPS and common bare domains).
- Group chat and private messages with image and voice support.
- PDF/document attachments in group chat and private DMs (15 MB maximum; supported formats are validated before upload).
- Firebase Storage uploads; attachment metadata is stored in Firestore rather than embedding file bytes in documents.
- Academic resource directory with Bangladesh education resources.
- Academic announcement categories and revised student group dashboard.
- HSC-themed sign-in background, app logo and PWA assets.

## Tech stack

- React 19, TypeScript, Vite and Tailwind CSS
- Firebase Authentication, Firestore and Firebase Storage
- Express server for API endpoints, Web Push and production static serving
- Google AI Studio-friendly project metadata and Vite configuration

## Open and continue in Google AI Studio

1. Open your existing app in Google AI Studio (Build mode).
2. Keep a backup of the current working app before importing or replacing files.
3. Upload/import this ZIP or its extracted project files into the existing app workspace, depending on the import options shown in your AI Studio account.
4. Paste the instructions from `GOOGLE_AI_STUDIO_FIX_PROMPT.md` into the AI Studio agent.
5. Ask it to inspect the whole project before editing, preserve working features, run its available checks, and report anything it cannot verify.

Do not configure Netlify. Do not replace the existing Google AI Studio project with a new unrelated app.

## Local development / validation

- Node.js 22 or newer is recommended.
- Install dependencies with `npm install`.
- Start development with `npm run dev`.
- Run `npm run lint` and `npm run build` before release.
- Production server uses `npm start` and listens on `process.env.PORT` (defaults to 3000).

## Firebase setup required

1. Confirm that `firebase-applet-config.json` points to a Firebase project you own or are authorized to administer. The included config is retained from the source project; do not expose private service-account credentials.
2. Enable Google sign-in in Firebase Authentication and authorize the actual Google AI Studio/Cloud Run app domain used for testing or deployment.
3. Deploy `firestore.rules` to the exact Firestore database configured in the app.
4. Enable Firebase Storage and deploy `storage.rules`.
5. If using the Express/Web Push backend, configure the required environment variables from `.env.example` in the server environment; never put server secrets in client-side files.

**Important:** Chat file sharing will not work until Firebase Storage is enabled and `storage.rules` are deployed. Shared download URLs may act as bearer links; do not post sensitive personal documents.

## Deployment target

The project is prepared for the Google AI Studio development workflow and a Node.js container runtime such as Google Cloud Run. There are no Netlify build settings or Netlify-specific configuration files in this package. Use AI Studio's current Deploy/Cloud Run workflow if you decide to publish it, and verify the required environment variables, Firebase authorized domains, persistent storage needs and Cloud Run settings first.

## Scope and verification notes

This is a transformation of the existing source project, not a fully populated nationwide academic LMS. The Academic Hub and Resource Library are starter surfaces. A complete verified HSC syllabus database, board-question bank, AI tutor workflows, adaptive testing, cloud-synced planner and advanced analytics still require additional content and implementation. Do not label them production-ready until built and tested.
