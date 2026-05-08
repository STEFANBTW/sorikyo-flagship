"use server"

import { createClient } from "@/lib/supabase/server"
import { sendAdminNotificationEmail } from "@/lib/emails"
import { checkRateLimit } from "@/lib/ratelimit"
import { headers } from "next/headers"

export async function submitOnboarding(data: {
  name: string
  email: string
  company: string
  url: string
  project_type: string
  budget_range: string
  notes: string
}) {
  const origin = (await headers()).get("origin")
  const allowedOrigin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  if (origin && !origin.includes(allowedOrigin.replace(/^https?:\/\//, ''))) {
    throw new Error("Unauthorized origin")
  }
  
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") || headersList.get("x-real-ip") || "unknown";
  
  // 5 requests per 10 minutes per IP
  const rateLimit = checkRateLimit(ip, 5, 10 * 60 * 1000);
  if (!rateLimit.success) {
    throw new Error("Too many submissions. Please wait 10 minutes before trying again.");
  }

  const supabase = await createClient()

  // 1. Write lead to Supabase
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

  // 2. Trigger Admin Notification
  await sendAdminNotificationEmail(data.name, data.email, data.project_type)

  return { success: true }
}

