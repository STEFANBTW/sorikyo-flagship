"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function createMilestone(formData: FormData) {
  const projectId = formData.get("projectId") as string
  const title = formData.get("title") as string
  const description = formData.get("description") as string
  const status = (formData.get("status") as string) || "todo"
  const orderIndex = parseInt(formData.get("orderIndex") as string) || 0

  if (!projectId || !title) throw new Error("Missing required fields")

  const supabase = await createClient()
  const { error } = await supabase.from("milestones").insert({
    project_id: projectId,
    title,
    description,
    status,
    order_index: orderIndex,
  })

  if (error) throw new Error(error.message)

  revalidatePath(`/admin/projects/${projectId}`)
  revalidatePath(`/dashboard`)
}

export async function updateMilestone(formData: FormData) {
  const id = formData.get("id") as string
  const title = formData.get("title") as string
  const description = formData.get("description") as string
  const status = formData.get("status") as string

  if (!id) throw new Error("Missing milestone id")

  const supabase = await createClient()
  const { data: milestone, error: fetchError } = await supabase
    .from("milestones")
    .select("project_id")
    .eq("id", id)
    .single()

  if (fetchError || !milestone) throw new Error("Milestone not found")

  const updates: Record<string, string> = {}
  if (title) updates.title = title
  if (description !== null && description !== undefined) updates.description = description
  if (status) updates.status = status

  const { error } = await supabase.from("milestones").update(updates).eq("id", id)
  if (error) throw new Error(error.message)

  revalidatePath(`/admin/projects/${milestone.project_id}`)
  revalidatePath(`/dashboard`)
}

export async function deleteMilestone(formData: FormData) {
  const id = formData.get("id") as string
  if (!id) throw new Error("Missing milestone id")

  const supabase = await createClient()
  const { data: milestone, error: fetchError } = await supabase
    .from("milestones")
    .select("project_id")
    .eq("id", id)
    .single()

  if (fetchError || !milestone) throw new Error("Milestone not found")

  const { error } = await supabase.from("milestones").delete().eq("id", id)
  if (error) throw new Error(error.message)

  revalidatePath(`/admin/projects/${milestone.project_id}`)
  revalidatePath(`/dashboard`)
}

export async function reorderMilestones(
  projectId: string,
  orderedIds: string[]
) {
  const supabase = await createClient()

  const updates = orderedIds.map((id, index) =>
    supabase.from("milestones").update({ order_index: index }).eq("id", id)
  )

  await Promise.all(updates)

  revalidatePath(`/admin/projects/${projectId}`)
}
