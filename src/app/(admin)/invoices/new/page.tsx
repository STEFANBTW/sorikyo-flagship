import { createClient } from "@/lib/supabase/server"
import { createInvoice } from "@/app/actions/invoices"
import { FileText, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default async function NewInvoicePage() {
  const supabase = await createClient()

  // Fetch projects to associate invoice
  const { data: projects } = await supabase
    .from("projects")
    .select("id, name, client_id")
    .order("created_at", { ascending: false })

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/admin/invoices" className="p-2 rounded-full hover:bg-white/5 text-brand-muted hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">Create Invoice</h1>
          <p className="text-brand-muted">Generate a new billing record for a project.</p>
        </div>
      </div>

      <div className="p-8 rounded-2xl border border-border bg-card">
        <form action={createInvoice} className="space-y-6">
          
          <div className="space-y-2">
            <label htmlFor="projectId" className="block text-sm font-medium text-brand-ghost">
              Select Project
            </label>
            <select 
              id="projectId" 
              name="projectId" 
              required
              className="w-full px-4 py-3 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
            >
              <option value="" disabled selected>-- Choose a project --</option>
              {projects?.map(project => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="amountDue" className="block text-sm font-medium text-brand-ghost">
                Amount Due
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted">$</span>
                <input 
                  type="number" 
                  id="amountDue" 
                  name="amountDue" 
                  min="0.01" 
                  step="0.01" 
                  required
                  placeholder="0.00"
                  className="w-full pl-8 pr-4 py-3 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost placeholder:text-brand-muted focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="currency" className="block text-sm font-medium text-brand-ghost">
                Currency
              </label>
              <select 
                id="currency" 
                name="currency" 
                className="w-full px-4 py-3 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="status" className="block text-sm font-medium text-brand-ghost">
              Initial Status
            </label>
            <select 
              id="status" 
              name="status" 
              className="w-full px-4 py-3 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
            >
              <option value="draft">Draft (Not visible to client yet)</option>
              <option value="open">Open (Ready for payment)</option>
              <option value="paid">Paid</option>
            </select>
          </div>

          <div className="pt-4 border-t border-border flex justify-end">
            <button 
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-blue/90 transition-colors"
            >
              <FileText className="w-5 h-5" />
              Create Invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
