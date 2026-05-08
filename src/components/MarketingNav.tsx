"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "./ui/Button"
import { Menu, X } from "lucide-react"
import { CurrencySelector } from "./ui/CurrencySelector"
import { ThemeToggle } from "./ui/ThemeToggle"

export function MarketingNav() {
  const [isOpen, setIsOpen] = React.useState(false)
  const pathname = usePathname()

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const routes = [
    { name: "Services", href: "/#services" },
    { name: "About", href: "/about" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Architecture", href: "/architecture" },
    { name: "Pricing", href: "/#pricing" },
  ]

  return (
    <header className="fixed top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl transition-all">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-bold text-xl tracking-tight">SoriKyo</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {routes.map((route) => (
              <Link
                key={route.name}
                href={route.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {route.name}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center gap-4 border-l border-border/40 pl-8">
            <ThemeToggle />
            <CurrencySelector compact />
            <Button variant="ghost" asChild>
              <a href={process.env.NEXT_PUBLIC_PORTAL_URL || "https://portal.sorikyo.com"}>Client Login</a>
            </Button>
            <Button variant="solar-eclipse" asChild>
              <Link href="/onboarding">Start Project</Link>
            </Button>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <CurrencySelector compact />
          <button
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            <span className="sr-only">Toggle Menu</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-b bg-background px-4 py-6">
          <nav className="flex flex-col space-y-4">
            {routes.map((route) => (
              <Link
                key={route.name}
                href={route.href}
                className="text-lg font-medium"
              >
                {route.name}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-4 pb-2 border-t border-border/40">
              <Button variant="outline" className="w-full" asChild>
                <a href={process.env.NEXT_PUBLIC_PORTAL_URL || "https://portal.sorikyo.com"}>Client Login</a>
              </Button>
              <Button variant="solar-eclipse" className="w-full" asChild>
                <Link href="/onboarding">Start Project</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
