"use client"
import { useState, useEffect, useRef } from "react"
import { createClient } from "@/lib/supabase/client"
import { Send, Loader2 } from "lucide-react"

export function ChatWidget({ projectId, userId, isAdmin = false }: { projectId: string, userId: string, isAdmin?: boolean }) {
  const [messages, setMessages] = useState<any[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [isSending, setIsSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  
  const supabase = createClient()

  useEffect(() => {
    const fetchMessages = async () => {
      const { data } = await supabase
        .from("messages")
        .select("*")
        .eq("project_id", projectId)
        .order("created_at", { ascending: true })
      
      if (data) setMessages(data)
      setIsLoading(false)
      scrollToBottom()
    }
    
    fetchMessages()

    const channel = supabase
      .channel(`chat_${projectId}`)
      .on("postgres_changes", {
        event: "INSERT",
        schema: "public",
        table: "messages",
        filter: `project_id=eq.${projectId}`
      }, (payload) => {
        setMessages((prev) => {
          // Prevent duplicate if we just sent it and local state already added it
          if (prev.find(m => m.id === payload.new.id)) return prev;
          return [...prev, payload.new]
        })
        scrollToBottom()
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [projectId, supabase])

  const scrollToBottom = () => {
    setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || isSending) return
    
    setIsSending(true)
    const content = newMessage.trim()
    setNewMessage("") // Optimistic clear

    const { error } = await supabase.from("messages").insert({
      project_id: projectId,
      sender_id: userId,
      content
    })
    
    if (error) {
      alert("Failed to send message: " + error.message)
      setNewMessage(content) // Restore
    }
    setIsSending(false)
  }

  return (
    <div className="flex flex-col h-[600px] border border-border rounded-xl bg-card overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border bg-brand-navy/50 flex items-center justify-between">
        <div className="font-medium text-brand-ghost">
          {isAdmin ? "Project Chat (Admin)" : "Agency Support"}
        </div>
        <div className="flex items-center gap-2 text-xs font-medium px-2 py-1 bg-green-500/10 text-green-500 rounded-full">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Online
        </div>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {isLoading ? (
          <div className="h-full flex items-center justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-brand-sky" />
          </div>
        ) : messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-brand-muted text-sm">
            <p>No messages yet.</p>
            <p>Send a message to start the conversation.</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isMe = msg.sender_id === userId
            return (
              <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${isMe ? 'bg-brand-blue text-white rounded-tr-sm' : 'bg-brand-navy border border-border text-brand-ghost rounded-tl-sm'}`}>
                  {msg.content}
                </div>
                <div className="text-[10px] text-brand-muted mt-1 mx-1">
                  {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            )
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-4 border-t border-border bg-brand-navy/30">
        <div className="relative flex items-center">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="w-full bg-card border border-border rounded-full pl-4 pr-12 py-3 text-sm text-brand-ghost focus:outline-none focus:border-brand-sky/50 transition-colors"
          />
          <button
            type="submit"
            disabled={!newMessage.trim() || isSending}
            className="absolute right-2 p-2 bg-brand-blue text-white rounded-full hover:bg-brand-sky transition-colors disabled:opacity-50 disabled:hover:bg-brand-blue"
          >
            {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </form>
    </div>
  )
}
