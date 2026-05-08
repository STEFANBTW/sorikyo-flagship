import { createClient } from "@/lib/supabase/server"
import { MessageSquare, ArrowRight } from "lucide-react"
import Link from "next/link"

export default async function AdminMessagesPage() {
  const supabase = await createClient()

  // Fetch projects with their latest message info
  const { data: projects } = await supabase
    .from("projects")
    .select(`
      id,
      name,
      messages (
        id,
        content,
        created_at
      )
    `)
    .eq('status', 'active')
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8 max-w-6xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">Messages</h1>
        <p className="text-brand-muted">Communicate directly with clients on their active projects.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {projects && projects.length > 0 ? (
          projects.map((project) => {
            // Sort messages to get the latest
            const sortedMessages = project.messages?.sort((a: any, b: any) => 
              new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
            ) || []
            const latestMessage = sortedMessages[0]

            return (
              <Link 
                href={`/admin/messages/${project.id}`} 
                key={project.id}
                className="block p-6 rounded-2xl border border-border bg-card hover:border-brand-sky/50 transition-colors group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-semibold text-brand-ghost flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-brand-sky" />
                    {project.name}
                  </h2>
                  <ArrowRight className="w-5 h-5 text-brand-muted group-hover:text-brand-sky transition-colors" />
                </div>
                
                {latestMessage ? (
                  <div className="text-sm">
                    <p className="text-brand-muted mb-1">Latest message:</p>
                    <p className="text-brand-ghost line-clamp-2">"{latestMessage.content}"</p>
                    <p className="text-xs text-brand-muted mt-2">
                      {new Date(latestMessage.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ) : (
                  <div className="text-sm text-brand-muted italic">
                    No messages in this thread yet.
                  </div>
                )}
              </Link>
            )
          })
        ) : (
          <div className="col-span-full p-8 text-center border border-dashed border-border rounded-xl bg-card/50 text-brand-muted">
            <MessageSquare className="w-8 h-8 mx-auto mb-3 opacity-20" />
            No active projects available for messaging.
          </div>
        )}
      </div>
    </div>
  )
}
