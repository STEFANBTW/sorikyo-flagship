import { Inter } from 'next/font/google';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { CurrencyProvider } from '@/lib/context/CurrencyContext';
import { CurrencySelector } from '@/components/ui/CurrencySelector';
import { PortalSidebar } from '@/components/portal/PortalSidebar';

const inter = Inter({ subsets: ['latin'], preload: false });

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
    <CurrencyProvider>
      <div className={`${inter.className} min-h-screen bg-neutral-950 text-neutral-100 flex flex-col md:flex-row`}>
        {/* Sidebar */}
        <PortalSidebar />

        {/* Main Content */}
        <main className="flex-1 flex flex-col h-[calc(100vh-65px)] md:h-screen overflow-hidden">
          {children}
        </main>
      </div>
    </CurrencyProvider>
  );
}
