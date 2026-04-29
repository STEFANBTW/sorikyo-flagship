"use client"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Download, Trash2, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

export function FileActions({ bucket, path, fileName }: { bucket: string, path: string, fileName: string }) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const supabase = createClient()
  const router = useRouter()
  
  const fullPath = `${path}${fileName}`

  const handleDownload = async () => {
    setIsDownloading(true)
    const { data, error } = await supabase.storage.from(bucket).download(fullPath)
    setIsDownloading(false)
    
    if (error) {
      alert("Download failed: " + error.message)
      return
    }

    // Create download link
    const url = URL.createObjectURL(data)
    const a = document.createElement("a")
    a.href = url
    a.download = fileName
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this file?")) return
    setIsDeleting(true)
    
    const { error } = await supabase.storage.from(bucket).remove([fullPath])
    setIsDeleting(false)

    if (error) {
      alert("Delete failed: " + error.message)
    } else {
      router.refresh()
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button 
        onClick={handleDownload}
        disabled={isDownloading || isDeleting}
        className="p-2 text-brand-muted hover:text-brand-teal transition-colors disabled:opacity-50"
        title="Download"
      >
        {isDownloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
      </button>
      <button 
        onClick={handleDelete}
        disabled={isDownloading || isDeleting}
        className="p-2 text-brand-muted hover:text-red-500 transition-colors disabled:opacity-50"
        title="Delete"
      >
        {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
      </button>
    </div>
  )
}
