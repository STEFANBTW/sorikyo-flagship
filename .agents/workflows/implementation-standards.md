# Workflow: Implementation Standards & Quality Gates

**Trigger**: Read this before writing any code. Re-read when starting a new phase.

---

## Core Philosophy

Every change is deterministic and traceable. "Deterministic" means: given the same inputs and the same plan, the same code is produced every time. There are no ad-hoc decisions.

---

## Implementation Depth Standards

### Code Quality
- **No stubs**: Never leave a button, link, or form action unconnected to real logic. If you build a UI component, it must either call a server action, navigate to a real route, or be explicitly marked `// TODO: [Phase X]` in the code with a corresponding entry in the implementation plan.
- **No silent failures**: All Supabase calls must handle the `error` property. Log errors or surface them to the user.
- **TypeScript first**: All new files must be typed. No `any` unless explicitly justified with a comment.
- **Server vs Client boundary**: Use `"use client"` only when the component needs browser APIs, state, or event listeners. Everything else is a Server Component.

### Forms & Mutations
- Every form must have a corresponding Server Action (`"use server"`) or API Route.
- Every Server Action must call `revalidatePath()` after a successful mutation.
- Every mutation must trigger the relevant email notification via `src/lib/emails.ts`.

### Database
- Every new Supabase table needs:
  1. A SQL migration script added to `supabase_setup.sql`
  2. RLS policies (deny by default; grant explicitly)
  3. A TypeScript type definition

---

## Pre-Implementation Checklist

Before writing any code, answer:

- [ ] Is this requirement explicitly in the PRD or the master implementation plan?
- [ ] Does this change require a new Supabase table or column? If yes, update `supabase_setup.sql`.
- [ ] Does this change require a new Server Action? If yes, create it in `src/app/actions/`.
- [ ] Does this change trigger an email? If yes, call the relevant function from `src/lib/emails.ts`.
- [ ] Does this change need an `aria-label` for accessibility?
- [ ] Does this change need to be logged in `changelog/CHANGELOG.md`?

---

## File Naming Conventions

| Type | Convention | Example |
|---|---|---|
| Server Actions | `src/app/actions/[domain].ts` | `src/app/actions/admin.ts` |
| Page components | `src/app/(group)/[route]/page.tsx` | `src/app/(admin)/invoices/page.tsx` |
| Client components | `src/components/[domain]/[Name].tsx` | `src/components/portal/ChatWidget.tsx` |
| Email helpers | `src/lib/emails.ts` | (single file, exported functions) |
| SQL migrations | `supabase_setup.sql` (root level) | Add new `CREATE TABLE` blocks |

---

## Phase Transition Protocol

When all tasks in a phase are complete:
1. Update `master_implementation_plan.md` — change phase status to `✅ COMPLETED`.
2. Write a final summary entry in `changelog/CHANGELOG.md` titled `[Phase X] — Phase Completion`.
3. Create a new `phaseN_completion_plan.md` for the next phase before starting work.
4. **Do NOT modify** the previous phase's plan file.
