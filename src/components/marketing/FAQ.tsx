"use client"

import * as React from "react"
import { ScrollReveal } from "../animations/ScrollReveal"
import { Plus, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "What is your typical project timeline?",
    answer: "Our timelines vary based on complexity. A premium landing page typically takes 2-3 weeks, while a full-scale web application or enterprise system can range from 8-12 weeks. We prioritize quality and performance above all else."
  },
  {
    question: "Do you offer post-launch support?",
    answer: "Yes, every project includes a mandatory maintenance and support period (typically 30-90 days). We also offer tiered 'Operating Support' retainers for brands that need ongoing engineering excellence."
  },
  {
    question: "How do you handle payments?",
    answer: "We typically work on a 50/50 or 40/40/20 milestone-based payment structure. For long-term enterprise projects, we offer monthly billing cycles. All payments are processed securely through our client portal."
  },
  {
    question: "Can you integrate with my existing CMS or ERP?",
    answer: "Absolutely. We specialize in headless architectures and custom API integrations. Whether you're on Shopify, Contentful, or a custom legacy system, we can engineer a high-performance bridge."
  },
  {
    question: "What sets SoriKyo apart from other agencies?",
    answer: "We aren't just designers; we are systems engineers. We build digital operating systems that solve business problems, not just pretty websites. Our focus on WebGL, performance optimization, and custom infrastructure is unique in the region."
  }
]

export function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0)

  return (
    <section id="faq" className="py-32 bg-zinc-950 relative z-10">
      <div className="container px-6">
        <ScrollReveal>
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-brand-ghost">
              Frequently Asked Questions
            </h2>
            <p className="text-brand-muted text-lg max-w-2xl mx-auto">
              Everything you need to know about partnering with SoriKyo Systems.
            </p>
          </div>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div 
                className={cn(
                  "rounded-2xl border transition-all duration-300 overflow-hidden",
                  openIndex === i 
                    ? "border-brand-sky/50 bg-brand-sky/5" 
                    : "border-border/50 bg-card/30 hover:border-border"
                )}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full px-6 py-6 flex items-center justify-between text-left"
                >
                  <span className={cn(
                    "text-lg font-semibold transition-colors",
                    openIndex === i ? "text-brand-sky" : "text-brand-ghost"
                  )}>
                    {faq.question}
                  </span>
                  {openIndex === i ? (
                    <Minus className="w-5 h-5 text-brand-sky flex-shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 text-brand-muted flex-shrink-0" />
                  )}
                </button>
                
                <div 
                  className={cn(
                    "px-6 transition-all duration-300 ease-in-out",
                    openIndex === i ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <p className="text-brand-muted leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
