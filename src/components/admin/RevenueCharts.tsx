"use client"

import React, { useMemo } from "react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"
import { format, subMonths, isAfter, startOfMonth } from "date-fns"

type InvoiceData = {
  id: string
  amount_due: number
  status: string
  created_at: string
  projects?: { name: string } | null
}

interface RevenueChartsProps {
  invoices: InvoiceData[]
}

const COLORS = ["#0ea5e9", "#f97316", "#10b981", "#8b5cf6", "#ec4899", "#f43f5e"]

export function RevenueCharts({ invoices }: RevenueChartsProps) {
  // Only consider paid invoices for revenue
  const paidInvoices = useMemo(() => invoices.filter((i) => i.status === "paid"), [invoices])

  // 1. Monthly Revenue (Last 12 Months)
  const monthlyData = useMemo(() => {
    const data = []
    const now = new Date()
    
    for (let i = 11; i >= 0; i--) {
      const monthDate = subMonths(now, i)
      const monthStart = startOfMonth(monthDate)
      const monthStr = format(monthStart, "MMM yyyy")
      
      const monthRevenue = paidInvoices
        .filter((inv) => {
          const invDate = new Date(inv.created_at)
          return invDate.getMonth() === monthDate.getMonth() && invDate.getFullYear() === monthDate.getFullYear()
        })
        .reduce((sum, inv) => sum + (inv.amount_due / 100), 0)

      data.push({
        month: monthStr,
        revenue: monthRevenue,
      })
    }
    return data
  }, [paidInvoices])

  // 2. Revenue by Project (Pie Chart)
  const projectData = useMemo(() => {
    const projectMap: Record<string, number> = {}
    
    paidInvoices.forEach((inv) => {
      const projectName = inv.projects?.name || "General/Unassigned"
      if (!projectMap[projectName]) projectMap[projectName] = 0
      projectMap[projectName] += (inv.amount_due / 100)
    })

    return Object.entries(projectMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6) // Top 6 projects
  }, [paidInvoices])

  const totalYtd = useMemo(() => {
    const startOfYear = new Date(new Date().getFullYear(), 0, 1)
    return paidInvoices
      .filter((inv) => isAfter(new Date(inv.created_at), startOfYear))
      .reduce((sum, inv) => sum + (inv.amount_due / 100), 0)
  }, [paidInvoices])

  const avgValue = useMemo(() => {
    if (paidInvoices.length === 0) return 0
    const total = paidInvoices.reduce((sum, inv) => sum + (inv.amount_due / 100), 0)
    return total / paidInvoices.length
  }, [paidInvoices])

  // Formatter for tooltips and axis
  const formatNGN = (value: number) => 
    new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(value)

  return (
    <div className="space-y-6 mb-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <p className="text-sm text-brand-muted font-medium mb-1">YTD Revenue</p>
          <p className="text-3xl font-bold text-brand-ghost">{formatNGN(totalYtd)}</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <p className="text-sm text-brand-muted font-medium mb-1">Average Project Value</p>
          <p className="text-3xl font-bold text-brand-ghost">{formatNGN(avgValue)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Bar Chart */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-brand-ghost mb-6">Revenue (Last 12 Months)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#888", fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#888", fontSize: 12 }}
                  tickFormatter={(val) => `₦${(val / 1000000).toFixed(1)}M`}
                  width={60}
                />
                <Tooltip 
                  cursor={{ fill: "rgba(255,255,255,0.05)" }}
                  contentStyle={{ backgroundColor: "#111", borderColor: "#333", borderRadius: "8px" }}
                  formatter={(value: any) => [formatNGN(Number(value)), "Revenue"]}
                />
                <Bar dataKey="revenue" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-brand-ghost mb-6">Top Projects Revenue</h3>
          <div className="h-72">
            {projectData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={projectData}
                    cx="50%"
                    cy="45%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {projectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#111", borderColor: "#333", borderRadius: "8px" }}
                    formatter={(value: any) => [formatNGN(Number(value)), "Revenue"]}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-brand-muted text-sm">
                No paid projects yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
