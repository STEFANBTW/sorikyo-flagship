"use client"

import React from "react"
import { ScrollReveal } from "@/components/animations/ScrollReveal"
import { Search, PenTool, Code2, Rocket } from "lucide-react"

export function ProcessStrip() {
  const steps = [
    {
      title: "Discovery",
      desc: "Deep dive into your business goals, target audience, and technical requirements.",
      icon: Search,
      color: "bg-brand-sky/10 text-brand-sky",
    },
    {
      title: "Design",
      desc: "Cinematic UI/UX concepts engineered for high conversion and brand impact.",
      icon: PenTool,
      color: "bg-brand-blue/10 text-brand-blue",
    },
    {
      title: "Development",
      desc: "Clean, performant code built with Next.js, Supabase, and cutting-edge tech.",
      icon: Code2,
      color: "bg-brand-teal/10 text-brand-teal",
    },
    {
      title: "Launch & Support",
      desc: "Seamless deployment followed by 24/7 monitoring and performance scaling.",
      icon: Rocket,
      color: "bg-orange-500/10 text-orange-500",
    },
  ]

  return (
    <section className="py-32 bg-zinc-950/50 relative overflow-hidden">
      {/* Background connecting line */}
      <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-border to-transparent -translate-y-1/2 hidden lg:block" />

      <div className="container px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Our Process</h2>
            <p className="text-brand-muted text-lg max-w-2xl mx-auto">
              A battle-tested methodology for engineering the top 1% of the web.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, i) => (
            <ScrollReveal key={i} animation="fade-up" delay={i * 0.1}>
              <div className="relative space-y-6 group">
                <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center relative z-10 mx-auto lg:mx-0 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                  <step.icon className="w-8 h-8" />
                </div>
                
                <div className="space-y-3 text-center lg:text-left">
                  <h3 className="text-xl font-bold text-brand-ghost">{step.title}</h3>
                  <p className="text-brand-muted leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Mobile connecting line */}
                {i < steps.length - 1 && (
                  <div className="absolute bottom-[-2.5rem] left-1/2 -translate-x-1/2 w-[2px] h-10 bg-gradient-to-b from-border to-transparent lg:hidden" />
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
