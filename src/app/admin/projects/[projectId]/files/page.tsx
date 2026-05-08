import { createClient } from "@/lib/supabase/server"
import { FileUpload } from "@/components/portal/FileUpload"
import { FileActions } from "@/components/portal/FileActions"
import { FileIcon, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export default async function AdminProjectFilesPage({ params }: { params: { projectId: string } }) {
  const { projectId } = params
  const supabase = await createClient()

  // Fetch project to get client_id
  const { data: project } = await supabase
    .from("projects")
    .select("id, name, client_id")
    .eq("id", projectId)
    .single()

  if (!project) notFound()

  const clientId = project.client_id
  const path = `${clientId}/`

  // Fetch files in this client's folder
  const { data: files } = await supabase
    .storage
    .from("project-assets")
    .list(path, {
      limit: 100,
      sortBy: { column: 'created_at', order: 'desc' }
    })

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
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost">Project Files: {project.name}</h1>
          <p className="text-brand-muted">Deliver assets and view client uploads.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 rounded-2xl border border-border bg-card">
            <h2 className="text-lg font-semibold text-brand-ghost mb-4">Upload Deliverable</h2>
            <FileUpload bucket="project-assets" path={path} />
            <p className="mt-4 text-xs text-brand-muted italic">
              Note: Files uploaded here are immediately visible to the client in their portal.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-brand-ghost">Existing Files</h2>
          {files && files.length > 0 ? (
            <div className="space-y-3">
              {files.filter(f => f.name !== ".emptyFolderPlaceholder").map((file) => (
                <div key={file.id} className="flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:border-brand-sky/20 transition-colors">
                  <div className="flex items-center gap-4 overflow-hidden">
                    <div className="p-2 rounded-lg bg-brand-navy border border-border text-brand-sky shrink-0">
                      <FileIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-brand-ghost truncate">{file.name}</p>
                      <p className="text-xs text-brand-muted">
                        {((file.metadata?.size || 0) / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <FileActions bucket="project-assets" path={path} fileName={file.name} />
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center border border-dashed border-border rounded-xl bg-card/30 text-brand-muted text-sm">
              No files uploaded for this project yet.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
