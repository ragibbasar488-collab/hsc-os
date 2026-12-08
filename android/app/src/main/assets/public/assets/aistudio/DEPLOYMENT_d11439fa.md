# Google AI Studio / Google Cloud Run Setup

This project is intended to be continued in **Google AI Studio Build mode**. It is not a Netlify project.

## 1. Continue in your existing Google AI Studio app

1. Open the existing HSC app in Google AI Studio.
2. Back up the current working version.
3. Import the project files from this ZIP into the existing workspace using the import/upload option available in your AI Studio interface.
4. Give the agent the complete instructions in `GOOGLE_AI_STUDIO_FIX_PROMPT.md`.
5. Require it to inspect existing code and Firebase wiring before making changes.

## 2. Firebase Authentication and Firestore

1. Confirm the Firebase project and database in `firebase-applet-config.json` are the ones intended for this app.
2. Enable Google sign-in in Firebase Authentication.
3. Add the actual development and production app domains to Firebase Authentication → Settings → Authorized domains.
4. Deploy `firestore.rules` to the configured Firestore database.
5. Test permissions using separate normal-student and admin accounts.

## 3. Firebase Storage — required for chat attachments

1. Enable Firebase Storage in the same Firebase project.
2. Deploy `storage.rules`.
3. Uploads are restricted by authenticated-user checks, user-owned paths, allowlisted MIME types and a 15 MB maximum.
4. Test upload, preview and download in both group chat and private messages.

Supported formats: PDF, DOC/DOCX, PPT/PPTX, XLS/XLSX, TXT, JPG, PNG and WEBP. Do not use Firestore documents as a storage location for large file blobs.

## 4. Google Cloud Run (only if deploying)

The Express server serves the Vite production build and listens on the `PORT` environment variable, so it can run in a Node.js container environment. If you deploy through AI Studio's Deploy workflow, follow the current prompts and configuration shown there.

Before publishing, confirm:

- `npm run build` completes successfully.
- `npm start` starts the production server and binds to `0.0.0.0` using `process.env.PORT`.
- Required environment variables are configured in the server environment, not committed into source files.
- Firebase authorized domains include the final app domain.
- Any state that must survive container restarts is stored in a managed database/storage service, not only on the container filesystem.

## 5. Final verification checklist

- Google sign-in and profile setup for all three academic groups.
- Feed URLs: `https://example.com`, `http://example.com` and `www.example.com`.
- Group chat and private DM text, image, voice and document attachments.
- Denial of files over 15 MB and unsupported file types.
- Firestore and Storage access rules using normal student and admin accounts.
- Mobile layout, PWA install and notifications on the real app origin.

## Scope boundary

A complete verified nationwide syllabus database, board-question bank, AI tutor, adaptive testing, planner cloud sync and advanced analytics are not yet guaranteed by this codebase. Implement and test these as separate features before advertising them as complete.
