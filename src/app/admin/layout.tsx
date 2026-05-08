import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  
  if (userError || !user) {
    redirect("/login")
  }

  // Check if user has admin role in profiles table
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single()

  if (profile?.role !== "admin") {
    // If authenticated but not admin, kick them to client portal
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen bg-black text-foreground flex">
      {/* Admin Sidebar Navigation */}
      <aside className="w-64 border-r border-orange-500/20 bg-zinc-950 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-white/10">
          <span className="font-bold text-xl tracking-tight text-white flex items-center gap-2">
            SoriKyo <span className="text-xs text-orange-500 uppercase tracking-widest px-2 py-1 bg-orange-500/10 rounded">Admin</span>
          </span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="/admin" className="block px-4 py-2 rounded-md bg-white/5 text-white text-sm font-medium">Overview</a>
          <a href="/admin/client-manager" className="block px-4 py-2 rounded-md hover:bg-white/5 text-zinc-400 hover:text-white text-sm font-medium transition-colors">Client Manager</a>
          <a href="/admin/enquiries" className="block px-4 py-2 rounded-md hover:bg-white/5 text-zinc-400 hover:text-white text-sm font-medium transition-colors">Enquiries</a>
          <a href="/admin/projects" className="block px-4 py-2 rounded-md hover:bg-white/5 text-zinc-400 hover:text-white text-sm font-medium transition-colors">Projects</a>
          <a href="/admin/portfolio-manager" className="block px-4 py-2 rounded-md hover:bg-white/5 text-zinc-400 hover:text-white text-sm font-medium transition-colors">Portfolio CMS</a>
          <a href="/admin/pricing-editor" className="block px-4 py-2 rounded-md hover:bg-white/5 text-zinc-400 hover:text-white text-sm font-medium transition-colors">Pricing Editor</a>
        </nav>
        <div className="p-4 border-t border-white/10">
          <form action="/auth/signout" method="post">
            <button className="w-full text-left px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-500/10 rounded transition-colors">
              Sign out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden border-b border-white/10 p-4 flex justify-between items-center bg-zinc-950">
           <span className="font-bold tracking-tight text-white">SoriKyo Admin</span>
        </header>
        
        <div className="flex-1 overflow-auto p-6 md:p-10 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  )
}
