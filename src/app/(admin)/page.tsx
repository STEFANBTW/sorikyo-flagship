import { createClient } from "@/lib/supabase/server"

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Fetch quick stats
  const [
    { count: leadCount },
    { count: projectCount },
    { data: recentLeads }
  ] = await Promise.all([
    supabase.from("leads").select("*", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("projects").select("*", { count: "exact", head: true }).eq("status", "active"),
    supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(5)
  ])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Admin Command Center</h1>
        <p className="text-zinc-400">Manage clients, portfolio, and pricing from here.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Stat Cards */}
        <div className="rounded-xl border border-white/10 bg-zinc-950 p-6 flex flex-col justify-between">
          <span className="text-sm font-medium text-zinc-400">New Leads</span>
          <span className="text-4xl font-bold text-white mt-2">{leadCount || 0}</span>
        </div>
        
        <div className="rounded-xl border border-white/10 bg-zinc-950 p-6 flex flex-col justify-between">
          <span className="text-sm font-medium text-zinc-400">Active Projects</span>
          <span className="text-4xl font-bold text-white mt-2">{projectCount || 0}</span>
        </div>

        <div className="rounded-xl border border-white/10 bg-zinc-950 p-6 flex flex-col justify-between">
          <span className="text-sm font-medium text-zinc-400">System Status</span>
          <span className="text-lg font-bold text-green-500 flex items-center gap-2 mt-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            Operational
          </span>
        </div>
      </div>

      <div className="pt-6 border-t border-white/10">
        <h2 className="text-xl font-semibold text-white mb-4">Recent Inquiries</h2>
        <div className="rounded-xl border border-white/10 overflow-hidden bg-zinc-950">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-zinc-400">
              <thead className="text-xs text-zinc-500 uppercase bg-black/50 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 font-medium">Name</th>
                  <th className="px-6 py-4 font-medium">Company</th>
                  <th className="px-6 py-4 font-medium">Budget</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentLeads?.length ? (
                  recentLeads.map((lead) => (
                    <tr key={lead.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 text-white">{lead.name}</td>
                      <td className="px-6 py-4">{lead.company}</td>
                      <td className="px-6 py-4">{lead.budget_range}</td>
                      <td className="px-6 py-4">{new Date(lead.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-zinc-500">
                      No recent leads found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
