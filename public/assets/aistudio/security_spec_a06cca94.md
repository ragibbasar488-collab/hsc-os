# HSC Ultimate OS Security Specification

## Core invariants
1. Firestore uses a default-deny catch-all; each collection has explicit rules.
2. User operations require Firebase Authentication and a verified account.
3. Only approved student accounts can use the feed, group chat, private messages, polls and announcements.
4. The permanent platform administrator is protected from client-side demotion, suspension, banning or deletion.
5. Email addresses and moderation status reasons remain isolated in private user records.
6. New students require an active invitation or remain pending until administrator approval.
7. Private direct-message threads are restricted to their two participants and administrator moderation.
8. Poll voting is write-once per student.
9. Audit logs are append-only and administrator controlled.
10. User-generated post text is rendered as text. URL detection creates safe HTTP/HTTPS anchors; arbitrary HTML is never injected or executed.
11. Chat attachments are stored in Firebase Storage rather than Firestore data URLs. Client and Storage rules restrict uploads to approved file types and 15 MB maximum.
12. The Storage download URL is a bearer link. Students should not share sensitive personal documents; deploy Storage rules and use verified accounts.

## Deployment security checks
- Deploy `firestore.rules` to the exact configured Firestore database.
- Deploy `storage.rules` to the configured Firebase Storage bucket.
- Verify an unauthenticated user cannot read Firestore student content.
- Verify a pending/suspended account cannot use student collections.
- Verify a student cannot read another student's private DM thread.
- Verify a student cannot upload files above 15 MB or with an unsupported MIME type.
- Verify a post containing `javascript:` is displayed as plain text and never executed.
- Verify external links open with `target="_blank"` and `rel="noopener noreferrer nofollow"`.
