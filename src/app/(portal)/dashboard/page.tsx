import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { CheckCircle2, Clock, PlayCircle } from "lucide-react"

export default async function ClientDashboard() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  // Fetch the client's active project
  const { data: project } = await supabase
    .from("projects")
    .select("*, milestones(*)")
    .eq("client_id", user.id)
    .neq("status", "completed")
    .order("created_at", { ascending: false })
    .limit(1)
    .single()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Welcome Back</h1>
        <p className="text-zinc-400">Here is the latest status of your active engineering project.</p>
      </div>

      {project ? (
        <div className="space-y-8">
          <div className="p-6 rounded-2xl border border-orange-500/20 bg-orange-500/5 backdrop-blur-sm">
            <h2 className="text-2xl font-semibold text-orange-400 mb-2">{project.name}</h2>
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1 text-zinc-300">
                Status: <span className="text-white capitalize font-medium">{project.status}</span>
              </span>
              <span className="w-1 h-1 rounded-full bg-zinc-700" />
              <span className="text-zinc-400">
                Kickoff: {new Date(project.start_date || project.created_at).toLocaleDateString()}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-6">Execution Timeline</h3>
            <div className="space-y-4">
              {project.milestones && project.milestones.length > 0 ? (
                // Sort milestones: done first, then review, then in_progress, then todo
                project.milestones
                  .sort((a: any, b: any) => {
                    const statusOrder: any = { done: 4, review: 3, in_progress: 2, todo: 1 }
                    return statusOrder[b.status] - statusOrder[a.status]
                  })
                  .map((milestone: any) => (
                    <div 
                      key={milestone.id} 
                      className="flex items-start gap-4 p-4 rounded-xl border border-white/10 bg-zinc-950 hover:bg-zinc-900 transition-colors"
                    >
                      <div className="mt-1">
                        {milestone.status === "done" && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                        {milestone.status === "review" && <PlayCircle className="w-5 h-5 text-orange-500 animate-pulse" />}
                        {milestone.status === "in_progress" && <Clock className="w-5 h-5 text-blue-500" />}
                        {milestone.status === "todo" && <div className="w-5 h-5 rounded-full border-2 border-zinc-700" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-medium text-white">{milestone.title}</h4>
                          <span className="text-xs font-medium px-2 py-1 rounded bg-zinc-800 text-zinc-300 capitalize">
                            {milestone.status.replace("_", " ")}
                          </span>
                        </div>
                        <p className="text-sm text-zinc-500">{milestone.description}</p>
                      </div>
                    </div>
                  ))
              ) : (
                <div className="p-8 text-center border border-dashed border-white/10 rounded-xl text-zinc-500 text-sm bg-zinc-950/50">
                  Our lead engineer is currently drafting your milestone timeline. Check back shortly.
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center border border-dashed border-white/10 rounded-3xl bg-zinc-950/50">
          <div className="text-zinc-500 text-lg mb-4">No active projects found.</div>
          <p className="text-sm text-zinc-600">If you recently completed onboarding, your project space is being provisioned.</p>
        </div>
      )}
    </div>
  )
}

