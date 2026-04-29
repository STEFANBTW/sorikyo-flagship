import { Inter } from 'next/font/google';
import { MarketingNav } from '@/components/MarketingNav';
import { Footer } from '@/components/Footer';
import { CookieBanner } from '@/components/ui/CookieBanner';

const inter = Inter({ subsets: ['latin'] });

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${inter.className} min-h-screen bg-black text-foreground selection:bg-primary/30 flex flex-col`}>
      <MarketingNav />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}
