import { Metadata } from 'next'
import { ScrollReveal } from "@/components/animations/ScrollReveal"
import { KineticText } from "@/components/animations/KineticText"
import { ArrowRight, Database, Globe, Lock, Server, Zap } from "lucide-react"

export const metadata: Metadata = {
  title: 'Architecture',
  description: 'Explore the SoriKyo technology stack — edge delivery, WebGL interaction, PostgreSQL relational engine, and zero-trust authentication.',
}

export default function ArchitecturePage() {
  const tiers = [
    {
      title: "Edge Delivery Network",
      icon: <Globe className="w-6 h-6 text-orange-400" />,
      description: "Next.js App Router deployed globally on Vercel's Edge Network. Content is cached at the edge for sub-50ms Time to First Byte (TTFB).",
      technologies: ["Next.js 15", "React 19 Server Components", "Vercel Edge Regions"]
    },
    {
      title: "Interaction Layer",
      icon: <Zap className="w-6 h-6 text-orange-400" />,
      description: "High-performance GPU-accelerated rendering using WebGL and GSAP, cleanly orchestrated without impacting core web vitals.",
      technologies: ["GSAP timeline", "Three.js / React Three Fiber", "Tailwind CSS v4"]
    },
    {
      title: "Relational Engine",
      icon: <Database className="w-6 h-6 text-orange-400" />,
      description: "PostgreSQL database providing strict ACID compliance and Row Level Security for multi-tenant data isolation.",
      technologies: ["Supabase", "PostgreSQL 15+", "pg_vector"]
    },
    {
      title: "Authentication & AuthZ",
      icon: <Lock className="w-6 h-6 text-orange-400" />,
      description: "Secure JWT-based authentication with Magic Links and OAuth, mapped directly to PostgreSQL roles.",
      technologies: ["Supabase Auth", "HTTP-Only Cookies", "Row Level Security"]
    }
  ]

  return (
    <div className="pt-32 pb-24 px-6 relative z-10">
      <div className="max-w-4xl mx-auto space-y-24">
        
        {/* Header */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
            <KineticText text="The SoriKyo Stack" as="span" delay={0.1} />
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl">
            We don't build websites. We engineer high-performance digital operating systems. 
            Here is the anatomy of a SoriKyo build.
          </p>
        </div>

        {/* 3-Tier Architecture Diagram (CSS-styled) */}
        <ScrollReveal animation="fade-up" delay={0.3}>
          <div className="relative p-8 md:p-12 border border-white/10 bg-zinc-950 rounded-3xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-50" />
            
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 z-10">
              <div className="flex-1 space-y-4 text-center">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <div className="font-semibold">Vercel Edge</div>
              </div>
              
              <ArrowRight className="text-zinc-500 hidden md:block w-8 h-8 flex-shrink-0 animate-pulse" />
              <div className="h-8 w-[2px] bg-zinc-800 md:hidden" />

              <div className="flex-1 space-y-4 text-center">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-orange-500/20 border border-orange-500/50 flex items-center justify-center shadow-[0_0_30px_rgba(249,115,22,0.3)]">
                  <Server className="w-8 h-8 text-orange-400" />
                </div>
                <div className="font-semibold text-orange-400">Next.js Server</div>
              </div>

              <ArrowRight className="text-zinc-500 hidden md:block w-8 h-8 flex-shrink-0 animate-pulse" />
              <div className="h-8 w-[2px] bg-zinc-800 md:hidden" />

              <div className="flex-1 space-y-4 text-center">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center">
                  <Database className="w-8 h-8 text-white" />
                </div>
                <div className="font-semibold">Supabase PG</div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Details Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {tiers.map((tier, i) => (
            <ScrollReveal key={tier.title} delay={i * 0.1}>
              <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] h-full hover:bg-white/[0.04] transition-colors">
                <div className="mb-6 inline-flex p-3 rounded-xl bg-black border border-white/10">
                  {tier.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{tier.title}</h3>
                <p className="text-zinc-400 mb-6 text-sm leading-relaxed">
                  {tier.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {tier.technologies.map(tech => (
                    <span key={tech} className="px-3 py-1 rounded-full bg-white/5 text-xs text-zinc-300 border border-white/10">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal animation="fade-up">
          <div className="text-center pt-12 border-t border-white/10">
            <h2 className="text-2xl font-bold mb-6">Ready to upgrade your infrastructure?</h2>
            <a href="/onboarding" className="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold rounded-full bg-white text-black hover:bg-zinc-200 transition-colors">
              Begin Technical Audit
            </a>
          </div>
        </ScrollReveal>

      </div>
    </div>
  )
}
