"use server"

import { createClient } from "@/lib/supabase/server"

export async function submitOnboarding(data: {
  name: string
  email: string
  company: string
  url: string
  project_type: string
  budget_range: string
  notes: string
}) {
  const supabase = await createClient()

  // 1. Write lead to Supabase using a service role or bypassing RLS if anonymous inserts aren't allowed
  // For standard Supabase server client, it uses the anon key by default.
  // We should insert into 'leads'. 
  const { error: dbError } = await supabase.from("leads").insert([{
    name: data.name,
    email: data.email,
    company: data.company,
    url: data.url,
    project_type: data.project_type,
    budget_range: data.budget_range,
    notes: data.notes
  }])

  if (dbError) {
    console.error("Supabase insert error:", dbError)
    throw new Error(`Database Error: ${dbError.message} (Code: ${dbError.code})`)
  }

  // Note: Email trigger logic will be handled elsewhere or we can add it here if needed.
  return { success: true }
}
