import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { FileSignature, Download, CheckCircle, Clock } from "lucide-react"

export default async function ContractPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  // Fetch contracts for this user
  const { data: contracts } = await supabase
    .from("contracts")
    .select("*, projects(name)")
    .eq("client_id", user.id)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Contracts & Agreements</h1>
        <p className="text-zinc-400">Review and sign your project contracts securely.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Contract Summary */}
        <div className="md:col-span-1 space-y-6">
          <div className="p-6 rounded-2xl border border-white/10 bg-zinc-950">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <FileSignature className="w-5 h-5 text-brand-blue" />
              Digital Signatures
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed mb-4">
              All contracts are legally binding. When you sign a contract digitally, we record your IP address and timestamp as proof of agreement.
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              If you have any questions before signing, please reach out via the Messages tab.
            </p>
          </div>
        </div>

        {/* Contract List */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold text-white mb-4">Your Documents</h2>
          
          {contracts && contracts.length > 0 ? (
            <div className="space-y-4">
              {contracts.map((contract) => (
                <div key={contract.id} className="p-6 rounded-2xl border border-white/10 bg-zinc-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-medium text-white">{contract.title}</h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium uppercase tracking-wider ${
                        contract.status === 'signed' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                        contract.status === 'sent' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                        'bg-zinc-800 text-zinc-400 border border-zinc-700'
                      }`}>
                        {contract.status}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-400">Project: {contract.projects?.name}</p>
                    {contract.status === 'signed' && (
                      <p className="text-xs text-zinc-500 flex items-center gap-1 mt-2">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        Signed on {new Date(contract.signed_at).toLocaleDateString()}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    {contract.status === 'sent' && (
                      <button className="px-4 py-2 bg-brand-blue text-white rounded-lg text-sm font-medium hover:bg-brand-blue/90 transition-colors">
                        Review & Sign
                      </button>
                    )}
                    {contract.pdf_url && (
                      <a href={contract.pdf_url} target="_blank" rel="noopener noreferrer" className="p-2 text-zinc-400 hover:text-white bg-white/5 rounded-lg transition-colors" title="Download PDF">
                        <Download className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center border border-dashed border-white/10 rounded-2xl bg-zinc-950/50">
              <div className="text-zinc-500 text-lg mb-4">No contracts yet.</div>
              <p className="text-sm text-zinc-600">Your project agreements will appear here once initiated.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
