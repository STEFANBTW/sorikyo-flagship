"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
// import { sendEmail } from "@/lib/emails"

export async function sendMessage(formData: FormData) {
  const projectId = formData.get("projectId") as string
  const content = formData.get("content") as string
  const isAdmin = formData.get("isAdmin") === "true"

  if (!projectId || !content) {
    throw new Error("Missing required fields")
  }

  const supabase = await createClient()

  // Get sender_id (the currently logged in user)
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Unauthorized")
  }

  const { error } = await supabase.from("messages").insert({
    project_id: projectId,
    sender_id: user.id,
    content: content
  })

  if (error) {
    throw new Error(error.message)
  }

  // TODO: Send email notification using Resend
  // if (isAdmin) {
  //   // get client email
  //   // sendEmail(...)
  // } else {
  //   // get admin email
  //   // sendEmail(...)
  // }

  revalidatePath(`/admin/messages/${projectId}`)
  revalidatePath(`/dashboard/messages`)
}
