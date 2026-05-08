"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { sendNewMessageEmail } from "@/lib/emails"

// Sentinel user ID used for system auto-responses (not a real user account)
// This inserts a visible acknowledgement message in the chat thread.
const SYSTEM_SENDER_ID = "00000000-0000-0000-0000-000000000000"

export async function sendMessage(formData: FormData) {
  const projectId = formData.get("projectId") as string
  const content = formData.get("content") as string
  const isAdmin = formData.get("isAdmin") === "true"

  if (!projectId || !content) {
    throw new Error("Missing required fields")
  }

  const supabase = await createClient()

  // Get sender_id
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const { error } = await supabase.from("messages").insert({
    project_id: projectId,
    sender_id: user.id,
    content: content,
    read: false,
  })

  if (error) throw new Error(error.message)

  // Trigger Email Notification
  if (isAdmin) {
    // Admin sends to client — fetch client email from project profile
    const { data: project } = await supabase
      .from("projects")
      .select("client:profiles!projects_client_id_fkey (full_name, email)")
      .eq("id", projectId)
      .single() as any

    if (project?.client?.email) {
      await sendNewMessageEmail(project.client.email, project.client.full_name)
    }
  } else {
    // Client sends to admin — notify admin by email
    await sendNewMessageEmail('saade@sorikyo.com', 'Admin')

    // PRD §7.7: Insert automated acknowledgement message from system
    // Only send auto-ack on the FIRST client message (avoid spamming on every message)
    const { count } = await supabase
      .from("messages")
      .select("id", { count: "exact", head: true })
      .eq("project_id", projectId)
      .neq("sender_id", SYSTEM_SENDER_ID) as any

    if (count === 1) {
      // This is the very first real message — send auto-ack
      await supabase.from("messages").insert({
        project_id: projectId,
        sender_id: SYSTEM_SENDER_ID,
        content: "✅ Message received. You'll hear back within 24 hours.",
        read: false,
      })
    }
  }

  revalidatePath(`/admin/messages/${projectId}`)
  revalidatePath(`/dashboard/messages`)
}

/**
 * Mark all messages in a project as read for a given recipient.
 * Called by the ChatWidget when the conversation is opened.
 * PRD §7.7: enables double-tick (read) receipt behaviour.
 */
export async function markMessagesRead(projectId: string) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  // Mark all messages NOT sent by me as read
  await supabase
    .from("messages")
    .update({ read: true })
    .eq("project_id", projectId)
    .neq("sender_id", user.id)
    .eq("read", false)

  revalidatePath(`/admin/messages/${projectId}`)
  revalidatePath(`/dashboard/messages`)
}
