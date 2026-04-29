import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { FileIcon, Folder } from "lucide-react"
import { FileUpload } from "@/components/portal/FileUpload"
import { FileActions } from "@/components/portal/FileActions"

export default async function AssetsPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  // The bucket should be "project-assets" and the path should be the user's ID
  const { data: files } = await supabase
    .storage
    .from("project-assets")
    .list(user.id + "/", {
      limit: 100,
      sortBy: { column: 'created_at', order: 'desc' }
    })

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-ghost mb-2">Assets & Files</h1>
          <p className="text-brand-muted">Securely exchange branding, copy, and deliverables.</p>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-brand-ghost mb-4">Upload New File</h2>
        <FileUpload bucket="project-assets" path={`${user.id}/`} />
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-brand-ghost mb-4">Your Files</h2>
        {files && files.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {files.filter(f => f.name !== ".emptyFolderPlaceholder").map((file) => (
              <div key={file.id} className="flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:border-brand-blue/30 transition-colors">
                <div className="flex items-center gap-4 overflow-hidden">
                  <div className="p-3 rounded-lg bg-brand-navy border border-brand-blue/30 text-brand-sky shrink-0">
                    <FileIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-brand-ghost truncate">{file.name}</p>
                    <p className="text-xs text-brand-muted">{(file.metadata.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
                <FileActions bucket="project-assets" path={`${user.id}/`} fileName={file.name} />
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center border border-dashed border-border rounded-xl bg-card/30 text-brand-muted">
            No files uploaded yet.
          </div>
        )}
      </div>
    </div>
  )
}
