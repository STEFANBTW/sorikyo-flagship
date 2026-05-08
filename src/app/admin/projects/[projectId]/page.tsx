import { createClient } from "@/lib/supabase/server"
import { MilestoneManager } from "@/components/admin/MilestoneManager"
import { ArrowLeft, ExternalLink, Calendar, User, Briefcase } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export default async function AdminProjectDetailPage({ params }: { params: { projectId: string } }) {
  const { projectId } = params
  const supabase = await createClient()

  // Fetch project joined with client info (from auth.users via profiles)
  const { data: project } = await supabase
    .from("projects")
    .select(`
      *,
      client:profiles!projects_client_id_fkey (
        full_name,
        email
      )
    `)
    .eq("id", projectId)
    .single()

  // Fetch milestones
  const { data: milestones } = await supabase
    .from("milestones")
    .select("*")
    .eq("project_id", projectId)
    .order("order_index", { ascending: true })

  if (!project) notFound()

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-4">
        <Link 
          href="/admin/projects" 
          className="p-2 rounded-full hover:bg-white/5 text-brand-muted hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">{project.name}</h1>
          <p className="text-brand-muted">Project Management & Timeline Control</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Project Details Sidebar */}
        <div className="md:col-span-1 space-y-6">
          <div className="p-6 rounded-2xl border border-border bg-card">
            <h3 className="text-sm font-semibold text-brand-sky uppercase tracking-wider mb-4">Project Info</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-brand-muted mt-0.5" />
                <div>
                  <p className="text-xs text-brand-muted">Client</p>
                  <p className="text-sm text-brand-ghost font-medium">{project.client?.full_name || 'Unknown'}</p>
                  <p className="text-xs text-brand-muted">{project.client?.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Briefcase className="w-4 h-4 text-brand-muted mt-0.5" />
                <div>
                  <p className="text-xs text-brand-muted">Status</p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter ${
                    project.status === 'active' ? 'text-green-500 bg-green-500/10' :
                    project.status === 'completed' ? 'text-brand-sky bg-brand-sky/10' :
                    'text-amber-500 bg-amber-500/10'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-brand-muted mt-0.5" />
                <div>
                  <p className="text-xs text-brand-muted">Started</p>
                  <p className="text-sm text-brand-ghost font-medium">{new Date(project.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card">
            <h3 className="text-sm font-semibold text-brand-sky uppercase tracking-wider mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link 
                href={`/admin/messages/${project.id}`}
                className="flex items-center justify-between w-full p-3 rounded-lg bg-brand-navy border border-border text-brand-ghost text-sm hover:border-brand-sky/30 transition-colors"
              >
                Go to Messages <ExternalLink className="w-4 h-4" />
              </Link>
              <Link 
                href={`/admin/projects/${project.id}/files`}
                className="flex items-center justify-between w-full p-3 rounded-lg bg-brand-navy border border-border text-brand-ghost text-sm hover:border-brand-sky/30 transition-colors"
              >
                Deliver Files <ExternalLink className="w-4 h-4" />
              </Link>
              <Link 
                href={`/admin/projects/${project.id}/contract`}
                className="flex items-center justify-between w-full p-3 rounded-lg bg-brand-navy border border-border text-brand-ghost text-sm hover:border-brand-sky/30 transition-colors"
              >
                Manage Contracts <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Milestone Management Main */}
        <div className="md:col-span-2">
          <MilestoneManager projectId={project.id} initialMilestones={milestones || []} />
        </div>
      </div>
    </div>
  )
}
