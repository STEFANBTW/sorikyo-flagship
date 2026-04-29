import { Inter } from 'next/font/google';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

const inter = Inter({ subsets: ['latin'] });

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  
  const { data, error } = await supabase.auth.getUser();
  
  if (error || !data?.user) {
    redirect('/login');
  }

  return (
    <div className={`${inter.className} min-h-screen bg-neutral-950 text-neutral-100 flex`}>
      {/* Sidebar */}
      <aside className="w-64 border-r border-neutral-800 bg-black flex-shrink-0 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-neutral-800">
          <div className="text-xl font-bold tracking-tighter">SoriKyo.</div>
          <div className="text-xs text-neutral-500 uppercase tracking-widest mt-1">Portal</div>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="/dashboard" className="block px-4 py-2 rounded-md hover:bg-neutral-900 transition-colors text-sm">Overview</a>
          <a href="/dashboard/assets" className="block px-4 py-2 rounded-md hover:bg-neutral-900 transition-colors text-sm">Assets</a>
          <a href="/dashboard/messages" className="block px-4 py-2 rounded-md hover:bg-neutral-900 transition-colors text-sm">Messages</a>
          <a href="/dashboard/billing" className="block px-4 py-2 rounded-md hover:bg-neutral-900 transition-colors text-sm">Billing</a>
        </nav>
        <div className="p-4 border-t border-neutral-800">
          <a href="/dashboard/settings" className="block px-4 py-2 rounded-md hover:bg-neutral-900 transition-colors text-sm">Settings</a>
          <form action="/auth/signout" method="post">
            <button type="submit" className="w-full text-left mt-2 px-4 py-2 rounded-md text-red-500 hover:bg-red-500/10 transition-colors text-sm">Sign Out</button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {children}
      </main>
    </div>
  );
}
