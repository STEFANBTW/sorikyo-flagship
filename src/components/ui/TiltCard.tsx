"use client"

import React, { useRef, useState, useCallback } from "react"
import { motion } from "framer-motion"

interface TiltCardProps {
  children: React.ReactNode
  className?: string
  maxTilt?: number // degrees
  perspective?: number
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 8,
  perspective = 1000,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return
      
      const card = cardRef.current
      const rect = card.getBoundingClientRect()
      
      const width = rect.width
      const height = rect.height
      
      const mouseX = e.clientX - rect.left
      const mouseY = e.clientY - rect.top
      
      // Calculate rotation based on mouse position relative to center
      const xPct = mouseX / width - 0.5
      const yPct = mouseY / height - 0.5
      
      // Multiply by maxTilt
      const x = yPct * -maxTilt
      const y = xPct * maxTilt
      
      setRotateX(x)
      setRotateY(y)
    },
    [maxTilt]
  )

  const handleMouseLeave = useCallback(() => {
    setRotateX(0)
    setRotateY(0)
  }, [])

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        perspective: `${perspective}px`,
        transformStyle: "preserve-3d",
      }}
      animate={{
        rotateX,
        rotateY,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 30,
        mass: 0.5,
      }}
    >
      <div 
        className="w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
      </div>
    </motion.div>
  )
}
