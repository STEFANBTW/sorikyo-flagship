"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function updateProjectTimeline(projectId: string, timeline: any[]) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("projects")
    .update({ timeline_json: timeline })
    .eq("id", projectId)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath(`/admin/projects/${projectId}`)
  revalidatePath(`/dashboard`)
}

export async function updateProjectStatus(projectId: string, status: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("projects")
    .update({ status })
    .eq("id", projectId)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath(`/admin/projects/${projectId}`)
  revalidatePath(`/dashboard`)
}
