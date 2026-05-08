import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { FileIcon, Folder } from "lucide-react"
import { FileUpload } from "@/components/portal/FileUpload"
import { FileActions } from "@/components/portal/FileActions"

export default async function AssetsPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  // Query files from database to get category metadata
  const { data: dbFiles } = await supabase
    .from("files")
    .select("*")
    .eq("uploaded_by", user.id)
    .order("created_at", { ascending: false })

  const deliverables = dbFiles?.filter(f => f.category === 'deliverable') || []
  const generalFiles = dbFiles?.filter(f => f.category !== 'deliverable') || []

  return (
    <div className="space-y-12 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost mb-2">Assets & Deliverables</h1>
          <p className="text-brand-muted">Securely exchange branding, copy, and project deliverables.</p>
        </div>
      </div>

      {/* Deliverables Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Folder className="w-5 h-5 text-brand-sky" />
          <h2 className="text-xl font-semibold text-brand-ghost">Project Deliverables</h2>
        </div>
        {deliverables.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {deliverables.map((file) => (
              <div key={file.id} className="flex items-center justify-between p-4 rounded-xl border border-brand-sky/20 bg-brand-sky/5 hover:border-brand-sky/40 transition-colors">
                <div className="flex items-center gap-4 overflow-hidden">
                  <div className="p-3 rounded-lg bg-brand-navy border border-brand-sky/30 text-brand-sky shrink-0">
                    <FileIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-brand-ghost truncate">{file.file_name}</p>
                    <p className="text-xs text-brand-sky/70 uppercase tracking-tighter font-bold">Final Deliverable</p>
                  </div>
                </div>
                <FileActions bucket="project-assets" path={file.storage_path.split('/').slice(0,-1).join('/') + '/'} fileName={file.file_name} />
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center border border-dashed border-border rounded-xl bg-card/30 text-brand-muted text-sm">
            No official deliverables posted yet.
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2">
            <FileIcon className="w-5 h-5 text-brand-muted" />
            <h2 className="text-xl font-semibold text-brand-ghost">General Assets</h2>
          </div>
          {generalFiles.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {generalFiles.map((file) => (
                <div key={file.id} className="flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:border-brand-blue/30 transition-colors">
                  <div className="flex items-center gap-4 overflow-hidden">
                    <div className="p-3 rounded-lg bg-brand-navy border border-border text-brand-muted shrink-0">
                      <FileIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-brand-ghost truncate">{file.file_name}</p>
                      <p className="text-xs text-brand-muted">{(file.file_size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <FileActions bucket="project-assets" path={file.storage_path.split('/').slice(0,-1).join('/') + '/'} fileName={file.file_name} />
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center border border-dashed border-border rounded-xl bg-card/30 text-brand-muted text-sm">
              No general assets uploaded.
            </div>
          )}
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-brand-ghost">Upload</h2>
          <FileUpload bucket="project-assets" path={`${user.id}/`} />
          <p className="text-xs text-brand-muted leading-relaxed">
            Upload branding assets, copy documents, or references. Admins will categorize important files as deliverables.
          </p>
        </div>
      </div>
    </div>
  )
}
