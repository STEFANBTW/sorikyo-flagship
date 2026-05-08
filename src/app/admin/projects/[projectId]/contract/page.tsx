import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, FilePlus, ExternalLink, CheckCircle } from "lucide-react"

export default async function AdminContractPage({ params }: { params: { projectId: string } }) {
  const { projectId } = params
  const supabase = await createClient()

  const { data: project } = await supabase
    .from("projects")
    .select("*, client:profiles!projects_client_id_fkey(full_name, email)")
    .eq("id", projectId)
    .single()

  if (!project) notFound()

  const { data: contracts } = await supabase
    .from("contracts")
    .select("*")
    .eq("project_id", projectId)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-4">
        <Link 
          href={`/admin/projects/${projectId}`} 
          className="p-2 rounded-full hover:bg-white/5 text-brand-muted hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">Contract Management</h1>
          <p className="text-brand-muted">{project.name} • {project.client?.full_name}</p>
        </div>
      </div>

      <div className="flex justify-end">
        {/* Realistically, this would open a modal to create a contract, 
            but for v1 we just have a button placeholder or we can wire it later */}
        <button className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-white rounded-lg text-sm font-medium hover:bg-brand-blue/90 transition-colors">
          <FilePlus className="w-4 h-4" />
          Create Contract
        </button>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        {contracts && contracts.length > 0 ? (
          <table className="w-full text-sm text-left text-brand-muted">
            <thead className="text-xs uppercase bg-brand-navy border-b border-border text-brand-ghost">
              <tr>
                <th className="px-6 py-4 font-medium">Title</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Created</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {contracts.map((contract) => (
                <tr key={contract.id} className="border-b border-border hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium text-brand-ghost">{contract.title}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium uppercase tracking-wider ${
                      contract.status === 'signed' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                      contract.status === 'sent' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                      'bg-zinc-800 text-zinc-400 border border-zinc-700'
                    }`}>
                      {contract.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">{new Date(contract.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-brand-sky hover:text-white transition-colors flex items-center justify-end w-full gap-1">
                      View <ExternalLink className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-12 text-center">
            <div className="text-brand-muted text-lg mb-2">No contracts created</div>
            <p className="text-sm text-brand-ghost/60">Generate the first contract to send to the client.</p>
          </div>
        )}
      </div>
    </div>
  )
}
