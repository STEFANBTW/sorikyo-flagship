import { createClient } from "@/lib/supabase/server"
import { ChatWidget } from "@/components/portal/ChatWidget"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export default async function AdminProjectChatPage({ params }: { params: { projectId: string } }) {
  const { projectId } = params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  // Fetch project details to show in header
  const { data: project } = await supabase
    .from("projects")
    .select("id, name")
    .eq("id", projectId)
    .single()

  if (!project) notFound()

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Link 
          href="/admin/messages" 
          className="p-2 rounded-full hover:bg-white/5 text-brand-muted hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">Chat: {project.name}</h1>
          <p className="text-brand-muted">Admin conversation for this project.</p>
        </div>
      </div>

      <ChatWidget projectId={projectId} userId={user.id} isAdmin={true} />
    </div>
  )
}
