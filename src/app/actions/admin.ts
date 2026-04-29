"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function convertLeadToProject(formData: FormData) {
  const leadId = formData.get("leadId") as string
  const company = formData.get("company") as string
  
  if (!leadId) return

  const supabase = await createClient()
  
  const { error } = await supabase.from("projects").insert({
    lead_id: leadId,
    name: `${company} Project`,
    status: 'active'
  })

  if (error) {
    throw new Error(error.message)
  }

  // Optionally update lead status or delete it. We'll update status to 'converted'
  await supabase.from("leads").update({ status: 'converted' }).eq("id", leadId)

  revalidatePath("/admin/client-manager")
}

export async function toggleProjectStatus(projectId: string, newStatus: string) {
  const supabase = await createClient()
  await supabase.from("projects").update({ status: newStatus }).eq("id", projectId)
  revalidatePath("/admin/client-manager")
}
