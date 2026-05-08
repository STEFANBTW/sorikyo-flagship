import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import { MarketingNav } from '@/components/MarketingNav';
import { Footer } from '@/components/Footer';
import { CookieBanner } from '@/components/ui/CookieBanner';
import { CurrencyProvider } from '@/lib/context/CurrencyContext';
import { SplashLoader } from '@/components/animations/SplashLoader';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "SoriKyo Systems | Global Digital Agency & Web Engineers",
  description: "Transform your digital presence with SoriKyo Systems. We build scalable, high-conversion applications for global brands using state-of-the-art web technologies.",
  openGraph: {
    title: "SoriKyo Systems | Elite Digital Engineers",
    description: "Transform your digital presence with SoriKyo Systems. We build scalable, high-conversion applications.",
    url: "https://sorikyo.com",
    siteName: "SoriKyo Systems",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "SoriKyo Systems Showcase",
      },
    ],
  },
}

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CurrencyProvider>
      <div className={`${inter.className} min-h-screen bg-black text-foreground selection:bg-primary/30 flex flex-col`}>
        <SplashLoader />
        <MarketingNav />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </CurrencyProvider>
  );
}
