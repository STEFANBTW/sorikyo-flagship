"use client"

import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

const revenueData = [
  { name: 'Jan', total: 1200000 },
  { name: 'Feb', total: 2100000 },
  { name: 'Mar', total: 1800000 },
  { name: 'Apr', total: 2700000 },
  { name: 'May', total: 3400000 },
  { name: 'Jun', total: 4200000 },
]

const projectData = [
  { name: 'Completed', value: 45 },
  { name: 'In Progress', value: 30 },
  { name: 'On Hold', value: 15 },
  { name: 'Review', value: 10 },
]

const COLORS = ['#00F2FF', '#0066FF', '#7000FF', '#FF00A8']

export function StatsCharts() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Revenue Area Chart */}
      <div className="p-6 rounded-2xl border border-white/10 bg-zinc-950/50 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Revenue Growth (6M)</h3>
          <span className="text-xs font-medium text-brand-sky bg-brand-sky/10 px-2 py-0.5 rounded-full">+24% vs LY</span>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00F2FF" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00F2FF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
              <XAxis 
                dataKey="name" 
                stroke="#666" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
              />
              <YAxis 
                stroke="#666" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(value) => `₦${(value / 1000000).toFixed(1)}M`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#09090b', borderColor: '#ffffff10', borderRadius: '12px' }}
                formatter={(value: any) => [`₦${Number(value || 0).toLocaleString()}`, 'Revenue']}
              />
              <Area 
                type="monotone" 
                dataKey="total" 
                stroke="#00F2FF" 
                fillOpacity={1} 
                fill="url(#colorRevenue)" 
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Project Status Pie Chart */}
      <div className="p-6 rounded-2xl border border-white/10 bg-zinc-950/50 backdrop-blur-sm">
        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-6">Project Lifecycle</h3>
        <div className="h-[300px] w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={projectData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {projectData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#09090b', borderColor: '#ffffff10', borderRadius: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
              <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-white text-xl font-bold">
                100%
              </text>
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-2 ml-4">
            {projectData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                <span className="text-xs text-zinc-400 whitespace-nowrap">{item.name}</span>
                <span className="text-xs font-bold text-white ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
