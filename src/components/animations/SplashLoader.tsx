"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function SplashLoader() {
  const [isLoading, setIsLoading] = useState(true)
  const [shouldShow, setShouldShow] = useState(false)

  useEffect(() => {
    // Only show on first load in this session
    const hasVisited = sessionStorage.getItem("sorikyo_visited")
    
    if (!hasVisited) {
      setShouldShow(true)
      sessionStorage.setItem("sorikyo_visited", "true")
      
      const timer = setTimeout(() => {
        setIsLoading(false)
      }, 2500) // 2.5s splash screen
      
      return () => clearTimeout(timer)
    } else {
      setIsLoading(false)
    }
  }, [])

  if (!shouldShow) return null

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
        >
          <div className="relative overflow-hidden">
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                duration: 0.8, 
                ease: [0.16, 1, 0.3, 1], // Custom cubic bezier for smooth reveal
                delay: 0.2
              }}
              className="text-4xl md:text-6xl lg:text-8xl font-black tracking-tighter text-white"
            >
              SoriKyo.
            </motion.div>
            
            {/* Animated line underneath */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ 
                duration: 1, 
                delay: 1, 
                ease: "easeInOut" 
              }}
              className="h-1 bg-brand-blue mt-4 origin-left"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
