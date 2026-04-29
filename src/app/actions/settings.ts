"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function updateProfileSettings(formData: FormData) {
  const fullName = formData.get("fullName") as string
  const companyName = formData.get("companyName") as string

  if (!fullName) {
    throw new Error("Full name is required")
  }

  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const { error } = await supabase
    .from("profiles")
    .update({ 
      full_name: fullName,
      company_name: companyName || null,
      updated_at: new Date().toISOString()
    })
    .eq("id", user.id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard/settings")
}
