import type { Metadata } from "next"
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  preload: false,
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  preload: false,
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  preload: false,
})


export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://sorikyo.com"),
  title: {
    default: "SoriKyo Systems | Elite Digital Engineering & Web Development",
    template: "%s | SoriKyo Systems",
  },
  description:
    "SoriKyo Systems engineers high-performance digital operating systems for ambitious brands. Specializing in WebGL, GSAP, Next.js, and Supabase tailored for high-end web experiences.",
  keywords: [
    "web development agency", 
    "elite web design", 
    "Next.js developers Nigeria", 
    "React Native experts", 
    "WebGL agency", 
    "GSAP animations", 
    "design system architecture", 
    "premium website design Lagos",
    "digital operating systems"
  ],
  authors: [{ name: "SoriKyo Systems" }],
  creator: "SoriKyo Systems",
  publisher: "SoriKyo Systems",
  openGraph: {
    title: "SoriKyo Systems | Elite Digital Engineering",
    description: "Engineering the Top 1% of the Web. High-performance digital operating systems for ambitious global brands.",
    url: "https://sorikyo.com",
    siteName: "SoriKyo Systems",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "SoriKyo Systems - Elite Digital Engineering",
      },
    ],
    locale: "en_NG",
    alternateLocale: ["en_US", "en_GB"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SoriKyo Systems | Top 1% Digital Engineering",
    description: "SoriKyo Systems engineers high-performance digital operating systems for ambitious brands.",
    images: ["/twitter-image.png"],
    creator: "@SoriKyoSystems",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

import { CustomCursor } from "@/components/animations/CustomCursor"
import { GA4Provider } from "@/components/analytics/GA4Provider"
import { TransitionProvider } from "@/components/animations/TransitionProvider"

import { ThemeProvider } from "@/components/animations/ThemeProvider"

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  name: "SoriKyo Systems",
  description:
    "SoriKyo Systems engineers high-performance digital operating systems for ambitious brands. Specializing in web design, mobile apps, UI/UX design, and SEO for businesses across Nigeria and beyond.",
  url: "https://sorikyo.com",
  logo: "https://sorikyo.com/opengraph-image.png",
  image: "https://sorikyo.com/opengraph-image.png",
  telephone: "",
  email: "hello@sorikyo.com",
  priceRange: "₦₦–₦₦₦",
  currenciesAccepted: "NGN",
  paymentAccepted: "Bank Transfer, Paystack",
  areaServed: [
    { "@type": "Country", name: "Nigeria" },
    { "@type": "City", name: "Lagos" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  sameAs: [
    "https://twitter.com/SoriKyoSystems",
    "https://instagram.com/sorikyo",
    "https://linkedin.com/company/sorikyo",
  ],
  serviceType: [
    "Web Design",
    "Mobile App Development",
    "UI/UX Design",
    "SEO Services",
    "Digital Strategy",
  ],
  openingHours: "Mo-Fr 09:00-18:00",
  foundingDate: "2022",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased font-sans">
        <ThemeProvider>
          <CustomCursor />
          <TransitionProvider>
            {children}
          </TransitionProvider>
          <GA4Provider measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ""} />
        </ThemeProvider>
      </body>
    </html>
  )
}
