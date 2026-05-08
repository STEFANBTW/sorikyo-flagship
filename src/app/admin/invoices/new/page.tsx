import { createClient } from "@/lib/supabase/server"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import NewInvoiceForm from "@/components/admin/NewInvoiceForm"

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
        <NewInvoiceForm projects={projects || []} />
      </div>
    </div>
  )
}
