"use client"

import { useState, useEffect } from "react"
import { DragDropContext, Droppable, Draggable, DropResult, DroppableProvided, DroppableStateSnapshot, DraggableProvided, DraggableStateSnapshot } from "@hello-pangea/dnd"
import { updateProjectStatus } from "@/app/actions/projects"
import Link from "next/link"
import { ArrowRight, Clock, FolderKanban } from "lucide-react"

// Define the columns based on the PRD
const COLUMNS = [
  { id: "enquiry", title: "Enquiry" },
  { id: "in_progress", title: "In Progress" },
  { id: "review", title: "Review" },
  { id: "completed", title: "Complete" },
  { id: "on_hold", title: "On Hold" }
]

type Project = {
  id: string
  name: string
  status: string
  project_phases?: { id: string }[]
  client?: { full_name: string }
}

export default function KanbanBoard({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState<Project[]>([])
  
  // Set projects on mount or when props change to avoid hydration mismatch
  useEffect(() => {
    // Map existing active/paused statuses to the new kanban statuses if needed
    const mappedProjects = initialProjects.map(p => {
      let status = p.status
      if (status === 'active') status = 'in_progress'
      if (status === 'paused') status = 'on_hold'
      return { ...p, status }
    })
    setProjects(mappedProjects)
  }, [initialProjects])

  const onDragEnd = async (result: DropResult) => {
    const { source, destination, draggableId } = result

    // Dropped outside the list
    if (!destination) return

    // Dropped in the same place
    if (source.droppableId === destination.droppableId && source.index === destination.index) return

    // Optimistically update the UI
    const project = projects.find(p => p.id === draggableId)
    if (!project) return

    const newStatus = destination.droppableId
    
    // Update local state
    setProjects(prev => prev.map(p => 
      p.id === draggableId ? { ...p, status: newStatus } : p
    ))

    // Update the backend
    try {
      await updateProjectStatus(draggableId, newStatus)
    } catch (error) {
      console.error("Failed to update status", error)
      // Revert on failure
      setProjects(prev => prev.map(p => 
        p.id === draggableId ? { ...p, status: source.droppableId } : p
      ))
    }
  }

  // Group projects by column
  const projectsByColumn = COLUMNS.reduce((acc, col) => {
    acc[col.id] = projects.filter(p => p.status === col.id)
    return acc
  }, {} as Record<string, Project[]>)

  // Hydration check
  const [isMounted, setIsMounted] = useState(false)
  useEffect(() => setIsMounted(true), [])
  if (!isMounted) return null

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-6 overflow-x-auto pb-6 w-full h-[calc(100vh-250px)]">
        {COLUMNS.map((column) => (
          <div key={column.id} className="flex-shrink-0 w-80 bg-brand-ghost/5 rounded-2xl p-4 border border-border flex flex-col">
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="font-semibold text-brand-ghost">{column.title}</h3>
              <span className="text-xs font-medium bg-brand-ghost/10 text-brand-muted px-2 py-0.5 rounded-full">
                {projectsByColumn[column.id]?.length || 0}
              </span>
            </div>
            
            <Droppable droppableId={column.id}>
              {(provided: DroppableProvided, snapshot: DroppableStateSnapshot) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className={`flex-1 flex flex-col gap-3 min-h-[150px] transition-colors rounded-xl p-1 ${
                    snapshot.isDraggingOver ? "bg-brand-sky/5" : ""
                  }`}
                >
                  {projectsByColumn[column.id]?.map((project, index) => (
                    <Draggable key={project.id} draggableId={project.id} index={index}>
                      {(provided: DraggableProvided, snapshot: DraggableStateSnapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`bg-card border p-4 rounded-xl shadow-sm group hover:border-brand-sky/50 transition-colors ${
                            snapshot.isDragging ? "border-brand-sky shadow-md rotate-2" : "border-border"
                          }`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium text-brand-ghost flex items-center gap-2">
                              <FolderKanban className="w-4 h-4 text-brand-sky" />
                              <Link href={`/admin/projects/${project.id}`} className="hover:underline">
                                {project.name}
                              </Link>
                            </h4>
                          </div>
                          
                          {project.client?.full_name && (
                            <div className="text-xs text-brand-muted mb-3">
                              Client: {project.client.full_name}
                            </div>
                          )}
                          
                          <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center gap-1.5 text-xs text-brand-muted">
                              <Clock className="w-3.5 h-3.5" />
                              {project.project_phases?.length || 0} Milestones
                            </div>
                            <Link href={`/admin/projects/${project.id}`}>
                              <ArrowRight className="w-4 h-4 text-brand-muted group-hover:text-brand-sky transition-colors" />
                            </Link>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        ))}
      </div>
    </DragDropContext>
  )
}
