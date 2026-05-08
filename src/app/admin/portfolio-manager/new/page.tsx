"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Loader2, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NewCaseStudyPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const formData = new FormData(e.currentTarget)
    
    // Handle image upload if provided
    let thumbnailUrl = ""
    const file = formData.get("thumbnail") as File
    if (file && file.size > 0) {
      const fileName = `${Date.now()}_${file.name}`
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("project-assets") // Or a dedicated portfolio-assets bucket
        .upload(`portfolio/${fileName}`, file)
        
      if (!uploadError && uploadData) {
        const { data: { publicUrl } } = supabase.storage
          .from("project-assets")
          .getPublicUrl(`portfolio/${fileName}`)
        thumbnailUrl = publicUrl
      }
    }

    const { error } = await supabase.from("portfolio_cases").insert({
      title: formData.get("title"),
      category: formData.get("category"),
      summary: formData.get("summary"),
      challenge: formData.get("challenge"),
      solution: formData.get("solution"),
      thumbnail_url: thumbnailUrl,
      published: formData.get("published") === "on",
      results: [] // JSON parsing can be added later
    })

    setIsSubmitting(false)
    if (error) {
      alert("Failed to create case study: " + error.message)
    } else {
      router.push("/admin/portfolio-manager")
      router.refresh()
    }
  }

  return (
    <div className="max-w-3xl space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/admin/portfolio-manager" className="p-2 border border-border rounded-lg text-brand-muted hover:text-white hover:bg-card transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">New Case Study</h1>
          <p className="text-brand-muted">Publish a new project to your public portfolio.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-card border border-border p-8 rounded-2xl">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-ghost">Project Title</label>
            <input required name="title" type="text" className="w-full bg-brand-navy border border-border rounded-lg px-4 py-2 text-brand-ghost focus:outline-none focus:border-brand-sky" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-ghost">Category</label>
            <select name="category" className="w-full bg-brand-navy border border-border rounded-lg px-4 py-2 text-brand-ghost focus:outline-none focus:border-brand-sky">
              <option value="Web Design">Web Design</option>
              <option value="Mobile App">Mobile App</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Branding">Branding</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-ghost">Summary</label>
          <textarea required name="summary" rows={2} className="w-full bg-brand-navy border border-border rounded-lg px-4 py-2 text-brand-ghost focus:outline-none focus:border-brand-sky"></textarea>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-ghost">The Challenge</label>
          <textarea required name="challenge" rows={3} className="w-full bg-brand-navy border border-border rounded-lg px-4 py-2 text-brand-ghost focus:outline-none focus:border-brand-sky"></textarea>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-ghost">The Solution</label>
          <textarea required name="solution" rows={3} className="w-full bg-brand-navy border border-border rounded-lg px-4 py-2 text-brand-ghost focus:outline-none focus:border-brand-sky"></textarea>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-ghost">Thumbnail Image</label>
          <input name="thumbnail" type="file" accept="image/*" className="w-full bg-brand-navy border border-border rounded-lg px-4 py-2 text-brand-ghost focus:outline-none focus:border-brand-sky" />
        </div>

        <div className="flex items-center gap-2 pt-4">
          <input type="checkbox" name="published" id="published" className="w-4 h-4 rounded border-border bg-brand-navy text-brand-blue" />
          <label htmlFor="published" className="text-sm font-medium text-brand-ghost">Publish immediately</label>
        </div>

        <div className="pt-6 border-t border-border flex justify-end">
          <button disabled={isSubmitting} type="submit" className="px-6 py-2 bg-brand-blue text-white rounded-lg hover:bg-brand-sky transition-colors font-medium flex items-center gap-2">
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            Save Case Study
          </button>
        </div>
      </form>
    </div>
  )
}
