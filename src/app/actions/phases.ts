"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function createProjectPhase(formData: FormData) {
  const projectId = formData.get("projectId") as string
  const name = formData.get("name") as string
  const description = formData.get("description") as string
  const status = formData.get("status") as string || "pending"
  
  if (!projectId || !name) {
    throw new Error("Missing required fields")
  }

  const supabase = await createClient()

  // Verify admin access
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const { error } = await supabase.from("project_phases").insert({
    project_id: projectId,
    name,
    description,
    status
  })

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath(`/admin/projects/${projectId}`)
  revalidatePath("/dashboard")
}

export async function updatePhaseStatus(phaseId: string, projectId: string, newStatus: string) {
  const supabase = await createClient()
  
  const { error } = await supabase.from("project_phases").update({ status: newStatus }).eq("id", phaseId)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath(`/admin/projects/${projectId}`)
  revalidatePath("/dashboard")
}
