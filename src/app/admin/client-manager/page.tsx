import { createClient } from "@/lib/supabase/server"
import { Users, CheckCircle, Clock, ArrowRight } from "lucide-react"
import { convertLeadToProject } from "@/app/actions/admin"
import Link from "next/link"

export default async function ClientManagerPage() {
  const supabase = await createClient()

  // Fetch leads
  const { data: leads } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })

  // Fetch active projects
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">Client Manager</h1>
          <p className="text-brand-muted">Review leads, convert them to clients, and track active projects.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Active Projects Column */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-brand-ghost flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-brand-teal" />
            Active Projects
          </h2>
          
          <div className="space-y-4">
            {projects && projects.length > 0 ? (
              projects.map((project) => (
                <div key={project.id} className="p-6 rounded-2xl border border-border bg-card">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-brand-ghost">{project.name}</h3>
                      <p className="text-sm text-brand-muted">Client ID: {project.client_id?.slice(0,8)}...</p>
                    </div>
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-brand-teal/10 text-brand-teal border border-brand-teal/20 capitalize">
                      {project.status}
                    </span>
                  </div>
                  {/* Milestones Preview */}
                  <div className="pt-4 border-t border-border flex justify-between items-center">
                    <span className="text-sm text-brand-muted flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {project.timeline_json ? project.timeline_json.length : 0} Milestones
                    </span>
                    <Link href={`/admin/projects/${project.id}`} className="text-sm text-brand-sky hover:text-white transition-colors font-medium">
                      Manage Project
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center border border-dashed border-border rounded-xl bg-card/50 text-brand-muted">
                No active projects right now.
              </div>
            )}
          </div>
        </div>

        {/* Leads Column */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-brand-ghost flex items-center gap-2">
            <Users className="w-5 h-5 text-brand-sky" />
            Incoming Leads
          </h2>
          
          <div className="space-y-4">
            {leads && leads.length > 0 ? (
              leads.map((lead) => (
                <div key={lead.id} className="p-6 rounded-2xl border border-border bg-card hover:border-brand-sky/50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-brand-ghost">{lead.company}</h3>
                    <span className="text-xs text-brand-muted">{new Date(lead.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm text-brand-sky mb-4">{lead.name} • {lead.email}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                    <div>
                      <span className="block text-brand-muted text-xs uppercase mb-1">Budget</span>
                      <span className="text-brand-ghost">{lead.budget_range}</span>
                    </div>
                    <div>
                      <span className="block text-brand-muted text-xs uppercase mb-1">Timeline</span>
                      <span className="text-brand-ghost">{lead.timeline}</span>
                    </div>
                  </div>
                  
                  <form action={convertLeadToProject}>
                    <input type="hidden" name="leadId" value={lead.id} />
                    <input type="hidden" name="company" value={lead.company} />
                    <button type="submit" className="w-full py-2 flex items-center justify-center gap-2 bg-brand-navy border border-brand-blue/30 text-brand-sky hover:bg-brand-blue hover:text-white rounded-lg transition-colors text-sm font-medium">
                      Convert to Project <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              ))
            ) : (
              <div className="p-8 text-center border border-dashed border-border rounded-xl bg-card/50 text-brand-muted">
                No new leads in the pipeline.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
