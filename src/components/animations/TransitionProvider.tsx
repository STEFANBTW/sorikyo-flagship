"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const container = useRef<HTMLDivElement>(null)
  const [displayChildren, setDisplayChildren] = useState(children)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Sync children when pathname changes, but handle animation first
  useEffect(() => {
    if (pathname !== null) {
      // Logic handled in useGSAP for cleaner ref management
    }
  }, [pathname])

  useGSAP(() => {
    if (!container.current) return

    const bars = container.current.querySelectorAll(".shutter-bar")
    
    // Initial state: Bars hidden
    gsap.set(bars, { scaleY: 0, transformOrigin: (i) => i === 0 ? "top" : "bottom" })

    const playTransition = () => {
      setIsTransitioning(true)
      
      const tl = gsap.timeline({
        onComplete: () => {
          setIsTransitioning(false)
        }
      })

      // 1. Shutting
      tl.to(bars, {
        scaleY: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power4.inOut"
      })
      
      // 2. Switch content mid-shutter
      tl.add(() => {
        setDisplayChildren(children)
        window.scrollTo(0, 0)
      })

      // 3. Opening
      tl.to(bars, {
        scaleY: 0,
        duration: 0.6,
        stagger: {
          each: 0.1,
          from: "end"
        },
        ease: "power4.inOut",
        delay: 0.1
      })
    }

    playTransition()
  }, { dependencies: [pathname], scope: container })

  return (
    <div ref={container} className="relative">
      {/* Shutter Bars */}
      <div className="fixed inset-0 z-[9999] pointer-events-none flex flex-col">
        <div className="shutter-bar w-full h-1/2 bg-[#0066FF]" />
        <div className="shutter-bar w-full h-1/2 bg-[#00F2FF]" />
      </div>

      {/* Main Content */}
      <div className={isTransitioning ? "opacity-0" : "opacity-100 transition-opacity duration-300"}>
        {displayChildren}
      </div>
    </div>
  )
}
