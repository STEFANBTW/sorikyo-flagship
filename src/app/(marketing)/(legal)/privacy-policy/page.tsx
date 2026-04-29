export default function PrivacyPolicy() {
  return (
    <div className="pt-32 pb-24 px-6 relative z-10 max-w-3xl mx-auto space-y-12">
      <div className="space-y-4 border-b border-white/10 pb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Privacy Policy</h1>
        <p className="text-zinc-500">Effective Date: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
      </div>

      <div className="prose prose-invert prose-zinc max-w-none space-y-8">
        <section>
          <h2>1. Information We Collect</h2>
          <p>
            At SoriKyo Systems, we collect strictly necessary information to deliver premium engineering services. 
            This includes contact information submitted via our onboarding form (Name, Email, Company, Project Details) 
            and data necessary for processing payments.
          </p>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <p>
            Your information is used exclusively to:
          </p>
          <ul>
            <li>Evaluate project briefs and provide technical proposals.</li>
            <li>Grant access to your secure Client Portal.</li>
            <li>Process billing and invoicing.</li>
            <li>Communicate critical updates regarding your infrastructure.</li>
          </ul>
        </section>

        <section>
          <h2>3. Data Storage & Security</h2>
          <p>
            We deploy strict Row Level Security (RLS) within our PostgreSQL databases. 
            Your project data, invoices, and uploaded assets are cryptographically isolated 
            from other tenants. We do not sell or rent data to third parties.
          </p>
        </section>

        <section>
          <h2>4. Cookies & Analytics</h2>
          <p>
            We use minimal cookies to maintain session states (authentication) and anonymous edge analytics 
            to measure time-to-first-byte (TTFB) and core web vitals. We do not use pixel tracking or 
            third-party advertising cookies.
          </p>
        </section>
      </div>
    </div>
  )
}
