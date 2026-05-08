"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function convertLeadToProject(formData: FormData) {
  const leadId = formData.get("leadId") as string
  
  if (!leadId) return

  const supabase = await createClient()

  // 1. Fetch lead details
  const { data: lead, error: fetchError } = await supabase
    .from("leads")
    .select("*")
    .eq("id", leadId)
    .single()

  if (fetchError || !lead) {
    throw new Error("Lead not found")
  }

  // 2. Try to find an existing profile with this email
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("email", lead.email)
    .single()

  // 3. Create the project
  const { error: projectError } = await supabase.from("projects").insert({
    lead_id: leadId,
    client_id: profile?.id || null, // Link if profile exists
    name: lead.company ? `${lead.company} Project` : `${lead.name}'s Project`,
    status: 'active'
  })

  if (projectError) {
    throw new Error(projectError.message)
  }

  // 4. Update lead status to 'converted'
  await supabase.from("leads").update({ status: 'converted' }).eq("id", leadId)

  // 5. Revalidate and redirect
  revalidatePath("/admin/enquiries")
  revalidatePath("/admin/client-manager")
  revalidatePath("/admin")
  
  redirect("/admin/client-manager")
}

export async function toggleProjectStatus(projectId: string, newStatus: string) {
  const supabase = await createClient()
  await supabase.from("projects").update({ status: newStatus }).eq("id", projectId)
  revalidatePath("/admin/client-manager")
}

export async function updateLeadStatus(formData: FormData) {
  const leadId = formData.get("leadId") as string
  const status = formData.get("status") as string

  if (!leadId || !status) return

  const supabase = await createClient()
  const { error } = await supabase
    .from("leads")
    .update({ status })
    .eq("id", leadId)

  if (error) throw new Error(error.message)

  revalidatePath("/admin/enquiries")
}

