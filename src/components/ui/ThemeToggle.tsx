"use client"

import { useTheme } from "@/components/animations/ThemeProvider"
import { Moon, Sun } from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const iconRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (iconRef.current) {
      gsap.to(iconRef.current, {
        rotation: theme === "dark" ? 0 : 180,
        scale: 1,
        duration: 0.5,
        ease: "back.out(1.7)"
      })
    }
  }, [theme])

  return (
    <button
      onClick={() => {
        gsap.to(iconRef.current, {
          scale: 0.8,
          duration: 0.2,
          yoyo: true,
          repeat: 1
        })
        toggleTheme()
      }}
      className="relative flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card hover:bg-brand-navy/50 transition-colors group overflow-hidden"
      aria-label="Toggle theme"
    >
      <div ref={iconRef} className="relative flex items-center justify-center">
        {theme === "dark" ? (
          <Sun className="w-5 h-5 text-brand-ghost group-hover:text-brand-sky transition-colors" />
        ) : (
          <Moon className="w-5 h-5 text-brand-ghost group-hover:text-brand-sky transition-colors" />
        )}
      </div>
    </button>
  )
}
