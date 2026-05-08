import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { CheckCircle2, Clock, PlayCircle, FileText, MessageSquare, Briefcase, Activity } from "lucide-react"
import Link from "next/link"

export default async function ClientDashboard() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const { data: profile } = await supabase.from("profiles").select("full_name").eq("id", user.id).single()

  // Fetch the client's active project
  const { data: project } = await supabase
    .from("projects")
    .select("*, milestones(*)")
    .eq("client_id", user.id)
    .neq("status", "completed")
    .order("created_at", { ascending: false })
    .limit(1)
    .single()

  // Fetch stats
  const [
    { count: projectsCount },
    { count: pendingInvoicesCount },
    { count: unreadMessagesCount }
  ] = await Promise.all([
    supabase.from("projects").select("*", { count: 'exact', head: true }).eq("client_id", user.id),
    supabase.from("invoices").select("*", { count: 'exact', head: true }).eq("client_id", user.id).neq("status", "paid").neq("status", "draft"),
    supabase.from("messages").select("*", { count: 'exact', head: true }).eq("receiver_id", user.id).eq("is_read", false)
  ])

  // Fetch recent activity if project exists
  let activityFeed: any[] = []
  if (project) {
    const [
      { data: files },
      { data: invoices },
      { data: messages }
    ] = await Promise.all([
      supabase.from("files").select("file_name, created_at").eq("project_id", project.id).order("created_at", { ascending: false }).limit(3),
      supabase.from("invoices").select("amount_due, status, created_at, currency").eq("project_id", project.id).order("created_at", { ascending: false }).limit(3),
      supabase.from("messages").select("content, created_at").eq("project_id", project.id).order("created_at", { ascending: false }).limit(3)
    ])

    const formatActivity = (items: any[], type: string, formatter: (item: any) => string) => 
      (items || []).map(item => ({
        id: item.created_at + type,
        type,
        text: formatter(item),
        date: new Date(item.created_at)
      }))

    activityFeed = [
      ...formatActivity(files || [], 'file', f => `New file uploaded: ${f.file_name}`),
      ...formatActivity(invoices || [], 'invoice', i => `Invoice generated for ${i.currency} ${(i.amount_due/100).toLocaleString()}`),
      ...formatActivity(messages || [], 'message', m => `New message: "${m.content.substring(0, 30)}..."`)
    ].sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 5)
  }

  // Calculate Progress
  const totalMilestones = project?.milestones?.length || 0
  const completedMilestones = project?.milestones?.filter((m: any) => m.status === 'done').length || 0
  const progressPercent = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <div className="space-y-8 pb-20">
      {/* Welcome Banner */}
      <div className="p-8 rounded-2xl bg-gradient-to-br from-brand-blue/20 via-brand-navy to-brand-navy border border-brand-sky/20">
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Welcome back, {profile?.full_name?.split(' ')[0] || 'Client'}!</h1>
        <p className="text-brand-muted">{today}</p>
        
        {project && (
          <div className="mt-8 pt-8 border-t border-brand-sky/10">
            <div className="flex justify-between items-end mb-4">
              <div>
                <p className="text-sm font-medium text-brand-sky uppercase tracking-wider mb-1">Active Project</p>
                <h2 className="text-xl font-bold text-white">{project.name}</h2>
              </div>
              <div className="text-right">
                <span className="text-3xl font-bold text-white">{progressPercent}%</span>
                <p className="text-sm text-brand-muted">Completed</p>
              </div>
            </div>
            <div className="w-full bg-brand-navy/50 rounded-full h-2.5 overflow-hidden">
              <div className="bg-brand-sky h-2.5 rounded-full transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border border-border bg-card flex items-start gap-4">
          <div className="p-3 bg-brand-navy rounded-xl text-brand-sky">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-brand-muted">Total Projects</p>
            <p className="text-2xl font-bold text-brand-ghost">{projectsCount || 0}</p>
          </div>
        </div>
        <div className="p-6 rounded-2xl border border-border bg-card flex items-start gap-4">
          <div className="p-3 bg-brand-navy rounded-xl text-amber-400">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-brand-muted">Pending Invoices</p>
            <p className="text-2xl font-bold text-brand-ghost">{pendingInvoicesCount || 0}</p>
          </div>
        </div>
        <div className="p-6 rounded-2xl border border-border bg-card flex items-start gap-4">
          <div className="p-3 bg-brand-navy rounded-xl text-emerald-400">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-brand-muted">Unread Messages</p>
            <p className="text-2xl font-bold text-brand-ghost">{unreadMessagesCount || 0}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Timeline */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-brand-ghost">Project Execution</h3>
            <span className="text-sm text-brand-muted px-3 py-1 rounded-full bg-brand-navy">
              {project?.status || 'No active project'}
            </span>
          </div>
          
          <div className="space-y-4">
            {project?.milestones && project.milestones.length > 0 ? (
              project.milestones
                .sort((a: any, b: any) => {
                  const statusOrder: any = { done: 4, review: 3, in_progress: 2, todo: 1 }
                  return statusOrder[b.status] - statusOrder[a.status]
                })
                .map((milestone: any) => (
                  <div 
                    key={milestone.id} 
                    className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card hover:bg-brand-navy/30 transition-colors"
                  >
                    <div className="mt-1">
                      {milestone.status === "done" && <CheckCircle2 className="w-6 h-6 text-emerald-400" />}
                      {milestone.status === "review" && <PlayCircle className="w-6 h-6 text-amber-400 animate-pulse" />}
                      {milestone.status === "in_progress" && <Clock className="w-6 h-6 text-brand-sky" />}
                      {milestone.status === "todo" && <div className="w-6 h-6 rounded-full border-2 border-brand-muted/30" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-brand-ghost">{milestone.title}</h4>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-brand-navy text-brand-muted uppercase tracking-wider">
                          {milestone.status.replace("_", " ")}
                        </span>
                      </div>
                      <p className="text-sm text-brand-muted leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                ))
            ) : (
              <div className="p-10 text-center border border-dashed border-border rounded-2xl bg-brand-navy/20">
                <p className="text-brand-muted">Our lead engineer is currently drafting your milestone timeline.</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar - Activity & Actions */}
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold text-brand-ghost mb-6">Quick Actions</h3>
            <div className="space-y-3">
              <Link href="/dashboard/billing" className="flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:border-brand-sky/50 transition-colors group">
                <div className="flex items-center gap-3 text-brand-ghost font-medium">
                  <FileText className="w-5 h-5 text-brand-muted group-hover:text-brand-sky transition-colors" />
                  View Invoices
                </div>
              </Link>
              <Link href="/dashboard/messages" className="flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:border-brand-sky/50 transition-colors group">
                <div className="flex items-center gap-3 text-brand-ghost font-medium">
                  <MessageSquare className="w-5 h-5 text-brand-muted group-hover:text-brand-sky transition-colors" />
                  Send Message
                </div>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-brand-ghost mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-brand-sky" />
              Recent Activity
            </h3>
            {activityFeed.length > 0 ? (
              <div className="space-y-6 pl-2 border-l border-brand-navy ml-2">
                {activityFeed.map((activity) => (
                  <div key={activity.id} className="relative pl-6">
                    <span className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-brand-sky ring-4 ring-background" />
                    <p className="text-sm text-brand-ghost mb-1">{activity.text}</p>
                    <p className="text-xs text-brand-muted font-medium uppercase tracking-wider">
                      {activity.date.toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-brand-muted">No recent activity to show.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

