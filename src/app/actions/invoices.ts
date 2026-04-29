"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createInvoice(formData: FormData) {
  const projectId = formData.get("projectId") as string
  const amountStr = formData.get("amountDue") as string
  const currency = formData.get("currency") as string || "USD"
  const status = formData.get("status") as string || "draft"

  if (!projectId || !amountStr) {
    throw new Error("Missing required fields")
  }

  // Convert amount to cents
  const amountDue = Math.round(parseFloat(amountStr) * 100)

  const supabase = await createClient()

  // Fetch client_id from project
  const { data: project } = await supabase.from("projects").select("client_id").eq("id", projectId).single()
  
  if (!project || !project.client_id) {
    throw new Error("Invalid project or project has no assigned client")
  }

  const { error } = await supabase.from("invoices").insert({
    project_id: projectId,
    client_id: project.client_id,
    amount_due: amountDue,
    currency,
    status
  })

  if (error) {
    throw new Error(error.message)
  }

  // After successful creation, redirect to the invoices list
  revalidatePath("/admin/invoices")
  redirect("/admin/invoices")
}
