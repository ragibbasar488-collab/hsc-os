# HSC ULTIMATE OS

A Bangladesh-wide HSC student platform for **Science**, **Arts / Humanities**, and **Commerce / Business Studies** built on React, TypeScript, Express, Firebase Authentication, Cloud Firestore, Firebase Storage, and PWA Web Push.

## Key Modules
- **Identity & Onboarding**: Google Sign-In (`indexedDBLocalPersistence` remember-me support), Academic Group verification (`Science`, `Arts / Humanities`, `Commerce / Business Studies`), invite-code or admin approval flow.
- **Study Feed**: Text posts, compressed cloud photos with fullscreen preview/download, voice notes, safe clickable linkification (`LinkifiedText`), likes, comments, and reporting.
- **Group Chat & Private 1:1 DMs**: Real-time messaging with photos, voice notes, and Firebase Storage document attachments (`PDF, DOC/DOCX, PPT/PPTX, XLS/XLSX, TXT, JPG, PNG, WEBP` up to `15 MB`) with progress, retry, safe preview, and download.
- **Academic Hub**: Track-aware chapter progress tracker, personal study task planner, and Pomodoro focus timer (stored locally per browser via `localStorage`).
- **Resource Library, Notices, Polls & Directory**: Curated external education links (`nctb.gov.bd`, `educationboard.gov.bd`, `moedu.gov.bd`, `khanacademy.org`), admin notices, one-vote-per-student polls, student directory, and moderation console.

See `DEPLOYMENT.md` for running in Google AI Studio and deploying on Google Cloud Run.
