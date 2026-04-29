"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { usePathname } from "next/navigation"

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    // Hide default cursor globally on large screens
    document.body.classList.add("md:cursor-none")

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power3" })
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power3" })

    let isHovering = false

    const moveCursor = (e: MouseEvent) => {
      xTo(e.clientX)
      yTo(e.clientY)

      const target = e.target as HTMLElement
      const clickable = !!target.closest('a, button, input, textarea, select, [role="button"], label')

      if (clickable && !isHovering) {
        isHovering = true
        gsap.to(cursor, { scale: 1.8, backgroundColor: "transparent", border: "1px solid #4DA8DA", duration: 0.3, overwrite: "auto" })
      } else if (!clickable && isHovering) {
        isHovering = false
        gsap.to(cursor, { scale: 1, backgroundColor: "#4DA8DA", border: "none", duration: 0.3, overwrite: "auto" })
      }
    }

    window.addEventListener("mousemove", moveCursor)

    return () => {
      window.removeEventListener("mousemove", moveCursor)
      document.body.classList.remove("md:cursor-none")
    }
  }, [pathname]) // Re-run effect on route change to ensure stability if needed

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-4 h-4 bg-brand-sky rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:block mix-blend-difference"
      style={{ willChange: 'transform' }}
    />
  )
}
