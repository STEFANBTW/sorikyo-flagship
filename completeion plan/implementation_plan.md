# SoriKyo Systems — Final Implementation Plan
**PRD Version**: v1.0 | **Last Updated**: 2026-04-29 | **Status**: Awaiting Approval

> All 7 open questions have been resolved. Decisions are locked below. This plan is ready for execution once approved.

---

## Locked Decisions

| # | Topic | Decision |
|---|---|---|
| Q1 | Hero headline | Keep **"Engineering the Top 1% of the Web."** (code overrides PRD copy) |
| Q2 | Auth method | Switch to **email + password** (align with PRD §7.1) |
| Q3 | Currency | All pricing stored in **NGN (₦)** as source truth. Client-facing display gets a **real-time currency converter** (all currencies, live exchange rates) that persists site-wide |
| Q4 | Contract tab | **Build it** — full Contract tab in client portal (PRD §7.8) |
| Q5 | Kanban board | **Build it** — draggable Kanban in admin projects (PRD §8.4) |
| Q6 | Revenue charts | ⚠️ **Pending your answer** — included in P2 scope; will execute unless you say defer |
| Q7 | Milestones | **Add a proper `milestones` table** to the database; fix the schema conflict |

---

## Overall PRD Completion: ~62%

| Phase | Status |
|---|---|
| Phase 1 — Foundation | ~75% |
| Phase 2 — Dashboards | ~70% |
| Phase 3 — Refinement | ~10% |
| Phase 4 — Post-Launch | ~5% |

---

## Execution Plan — Ordered by Priority

---

### 🔴 P0 — Blockers (Must fix before anything else)

These cause runtime errors for live users today.

---

#### P0.1 — Fix `milestones` schema conflict

**Problem**: `(portal)/dashboard/page.tsx` queries `.select("*, milestones(*)")` but no `milestones` table exists in `supabase_setup.sql` — only `project_phases`. This will throw a runtime error for every logged-in client.

**Changes**:

##### [MODIFY] `supabase_setup.sql`
Add a `milestones` table:
```sql
CREATE TABLE IF NOT EXISTS public.milestones (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'review', 'done')),
  order_index INTEGER DEFAULT 0,
  due_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
ALTER TABLE public.milestones ENABLE ROW LEVEL SECURITY;
-- Clients: read-only for their projects
CREATE POLICY "Clients can view their project milestones" ON public.milestones FOR SELECT
  USING (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = milestones.project_id AND projects.client_id = auth.uid()));
-- Admins: full access
CREATE POLICY "Admins have full access to milestones" ON public.milestones FOR ALL
  USING (EXISTS (SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'));
```

##### [MODIFY] `src/components/admin/MilestoneManager.tsx`
- Change from writing to `projects.timeline_json` (JSONB) → writing individual rows to the `milestones` table via server actions.

##### [NEW] `src/app/actions/milestones.ts`
- `createMilestone(projectId, title, description, status, order_index)`
- `updateMilestone(id, fields)`
- `deleteMilestone(id)`
- `reorderMilestones(milestoneIds[])` — for drag-and-drop order

---

#### P0.2 — Fix `ChatWidget` email bypass

**Problem**: `ChatWidget.tsx` calls `supabase.from("messages").insert()` directly from the browser client. This bypasses the `sendMessage` Server Action which contains email notification logic. Notifications never fire.

##### [MODIFY] `src/components/portal/ChatWidget.tsx`
- Replace the direct browser-client `insert()` call in `handleSend` with a call to `sendMessage` Server Action.
- The Server Action must be called via `fetch` or a form action since it's a server function.

---

#### P0.3 — Switch auth to email + password

**Problem**: PRD §7.1 specifies email + password. Current code uses magic link + Google OAuth.

##### [MODIFY] `src/app/(portal)/login/page.tsx`
- Replace `signInWithOtp` (magic link) with `signInWithPassword`.
- Add a `password` input field.
- Add a "Forgot Password?" link that calls `supabase.auth.resetPasswordForEmail`.

##### [NEW] `src/app/(portal)/reset-password/page.tsx`
- Password reset page (user lands here from email link).
- Calls `supabase.auth.updateUser({ password: newPassword })`.

##### [MODIFY] `src/app/auth/callback/route.ts`
- Verify it handles the password reset flow (`type=recovery` in URL params) in addition to existing OAuth flow.

---

### 🟠 P1 — High Impact (Complete the core product)

---

#### P1.1 — Home Page: Missing Sections

The home page is missing 6 of the 11 PRD-required sections.

##### [MODIFY] `src/app/(marketing)/page.tsx`
Add in order below the hero:

1. **Social Proof Ticker** — horizontal marquee strip: "Website Design · Mobile Apps · UI/UX Design · SEO · Maintenance · Nigerian Businesses · Startups · Corporates" — Sky Blue on Ghost White, infinite scroll.
2. **Stats Bar** — 4 count-up cards: "50+ Projects Delivered", "3+ Years Experience", "30+ Satisfied Clients", "5 Core Services". GSAP count-up on scroll entry.
3. **Services Overview** — Expand from 3 to **5 service cards** (Web, Mobile, UI/UX, SEO, Maintenance) with icons and "Learn More →" links to `/services`.
4. **Featured Work** — 3 portfolio cards fetched from `portfolio_cases` DB table (not hardcoded). Link to `/portfolio`.
5. **Process Strip** — 4 steps (Discovery, Design, Development, Launch & Support) connected by animated dashed line that draws left-to-right on scroll.
6. **Testimonials** — 3 quote cards with placeholder client names.
7. **CTA Banner** — Full-width Brand Blue band: "Ready to build something that works?" + "Start a Project" + "Talk to Us First" buttons.

##### Adjust existing hero:
- Keep headline as **"Engineering the Top 1% of the Web."** (Q1 decision).
- Fix secondary CTA: change "View Architecture" → "See Our Work" → `/portfolio`.
- Add animated scroll indicator (pulsing arrow).

---

#### P1.2 — Currency System (NGN + Real-Time Converter)

##### [MODIFY] `src/app/globals.css` + `src/lib/currency.ts` [NEW]
- Create a `currency.ts` utility that fetches live exchange rates from a free API (e.g. [exchangerate-api.com](https://exchangerate-api.com) or Open Exchange Rates).
- Exposes a `convertFromNGN(amount: number, targetCurrency: string): string` function.

##### [NEW] `src/components/ui/CurrencySelector.tsx`
- Dropdown component: comprehensive list of all major currencies (USD, EUR, GBP, NGN, JPY, CAD, AUD, etc.).
- Reads/writes selected currency to `localStorage` and a React Context (`CurrencyContext`).

##### [NEW] `src/lib/context/CurrencyContext.tsx`
- Global React context that provides `{ currency, setCurrency, convertFromNGN }`.
- Fetches live exchange rates on mount via the free API.
- Persists selection to `localStorage`.

##### [MODIFY] `src/app/(portal)/layout.tsx`
- Wrap the portal layout in `CurrencyProvider`.
- Add `CurrencySelector` dropdown to the portal sidebar or header.

##### [MODIFY] `src/app/(marketing)/layout.tsx`
- Wrap marketing layout in `CurrencyProvider` so the pricing section on home and services page is also affected.

##### [MODIFY] `src/app/(marketing)/page.tsx` + `src/app/(marketing)/services/page.tsx`
- All prices now stored in NGN in DB. Use `convertFromNGN` to display.
- Services page fetches pricing from `pricing_tiers` table (not hardcoded).

##### [MODIFY] `src/app/(portal)/dashboard/billing/page.tsx`
- Invoice amounts displayed in the client's selected currency (converted from NGN source).

##### [MODIFY] `src/app/(admin)/invoices/new/page.tsx`
- Change currency field: default to `NGN`, remove EUR/GBP/USD — admin always enters prices in NGN as source of truth.

##### [MODIFY] `src/app/(admin)/pricing-editor/page.tsx`
- Ensure all pricing fields accept/display NGN.

---

#### P1.3 — Client Dashboard: Overview Tab Completeness

##### [MODIFY] `src/app/(portal)/dashboard/page.tsx`
- **Welcome banner**: "Welcome back, [Client Name]." with current date — fetch `profiles.full_name`.
- **Progress bar**: Calculate percent complete from milestone statuses (`done` count / total count × 100).
- **Quick Stats Row**: Total Projects count, Pending Invoices count, Unread Messages count — with colored badges.
- **Recent Activity Feed**: Chronological list of events (new file uploaded, invoice sent, message received) — query across tables ordered by `created_at`.
- **Quick Actions**: 3 buttons — "View Project", "Pay Invoice" (→ `/dashboard/billing`), "Send Message" (→ `/dashboard/messages`).

---

#### P1.4 — Admin Command Centre: KPI Completeness

##### [MODIFY] `src/app/(admin)/page.tsx`
Replace current 3-card layout with the full PRD §8.2 spec:
- **KPI Cards (5 total)**: Active Projects, Revenue This Month (₦, sum of paid invoices this month), Pending Invoices (₦ value), Unread Messages count, Pending Design Approvals count — each with a 7-day trend arrow.
- **Active Projects Feed**: Table/list of all active projects with status labels and progress bars. Click row → `/admin/projects/[id]`.
- **Activity Log**: Last 10 system events (client login, message sent, file uploaded, invoice paid) — timestamped.
- **Quick Actions bar**: "+ New Project", "+ New Invoice", "Post Update" buttons always visible.
- **Upcoming Deadlines widget**: Milestones with `due_date` in the next 14 days.

---

#### P1.5 — Invoice System: Detail View + Line Items

##### [MODIFY] `supabase_setup.sql`
- Add `due_date TIMESTAMP WITH TIME ZONE` and `line_items JSONB DEFAULT '[]'` columns to `invoices` table.
- Add `invoice_number TEXT UNIQUE` column with auto-generation.

##### [MODIFY] `src/app/(admin)/invoices/new/page.tsx`
- Add `due_date` date picker field.
- Add dynamic `line_items` editor (add/remove line items: description + amount).
- Auto-generate `invoice_number` (e.g. `INV-2025-001`).

##### [NEW] `src/app/(portal)/dashboard/billing/[invoiceId]/page.tsx`
- Formatted invoice detail view: invoice number, date issued, due date, client name, line items table, subtotal, total, status.
- **Bank transfer details section** (account name, bank, account number — editable from admin settings).
- "Download PDF" button — uses browser `print()` or a PDF library.
- Mark as Paid button (admin only).

---

#### P1.6 — Admin Projects: Kanban Board

##### [MODIFY] `src/app/(admin)/projects/page.tsx` (create if missing)
- Full Kanban board: columns = Enquiry, In Progress, Review, Complete, On Hold.
- Each column shows project cards (name, client, deadline).
- Drag-and-drop between columns updates `projects.status` via a server action.
- Use `@hello-pangea/dnd` or `dnd-kit` library for drag-and-drop.

##### [NEW] `src/app/actions/projects.ts` (additions)
- `updateProjectStatus(projectId, newStatus)` — called on card drop.
- `createProject(clientId, service, package, startDate, deadline, notes)` — full project creation.

##### [MODIFY] `src/app/(admin)/client-manager/page.tsx`
- Wire the "Manage Project" button to `Link href={/admin/projects/${project.id}}` instead of dead `<button>`.

---

### 🟡 P2 — Dashboard Completeness

---

#### P2.1 — Contract Tab (Client Portal)

##### [NEW] `src/app/(portal)/dashboard/contract/page.tsx`
- Fetch contract record for the user's active project.
- Display formatted HTML contract document.
- Show signed date clearly.
- "Download PDF" button.
- Amendment log (if contract has been updated).

##### [MODIFY] `supabase_setup.sql`
- Add `contracts` table: `id`, `project_id`, `content TEXT` (HTML), `signed_at TIMESTAMP`, `version INTEGER`, `created_at`.
- RLS: clients read their own contract, admins full access.

##### [NEW] Admin contract editor (optional P2.5 — scope TBD)
- Simple textarea in project detail for admin to post/update the contract text.

##### [MODIFY] `src/app/(portal)/layout.tsx`
- Add "Contract" link in portal sidebar nav.

---

#### P2.2 — Admin Client Profile Page

##### [NEW] `src/app/(admin)/clients/[clientId]/page.tsx`
- Full client profile: name, company, email, phone.
- All their projects (linked).
- All their invoices (with status + amounts).
- All their files.
- All their messages.
- "Send Message" quick action.

##### [MODIFY] `src/app/(admin)/client-manager/page.tsx`
- "Active Projects" cards: show client name from `profiles` table instead of truncated UUID.
- Each project card links to `/admin/projects/[id]`.
- Each lead row links to client profile if converted.

---

#### P2.3 — Revenue Charts (Admin)

> ⚠️ **Awaiting Q6 answer — included tentatively.**

##### [MODIFY] `src/app/(admin)/invoices/page.tsx` (or new `/admin/revenue/page.tsx`)
- **Monthly bar chart**: Revenue per month for last 12 months (sum paid invoices grouped by month). Use `recharts` or `chart.js`.
- **Revenue by Service pie chart**: Break down paid invoice revenue by the project's service type.
- **YTD Total** and **Average project value** stat cards.
- Overdue invoice alerts (red badge, sorted to top).

---

#### P2.4 — File System: Categories + Preview

##### [MODIFY] `src/app/(portal)/dashboard/assets/page.tsx`
- Add category filter tabs: All, Design Files, Brand Assets, Reports, Contracts, Invoices.
- Filter files by category based on `files.category` DB field.
- Image files: show a thumbnail preview; clicking opens a modal before download.
- Version history: if same `file_name` uploaded multiple times, show v1, v2 labels.

##### [MODIFY] `supabase_setup.sql`
- Add `category TEXT DEFAULT 'general'` and `version INTEGER DEFAULT 1` to `files` table.

---

#### P2.5 — Messages: Unread Count + Read Indicators

##### [MODIFY] `supabase_setup.sql`
- Add `is_read BOOLEAN DEFAULT false` and `receiver_id UUID REFERENCES auth.users(id)` to `messages` table.

##### [MODIFY] `src/components/portal/ChatWidget.tsx`
- Mark messages as read when the chat window is open (`UPDATE messages SET is_read = true WHERE receiver_id = user.id`).

##### [MODIFY] `src/app/(portal)/layout.tsx`
- Fetch unread message count for the current user.
- Show count badge on Messages nav link.

##### [MODIFY] `src/app/(admin)/layout.tsx`
- Fetch unread message count across all conversations.
- Show count badge on Messages nav link.

---

#### P2.6 — Design Approval: Feedback Validation

##### [MODIFY] `src/app/(portal)/dashboard/designs/page.tsx`
- Add `minLength={20}` and client-side validation on the feedback textarea.
- Show error message "Please provide at least 20 characters of feedback" before submission.
- Design submission cards: show a thumbnail/preview image if `figma_url` is a Figma embed URL (use Figma embed API) or store an image URL alongside.

---

#### P2.7 — Admin Sidebar Navigation

##### [MODIFY] `src/app/(admin)/layout.tsx`
- Verify all 9 module links are in the sidebar: Command Centre, Client Manager, Projects *(Kanban)*, Invoices/Revenue, Portfolio Manager, Design Submissions, Messages, Pricing Editor, Analytics.
- Add unread message badge to Messages link.
- Fix remaining `orange-*` colour classes → `brand-sky`/`brand-blue`.

---

#### P2.8 — Portal Sidebar Navigation

##### [MODIFY] `src/app/(portal)/layout.tsx`
- Ensure all tabs are linked: Overview, Project & Progress, Files & Deliverables, Invoices, Design Approvals, Messages, **Contract** *(new)*.
- Add unread message badge to Messages link.
- Add `CurrencySelector` dropdown (per Q3 decision).

---

#### P2.9 — GA4 Analytics Admin Module

##### [NEW] `src/app/(admin)/analytics/page.tsx`
- GA4 data via GA4 Data API: total visitors, page views, top pages, traffic sources, bounce rate, avg. session duration.
- Time range toggle: Today, Last 7D, Last 30D, Last 3M, All Time.
- Top 5 countries and cities.
- Use `@google-analytics/data` npm package with a service account key.

##### [NEW] `src/app/api/analytics/route.ts`
- Server-side API route to proxy GA4 Data API calls (keeps service account key secret).

##### [MODIFY] `supabase_setup.sql`
- Add `analytics_cache` table: `id`, `metric TEXT`, `value JSONB`, `period TEXT`, `fetched_at TIMESTAMP`.

---

### 🟢 P3 — Launch Hardening

---

#### P3.1 — Content Population

- **6 Placeholder case studies in DB**: Eko Bakery Co., Zara Health Clinic, Trove Fintech App, Urban Properties Ltd., NovaSpark Startup, GreenLeaf NGO — with all required fields.
- **Pricing in NGN**: Update `pricing_tiers` table with NGN values (₦250,000 / ₦500,000 / ₦1,200,000 per PRD §6.3).
- **Services page**: Connect to `pricing_tiers` DB table instead of hardcoded values.
- **Home page Featured Work**: Connect to `portfolio_cases` DB table (3 published records).

#### P3.2 — SEO Copy Update

##### [MODIFY] `src/app/(marketing)/page.tsx`
- Add Nigeria/Lagos SEO keywords in subtitle/body copy (not H1 which stays as decided).
- Update `metadata.description` to include "web design agency Nigeria, website design Lagos".

##### [MODIFY] `src/app/(marketing)/layout.tsx`
- Update root `metadata` with Nigeria-targeting keywords in `description` and `keywords`.

#### P3.3 — Performance & Quality

- Run `pnpm build && pnpm tsc --noEmit` — zero errors required.
- Run Lighthouse audit in production mode — document scores.
- Fix any LCP or CLS issues surfaced.
- Audit all icon-only buttons for `aria-label` (a11y pass).
- Verify `prefers-reduced-motion` disables all GSAP animations.

#### P3.4 — Security

- Add rate limiting to `/onboarding` form submissions.
- Add rate limiting to `/login` (max 5 attempts).
- Review all Server Actions for authorization checks.

---

### ⚪ P4 — Post-Launch

#### P4.1 — Paystack Payment Integration
- Implement `/api/webhooks/paystack/route.ts` — verify signature, parse `charge.success`, update `invoice.status = 'paid'`.
- Add "Pay Now" button to client billing tab linking to Paystack hosted checkout.

#### P4.2 — Blog / Insights Section
- New route `/blog` with a list page and `[slug]` individual post page.
- Admin CMS to create/edit/publish posts.

#### P4.3 — WhatsApp + Gmail Integrations
- WhatsApp link in footer (PRD §3.2) — simple `wa.me` link (can be done in P3).
- Gmail integration in admin for outbound emails.

#### P4.4 — Advanced Analytics
- Funnel tracking: onboarding form conversion rate.
- Client portal adoption rate dashboard.

---

## Files To Create (Net New)

| File | Purpose |
|---|---|
| `src/app/(portal)/reset-password/page.tsx` | Password reset landing page |
| `src/app/actions/milestones.ts` | CRUD server actions for milestones table |
| `src/lib/currency.ts` | Currency conversion utility + live rate fetching |
| `src/lib/context/CurrencyContext.tsx` | Global currency React context |
| `src/components/ui/CurrencySelector.tsx` | Currency dropdown component |
| `src/app/(portal)/dashboard/contract/page.tsx` | Client Contract tab |
| `src/app/(portal)/dashboard/billing/[invoiceId]/page.tsx` | Invoice detail + PDF view |
| `src/app/(admin)/projects/page.tsx` | Admin Kanban board (all projects) |
| `src/app/(admin)/clients/[clientId]/page.tsx` | Per-client profile view |
| `src/app/(admin)/analytics/page.tsx` | GA4 analytics dashboard |
| `src/app/api/analytics/route.ts` | GA4 Data API proxy |

## Files To Modify (Key Changes)

| File | Change |
|---|---|
| `supabase_setup.sql` | Add `milestones`, `contracts`, `analytics_cache` tables; add fields to `messages`, `files`, `invoices` |
| `src/components/admin/MilestoneManager.tsx` | Write to `milestones` table instead of `projects.timeline_json` |
| `src/components/portal/ChatWidget.tsx` | Use Server Action instead of direct DB insert |
| `src/app/(portal)/login/page.tsx` | Switch to email + password |
| `src/app/(marketing)/page.tsx` | Add 6 missing home page sections |
| `src/app/(admin)/page.tsx` | Full PRD command centre with 5 KPIs, activity log, quick actions |
| `src/app/(portal)/dashboard/page.tsx` | Welcome banner with name, progress bar, quick stats, activity feed |
| `src/app/(admin)/invoices/new/page.tsx` | Add line items, due date, NGN currency, invoice number |

---

## Verification Plan

### After P0
- `pnpm tsc --noEmit` → 0 errors
- Log in as a test client → milestone timeline renders without error

### After P1
- Log in as client → see welcome name, progress bar, quick stats, activity feed
- Navigate to `/dashboard/billing` → prices displayed in selected currency
- Log in as admin → see 5 KPI cards, projects feed, activity log

### After P2
- Admin drag-drop a project card between Kanban columns → status updates
- Client opens Contract tab → document renders
- Admin creates invoice with line items → client sees formatted detail view

### After P3
- Lighthouse score ≥ 90 Performance, ≥ 90 SEO
- `pnpm build` completes with 0 errors
- 6 portfolio case studies visible on `/portfolio`
