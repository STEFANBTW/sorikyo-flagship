"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { sendInvoiceNotificationEmail } from "@/lib/emails"

export async function createInvoice(formData: FormData) {
  const projectId = formData.get("projectId") as string
  const amountStr = formData.get("amountDue") as string
  const currency = "NGN" // Enforce NGN as source of truth
  const status = formData.get("status") as string || "draft"
  const dueDate = formData.get("dueDate") as string
  const lineItemsStr = formData.get("lineItems") as string

  if (!projectId || !amountStr || !dueDate) {
    throw new Error("Missing required fields")
  }

  // Convert amount to cents
  const amountDue = Math.round(parseFloat(amountStr) * 100)
  
  let lineItems = []
  try {
    lineItems = JSON.parse(lineItemsStr)
  } catch (e) {
    console.error("Failed to parse line items", e)
  }

  const supabase = await createClient()

  // Fetch client_id and client details from project
  const { data: project } = await supabase
    .from("projects")
    .select("client_id, client:profiles!projects_client_id_fkey (full_name, email)")
    .eq("id", projectId)
    .single() as any
  
  if (!project || !project.client_id) {
    throw new Error("Invalid project or project has no assigned client")
  }

  // Generate an invoice number (e.g. INV-YYYYMMDD-XXXX)
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  const randomPart = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  const invoiceNumber = `INV-${dateStr}-${randomPart}`

  const { error } = await supabase.from("invoices").insert({
    project_id: projectId,
    client_id: project.client_id,
    amount_due: amountDue,
    currency,
    status,
    due_date: new Date(dueDate).toISOString(),
    line_items: lineItems,
    invoice_number: invoiceNumber
  })

  if (error) throw new Error(error.message)

  // Trigger Email Notification (only if not draft)
  if (status !== 'draft' && project.client?.email) {
    const amountFormatted = new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amountDue / 100)
    await sendInvoiceNotificationEmail(project.client.email, project.client.full_name, amountFormatted, `${process.env.NEXT_PUBLIC_APP_URL || process.env.NEXT_PUBLIC_SITE_URL}/dashboard/invoices`)
  }

  revalidatePath("/admin/invoices")
  redirect("/admin/invoices")
}

