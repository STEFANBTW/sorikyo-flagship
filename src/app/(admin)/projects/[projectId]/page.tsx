import { createClient } from "@/lib/supabase/server"
import { ArrowLeft, Plus, CheckCircle2, Clock, XCircle, AlertCircle } from "lucide-react"
import Link from "next/link"
import { createProjectPhase } from "@/app/actions/phases"

export default async function AdminProjectMilestonesPage({
  params,
}: {
  params: { projectId: string }
}) {
  const supabase = await createClient()

  // Fetch project details
  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("id", params.projectId)
    .single()

  // Fetch project phases
  const { data: phases } = await supabase
    .from("project_phases")
    .select("*")
    .eq("project_id", params.projectId)
    .order("order_index", { ascending: true })
    .order("created_at", { ascending: true })

  if (!project) {
    return <div>Project not found</div>
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/admin/projects" className="p-2 rounded-full hover:bg-white/5 text-brand-muted hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">{project.name}</h1>
          <p className="text-brand-muted">Milestones & Phases</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Add New Milestone Form */}
        <div className="md:col-span-1 space-y-6">
          <div className="p-6 rounded-2xl border border-border bg-card">
            <h2 className="text-lg font-semibold text-brand-ghost mb-4 flex items-center gap-2">
              <Plus className="w-4 h-4 text-brand-sky" /> Add Phase
            </h2>
            <form action={createProjectPhase} className="space-y-4">
              <input type="hidden" name="projectId" value={params.projectId} />
              
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-brand-muted mb-1">Phase Name</label>
                <input 
                  type="text" 
                  name="name" 
                  id="name" 
                  required 
                  placeholder="e.g. Wireframing"
                  className="w-full px-3 py-2 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost text-sm focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-xs font-medium text-brand-muted mb-1">Description</label>
                <textarea 
                  name="description" 
                  id="description" 
                  rows={3}
                  placeholder="Details about deliverables..."
                  className="w-full px-3 py-2 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost text-sm focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
                />
              </div>

              <div>
                <label htmlFor="status" className="block text-xs font-medium text-brand-muted mb-1">Status</label>
                <select 
                  name="status" 
                  id="status" 
                  className="w-full px-3 py-2 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost text-sm focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="blocked">Blocked</option>
                </select>
              </div>

              <button 
                type="submit"
                className="w-full py-2 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-blue/90 transition-colors text-sm"
              >
                Create Phase
              </button>
            </form>
          </div>
        </div>

        {/* Milestones List */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold text-brand-ghost mb-4">Project Timeline</h2>
          
          {phases && phases.length > 0 ? (
            <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
              {phases.map((phase) => (
                <div key={phase.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-brand-navy bg-card shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 shadow">
                    {phase.status === 'completed' && <CheckCircle2 className="w-4 h-4 text-brand-teal" />}
                    {phase.status === 'in_progress' && <Clock className="w-4 h-4 text-brand-sky" />}
                    {phase.status === 'pending' && <Clock className="w-4 h-4 text-brand-muted" />}
                    {phase.status === 'blocked' && <AlertCircle className="w-4 h-4 text-red-500" />}
                  </div>
                  
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-card shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-brand-ghost">{phase.name}</h3>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        phase.status === 'completed' ? 'text-brand-teal bg-brand-teal/10' :
                        phase.status === 'in_progress' ? 'text-brand-sky bg-brand-sky/10' :
                        phase.status === 'blocked' ? 'text-red-500 bg-red-500/10' :
                        'text-brand-muted bg-brand-muted/10'
                      }`}>
                        {phase.status.replace('_', ' ')}
                      </span>
                    </div>
                    {phase.description && (
                      <p className="text-sm text-brand-muted mt-2">{phase.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center border border-dashed border-border rounded-xl bg-card/50 text-brand-muted">
              No phases added yet.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
