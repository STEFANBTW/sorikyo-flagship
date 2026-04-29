import { createClient } from "@/lib/supabase/server"
import { FolderKanban, ArrowRight, Clock } from "lucide-react"
import Link from "next/link"

export default async function AdminProjectsPage() {
  const supabase = await createClient()

  // Fetch all projects with their phases count
  const { data: projects } = await supabase
    .from("projects")
    .select(`
      *,
      project_phases(id)
    `)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8 max-w-6xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">Project Milestones</h1>
        <p className="text-brand-muted">Manage phases, deliverables, and timelines for active projects.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {projects && projects.length > 0 ? (
          projects.map((project) => (
            <Link 
              href={`/admin/projects/${project.id}`} 
              key={project.id}
              className="block p-6 rounded-2xl border border-border bg-card hover:border-brand-sky/50 transition-colors group"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-brand-ghost flex items-center gap-2">
                    <FolderKanban className="w-5 h-5 text-brand-sky" />
                    {project.name}
                  </h2>
                  <span className={`inline-block mt-2 px-2.5 py-1 text-xs font-medium rounded-full capitalize ${
                    project.status === 'active' ? 'bg-brand-teal/10 text-brand-teal border border-brand-teal/20' : 
                    project.status === 'completed' ? 'bg-brand-blue/10 text-brand-blue border border-brand-blue/20' :
                    'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-brand-muted group-hover:text-brand-sky transition-colors" />
              </div>
              
              <div className="pt-4 border-t border-border flex items-center gap-2 text-sm text-brand-muted">
                <Clock className="w-4 h-4" />
                {project.project_phases?.length || 0} Milestones Defined
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full p-8 text-center border border-dashed border-border rounded-xl bg-card/50 text-brand-muted">
            <FolderKanban className="w-8 h-8 mx-auto mb-3 opacity-20" />
            No projects available. Convert a lead to a project first.
          </div>
        )}
      </div>
    </div>
  )
}
