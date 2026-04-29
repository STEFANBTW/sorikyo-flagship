"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Loader2, ArrowLeft, Plus, Trash2 } from "lucide-react"
import Link from "next/link"

export default function EditTierPage({ params }: { params: { id: string } }) {
  const [tier, setTier] = useState<any>(null)
  const [features, setFeatures] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const fetchTier = async () => {
      const { data } = await supabase.from("pricing_tiers").select("*").eq("id", params.id).single()
      if (data) {
        setTier(data)
        setFeatures(data.features || [])
      }
      setIsLoading(false)
    }
    fetchTier()
  }, [params.id, supabase])

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const formData = new FormData(e.currentTarget)
    
    const { error } = await supabase.from("pricing_tiers").update({
      name: formData.get("name"),
      price: parseInt(formData.get("price") as string) * 100, // Convert to cents
      currency: formData.get("currency"),
      is_active: formData.get("is_active") === "on",
      features: features.filter(f => f.trim() !== "")
    }).eq("id", params.id)

    setIsSubmitting(false)
    if (error) {
      alert("Failed to update tier: " + error.message)
    } else {
      router.push("/admin/pricing-editor")
      router.refresh()
    }
  }

  const addFeature = () => setFeatures([...features, ""])
  const updateFeature = (index: number, val: string) => {
    const newF = [...features]
    newF[index] = val
    setFeatures(newF)
  }
  const removeFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index))
  }

  if (isLoading) return <div className="p-8 text-brand-muted"><Loader2 className="w-6 h-6 animate-spin" /></div>
  if (!tier) return <div className="p-8 text-red-500">Tier not found</div>

  return (
    <div className="max-w-3xl space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/admin/pricing-editor" className="p-2 border border-border rounded-lg text-brand-muted hover:text-white hover:bg-card transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">Edit Pricing Tier</h1>
          <p className="text-brand-muted">Update pricing and feature list for {tier.name}.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6 bg-card border border-border p-8 rounded-2xl">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-ghost">Tier Name</label>
            <input defaultValue={tier.name} required name="name" type="text" className="w-full bg-brand-navy border border-border rounded-lg px-4 py-2 text-brand-ghost focus:outline-none focus:border-brand-sky" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-ghost">Price (e.g. 1500 for $1,500)</label>
            <input defaultValue={tier.price / 100} required name="price" type="number" className="w-full bg-brand-navy border border-border rounded-lg px-4 py-2 text-brand-ghost focus:outline-none focus:border-brand-sky" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-ghost">Currency</label>
            <input defaultValue={tier.currency} required name="currency" type="text" className="w-full bg-brand-navy border border-border rounded-lg px-4 py-2 text-brand-ghost focus:outline-none focus:border-brand-sky" />
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-medium text-brand-ghost">Features Included</label>
          {features.map((feature, i) => (
            <div key={i} className="flex items-center gap-2">
              <input 
                value={feature} 
                onChange={(e) => updateFeature(i, e.target.value)} 
                type="text" 
                className="flex-1 bg-brand-navy border border-border rounded-lg px-4 py-2 text-brand-ghost focus:outline-none focus:border-brand-sky" 
              />
              <button type="button" onClick={() => removeFeature(i)} className="p-2 text-brand-muted hover:text-red-500 transition-colors">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
          <button type="button" onClick={addFeature} className="flex items-center gap-2 text-sm text-brand-sky hover:text-white transition-colors">
            <Plus className="w-4 h-4" /> Add Feature
          </button>
        </div>

        <div className="flex items-center gap-2 pt-4">
          <input defaultChecked={tier.is_active} type="checkbox" name="is_active" id="is_active" className="w-4 h-4 rounded border-border bg-brand-navy text-brand-blue" />
          <label htmlFor="is_active" className="text-sm font-medium text-brand-ghost">Active (visible to public)</label>
        </div>

        <div className="pt-6 border-t border-border flex justify-end">
          <button disabled={isSubmitting} type="submit" className="px-6 py-2 bg-brand-blue text-white rounded-lg hover:bg-brand-sky transition-colors font-medium flex items-center gap-2">
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            Save Changes
          </button>
        </div>
      </form>
    </div>
  )
}
