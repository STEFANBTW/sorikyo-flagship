import { createClient } from "@/lib/supabase/server"
import { Plus, Image as ImageIcon, Eye, EyeOff, Edit } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default async function PortfolioManagerPage() {
  const supabase = await createClient()

  const { data: cases } = await supabase
    .from("portfolio_cases")
    .select("*")
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">Portfolio Manager</h1>
          <p className="text-brand-muted">Manage case studies, upload assets, and publish to the public site.</p>
        </div>
        <Link href="/admin/portfolio-manager/new" className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-blue/90 transition-colors">
          <Plus className="w-4 h-4" />
          New Case Study
        </Link>
      </div>

      <div className="rounded-xl border border-border overflow-hidden bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-brand-muted">
            <thead className="text-xs text-brand-muted uppercase bg-brand-navy/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-medium w-16">Media</th>
                <th className="px-6 py-4 font-medium">Title & Category</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Date Created</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cases && cases.length > 0 ? (
                cases.map((project) => (
                  <tr key={project.id} className="border-b border-border hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      {project.thumbnail_url ? (
                        <div className="w-12 h-12 rounded bg-brand-navy border border-border overflow-hidden">
                          <Image src={project.thumbnail_url} alt="thumbnail" fill className="object-cover" />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded bg-brand-navy border border-border flex items-center justify-center text-brand-muted">
                          <ImageIcon className="w-5 h-5" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-brand-ghost">{project.title}</div>
                      <div className="text-xs text-brand-sky mt-1">{project.category}</div>
                    </td>
                    <td className="px-6 py-4">
                      {project.published ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-brand-teal/10 text-brand-teal border border-brand-teal/20">
                          <Eye className="w-3 h-3" /> Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-brand-muted/10 text-brand-muted border border-brand-muted/20">
                          <EyeOff className="w-3 h-3" /> Draft
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {new Date(project.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-brand-muted hover:text-brand-sky transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-brand-muted">
                    No portfolio cases found. Create your first case study to get started.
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
