# Prompt for Google AI Studio — HSC ULTIMATE OS

You are continuing my **existing HSC ULTIMATE OS** app in Google AI Studio Build mode. I am using Google AI Studio, NOT Netlify. Do not add Netlify configuration, Netlify Identity, Netlify Functions, or Netlify deployment instructions. If deployment is needed, use the Google AI Studio deployment workflow / Google Cloud Run only.

## Critical rules

1. First inspect the entire imported codebase: all folders, components, routes/views, types, Firebase setup, Firestore rules, Storage rules, server endpoints, package scripts, PWA files and metadata.
2. Do not recreate the app from scratch. Do not replace the project with a generic template. Preserve the existing design, branding, architecture, working features and user data structures wherever possible.
3. Do not delete working features just because they are unfamiliar. Make the smallest safe changes needed.
4. Do not invent successful tests. Run the checks available in this environment and report exact pass/fail results. If a test cannot run, explain why and give the exact next step.
5. Do not expose API keys, service-account JSON, private keys, VAPID private keys or other secrets in frontend code, logs, prompts or public files. Keep secrets in server-side environment variables.
6. Do not silently change Firebase project IDs, database IDs, collection names, authentication providers or existing data schemas. If a migration is necessary, write a backward-compatible migration plan and preserve existing data.
7. No Netlify. The development environment is Google AI Studio. If a production deployment is requested, target Google Cloud Run / the deployment option offered by Google AI Studio.

## Product goal

Make this a reliable Bangladesh-wide HSC student platform for all three groups:
- Science
- Arts / Humanities
- Commerce / Business Studies

Remove any remaining Rag Day / farewell / batch-event / T-shirt / countdown / memory-wall branding, content, UI, assets or workflows that are still visible or reachable. Keep useful generic social/community functionality, but make every feature academic and suitable for HSC students throughout Bangladesh.

## Features to inspect and finish

### A. Identity, onboarding and profiles
- Google sign-in must work with Firebase Authentication.
- Student onboarding must correctly support Science, Arts/Humanities and Commerce/Business Studies.
- Validate required fields and handle loading, error, empty and offline states clearly.
- Keep admin access secure; never trust a client-side role flag alone. Enforce admin permissions in trusted backend/security rules.

### B. Study feed and external links
- Keep text posts and existing supported media.
- URLs in posts must be clickable and open safely in a new tab/window using `https`, `http`, `rel="noopener noreferrer"`; do not allow `javascript:` or other unsafe schemes.
- Handle `https://`, `http://`, `www.` and common bare domains without breaking punctuation or Bangla text.

### C. Group chat and private messages
- Preserve real-time messaging and existing image/voice features.
- Add or finish PDF/document/file attachment support in both group chat and private DMs.
- Store files in Firebase Storage (or another explicitly configured cloud object store), not as base64 blobs in Firestore.
- Validate file type and size on the client AND enforce the same constraints in Storage security rules/server-side code. Current intended limit is 15 MB. Supported formats: PDF, DOC/DOCX, PPT/PPTX, XLS/XLSX, TXT, JPG, PNG, WEBP.
- Show filename, file type, size, upload progress, retry/error state, preview/open and download controls.
- Ensure only authorized chat participants can read attachment metadata and files. Do not make sensitive student files publicly readable.
- Sanitize displayed filenames and never render uploaded HTML/SVG as trusted application markup.

### D. Academic workspace
- Keep the chapter tracker, study task planner and focus timer. Clearly distinguish local-only data from cloud-synced data. Do not claim sync unless it is implemented and tested.
- Make the experience usable on mobile and desktop.
- Do not invent official NCTB chapter lists or board questions. Use verified source data or clearly mark placeholders.

### E. Notices, polls, resource library and admin
- Keep academic announcements, polls, resource links, student directory and moderation tools.
- Remove any remaining Rag Day-specific categories and seed data.
- Ensure admin actions are authorized in Firestore/backend rules, not merely hidden in the UI.
- Validate external resource links and show useful empty/error states.

### F. Security and privacy
- Review Firestore rules and Firebase Storage rules for least privilege.
- Deny access by default where no explicit rule is required.
- Prevent users from editing their own admin role, moderation status, verification state or another user's profile.
- Validate ownership and participant membership for posts, messages, reports, uploads and notifications.
- Add sensible rate limiting / abuse protections on server endpoints where possible.
- Do not log authentication tokens or private message content.
- Check CORS, input validation, output encoding, file upload validation and error handling.
- Explain any security rule that cannot be safely enforced from the current architecture.

### G. Google AI Studio / Cloud Run compatibility
- Keep the project compatible with the existing Google AI Studio Build environment.
- Preserve the current Vite configuration, including any AI Studio-specific HMR behavior.
- Keep a valid Node.js server entry point for production if the app requires server routes. Bind to `0.0.0.0` and `process.env.PORT`.
- Do not add Netlify files or Netlify-specific code.
- If Cloud Run deployment is configured, ensure the production build is served correctly and secrets are configured as server environment variables. Do not assume local filesystem data persists between container instances.

## Required workflow

1. Produce a concise audit of the current code and identify actual broken/incomplete items.
2. Make the changes directly in the existing project.
3. Resolve TypeScript errors, missing imports, invalid component props, runtime errors and broken routes.
4. Run dependency installation if available, then run `npm run lint` and `npm run build`. Also run any tests already present.
5. Test the important user flows where the environment allows: Google sign-in, profile setup, feed link rendering, group chat, private DM, file upload/preview/download, permissions, mobile navigation and admin restrictions.
6. Check for remaining Rag Day references and remove user-visible leftovers.
7. Review the final diff to ensure no unrelated working code or data was deleted.
8. If the environment supports exporting/downloading the project, provide a complete updated ZIP of the whole project, not isolated snippets.

## Final response format

At the end, report:
- What you changed.
- What is working and how you tested it.
- What failed or could not be tested.
- Any Firebase console actions still required.
- Any security limitations or unfinished features.
- Exact steps to run the app in Google AI Studio and, if desired, deploy through Google Cloud Run.

Be honest. Do not claim the platform is production-ready unless the build, security rules and core user flows have actually been verified. Start by inspecting the existing project now.
