"use client"

import { useState } from "react"
import { createInvoice } from "@/app/actions/invoices"
import { FileText, Plus, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"

export default function NewInvoiceForm({ projects }: { projects: any[] }) {
  const [lineItems, setLineItems] = useState([{ description: "", amount: 0 }])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleAddLineItem = () => {
    setLineItems([...lineItems, { description: "", amount: 0 }])
  }

  const handleRemoveLineItem = (index: number) => {
    setLineItems(lineItems.filter((_, i) => i !== index))
  }

  const handleLineItemChange = (index: number, field: string, value: any) => {
    const newItems = [...lineItems]
    newItems[index] = { ...newItems[index], [field]: value }
    setLineItems(newItems)
  }

  const subtotal = lineItems.reduce((acc, item) => acc + (Number(item.amount) || 0), 0)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const formData = new FormData(e.currentTarget)
    formData.set("lineItems", JSON.stringify(lineItems))
    formData.set("amountDue", subtotal.toString())

    try {
      await createInvoice(formData)
    } catch (err) {
      console.error(err)
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="projectId" className="block text-sm font-medium text-brand-ghost">
            Select Project
          </label>
          <select 
            id="projectId" 
            name="projectId" 
            required
            className="w-full px-4 py-3 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
          >
            <option value="" disabled selected>-- Choose a project --</option>
            {projects?.map(project => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
        
        <div className="space-y-2">
          <label htmlFor="dueDate" className="block text-sm font-medium text-brand-ghost">
            Due Date
          </label>
          <input 
            type="date" 
            id="dueDate" 
            name="dueDate" 
            required
            className="w-full px-4 py-3 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
          />
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-border">
        <div className="flex justify-between items-center">
          <label className="block text-sm font-medium text-brand-ghost">Line Items</label>
          <button 
            type="button" 
            onClick={handleAddLineItem}
            className="text-xs flex items-center gap-1 text-brand-sky hover:text-brand-blue transition-colors"
          >
            <Plus className="w-3 h-3" /> Add Item
          </button>
        </div>
        
        {lineItems.map((item, index) => (
          <div key={index} className="flex gap-4 items-start">
            <div className="flex-1">
              <input 
                type="text" 
                placeholder="Description" 
                required
                value={item.description}
                onChange={(e) => handleLineItemChange(index, "description", e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost placeholder:text-brand-muted focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
              />
            </div>
            <div className="w-32 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted">₦</span>
              <input 
                type="number" 
                placeholder="0.00" 
                required
                min="0"
                step="0.01"
                value={item.amount || ""}
                onChange={(e) => handleLineItemChange(index, "amount", parseFloat(e.target.value))}
                className="w-full pl-8 pr-3 py-2 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost placeholder:text-brand-muted focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
              />
            </div>
            <button 
              type="button" 
              onClick={() => handleRemoveLineItem(index)}
              disabled={lineItems.length === 1}
              className="p-2.5 text-brand-muted hover:text-red-400 disabled:opacity-50 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}

        <div className="flex justify-end pt-2">
          <div className="w-48 flex justify-between text-brand-ghost font-medium">
            <span>Subtotal (NGN):</span>
            <span>₦{subtotal.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 pt-4 border-t border-border">
        <div className="space-y-2">
          <label htmlFor="currency" className="block text-sm font-medium text-brand-ghost">
            Source Currency
          </label>
          <select 
            id="currency" 
            name="currency" 
            disabled
            className="w-full px-4 py-3 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost opacity-70 cursor-not-allowed"
          >
            <option value="NGN">NGN (₦)</option>
          </select>
          <p className="text-xs text-brand-muted">All prices are stored in NGN as source of truth.</p>
        </div>

        <div className="space-y-2">
          <label htmlFor="status" className="block text-sm font-medium text-brand-ghost">
            Initial Status
          </label>
          <select 
            id="status" 
            name="status" 
            className="w-full px-4 py-3 rounded-lg bg-brand-navy/50 border border-border text-brand-ghost focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky transition-colors"
          >
            <option value="draft">Draft (Not visible to client yet)</option>
            <option value="open">Open (Ready for payment)</option>
            <option value="paid">Paid</option>
          </select>
        </div>
      </div>

      <div className="pt-4 border-t border-border flex justify-end">
        <button 
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-blue/90 disabled:opacity-50 transition-colors"
        >
          <FileText className="w-5 h-5" />
          {isSubmitting ? "Creating..." : "Create Invoice"}
        </button>
      </div>
    </form>
  )
}
