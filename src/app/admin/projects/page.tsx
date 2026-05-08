import { createClient } from "@/lib/supabase/server"
import { FolderKanban } from "lucide-react"
import KanbanBoard from "@/components/admin/KanbanBoard"

export default async function AdminProjectsPage() {
  const supabase = await createClient()

  // Fetch all projects with their phases count and client info
  const { data: projects } = await supabase
    .from("projects")
    .select(`
      *,
      project_phases(id),
      client:profiles!client_id(full_name)
    `)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8 max-w-[1400px]">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">Project Kanban</h1>
          <p className="text-brand-muted mt-1">Manage project statuses and progression through the pipeline.</p>
        </div>
      </div>

      {projects && projects.length > 0 ? (
        <KanbanBoard initialProjects={projects} />
      ) : (
        <div className="p-12 text-center border border-dashed border-border rounded-xl bg-card/50 text-brand-muted">
          <FolderKanban className="w-12 h-12 mx-auto mb-4 opacity-20" />
          <h3 className="text-lg font-medium text-brand-ghost mb-2">No projects yet</h3>
          <p className="max-w-md mx-auto">Projects will appear here once a lead is converted or a new project is created.</p>
        </div>
      )}
    </div>
  )
}

