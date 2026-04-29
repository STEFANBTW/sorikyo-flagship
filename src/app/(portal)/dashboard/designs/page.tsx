import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Palette, ExternalLink, CheckCircle, XCircle } from "lucide-react"
import { updateDesignStatus } from "@/app/actions/designs"

export default async function ClientDesignsPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  // Fetch all projects for this client to get their IDs
  const { data: projects } = await supabase
    .from("projects")
    .select("id")
    .eq("client_id", user.id)

  const projectIds = projects?.map(p => p.id) || []

  // Fetch submissions for these projects
  const { data: submissions } = await supabase
    .from("design_submissions")
    .select(`
      *,
      projects (name)
    `)
    .in("project_id", projectIds)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Design Approvals</h1>
        <p className="text-zinc-400">Review design deliverables, provide feedback, and approve concepts.</p>
      </div>

      <div className="grid gap-6">
        {submissions && submissions.length > 0 ? (
          submissions.map((sub) => (
            <div key={sub.id} className="p-6 md:p-8 rounded-2xl border border-white/10 bg-zinc-950 flex flex-col md:flex-row gap-8">
              
              <div className="flex-1 space-y-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-semibold text-white">{sub.title}</h2>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full uppercase tracking-wider ${
                      sub.status === 'approved' ? 'text-green-400 bg-green-400/10 border border-green-400/20' :
                      sub.status === 'changes_requested' ? 'text-orange-400 bg-orange-400/10 border border-orange-400/20' :
                      sub.status === 'rejected' ? 'text-red-400 bg-red-400/10 border border-red-400/20' :
                      'text-blue-400 bg-blue-400/10 border border-blue-400/20'
                    }`}>
                      {sub.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400">{sub.projects?.name}</p>
                </div>

                {sub.description && (
                  <div className="p-4 rounded-xl bg-zinc-900/50 border border-white/5">
                    <p className="text-sm text-zinc-300">{sub.description}</p>
                  </div>
                )}

                <div className="pt-2">
                  <a 
                    href={sub.figma_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-zinc-900 border border-white/10 text-white text-sm font-medium rounded-lg hover:bg-zinc-800 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" /> Open in Figma
                  </a>
                </div>
              </div>

              {sub.status === 'pending_review' && (
                <div className="md:w-72 shrink-0 p-6 rounded-xl border border-white/5 bg-zinc-900/30">
                  <h3 className="font-medium text-white mb-4">Provide Feedback</h3>
                  
                  <form className="space-y-4">
                    <input type="hidden" name="submissionId" value={sub.id} />
                    
                    <textarea 
                      name="feedback"
                      rows={3}
                      placeholder="Your feedback or requested changes..."
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 transition-colors"
                    />

                    <div className="flex gap-2">
                      <button 
                        formAction={async (formData) => {
                          "use server"
                          await updateDesignStatus(sub.id, "approved", formData.get("feedback") as string)
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2 bg-green-500/10 text-green-500 hover:bg-green-500/20 border border-green-500/20 font-medium rounded-lg transition-colors text-sm"
                      >
                        <CheckCircle className="w-4 h-4" /> Approve
                      </button>
                      <button 
                        formAction={async (formData) => {
                          "use server"
                          await updateDesignStatus(sub.id, "changes_requested", formData.get("feedback") as string)
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2 bg-orange-500/10 text-orange-500 hover:bg-orange-500/20 border border-orange-500/20 font-medium rounded-lg transition-colors text-sm"
                      >
                        <XCircle className="w-4 h-4" /> Reject
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {sub.feedback && sub.status !== 'pending_review' && (
                <div className="md:w-72 shrink-0 p-6 rounded-xl border border-white/5 bg-zinc-900/30">
                  <h3 className="font-medium text-zinc-400 text-sm mb-2">Your Feedback:</h3>
                  <p className="text-sm text-zinc-200 italic">"{sub.feedback}"</p>
                </div>
              )}

            </div>
          ))
        ) : (
          <div className="p-12 text-center border border-dashed border-white/10 rounded-2xl bg-zinc-950/50 text-zinc-500">
            <Palette className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <h3 className="text-lg font-medium text-white mb-1">No designs yet</h3>
            <p className="text-sm">When your team uploads design concepts, they will appear here for your review.</p>
          </div>
        )}
      </div>
    </div>
  )
}
