export default function TermsOfService() {
  return (
    <div className="pt-32 pb-24 px-6 relative z-10 max-w-3xl mx-auto space-y-12">
      <div className="space-y-4 border-b border-white/10 pb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Terms of Service</h1>
        <p className="text-zinc-500">Effective Date: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
      </div>

      <div className="prose prose-invert prose-zinc max-w-none space-y-8">
        <section>
          <h2>1. Master Services Agreement</h2>
          <p>
            SoriKyo Systems operates as an independent technical contractor. Any work undertaken is governed 
            by the specific Statement of Work (SOW) approved within your Client Portal. These Terms of Service 
            apply to the usage of the SoriKyo marketing website and client infrastructure dashboard.
          </p>
        </section>

        <section>
          <h2>2. Platform Usage</h2>
          <p>
            The Client Portal is provided "as is" for active retainers and project management. 
            Access may be revoked for unpaid invoices or violations of these terms. Clients are responsible 
            for safeguarding their Magic Link authentication emails.
          </p>
        </section>

        <section>
          <h2>3. Intellectual Property</h2>
          <p>
            Upon full payment of all invoices related to a specific Statement of Work, all intellectual property rights 
            to the delivered source code are transferred to the client, excluding SoriKyo proprietary internal libraries 
            used to scaffold the project, which remain licensed to the client in perpetuity.
          </p>
        </section>
      </div>
    </div>
  )
}
