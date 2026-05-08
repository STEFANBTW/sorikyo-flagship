"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, LayoutDashboard, Folder, Paintbrush, MessageSquare, CreditCard, FileSignature, Settings, LogOut } from "lucide-react"
import { CurrencySelector } from "@/components/ui/CurrencySelector"
import { ThemeToggle } from "@/components/ui/ThemeToggle"

const routes = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Files & Deliverables", href: "/dashboard/assets", icon: Folder },
  { name: "Design Approvals", href: "/dashboard/designs", icon: Paintbrush },
  { name: "Messages", href: "/dashboard/messages", icon: MessageSquare },
  { name: "Invoices", href: "/dashboard/billing", icon: CreditCard },
  { name: "Contract", href: "/dashboard/contract", icon: FileSignature },
]

export function PortalSidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  // Close drawer on route change
  React.useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const NavContent = () => (
    <>
      <div className="p-6 border-b border-border/40 flex justify-between items-center bg-card">
        <div>
          <div className="text-xl font-bold tracking-tighter text-foreground">SoriKyo.</div>
          <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Portal</div>
        </div>
        <button 
          className="md:hidden text-muted-foreground hover:text-foreground"
          onClick={() => setIsOpen(false)}
        >
          <X className="w-6 h-6" />
        </button>
      </div>
      <div className="p-4 border-b border-border/40 flex items-center gap-4 bg-card">
        <ThemeToggle />
        <CurrencySelector compact />
      </div>
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {routes.map((route) => {
          const isActive = pathname === route.href
          return (
            <Link 
              key={route.href}
              href={route.href} 
              className={`flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors text-sm font-medium ${
                isActive ? "bg-brand-blue text-white" : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
              }`}
            >
              <route.icon className={`w-4 h-4 ${isActive ? "text-white" : "text-neutral-500"}`} />
              {route.name}
            </Link>
          )
        })}
      </nav>
      <div className="p-4 border-t border-neutral-800">
        <Link 
          href="/dashboard/settings" 
          className={`flex items-center gap-3 px-4 py-2.5 rounded-md transition-colors text-sm font-medium ${
            pathname === "/dashboard/settings" ? "bg-brand-blue text-white" : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
          }`}
        >
          <Settings className="w-4 h-4 text-neutral-500" />
          Settings
        </Link>
        <form action="/auth/signout" method="post" className="w-full mt-2">
          <button 
            type="submit" 
            className="flex items-center gap-3 w-full text-left px-4 py-2.5 rounded-md text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors text-sm font-medium"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </form>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-black border-b border-neutral-800 shrink-0">
        <div className="text-lg font-bold tracking-tighter text-white">SoriKyo.</div>
        <button 
          onClick={() => setIsOpen(true)}
          className="text-neutral-400 hover:text-white p-2"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar / Drawer */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-black border-r border-neutral-800 flex flex-col transform transition-transform duration-300 ease-in-out
        md:relative md:w-64 md:translate-x-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <NavContent />
      </aside>
    </>
  )
}
