"use client"

import { useState } from "react"
import { Download } from "lucide-react"
import jsPDF from "jspdf"
import html2canvas from "html2canvas"

export default function InvoicePdfDownload({ invoiceId }: { invoiceId: string }) {
  const [isGenerating, setIsGenerating] = useState(false)

  const downloadPDF = async () => {
    setIsGenerating(true)
    try {
      const element = document.getElementById("invoice-document")
      if (!element) throw new Error("Invoice element not found")

      // Temporarily hide elements we don't want in the PDF using the .no-print class
      // In this case, the main wrapper is what we're targeting, so it shouldn't contain .no-print
      
      const canvas = await html2canvas(element, {
        scale: 2, // higher resolution
        useCORS: true,
        logging: false
      })

      const imgData = canvas.toDataURL("image/png")
      
      // Calculate aspect ratio
      const pdfWidth = 210 // A4 width in mm
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width

      const pdf = new jsPDF('p', 'mm', 'a4')
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save(`Invoice_${invoiceId.slice(0,8)}.pdf`)
      
    } catch (error) {
      console.error("Failed to generate PDF", error)
      alert("Failed to generate PDF. Please try printing the page instead.")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <button 
      onClick={downloadPDF}
      disabled={isGenerating}
      className="inline-flex items-center gap-2 px-4 py-2 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-blue/90 disabled:opacity-50 transition-colors"
    >
      <Download className="w-4 h-4" />
      {isGenerating ? "Generating PDF..." : "Download PDF"}
    </button>
  )
}
