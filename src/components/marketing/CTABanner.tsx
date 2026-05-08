"use client"

import React from "react"
import { ScrollReveal } from "@/components/animations/ScrollReveal"
import { Button } from "@/components/ui/Button"
import Link from "next/link"
import { ArrowRight, MessageSquare } from "lucide-react"

export function CTABanner() {
  return (
    <section className="py-32 container px-6 relative z-10">
      <ScrollReveal animation="zoom-in">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-blue p-12 md:p-24 text-center space-y-10 shadow-2xl shadow-brand-blue/20">
          {/* Animated Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-sky rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
          </div>

          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
              Ready to build something <br className="hidden md:block" /> that actually works?
            </h2>
            <p className="text-xl text-brand-ice/80 max-w-2xl mx-auto">
              Our engineering team is ready to scale your vision. Start your onboarding today and get a technical proposal within 48 hours.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" variant="solar-eclipse" className="h-16 px-10 text-lg group bg-white text-brand-blue hover:bg-brand-ghost" asChild>
              <Link href="/onboarding">
                Start a Project <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-16 px-10 text-lg border-white/30 text-white hover:bg-white/10" asChild>
              <a href="https://wa.me/234XXXXXXXXXX" target="_blank" rel="noopener noreferrer">
                <MessageSquare className="mr-2 w-5 h-5" /> Talk to Us
              </a>
            </Button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
