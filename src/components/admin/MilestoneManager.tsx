"use client"

import { useState, useTransition, ReactNode } from "react"
import { Plus, Trash2, GripVertical, CheckCircle2, Clock, PlayCircle, Circle } from "lucide-react"
import { createMilestone, updateMilestone, deleteMilestone } from "@/app/actions/milestones"

interface Milestone {
  id: string
  title: string
  description: string
  status: "todo" | "in_progress" | "review" | "done"
  order_index: number
}

const STATUS_ICONS: Record<string, ReactNode> = {
  done: <CheckCircle2 className="w-4 h-4 text-green-500" />,
  review: <PlayCircle className="w-4 h-4 text-amber-500 animate-pulse" />,
  in_progress: <Clock className="w-4 h-4 text-brand-sky" />,
  todo: <Circle className="w-4 h-4 text-brand-muted" />,
}

export function MilestoneManager({
  projectId,
  initialMilestones,
}: {
  projectId: string
  initialMilestones: Milestone[]
}) {
  const [milestones, setMilestones] = useState<Milestone[]>(
    [...initialMilestones].sort((a, b) => a.order_index - b.order_index)
  )
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newTitle, setNewTitle] = useState("")
  const [newDesc, setNewDesc] = useState("")
  const [isPending, startTransition] = useTransition()

  const handleAdd = () => {
    if (!newTitle.trim()) return
    const formData = new FormData()
    formData.set("projectId", projectId)
    formData.set("title", newTitle.trim())
    formData.set("description", newDesc.trim())
    formData.set("status", "todo")
    formData.set("orderIndex", String(milestones.length))

    startTransition(async () => {
      await createMilestone(formData)
      setNewTitle("")
      setNewDesc("")
      setShowAddForm(false)
    })
  }

  const handleStatusChange = (milestone: Milestone, newStatus: string) => {
    const formData = new FormData()
    formData.set("id", milestone.id)
    formData.set("status", newStatus)

    // Optimistic update
    setMilestones((prev) =>
      prev.map((m) => (m.id === milestone.id ? { ...m, status: newStatus as any } : m))
    )

    startTransition(async () => {
      await updateMilestone(formData)
    })
  }

  const handleDelete = (id: string) => {
    const formData = new FormData()
    formData.set("id", id)

    // Optimistic update
    setMilestones((prev) => prev.filter((m) => m.id !== id))

    startTransition(async () => {
      await deleteMilestone(formData)
    })
  }

  const handleTitleUpdate = (milestone: Milestone, title: string) => {
    if (!title.trim() || title === milestone.title) {
      setEditingId(null)
      return
    }
    const formData = new FormData()
    formData.set("id", milestone.id)
    formData.set("title", title.trim())

    setMilestones((prev) =>
      prev.map((m) => (m.id === milestone.id ? { ...m, title: title.trim() } : m))
    )
    setEditingId(null)

    startTransition(async () => {
      await updateMilestone(formData)
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-brand-ghost">Project Milestones</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          disabled={isPending}
          className="flex items-center gap-2 px-4 py-2 bg-brand-navy border border-border text-brand-ghost text-sm rounded-lg hover:border-brand-sky/50 transition-colors disabled:opacity-50"
        >
          <Plus className="w-4 h-4" /> Add Milestone
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <div className="p-4 rounded-xl border border-brand-sky/30 bg-brand-navy/30 space-y-3">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Milestone title..."
            className="w-full bg-brand-navy/50 border border-border rounded-lg px-3 py-2 text-brand-ghost text-sm focus:outline-none focus:border-brand-sky"
          />
          <textarea
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="Description (optional)..."
            rows={2}
            className="w-full bg-brand-navy/50 border border-border rounded-lg px-3 py-2 text-brand-ghost text-sm focus:outline-none focus:border-brand-sky resize-none"
          />
          <div className="flex gap-2 justify-end">
            <button
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 text-sm text-brand-muted hover:text-brand-ghost transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAdd}
              disabled={!newTitle.trim() || isPending}
              className="px-4 py-2 bg-brand-blue text-white text-sm rounded-lg hover:bg-brand-blue/90 transition-colors disabled:opacity-50"
            >
              {isPending ? "Adding..." : "Add"}
            </button>
          </div>
        </div>
      )}

      {/* Milestones List */}
      <div className="space-y-3">
        {milestones.length === 0 ? (
          <div className="p-8 text-center border border-dashed border-border rounded-xl text-brand-muted text-sm">
            No milestones yet. Add one above to get started.
          </div>
        ) : (
          milestones.map((m) => (
            <div
              key={m.id}
              className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card/50 group hover:border-brand-sky/20 transition-colors"
            >
              <div className="pt-0.5 text-brand-muted cursor-grab shrink-0">
                <GripVertical className="w-4 h-4" />
              </div>

              <div className="shrink-0 pt-0.5">
                {STATUS_ICONS[m.status] || STATUS_ICONS.todo}
              </div>

              <div className="flex-1 min-w-0">
                {editingId === m.id ? (
                  <input
                    autoFocus
                    defaultValue={m.title}
                    onBlur={(e) => handleTitleUpdate(m, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleTitleUpdate(m, (e.target as HTMLInputElement).value)
                      if (e.key === "Escape") setEditingId(null)
                    }}
                    className="w-full bg-brand-navy/50 border border-brand-sky rounded-lg px-2 py-1 text-brand-ghost text-sm focus:outline-none"
                  />
                ) : (
                  <p
                    className="text-sm font-medium text-brand-ghost cursor-pointer hover:text-white transition-colors"
                    onDoubleClick={() => setEditingId(m.id)}
                  >
                    {m.title}
                  </p>
                )}
                {m.description && (
                  <p className="text-xs text-brand-muted mt-0.5 line-clamp-2">{m.description}</p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={m.status}
                  onChange={(e) => handleStatusChange(m, e.target.value)}
                  className="text-xs bg-brand-navy border border-border rounded-lg px-2 py-1 text-brand-ghost focus:outline-none focus:border-brand-sky"
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="review">Review</option>
                  <option value="done">Done</option>
                </select>

                <button
                  onClick={() => handleDelete(m.id)}
                  className="p-1.5 text-red-500/40 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                  aria-label="Delete milestone"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {isPending && (
        <p className="text-xs text-brand-muted text-center animate-pulse">Saving changes...</p>
      )}
    </div>
  )
}
