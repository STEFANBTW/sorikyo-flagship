import type { Metadata } from "next"
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://sorikyo.com"),
  title: {
    default: "SoriKyo Systems — Engineering the Top 1% of the Web",
    template: "%s | SoriKyo Systems",
  },
  description:
    "SoriKyo Systems engineers high-performance digital operating systems for ambitious brands. WebGL, GSAP, Next.js, Supabase.",
  keywords: ["web development", "next.js", "performance", "WebGL", "GSAP", "design system", "web design agency Nigeria", "website design Lagos"],
  openGraph: {
    title: "SoriKyo Systems — Elite Digital Engineering",
    description: "SoriKyo Systems engineers high-performance digital operating systems for ambitious brands. WebGL, GSAP, Next.js, Supabase.",
    url: "https://sorikyo.com",
    siteName: "SoriKyo Systems",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SoriKyo Systems",
    description: "Engineering the Top 1% of the Web.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

import { CustomCursor } from "@/components/animations/CustomCursor"
import { GA4Provider } from "@/components/analytics/GA4Provider"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased font-sans">
        <CustomCursor />
        {children}
        <GA4Provider measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ""} />
      </body>
    </html>
  )
}
