"use client"

import React, { useEffect, useRef } from "react"
import gsap from "gsap"

interface MagneticProps {
  children: React.ReactNode
  className?: string
  strength?: number
}

export function Magnetic({ children, className = "inline-block", strength = 0.3 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const xTo = gsap.quickTo(element, "x", { duration: 1, ease: "elastic.out(1, 0.3)" })
    const yTo = gsap.quickTo(element, "y", { duration: 1, ease: "elastic.out(1, 0.3)" })

    const mouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { height, width, left, top } = element.getBoundingClientRect()
      const x = clientX - (left + width / 2)
      const y = clientY - (top + height / 2)
      xTo(x * strength)
      yTo(y * strength)
    }

    const mouseLeave = () => {
      xTo(0)
      yTo(0)
    }

    element.addEventListener("mousemove", mouseMove)
    element.addEventListener("mouseleave", mouseLeave)

    return () => {
      element.removeEventListener("mousemove", mouseMove)
      element.removeEventListener("mouseleave", mouseLeave)
    }
  }, [strength])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
