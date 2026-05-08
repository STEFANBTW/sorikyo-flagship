import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { ArrowLeft, Download, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import InvoicePdfDownload from "@/components/portal/InvoicePdfDownload"

export default async function InvoiceDetailPage({ params }: { params: { invoiceId: string } }) {
  const supabase = await createClient()

  const { data: invoice } = await supabase
    .from("invoices")
    .select(`
      *,
      project:projects(name, client:profiles!projects_client_id_fkey(full_name, email, company_name))
    `)
    .eq("id", params.invoiceId)
    .single() as any

  if (!invoice) {
    notFound()
  }

  const { project, ...invoiceData } = invoice
  const { client } = project
  const lineItems = invoice.line_items || []
  
  // Hardcoded company info, could be from DB
  const companyInfo = {
    name: "SoriKyo Systems",
    email: "hello@sorikyo.com",
    website: "www.sorikyo.com",
    address: "Lagos, Nigeria"
  }

  const bankDetails = {
    bank: "Guaranty Trust Bank (GTB)",
    accountName: "SoriKyo Systems Ltd",
    accountNumber: "0123456789"
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between no-print">
        <Link href="/dashboard/billing" className="inline-flex items-center gap-2 text-brand-muted hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Billing
        </Link>
        <div className="flex gap-3">
          <InvoicePdfDownload invoiceId={invoice.id} />
        </div>
      </div>

      <div id="invoice-document" className="bg-white text-slate-900 rounded-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-10 border-b border-slate-200 flex justify-between items-start bg-slate-50">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-brand-navy mb-2">INVOICE</h1>
            <p className="text-slate-500 font-medium">#{invoice.invoice_number}</p>
          </div>
          <div className="text-right">
            <h2 className="text-xl font-bold text-brand-navy">{companyInfo.name}</h2>
            <p className="text-slate-500 mt-1">{companyInfo.address}</p>
            <p className="text-slate-500">{companyInfo.email}</p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="p-10 grid grid-cols-2 gap-10">
          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Billed To</h3>
            <p className="font-bold text-lg text-brand-navy">{client.full_name}</p>
            {client.company_name && <p className="text-slate-600">{client.company_name}</p>}
            <p className="text-slate-600">{client.email}</p>
            <p className="text-slate-600 mt-2">Project: {project.name}</p>
          </div>
          <div className="grid grid-cols-2 gap-6 text-right">
            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Date Issued</h3>
              <p className="font-medium text-slate-800">
                {new Date(invoice.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Due Date</h3>
              <p className="font-medium text-slate-800">
                {invoice.due_date 
                  ? new Date(invoice.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                  : "Due on receipt"}
              </p>
            </div>
            <div className="col-span-2 mt-4 pt-4 border-t border-slate-200">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Amount Due</h3>
              <p className="text-3xl font-bold text-brand-blue">
                ₦{(invoice.amount_due / 100).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Line Items */}
        <div className="px-10 pb-10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="py-4 text-sm font-bold text-slate-400 uppercase tracking-wider w-2/3">Description</th>
                <th className="py-4 text-sm font-bold text-slate-400 uppercase tracking-wider text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {lineItems.length > 0 ? (
                lineItems.map((item: any, i: number) => (
                  <tr key={i} className="border-b border-slate-100">
                    <td className="py-5 text-slate-700">{item.description}</td>
                    <td className="py-5 text-slate-800 font-medium text-right">₦{(item.amount).toLocaleString()}</td>
                  </tr>
                ))
              ) : (
                <tr className="border-b border-slate-100">
                  <td className="py-5 text-slate-700">Project Development: {project.name}</td>
                  <td className="py-5 text-slate-800 font-medium text-right">₦{(invoice.amount_due / 100).toLocaleString()}</td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr>
                <td className="py-6 text-right font-bold text-slate-500 uppercase tracking-wider">Total</td>
                <td className="py-6 text-right font-bold text-xl text-brand-navy">
                  ₦{(invoice.amount_due / 100).toLocaleString()}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Payment & Status */}
        <div className="p-10 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Payment Details</h3>
            <p className="text-slate-700"><span className="font-medium">Bank:</span> {bankDetails.bank}</p>
            <p className="text-slate-700"><span className="font-medium">Account Name:</span> {bankDetails.accountName}</p>
            <p className="text-slate-700"><span className="font-medium">Account Number:</span> {bankDetails.accountNumber}</p>
          </div>
          <div>
            {invoice.status === 'paid' ? (
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-100 text-emerald-700 rounded-full font-bold text-lg">
                <CheckCircle2 className="w-6 h-6" />
                PAID
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-amber-100 text-amber-700 rounded-full font-bold text-lg">
                PENDING
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Hide print styles from global view */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body * {
            visibility: hidden;
          }
          #invoice-document, #invoice-document * {
            visibility: visible;
          }
          #invoice-document {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            box-shadow: none !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}} />
    </div>
  )
}
