"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { sendDesignSubmissionEmail } from "@/lib/emails"

export async function createDesignSubmission(formData: FormData) {
  const projectId = formData.get("projectId") as string
  const title = formData.get("title") as string
  const description = formData.get("description") as string
  const figmaUrl = formData.get("figmaUrl") as string
  
  if (!projectId || !title || !figmaUrl) {
    throw new Error("Missing required fields")
  }

  const supabase = await createClient()

  // Verify admin access
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const { error } = await supabase.from("design_submissions").insert({
    project_id: projectId,
    title,
    description,
    figma_url: figmaUrl,
    status: 'pending_review'
  })

  if (error) throw new Error(error.message)

  // Trigger Email Notification
  const { data: project } = await supabase
    .from("projects")
    .select("client:profiles!projects_client_id_fkey (full_name, email)")
    .eq("id", projectId)
    .single() as any

  if (project?.client?.email) {
    await sendDesignSubmissionEmail(project.client.email, project.client.full_name, title)
  }

  revalidatePath("/admin/design-submissions")
}


export async function updateDesignStatus(submissionId: string, status: string, feedback?: string) {
  const supabase = await createClient()
  
  const updateData: any = { status, updated_at: new Date().toISOString() }
  if (feedback !== undefined) {
    updateData.feedback = feedback
  }

  const { error } = await supabase.from("design_submissions").update(updateData).eq("id", submissionId)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/admin/design-submissions")
  revalidatePath("/dashboard")
}
