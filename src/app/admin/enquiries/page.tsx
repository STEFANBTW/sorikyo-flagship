import { createClient } from "@/lib/supabase/server"
import { ExternalLink, Mail, Building, Globe, Archive, UserPlus } from "lucide-react"
import { updateLeadStatus, convertLeadToProject } from "@/app/actions/admin"

export const metadata = {
  title: "Enquiries",
}

export default async function EnquiriesPage() {
  const supabase = await createClient()

  const { data: leads } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Enquiries</h1>
        <p className="text-zinc-400">
          Manage onboarding submissions and convert leads to projects.
          {leads && <span className="ml-2 text-zinc-500 text-sm">({leads.length} total)</span>}
        </p>
      </div>

      <div className="bg-zinc-950 border border-white/10 rounded-2xl overflow-hidden">
        {leads && leads.length > 0 ? (
          <table className="w-full text-sm text-left text-zinc-400">
            <thead className="text-xs uppercase bg-black/50 border-b border-white/10 text-zinc-500">
              <tr>
                <th className="px-6 py-4 font-medium">Contact</th>
                <th className="px-6 py-4 font-medium">Project</th>
                <th className="px-6 py-4 font-medium">Budget</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{lead.name}</div>
                    <div className="text-xs text-zinc-500 flex items-center gap-2 mt-1">
                      <a href={`mailto:${lead.email}`} className="hover:text-brand-sky flex items-center gap-1">
                        <Mail className="w-3 h-3"/> {lead.email}
                      </a>
                      {lead.company && (
                        <span className="flex items-center gap-1">
                          <Building className="w-3 h-3"/> {lead.company}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-white capitalize">{lead.project_type?.replace(/_/g, " ")}</div>
                    {lead.url && (
                      <a
                        href={lead.url.startsWith("http") ? lead.url : `https://${lead.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-brand-sky hover:text-brand-blue flex items-center gap-1 mt-1"
                      >
                        <Globe className="w-3 h-3" /> Website
                      </a>
                    )}
                  </td>
                  <td className="px-6 py-4">{lead.budget_range}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium uppercase tracking-wider ${
                      lead.status === "converted"  ? "bg-green-500/10 text-green-500 border border-green-500/20" :
                      lead.status === "contacted"  ? "bg-orange-500/10 text-orange-400 border border-orange-500/20" :
                      lead.status === "archived"   ? "bg-zinc-800 text-zinc-500 border border-zinc-700" :
                                                    "bg-blue-500/10 text-brand-sky border border-blue-500/20"
                    }`}>
                      {lead.status || "new"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {lead.status !== "converted" && lead.status !== "archived" && (
                        <>
                          {/* Mark Contacted */}
                          <form action={updateLeadStatus}>
                            <input type="hidden" name="leadId" value={lead.id} />
                            <input type="hidden" name="status" value="contacted" />
                            <button
                              type="submit"
                              className="p-2 text-zinc-400 hover:text-white bg-white/5 rounded-lg transition-colors"
                              title="Mark Contacted"
                            >
                              <Mail className="w-4 h-4" />
                            </button>
                          </form>

                          {/* Convert to Project */}
                          <form action={convertLeadToProject}>
                            <input type="hidden" name="leadId" value={lead.id} />
                            <input type="hidden" name="company" value={lead.company || lead.name} />
                            <button
                              type="submit"
                              className="px-3 py-1.5 bg-brand-blue text-white rounded-lg text-xs font-medium hover:bg-brand-sky transition-colors flex items-center gap-1"
                              title="Convert to Project"
                            >
                              <UserPlus className="w-3 h-3" />
                              Convert
                            </button>
                          </form>
                        </>
                      )}

                      {/* Archive */}
                      {lead.status !== "archived" && (
                        <form action={updateLeadStatus}>
                          <input type="hidden" name="leadId" value={lead.id} />
                          <input type="hidden" name="status" value="archived" />
                          <button
                            type="submit"
                            className="p-2 text-zinc-500 hover:text-red-400 bg-white/5 rounded-lg transition-colors"
                            title="Archive"
                          >
                            <Archive className="w-4 h-4" />
                          </button>
                        </form>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-12 text-center">
            <div className="text-zinc-500 text-lg mb-2">No enquiries yet</div>
            <p className="text-sm text-zinc-600">Share your onboarding link to start receiving leads.</p>
          </div>
        )}
      </div>
    </div>
  )
}
