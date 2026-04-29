import { createClient } from "@/lib/supabase/server"
import { Edit, CheckCircle2, XCircle } from "lucide-react"
import Link from "next/link"

export default async function PricingEditorPage() {
  const supabase = await createClient()

  const { data: tiers } = await supabase
    .from("pricing_tiers")
    .select("*")
    .order("price", { ascending: true })

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">Pricing Editor</h1>
          <p className="text-brand-muted">Manage public pricing tiers dynamically.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {tiers && tiers.length > 0 ? (
          tiers.map((tier) => (
            <div key={tier.id} className="p-6 rounded-2xl border border-border bg-card flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-brand-ghost">{tier.name}</h3>
                {tier.is_active ? (
                  <CheckCircle2 className="w-5 h-5 text-brand-teal" />
                ) : (
                  <XCircle className="w-5 h-5 text-brand-muted" />
                )}
              </div>
              <div className="mb-6">
                <span className="text-3xl font-bold text-brand-sky">
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: tier.currency }).format(tier.price / 100)}
                </span>
              </div>
              <div className="space-y-3 mb-8 flex-1">
                <h4 className="text-sm font-medium text-brand-muted uppercase tracking-wider mb-2">Features</h4>
                {tier.features && Array.isArray(tier.features) && tier.features.map((feature: string, i: number) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-brand-ghost">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <Link href={`/admin/pricing-editor/${tier.id}`} className="w-full py-2 flex items-center justify-center gap-2 bg-brand-navy border border-brand-blue/30 text-brand-sky hover:bg-brand-blue hover:text-white rounded-lg transition-colors text-sm font-medium mt-auto">
                <Edit className="w-4 h-4" /> Edit Tier
              </Link>
            </div>
          ))
        ) : (
          <div className="col-span-full p-8 text-center border border-dashed border-border rounded-xl bg-card/50 text-brand-muted">
            No pricing tiers defined. Add them directly to the database or implement the creator form.
          </div>
        )}
      </div>
    </div>
  )
}
