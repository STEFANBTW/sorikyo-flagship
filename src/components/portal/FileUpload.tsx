"use client"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { UploadCloud, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

export function FileUpload({ bucket = "project-assets", path = "" }: { bucket?: string, path?: string }) {
  const [isUploading, setIsUploading] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return
    const file = e.target.files[0]
    setIsUploading(true)

    const filePath = `${path}${file.name}`
    
    const { error } = await supabase.storage.from(bucket).upload(filePath, file, {
      upsert: true
    })

    setIsUploading(false)
    if (!error) {
      router.refresh()
    } else {
      alert("Upload failed: " + error.message)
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
