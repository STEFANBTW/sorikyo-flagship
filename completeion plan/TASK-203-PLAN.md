# Implementation Plan: TASK-203 - Dashboard Completion

## Status: IN_PLANNING
## Branch: `task/203-dashboard-completion`

---

## Task 1: Documentation & Cleanup
- **Goal**: Log previous session fixes and prepare the base.
- **Files**:
  - `CHANGELOG.md`
- **Actions**:
  - Add entry for "TS Fixes & Build Hardening".
- **Verification**:
  - File exists and is readable.

## Task 2: Admin Messaging Thread
- **Goal**: Build the project-specific chat for admins.
- **Files**:
  - `src/app/(admin)/messages/[projectId]/page.tsx` [NEW]
  - `src/app/actions/messages.ts` [MODIFY/NEW]
- **Actions**:
  - Create the chat UI with Supabase real-time.
  - Implement `sendAdminMessage` action.
- **Verification**:
  - Navigate to `/admin/messages/[id]` and verify message history loads.

## Task 3: Milestone Manager
- **Goal**: Allow admin to manage project progress.
- **Files**:
  - `src/app/(admin)/projects/[projectId]/page.tsx` [NEW]
  - `src/app/actions/milestones.ts` [NEW]
- **Actions**:
  - Create milestone CRUD UI.
  - Implement milestone server actions.
- **Verification**:
  - Create a milestone and verify it appears in the DB.

## Task 4: Admin File Delivery
- **Goal**: UI for admin to send files to clients.
- **Files**:
  - `src/app/(admin)/projects/[projectId]/files/page.tsx` [NEW]
- **Actions**:
  - Use `FileUpload` component with target client path.
- **Verification**:
  - Upload a file as admin and verify it appears in the client portal.

## Task 5: Email Notification Wiring
- **Goal**: Trigger Resend emails from all actions.
- **Files**:
  - `src/app/actions/onboarding.ts`
  - `src/app/actions/invoices.ts`
  - `src/app/actions/designs.ts`
  - `src/app/actions/messages.ts`
- **Actions**:
  - Import and call relevant email functions.
- **Verification**:
  - Check console for email trigger logs.
