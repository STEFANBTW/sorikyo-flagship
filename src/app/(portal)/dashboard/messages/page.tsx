import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { ChatWidget } from "@/components/portal/ChatWidget"

export default async function MessagesPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  // Find the active project for this user
  // (Assuming 1 active project per client for simplicity in this view)
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("client_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    
  const activeProject = projects?.[0]

  return (
    <div className="p-8 max-w-4xl mx-auto w-full space-y-8 overflow-y-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-brand-ghost mb-2">Messages</h1>
        <p className="text-brand-muted">Direct line to your project manager.</p>
      </div>

      {activeProject ? (
        <ChatWidget projectId={activeProject.id} userId={user.id} />
      ) : (
        <div className="p-8 text-center border border-dashed border-border rounded-xl bg-card/30 text-brand-muted">
          You do not have an active project assigned yet. Messages will be enabled once your project is kicked off.
        </div>
      )}
    </div>
  )
}
