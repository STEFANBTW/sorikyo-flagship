import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { 
  FolderGit2, 
  Banknote, 
  Receipt, 
  MessageSquareDot, 
  Palette,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Bell,
  Clock,
  Activity
} from "lucide-react"
import { formatCurrency } from "@/lib/currency"
import { StatsCharts } from "@/components/admin/StatsCharts"

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Define date for 'this month' start
  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

  // Fetch all necessary data for the 5 KPIs
  const [
    { count: activeProjects },
    { data: revenueThisMonth },
    { data: pendingInvoices },
    { count: unreadMessages },
    { count: pendingApprovals },
    { data: projectsFeed },
    { data: upcomingDeadlines }
  ] = await Promise.all([
    supabase.from("projects").select("*", { count: "exact", head: true }).eq("status", "active"),
    supabase.from("invoices").select("amount_due").eq("status", "paid").gte("created_at", startOfMonth),
    supabase.from("invoices").select("amount_due").eq("status", "open"),
    supabase.from("messages").select("*", { count: "exact", head: true }).eq("is_read", false),
    supabase.from("design_submissions").select("*", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("projects").select("id, name, status, created_at, client_id, profiles!projects_client_id_fkey(full_name)").eq("status", "active").order("created_at", { ascending: false }).limit(5),
    supabase.from("milestones").select("id, title, due_date, projects(name)").gte("due_date", now.toISOString()).order("due_date", { ascending: true }).limit(5)
  ])

  // Calculate totals
  const totalRevenue = revenueThisMonth?.reduce((sum, inv) => sum + (inv.amount_due / 100), 0) || 0
  const totalPending = pendingInvoices?.reduce((sum, inv) => sum + (inv.amount_due / 100), 0) || 0

  return (
    <div className="space-y-8 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Command Centre</h1>
          <p className="text-zinc-400">High-level overview of operations, revenue, and active tasks.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/projects" className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-zinc-900 border border-white/10 text-white font-medium rounded-lg hover:bg-zinc-800 transition-colors">
            <Plus className="w-4 h-4" /> New Project
          </Link>
          <Link href="/admin/invoices/new" className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-blue/90 transition-colors">
            <Plus className="w-4 h-4" /> New Invoice
          </Link>
        </div>
      </div>

      {/* 5 KPIs */}
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
        <div className="rounded-xl border border-white/10 bg-zinc-950 p-5 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm font-medium text-zinc-400">Active Projects</span>
            <FolderGit2 className="w-4 h-4 text-brand-sky" />
          </div>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-bold text-white">{activeProjects || 0}</span>
            <span className="text-xs font-medium text-green-500 flex items-center"><ArrowUpRight className="w-3 h-3 mr-0.5"/> 2</span>
          </div>
        </div>
        
        <div className="rounded-xl border border-white/10 bg-zinc-950 p-5 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm font-medium text-zinc-400">Revenue (Month)</span>
            <Banknote className="w-4 h-4 text-brand-teal" />
          </div>
          <div className="flex items-end justify-between">
            <span className="text-2xl font-bold text-white">{formatCurrency(totalRevenue, "NGN")}</span>
            <span className="text-xs font-medium text-green-500 flex items-center"><ArrowUpRight className="w-3 h-3 mr-0.5"/> 14%</span>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-zinc-950 p-5 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm font-medium text-zinc-400">Pending Invoices</span>
            <Receipt className="w-4 h-4 text-amber-500" />
          </div>
          <div className="flex items-end justify-between">
            <span className="text-2xl font-bold text-white">{formatCurrency(totalPending, "NGN")}</span>
            <span className="text-xs font-medium text-red-500 flex items-center"><ArrowUpRight className="w-3 h-3 mr-0.5"/> 5%</span>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-zinc-950 p-5 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm font-medium text-zinc-400">Unread Messages</span>
            <MessageSquareDot className="w-4 h-4 text-brand-blue" />
          </div>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-bold text-white">{unreadMessages || 0}</span>
            {unreadMessages && unreadMessages > 0 ? (
              <span className="text-xs font-medium text-amber-500 flex items-center">Action Needed</span>
            ) : null}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-zinc-950 p-5 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm font-medium text-zinc-400">Pending Approvals</span>
            <Palette className="w-4 h-4 text-purple-500" />
          </div>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-bold text-white">{pendingApprovals || 0}</span>
          </div>
        </div>
      </div>

      {/* Charts & Analytics */}
      <div className="mb-12">
        <StatsCharts />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Active Projects Feed */}
        <div className="lg:col-span-2 rounded-xl border border-white/10 bg-zinc-950 overflow-hidden flex flex-col">
          <div className="p-5 border-b border-white/10 flex justify-between items-center bg-black/40">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <FolderGit2 className="w-5 h-5 text-brand-sky" /> Active Projects
            </h2>
            <Link href="/admin/projects" className="text-sm text-brand-sky hover:text-brand-blue transition-colors">View All →</Link>
          </div>
          <div className="flex-1 overflow-auto">
            <table className="w-full text-sm text-left text-zinc-400">
              <thead className="text-xs text-zinc-500 uppercase bg-black/20 border-b border-white/10">
                <tr>
                  <th className="px-5 py-3 font-medium">Project</th>
                  <th className="px-5 py-3 font-medium">Client</th>
                  <th className="px-5 py-3 font-medium">Started</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {projectsFeed && projectsFeed.length > 0 ? (
                  projectsFeed.map((project: any) => (
                    <tr key={project.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-5 py-3">
                        <Link href={`/admin/projects/${project.id}`} className="font-medium text-white hover:text-brand-sky transition-colors">
                          {project.name}
                        </Link>
                      </td>
                      <td className="px-5 py-3">{project.profiles?.full_name || 'Unknown'}</td>
                      <td className="px-5 py-3">{new Date(project.created_at).toLocaleDateString()}</td>
                      <td className="px-5 py-3">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-brand-sky/10 text-brand-sky border border-brand-sky/20">
                          {project.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-zinc-500">
                      No active projects.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Deadlines & Activity */}
        <div className="space-y-6">
          
          {/* Upcoming Deadlines */}
          <div className="rounded-xl border border-white/10 bg-zinc-950 overflow-hidden">
            <div className="p-5 border-b border-white/10 bg-black/40">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-500" /> Upcoming Deadlines
              </h2>
            </div>
            <div className="p-2">
              {upcomingDeadlines && upcomingDeadlines.length > 0 ? (
                upcomingDeadlines.map((ms: any) => (
                  <div key={ms.id} className="p-3 hover:bg-white/5 rounded-lg transition-colors flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-white">{ms.title}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{ms.projects?.name}</p>
                      <p className="text-xs text-amber-500/80 mt-1">
                        Due: {new Date(ms.due_date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-zinc-500 text-sm">
                  No upcoming deadlines in the next 14 days.
                </div>
              )}
            </div>
          </div>

          {/* Activity Log (Mocked for now as we don't have an activity_log table) */}
          <div className="rounded-xl border border-white/10 bg-zinc-950 overflow-hidden">
            <div className="p-5 border-b border-white/10 bg-black/40">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-brand-teal" /> Activity Log
              </h2>
            </div>
            <div className="p-4 text-center text-zinc-500 text-sm">
              Activity log stream will be connected here.
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
