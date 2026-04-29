# Workflow: PRD Traceability Map

**Trigger**: Use this as a reference whenever implementing a feature to know exactly which PRD section it satisfies.

---

## How to Use This

Before building any feature, look it up in the table below. Copy the PRD Section reference into your changelog entry. This ensures every line of code traces back to a business requirement.

---

## PRD Section → Feature Map

| PRD Section | Feature | Implementation Location |
|---|---|---|
| 2.1 Brand Identity | Color palette, typography | `src/app/globals.css`, `src/app/layout.tsx` |
| 2.2 Animation System | GSAP cursor, scroll, kinetic text, magnetic | `src/components/animations/` |
| 2.3 WebGL Experience | HeroCanvas Three.js | `src/components/webgl/HeroCanvas.tsx` |
| 3.1.1 Home Page | Hero, services, pricing sections | `src/app/(marketing)/page.tsx` |
| 3.1.2 Services Page | 5 services + 3-tier pricing + enquiry form | `src/app/(marketing)/services/page.tsx` |
| 3.1.3 About Page | Founder story, values, tools | `src/app/(marketing)/about/page.tsx` |
| 3.1.4 Portfolio Page | Grid, filter bar, case study cards | `src/app/(marketing)/portfolio/page.tsx` |
| 3.1.5 Portfolio Case Study | Challenge, solution, results | `src/app/(marketing)/portfolio/[slug]/page.tsx` |
| 3.1.6 Enquiry / Onboarding | Multi-step lead capture form | `src/app/(marketing)/onboarding/page.tsx` |
| 3.2 SEO | Sitemap, robots, meta tags, OG images | `src/app/sitemap.ts`, `src/app/robots.ts` |
| 4.1 Authentication | Login, auth callback, middleware | `src/app/(portal)/login/`, `src/middleware.ts` |
| 4.1.1 Client Dashboard — Overview | Active project + milestone timeline | `src/app/(portal)/dashboard/page.tsx` |
| 4.1.2 Client Dashboard — Assets | File upload/download/delete | `src/app/(portal)/dashboard/assets/page.tsx` |
| 4.1.3 Client Dashboard — Billing | Invoice history | `src/app/(portal)/dashboard/billing/page.tsx` |
| 4.1.4 Client Dashboard — Messages | Realtime chat | `src/app/(portal)/dashboard/messages/page.tsx` |
| 4.1.5 Client Dashboard — Settings | Profile management | `src/app/(portal)/dashboard/settings/page.tsx` |
| 4.1.6 Client Dashboard — Design Approvals | ❌ Not built | `src/app/(portal)/dashboard/approvals/page.tsx` |
| 4.2.1 Admin — Command Center | Stats overview, recent leads | `src/app/(admin)/page.tsx` |
| 4.2.2 Admin — Client Manager | Lead list + convert to project | `src/app/(admin)/client-manager/page.tsx` |
| 4.2.3 Admin — Portfolio Manager | Case study CRUD + thumbnail upload | `src/app/(admin)/portfolio-manager/` |
| 4.2.4 Admin — Pricing Editor | Tier feature CRUD | `src/app/(admin)/pricing-editor/` |
| 4.2.5 Admin — Invoices | ⚠️ View only. Create form missing. | `src/app/(admin)/invoices/page.tsx` |
| 4.2.6 Admin — Messaging | ❌ Not built | `src/app/(admin)/messages/page.tsx` |
| 4.2.7 Admin — Project Manager | ❌ Not built | `src/app/(admin)/projects/page.tsx` |
| 4.2.8 Admin — Design Submissions | ❌ Not built | `src/app/(admin)/design-submissions/page.tsx` |
| 4.2.9 Admin — Analytics | ❌ Not built | `src/app/(admin)/analytics/page.tsx` |
| 5.1 Email Notifications | Resend-powered email helpers | `src/lib/emails.ts` |
| 5.2 File Storage | Supabase `project-assets` bucket | `src/components/portal/FileUpload.tsx`, `FileActions.tsx` |
| 6.0 Security | Middleware RLS, rate limiting | `src/middleware.ts`, `supabase_setup.sql` |
| 7.0 Analytics | GA4 integration | ❌ Not built |
| 8.0 Payments (Phase 4) | Paystack webhook | `src/app/api/webhooks/paystack/` (scaffold only) |

---

## Database Schema Traceability

| PRD Table | Built? | Notes |
|---|---|---|
| `users` / `profiles` | ✅ Assumed exists | Referenced throughout |
| `projects` | ✅ SQL script | `supabase_setup.sql` — must be run |
| `project_phases` / `milestones` | ⚠️ Referenced in code | Not in SQL script; needs migration |
| `invoices` | ✅ SQL script | `supabase_setup.sql` |
| `files` | ❌ Missing | PRD requires DB tracking of uploads |
| `messages` | ✅ SQL script | Realtime enabled |
| `design_submissions` | ❌ Missing | |
| `portfolio_cases` | ✅ Assumed exists | Referenced throughout |
| `leads` | ✅ Assumed exists | Onboarding writes here |
| `enquiries` | ❌ Missing | Separate from leads per PRD |
| `analytics_cache` | ❌ Missing | Phase 3 item |
| `pricing_tiers` | ✅ SQL script | |
