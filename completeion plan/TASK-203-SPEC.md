# Specification: TASK-203 - Final Dashboard Gaps & Email Wiring

## 1. Overview
This specification covers the implementation of the missing dynamic admin routes and the wiring of the automated notification system for Sorikyo Flagship.

## 2. Requirements

### 2.1 Admin Messaging Thread (`src/app/(admin)/messages/[projectId]/page.tsx`)
- **Functional**: Admin must be able to view message history for a specific project and send new messages.
- **Real-time**: Must use Supabase Realtime to show new messages without refresh.
- **Notifications**: Sending a message must trigger a 'new message' email to the client.

### 2.2 Milestone Manager (`src/app/(admin)/projects/[projectId]/page.tsx`)
- **Functional**: Admin must be able to create, edit, delete, and reorder milestones.
- **Logic**: Milestones must have `title`, `description`, `status` (pending/active/completed), and `order_index`.
- **Feedback**: Updating a milestone should revalidate the project overview page.

### 2.3 Deliverables Upload (`src/app/(admin)/projects/[projectId]/files/page.tsx`)
- **Functional**: Admin needs a UI to upload assets specifically for this project's client.
- **Storage**: Files must be stored in the `project-assets` bucket under the client's folder path.

### 2.4 Email Notification Wiring
- **Action: Onboarding**: Trigger `sendAdminNotificationEmail` on success.
- **Action: Invoices**: Trigger `sendNewInvoiceEmail` on creation.
- **Action: Designs**: Trigger `sendDesignSubmissionEmail` on new submission.
- **Action: Messages**: Trigger `sendNewMessageEmail` on new message.

## 3. Technical Constraints
- Must use Next.js App Router and Server Actions.
- Must follow the UI design system (Navy/Sky/Ice palette).
- Must use existing Supabase client wrappers.

## 4. Risks
- **Race conditions**: Real-time subscriptions must be cleaned up properly on component unmount.
- **Auth**: These routes must be protected by the `admin` role check in middleware (already exists but must be verified).
