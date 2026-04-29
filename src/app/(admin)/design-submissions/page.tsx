import { createClient } from "@/lib/supabase/server"
import { Palette, ExternalLink, MessageSquare, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"
import { createDesignSubmission } from "@/app/actions/designs"

export default async function AdminDesignSubmissionsPage() {
  const supabase = await createClient()

  // Fetch all active projects for the dropdown
  const { data: projects } = await supabase
    .from("projects")
    .select("id, name")
    .eq("status", "active")

  // Fetch all design submissions
  const { data: submissions } = await supabase
    .from("design_submissions")
    .select(`
      *,
      projects (name)
    `)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8 max-w-6xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">Design Submissions</h1>
        <p className="text-brand-muted">Upload Figma designs for client review and track approval status.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Upload Form */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 rounded-2xl border border-border bg-card">
            <h2 className="text-lg font-semibold text-brand-ghost mb-4 flex items-center gap-2">
              <Palette className="w-5 h-5 text-brand-sky" /> New Submission
            </h2>
            <form action={createDesignSubmission} className="space-y-4">
              <div>
                <label htmlFor="projectId" className="block text-xs font-medium text-brand-muted mb-1">Project</label>
                <select 
                  name="projectId" 
                  id="projectId" 
                  required 
                  className="w-full px-3 py-2 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost text-sm focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
                >
                  <option value="" disabled selected>-- Select a project --</option>
                  {projects?.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="title" className="block text-xs font-medium text-brand-muted mb-1">Title</label>
                <input 
                  type="text" 
                  name="title" 
                  id="title" 
                  required 
                  placeholder="e.g. Homepage V1"
                  className="w-full px-3 py-2 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost text-sm focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
                />
              </div>

              <div>
                <label htmlFor="figmaUrl" className="block text-xs font-medium text-brand-muted mb-1">Figma URL</label>
                <input 
                  type="url" 
                  name="figmaUrl" 
                  id="figmaUrl" 
                  required 
                  placeholder="https://figma.com/..."
                  className="w-full px-3 py-2 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost text-sm focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-xs font-medium text-brand-muted mb-1">Description / Notes</label>
                <textarea 
                  name="description" 
                  id="description" 
                  rows={3}
                  placeholder="Optional context for the client..."
                  className="w-full px-3 py-2 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost text-sm focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-2 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-blue/90 transition-colors text-sm"
              >
                Submit Design
              </button>
            </form>
          </div>
        </div>

        {/* Submissions List */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold text-brand-ghost mb-4">Recent Submissions</h2>
          
          <div className="space-y-4">
            {submissions && submissions.length > 0 ? (
              submissions.map((sub) => (
                <div key={sub.id} className="p-6 rounded-2xl border border-border bg-card flex flex-col sm:flex-row gap-4 justify-between group hover:border-brand-sky/30 transition-colors">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-brand-ghost text-lg">{sub.title}</h3>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        sub.status === 'approved' ? 'text-brand-teal bg-brand-teal/10' :
                        sub.status === 'changes_requested' ? 'text-amber-500 bg-amber-500/10' :
                        sub.status === 'rejected' ? 'text-red-500 bg-red-500/10' :
                        'text-brand-sky bg-brand-sky/10'
                      }`}>
                        {sub.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-sm text-brand-sky mb-3">{sub.projects?.name}</p>
                    
                    {sub.description && (
                      <p className="text-sm text-brand-muted mb-4 line-clamp-2">{sub.description}</p>
                    )}

                    {sub.feedback && (
                      <div className="mt-3 p-3 rounded-lg bg-brand-navy/30 border border-border flex items-start gap-3">
                        <MessageSquare className="w-4 h-4 text-brand-muted mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs font-medium text-brand-ghost mb-1">Client Feedback:</p>
                          <p className="text-sm text-brand-muted italic">"{sub.feedback}"</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="shrink-0 flex sm:flex-col gap-2 justify-start sm:justify-start">
                    <a 
                      href={sub.figma_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-brand-navy border border-border text-brand-ghost text-sm rounded-lg hover:text-white hover:border-brand-sky/50 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" /> View Figma
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center border border-dashed border-border rounded-xl bg-card/50 text-brand-muted">
                <Palette className="w-8 h-8 mx-auto mb-3 opacity-20" />
                No design submissions yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
