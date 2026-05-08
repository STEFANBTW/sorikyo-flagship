"use client"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { UploadCloud, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

export function FileUpload({ 
  bucket = "project-assets", 
  path = "", 
  projectId,
  category = "general"
}: { 
  bucket?: string, 
  path?: string,
  projectId?: string,
  category?: string
}) {
  const [isUploading, setIsUploading] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return
    const file = e.target.files[0]

    // File validation
    const allowedTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/svg+xml', 'application/zip']
    if (!allowedTypes.includes(file.type)) {
      alert("We only accept PDF, PNG, JPG, SVG, and ZIP files.")
      e.target.value = ""
      return
    }
    
    if (file.size > 50 * 1024 * 1024) {
      alert("File exceeds the 50MB limit.")
      e.target.value = ""
      return
    }
    setIsUploading(true)

    const filePath = `${path}${file.name}`
    
    // 1. Upload to Storage
    const { error: storageError } = await supabase.storage.from(bucket).upload(filePath, file, {
      upsert: true
    })

    if (storageError) {
      setIsUploading(false)
      alert("Storage upload failed: " + storageError.message)
      return
    }

    // 2. Insert into Files Table (Metadata)
    const { data: { user } } = await supabase.auth.getUser()
    
    const { error: dbError } = await supabase
      .from("files")
      .insert({
        project_id: projectId,
        uploaded_by: user?.id,
        file_name: file.name,
        file_size: file.size,
        file_type: file.type,
        storage_path: filePath,
        category: category
      })

    setIsUploading(false)
    if (!dbError) {
      router.refresh()
    } else {
      console.error("Database insert failed", dbError)
      // We don't alert here because the file is already in storage, but we might want to
    }
  }

  return (
    <div className="relative p-12 text-center border border-dashed border-border rounded-2xl bg-card/50 hover:bg-card hover:border-brand-blue/50 transition-all group">
      <input 
        type="file" 
        onChange={handleUpload}
        disabled={isUploading}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
      />
      {isUploading ? (
        <Loader2 className="w-8 h-8 text-brand-sky mx-auto mb-3 animate-spin" />
      ) : (
        <UploadCloud className="w-8 h-8 text-brand-muted group-hover:text-brand-sky transition-colors mx-auto mb-3" />
      )}
      <div className="text-brand-ghost text-sm mb-1">
        {isUploading ? "Uploading..." : "Drag and drop files here to upload"}
      </div>
      <p className="text-xs text-brand-muted">Supports PDF, PNG, JPG, ZIP up to 50MB</p>
    </div>
  )
}
