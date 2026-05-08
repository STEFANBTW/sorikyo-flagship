"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function fetchClientContracts(clientId: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("contracts")
    .select("*, projects(name)")
    .eq("client_id", clientId)
    .order("created_at", { ascending: false })

  if (error) {
    throw new Error(error.message)
  }

  return data
}

export async function fetchProjectContracts(projectId: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("contracts")
    .select("*")
    .eq("project_id", projectId)
    .order("created_at", { ascending: false })

  if (error) {
    throw new Error(error.message)
  }

  return data
}

export async function createContract(data: {
  project_id: string
  client_id: string
  title: string
  content: string
}) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("contracts")
    .insert([data])

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath(`/admin/projects/${data.project_id}`)
  revalidatePath(`/dashboard/contract`)
}

export async function updateContractStatus(contractId: string, status: string, projectId: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("contracts")
    .update({ status })
    .eq("id", contractId)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath(`/admin/projects/${projectId}`)
  revalidatePath(`/dashboard/contract`)
}

export async function signContract(contractId: string, signatureData: any, projectId: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from("contracts")
    .update({ 
      status: "signed", 
      signature_data: signatureData,
      signed_at: new Date().toISOString()
    })
    .eq("id", contractId)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath(`/dashboard/contract`)
  revalidatePath(`/admin/projects/${projectId}`)
}
