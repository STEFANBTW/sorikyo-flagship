"use client"

import React from "react"

export function SocialProofTicker() {
  const items = [
    "Website Design",
    "Mobile Apps",
    "UI/UX Design",
    "SEO Optimization",
    "Cloud Infrastructure",
    "Digital Transformation",
    "E-commerce Solutions",
    "Custom Software",
    "Performance Audit",
    "Graphic Design",
    "Content Strategy",
    "Maintenance & Support",
  ]

  // Double the items for seamless infinite scroll
  const displayItems = [...items, ...items]

  return (
    <div className="w-full overflow-hidden bg-brand-ghost border-y border-border py-6 select-none">
      <div className="flex whitespace-nowrap animate-scroll-left">
        {displayItems.map((item, i) => (
          <div 
            key={i} 
            className="flex items-center mx-8 text-brand-sky/60 font-bold tracking-widest text-sm md:text-base uppercase"
          >
            <span className="mr-8">{item}</span>
            <span className="w-2 h-2 rounded-full bg-brand-sky/30" />
          </div>
        ))}
      </div>
    </div>
  )
}
