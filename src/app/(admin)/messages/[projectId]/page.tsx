import { createClient } from "@/lib/supabase/server"
import { ArrowLeft, Send } from "lucide-react"
import Link from "next/link"
import { sendMessage } from "@/app/actions/messages"

export default async function AdminMessageThreadPage({
  params,
}: {
  params: { projectId: string }
}) {
  const supabase = await createClient()

  // Get current user to identify who is sending
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch project details
  const { data: project } = await supabase
    .from("projects")
    .select("name, client_id")
    .eq("id", params.projectId)
    .single()

  // Fetch messages
  const { data: messages } = await supabase
    .from("messages")
    .select("*")
    .eq("project_id", params.projectId)
    .order("created_at", { ascending: true })

  return (
    <div className="max-w-4xl mx-auto space-y-8 flex flex-col h-[calc(100vh-12rem)]">
      <div className="flex items-center gap-4 shrink-0">
        <Link href="/admin/messages" className="p-2 rounded-full hover:bg-white/5 text-brand-muted hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">{project?.name || 'Project'} Thread</h1>
          <p className="text-brand-muted">Message history</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 rounded-2xl border border-border bg-card space-y-6 flex flex-col">
        {messages && messages.length > 0 ? (
          messages.map((msg) => {
            const isMe = msg.sender_id === user?.id
            return (
              <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                <div 
                  className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                    isMe 
                      ? 'bg-brand-blue text-white rounded-br-sm' 
                      : 'bg-brand-navy border border-border text-brand-ghost rounded-bl-sm'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
                <span className="text-xs text-brand-muted mt-1 px-1">
                  {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            )
          })
        ) : (
          <div className="flex-1 flex items-center justify-center text-brand-muted italic">
            No messages yet. Start the conversation!
          </div>
        )}
      </div>

      <div className="shrink-0">
        <form action={sendMessage} className="flex gap-4">
          <input type="hidden" name="projectId" value={params.projectId} />
          <input type="hidden" name="isAdmin" value="true" />
          <input 
            type="text" 
            name="content"
            required
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost placeholder:text-brand-muted focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
          />
          <button 
            type="submit"
            className="inline-flex items-center justify-center p-3 bg-brand-blue text-white rounded-lg hover:bg-brand-blue/90 transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  )
}
