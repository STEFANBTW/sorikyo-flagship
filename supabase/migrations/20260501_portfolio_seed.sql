-- Seed: 6 placeholder portfolio case studies for launch
-- Run this against your Supabase project to populate the portfolio page.
-- Update thumbnail_url values once real assets are ready.

INSERT INTO public.portfolio_cases (slug, title, category, summary, problem, solution, result, published, created_at)
VALUES
  (
    'luxe-commerce-platform',
    'Luxe Commerce Platform',
    'E-Commerce',
    'A headless commerce platform engineered for a Lagos-based luxury fashion brand, delivering sub-2s LCP and a 40% lift in conversion.',
    'The client''s legacy WooCommerce store was throttling growth — 8-second load times, zero mobile optimisation, and a checkout flow that converted at under 1%. Every second of load time was costing real revenue.',
    'We rebuilt the entire storefront as a headless Next.js application on top of a Shopify Plus backend. Custom WebGL product viewers, Framer Motion page transitions, and a one-page checkout flow were engineered from scratch. All assets were served via Cloudinary with automatic format optimisation.',
    'LCP dropped from 8.2s to 1.7s. Mobile conversion rate increased by 42% in the first 30 days post-launch. The client reported a 3× increase in average order value.',
    TRUE,
    NOW() - INTERVAL '12 days'
  ),
  (
    'fintech-dashboard-os',
    'FinTech Dashboard OS',
    'Web Application',
    'A real-time financial operations dashboard for a Series A fintech startup — built to replace three disparate internal tools with one unified command centre.',
    'The ops team was juggling Notion, Airtable, and a legacy PHP portal that hadn''t been updated since 2019. Reconciliation took two full days each month. There was no single source of truth.',
    'We designed and engineered a full-stack Next.js + Supabase dashboard with real-time transaction monitoring, automated reconciliation workflows, and role-based access control for 5 internal user types. The design system was built in Figma and implemented with pixel precision.',
    'Monthly reconciliation time dropped from 2 days to 4 hours. The team reported a 60% reduction in cross-tool context switching. The platform now serves 12 internal users with zero downtime since launch.',
    TRUE,
    NOW() - INTERVAL '25 days'
  ),
  (
    'brand-immersive-experience',
    'Immersive Brand Experience',
    'WebGL / Marketing',
    'A Three.js + GSAP powered product launch microsite for a consumer electronics brand, engineered to drive pre-order signups.',
    'The client needed a digital product launch that matched the premium feel of their hardware. Standard landing page builders couldn''t deliver the 3D scroll-driven experience their marketing team envisioned.',
    'We built a custom WebGL scene in Three.js with a GSAP ScrollTrigger-driven narrative. The product rotates, disassembles, and reassembles as the user scrolls. Particle systems and post-processing effects were tuned for 60fps on mid-range devices with an automatic quality fallback for mobile.',
    'The microsite drove 4,200 pre-order signups in 72 hours — 3× the client''s target. Featured on Awwwards Site of the Day. Zero performance complaints from the 98% mobile traffic share.',
    TRUE,
    NOW() - INTERVAL '40 days'
  ),
  (
    'saas-onboarding-system',
    'SaaS Client Onboarding System',
    'Web Application',
    'A digital client portal and onboarding system built to replace a manual email-and-PDF process for a B2B SaaS company.',
    'The client was onboarding 30+ enterprise customers per month via email threads, shared Google Drives, and manually signed PDF contracts. NPS scores were low and churn in the first 90 days was above industry average.',
    'We built a full-stack onboarding portal: digital contract signing, file exchange, milestone tracking, real-time messaging, and automated email notifications. The client portal is built in Next.js with Supabase for auth, database, and storage.',
    'Time-to-onboard dropped from 11 days to 3 days. First-90-day churn reduced by 28%. The support team''s manual onboarding work decreased by 70%, freeing them to focus on proactive success.',
    TRUE,
    NOW() - INTERVAL '55 days'
  ),
  (
    'healthcare-booking-platform',
    'Healthcare Booking Platform',
    'Web Application',
    'A HIPAA-conscious appointment booking and patient management system for a private clinic group in Lagos.',
    'The clinic group was taking bookings via WhatsApp and recording patient data in Excel. Missed appointments were common, follow-up rates were low, and there was no audit trail for regulatory compliance.',
    'We engineered a custom booking platform with SMS reminders (via Termii), patient intake forms, appointment history, and an admin dashboard for the clinical team. Sensitive data is encrypted at rest and in transit. The UI was built for the clinic staff — most of whom are not technical.',
    'No-show rate dropped by 35% within 60 days of launch. The admin team reported saving 3 hours per day on manual booking coordination. The system now handles 200+ appointments per month with zero incidents.',
    TRUE,
    NOW() - INTERVAL '68 days'
  ),
  (
    'real-estate-discovery-engine',
    'Real Estate Discovery Engine',
    'Web Application',
    'A property search and discovery platform for a Lagos real estate developer, built to move buyers from listing to viewing request in under 2 minutes.',
    'The client''s existing site was a static WordPress installation with low-quality images and a contact form that sent leads to a generic inbox. Conversion rates were under 0.5% and average time-on-site was 47 seconds.',
    'We rebuilt the platform in Next.js with an interactive map-based property explorer, high-resolution image galleries, and a multi-step enquiry flow. Properties are managed via a custom admin CMS built on Supabase. WhatsApp CTAs were integrated at every decision point.',
    'Average session duration increased from 47 seconds to 4.2 minutes. Enquiry form submissions increased by 380%. The client sold out a 12-unit development launch in 6 weeks — attributed in part to the digital campaign supported by the new platform.',
    TRUE,
    NOW() - INTERVAL '80 days'
  )
ON CONFLICT (slug) DO NOTHING;
