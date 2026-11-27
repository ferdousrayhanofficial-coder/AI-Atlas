# Security Specification — Rayhan AI Studio Firestore Rules

## 1. Data Invariants
1. **Default Deny**: All paths outside explicitly matched collections are denied for read and write.
2. **Verified Admin Write Boundary**: Only a signed-in, email-verified administrator (`ferdousrayhanofficial@gmail.com` or an UID in `/admins/{uid}`) may create, update, or delete `/showcases/{showcaseId}`.
3. **Public Read Isolation**: Unauthenticated and non-admin visitors may ONLY `get` or `list` `/showcases/{showcaseId}` documents where `resource.data.isPublished == true`. Unpublished drafts are strictly invisible to non-admins.
4. **Strict Schema & Volumetric Bounds**: Every `Showcase` write enforces exact allowed keys (`hasAll` + `hasOnly`), string length bounds matching `firebase-blueprint.json`, regex URL patterns, bounded arrays (`toolsUsed.size() <= 12`, `prompts.size() <= 15`), and valid document IDs (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars).
5. **Temporal & Identity Immutability**: `authorId == request.auth.uid` on create and remains immutable on update. `createdAt == request.time` on create and remains immutable on update. `updatedAt == request.time` on both create and update.
6. **Zero Privilege Escalation**: `/admins/{adminId}` is strictly `allow write: if false;` so no client can self-promote to admin.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Create**: Anonymous visitor tries `setDoc(/showcases/hack-1, validPayload)`.
2. **Non-Admin Verified User Create**: Regular signed-in Google user (`other@example.com`, `email_verified: true`) tries to create a showcase.
3. **Spoofed Unverified Admin Email**: User token has `email: "ferdousrayhanofficial@gmail.com"` with `email_verified: false`.
4. **Shadow / Ghost Field Injection**: Admin sends all required fields PLUS `isFeatured: true` or `role: "superadmin"`.
5. **Identity Spoofing (`authorId` mismatch)**: Admin creates a document setting `authorId: "someone-else-uid"`.
6. **Path ID Poisoning**: Admin creates `/showcases/bad..id$with%20spaces` or a 200-char ID.
7. **Oversized String DoW Attack**: Admin sends `title` with 200 chars (`> 160`) or `researchNotes` with 5000 chars (`> 4000`).
8. **Unbounded Array Attack**: Admin sends `toolsUsed` with 13 items (`> 12`) or `prompts` with 16 items (`> 15`) or empty array `[]`.
9. **Malicious Protocol Injection**: Admin sends `videoUrl: "javascript:alert(1)"` (fails `^(|https://.*)$`).
10. **Immortal Field Tampering**: Admin tries to update `createdAt` or `authorId` on an existing showcase.
11. **Client Timestamp Forgery**: Admin sends `updatedAt` in the past/future instead of server `request.time`.
12. **Draft Leakage & Admin Self-Escalation**: Visitor tries to `get`/`list` a showcase with `isPublished: false`, or tries to write `/admins/{uid}` with `{ role: "admin" }`.
