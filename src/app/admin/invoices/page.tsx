import { createClient } from "@/lib/supabase/server"
import { Plus, FileText, CheckCircle2, Clock, XCircle } from "lucide-react"

import Link from "next/link"
import { RevenueCharts } from "@/components/admin/RevenueCharts"

export default async function InvoicesPage() {
  const supabase = await createClient()

  const { data: invoices } = await supabase
    .from("invoices")
    .select("*, projects(name)")
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">Invoices</h1>
          <p className="text-brand-muted">Manage billing, track payments, and send invoices to clients.</p>
        </div>
        <Link href="/admin/invoices/new" className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-blue/90 transition-colors">
          <Plus className="w-4 h-4" />
          Create Invoice
        </Link>
      </div>

      <RevenueCharts invoices={invoices || []} />

      <div className="rounded-xl border border-border overflow-hidden bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-brand-muted">
            <thead className="text-xs text-brand-muted uppercase bg-brand-navy/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-medium">Invoice ID</th>
                <th className="px-6 py-4 font-medium">Project</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices && invoices.length > 0 ? (
                invoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-border hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-brand-ghost">
                      {invoice.id.slice(0, 8).toUpperCase()}
                    </td>
                    <td className="px-6 py-4 text-brand-sky">
                      {invoice.projects?.name || 'No Project'}
                    </td>
                    <td className="px-6 py-4 font-medium text-brand-ghost">
                      {new Intl.NumberFormat('en-US', { style: 'currency', currency: invoice.currency }).format(invoice.amount_due / 100)}
                    </td>
                    <td className="px-6 py-4">
                      {invoice.status === 'paid' && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-brand-teal/10 text-brand-teal border border-brand-teal/20">
                          <CheckCircle2 className="w-3 h-3" /> Paid
                        </span>
                      )}
                      {invoice.status === 'open' && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20">
                          <Clock className="w-3 h-3" /> Open
                        </span>
                      )}
                      {invoice.status === 'void' && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-500 border border-red-500/20">
                          <XCircle className="w-3 h-3" /> Void
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {new Date(invoice.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button className="text-brand-muted hover:text-brand-sky transition-colors">
                        View
                      </button>
                      <button className="text-brand-muted hover:text-brand-teal transition-colors">
                        Send
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-brand-muted">
                    <FileText className="w-8 h-8 mx-auto mb-3 opacity-20" />
                    No invoices generated yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
