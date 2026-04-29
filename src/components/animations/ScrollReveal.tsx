"use client"

import React, { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import ScrollTrigger from "gsap/ScrollTrigger"
import { cn } from "@/lib/utils"

gsap.registerPlugin(useGSAP, ScrollTrigger)

interface ScrollRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  animation?: "fade-up" | "fade-in" | "zoom-in"
  delay?: number
  duration?: number
  triggerOffset?: string
}

export function ScrollReveal({
  children,
  className,
  animation = "fade-up",
  delay = 0,
  duration = 0.8,
  triggerOffset = "top 80%",
  ...props
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      
      if (prefersReducedMotion) {
        gsap.set(containerRef.current, { opacity: 1, y: 0, scale: 1 })
        return
      }

      let fromArgs = {}
      
      switch (animation) {
        case "fade-up":
          fromArgs = { opacity: 0, y: 50 }
          break
        case "zoom-in":
          fromArgs = { opacity: 0, scale: 0.9 }
          break
        case "fade-in":
        default:
          fromArgs = { opacity: 0 }
          break
      }

      gsap.fromTo(
        containerRef.current,
        fromArgs,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: duration,
          delay: delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: triggerOffset,
            toggleActions: "play none none reverse",
          },
        }
      )
    },
    { scope: containerRef }
  )

  return (
    <div
      ref={containerRef}
      className={cn("opacity-0", className)}
      {...props}
    >
      {children}
    </div>
  )
}
