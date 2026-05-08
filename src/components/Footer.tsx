import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { CurrencySelector } from "./ui/CurrencySelector"

// Inline SVGs for social icons removed from lucide-react v1+
function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}
function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-background/50">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="inline-block mb-4">
                <span className="font-bold text-xl tracking-tight">SoriKyo Systems</span>
              </Link>
              <p className="text-sm text-muted-foreground max-w-xs">
                Engineering premium digital experiences and operating systems for visionary brands.
              </p>
            </div>
            <div className="flex items-center gap-4 text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors"><LinkedinIcon className="w-5 h-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><InstagramIcon className="w-5 h-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><TwitterIcon className="w-5 h-5" /></a>
              <a href="#" className="hover:text-primary transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 14a3 3 0 1 0-6 0 3 3 0 0 0 6 0Zm17 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0ZM7 10h10M7 14h10M7 10v4M17 10v4" />
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="mb-4 text-sm font-semibold">Services</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/#services" className="hover:text-primary">E-Commerce Platforms</Link></li>
              <li><Link href="/#services" className="hover:text-primary">Web Applications</Link></li>
              <li><Link href="/#services" className="hover:text-primary">Headless CMS</Link></li>
              <li><Link href="/#services" className="hover:text-primary">Performance Audits</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Company</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary">About</Link></li>
              <li><Link href="/portfolio" className="hover:text-primary">Portfolio</Link></li>
              <li><Link href="/architecture" className="hover:text-primary">Architecture</Link></li>
              <li><Link href="/#pricing" className="hover:text-primary">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="mailto:hello@sorikyo.com" className="hover:text-primary">hello@sorikyo.com</a></li>
              <li><span className="hover:text-primary cursor-default">Lagos, Nigeria</span></li>
              <li><a href="https://wa.me/2340000000000" className="hover:text-primary flex items-center gap-2"><MessageCircle className="w-4 h-4" /> WhatsApp Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Legal</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/privacy-policy" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p className="text-xs text-muted-foreground">
              © {currentYear} SoriKyo Systems. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                All systems operational
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Region & Currency</span>
            <CurrencySelector compact />
          </div>
        </div>
      </div>
    </footer>
  )
}
