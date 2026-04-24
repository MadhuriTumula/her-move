# Her Move Security Specification

## Data Invariants
- A user must be authenticated to access member-only pages.
- A user can only edit their own profile.
- Only Chapter Leads can create/edit events and resources for their chapter.
- Mentorship requests can only be read by the requester, the mentor, or a chapter lead.
- Chapter Leads can only manage their own chapter's data.
- Super Admins have full access.

## The Dirty Dozen Payloads (Rejection Targets)
1. **Identity Theft:** Attempting to update a user profile with a different `userId`.
2. **Privilege Escalation:** A regular member trying to set `role: 'super_admin'`.
3. **Ghost Resource:** Creating an event for a chapter that doesn't exist.
4. **Unauthorized Update:** A member attempting to change the RSVP list of an event they didn't create (unless it's adding themselves).
5. **Cross-Chapter Sabotage:** A Chapter Lead of Chapter A trying to delete an event in Chapter B.
6. **Self-Approval:** A user attempting to approve their own application.
7. **PII Leak:** An unauthorized user attempting to read the email of all users.
8. **Resource Poisoning:** Injecting a 1MB string into the `bio` field.
9. **State Shortcutting:** Changing a mentorship request status from `pending` to `matched` without being the mentor or admin.
10. **Shadow Field:** Adding `isVerified: true` to a profile during a regular bio update.
11. **Future Timestamp Spoofing:** Setting `createdAt` to a future date instead of `request.time`.
12. **Orphaned RSVP:** Adding a non-existent `userId` to an event RSVP list.

## Test Runner (firestore.rules.test.ts)
I will implement these tests to ensure the rules are robust.
