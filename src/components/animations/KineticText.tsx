"use client"

import React, { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import SplitText from "gsap-trial/SplitText"
import { cn } from "@/lib/utils"

gsap.registerPlugin(useGSAP, SplitText)

interface KineticTextProps {
  text: string
  className?: string
  delay?: number
  duration?: number
  stagger?: number
  as?: React.ElementType
}

export function KineticText({
  text,
  className,
  delay = 0,
  duration = 0.8,
  stagger = 0.05,
  as: Component = "div",
}: KineticTextProps) {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      // Setup prefers-reduced-motion check
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      
      if (prefersReducedMotion) {
        gsap.set(containerRef.current, { opacity: 1 })
        return
      }

      const split = new SplitText(containerRef.current, { type: "chars, words" })

      gsap.fromTo(
        split.chars,
        {
          opacity: 0,
          y: 40,
          rotateX: -90,
          transformOrigin: "0% 50% -50",
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          stagger: stagger,
          duration: duration,
          ease: "back.out(1.7)",
          delay: delay,
        }
      )

      return () => split.revert()
    },
    { scope: containerRef }
  )

  return (
    <Component
      ref={containerRef}
      className={cn("opacity-0", className)} // initially hidden to prevent FOUC
    >
      {text}
    </Component>
  )
}
