"use client"

import React from "react"
import { ScrollReveal } from "@/components/animations/ScrollReveal"
import { Quote } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      quote: "SoriKyo didn't just build us a website; they built a digital ecosystem that transformed our operations. Their engineering quality is truly in the top 1%.",
      author: "Oluwatobi Adeyemi",
      role: "CEO, Eko Bakery Co.",
      avatar: "OA",
    },
    {
      quote: "The level of attention to detail and performance optimization is something we've never seen before in a Nigerian agency. Highly recommended for complex SaaS projects.",
      author: "Chinelo Okoro",
      role: "CTO, Trove Fintech",
      avatar: "CO",
    },
    {
      quote: "From the first discovery call to launch, SoriKyo were professional, innovative, and results-driven. Our conversion rates have increased by 40% since the redesign.",
      author: "David Mensah",
      role: "Founder, Urban Properties Ltd.",
      avatar: "DM",
    },
  ]

  return (
    <section className="py-32 bg-background relative z-10">
      <div className="container px-6">
        <ScrollReveal>
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">What Our Clients Say</h2>
            <p className="text-brand-muted text-lg max-w-2xl mx-auto">
              We've partnered with Nigeria's most ambitious businesses to deliver world-class digital experiences.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 0.1} animation="fade-up">
              <div className="p-8 rounded-3xl bg-card/30 border border-border flex flex-col h-full hover:border-brand-sky/30 transition-all duration-500 group">
                <Quote className="w-10 h-10 text-brand-sky/20 mb-6 transition-colors group-hover:text-brand-sky/40" />
                
                <p className="text-lg text-brand-ghost leading-relaxed mb-8 flex-1 italic">
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-sky/10 border border-brand-sky/20 flex items-center justify-center text-brand-sky font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-brand-ghost">{t.author}</div>
                    <div className="text-sm text-brand-muted">{t.role}</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
