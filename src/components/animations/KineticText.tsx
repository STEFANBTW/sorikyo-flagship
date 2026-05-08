"use client"

import React, { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { cn } from "@/lib/utils"

gsap.registerPlugin(useGSAP)

interface KineticTextProps {
  text: string
  className?: string
  delay?: number
  duration?: number
  stagger?: number
  as?: any
}

export function KineticText({
  text,
  className,
  delay = 0,
  duration = 0.8,
  stagger = 0.05,
  as: Component = "div" as any,
}: KineticTextProps) {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!containerRef.current) return

      // Setup prefers-reduced-motion check
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      
      if (prefersReducedMotion) {
        gsap.set(containerRef.current, { opacity: 1 })
        return
      }

      const chars = containerRef.current.querySelectorAll(".kinetic-char")

      gsap.fromTo(
        chars,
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
    },
    { scope: containerRef, dependencies: [text] }
  )

  // Manually split text into characters
  const words = text.split(" ")

  return (
    <Component
      ref={containerRef}
      className={cn("opacity-100 flex flex-wrap gap-[0.25em]", className)}
    >
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap">
          {word.split("").map((char, charIdx) => (
            <span key={charIdx} className="kinetic-char inline-block">
              {char}
            </span>
          ))}
        </span>
      ))}
    </Component>
  )
}

