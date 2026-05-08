"use client"

import React, { useEffect, useState, useRef } from "react"
import { ScrollReveal } from "@/components/animations/ScrollReveal"

interface StatCardProps {
  label: string
  value: number
  suffix?: string
  delay?: number
}

function StatCard({ label, value, suffix = "", delay = 0 }: StatCardProps) {
  const [count, setCount] = useState(0)
  const countRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (countRef.current) {
      observer.observe(countRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let start = 0
    const end = value
    const duration = 2000
    const increment = end / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [isVisible, value])

  return (
    <div ref={countRef} className="p-8 rounded-3xl bg-card/40 border border-border flex flex-col items-center text-center space-y-2 backdrop-blur-sm">
      <div className="text-4xl md:text-6xl font-bold tracking-tighter text-brand-sky">
        {count}{suffix}
      </div>
      <div className="text-sm md:text-base font-medium text-brand-muted uppercase tracking-widest">
        {label}
      </div>
    </div>
  )
}

export function StatsBar() {
  const stats = [
    { label: "Systems Deployed", value: 30, suffix: "+" },
    { label: "Uptime Guaranteed", value: 99, suffix: "%" },
    { label: "Active Retainers", value: 15, suffix: "+" },
    { label: "Global Reach", value: 10, suffix: "+" },
  ]

  return (
    <section className="py-24 container px-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {stats.map((stat, i) => (
          <ScrollReveal key={i} animation="fade-up" delay={i * 0.1}>
            <StatCard {...stat} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
