import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Download, CreditCard, ExternalLink } from "lucide-react"

export default async function BillingPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  // Fetch invoices for this user
  const { data: invoices } = await supabase
    .from("invoices")
    .select("*")
    .eq("client_id", user.id)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Billing & Invoices</h1>
        <p className="text-zinc-400">Manage your payment methods and download past invoices.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Payment Method Summary */}
        <div className="md:col-span-1 space-y-6">
          <div className="p-6 rounded-2xl border border-white/10 bg-zinc-950">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-orange-500" />
              Payment Method
            </h2>
            <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
              Invoices are sent to your registered email address securely via Stripe. 
              Update your Default Payment Method in the Stripe Customer Portal.
            </p>
            <button className="w-full py-3 rounded-lg bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2">
              Manage in Stripe
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Invoice List */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold text-white mb-4">Invoice History</h2>
          
          {invoices && invoices.length > 0 ? (
            <div className="rounded-xl border border-white/10 overflow-hidden bg-zinc-950">
              <table className="w-full text-sm text-left text-zinc-400">
                <thead className="text-xs text-zinc-500 uppercase bg-black/50 border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 font-medium">Invoice No</th>
                    <th className="px-6 py-4 font-medium">Date</th>
                    <th className="px-6 py-4 font-medium">Amount</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium text-right">Download</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 text-white uppercase">{invoice.stripe_invoice_id?.slice(0,8) || invoice.id.slice(0,8)}</td>
                      <td className="px-6 py-4">{new Date(invoice.created_at).toLocaleDateString()}</td>
                      <td className="px-6 py-4 text-white">
                        {new Intl.NumberFormat('en-US', { style: 'currency', currency: invoice.currency }).format(invoice.amount_due / 100)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${
                          invoice.status === 'paid' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                          invoice.status === 'open' ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' :
                          'bg-zinc-800 text-zinc-300'
                        }`}>
                          {invoice.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {invoice.hosted_invoice_url ? (
                           <a href={invoice.hosted_invoice_url} target="_blank" rel="noopener noreferrer" className="inline-block p-2 text-zinc-400 hover:text-white transition-colors">
                             <Download className="w-4 h-4" />
                           </a>
                        ) : (
                          <span className="text-zinc-600">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center border border-dashed border-white/10 rounded-2xl bg-zinc-950/50">
              <div className="text-zinc-500 text-lg mb-4">No invoices yet.</div>
              <p className="text-sm text-zinc-600">Your invoice history will appear here once billing commences.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
