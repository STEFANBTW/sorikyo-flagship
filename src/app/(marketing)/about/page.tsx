import { Metadata } from 'next'
import { ScrollReveal } from "@/components/animations/ScrollReveal"
import { KineticText } from "@/components/animations/KineticText"
import { Shield, Zap, Target, Code, Cpu, Terminal } from "lucide-react"

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about SoriKyo Systems — our origin story, core values, and the bleeding-edge technology stack we use to build the top 1% of the web.',
}

export default function AboutPage() {
  const values = [
    {
      title: "Radical Performance",
      desc: "Every millisecond counts. We engineer for speed, smooth 60fps animations, and maximum Core Web Vitals.",
      icon: <Zap className="w-5 h-5 text-brand-teal" />
    },
    {
      title: "Uncompromising Quality",
      desc: "We don't cut corners. Clean architecture, scalable infrastructure, and meticulously crafted interfaces.",
      icon: <Shield className="w-5 h-5 text-brand-teal" />
    },
    {
      title: "Results-Driven",
      desc: "Our systems aren't just beautiful; they are designed to convert visitors into loyal clients.",
      icon: <Target className="w-5 h-5 text-brand-teal" />
    }
  ]

  const tools = [
    { name: "Next.js", category: "Framework", icon: <Terminal className="w-8 h-8" /> },
    { name: "Supabase", category: "Database & Auth", icon: <Database className="w-8 h-8" /> },
    { name: "Three.js", category: "WebGL", icon: <Cpu className="w-8 h-8" /> },
    { name: "GSAP", category: "Animation", icon: <Code className="w-8 h-8" /> },
    { name: "Tailwind CSS", category: "Styling", icon: <Layers className="w-8 h-8" /> },
    { name: "React", category: "UI", icon: <Monitor className="w-8 h-8" /> },
  ]

  return (
    <div className="pt-32 pb-24 px-6 relative z-10 min-h-screen bg-background text-foreground">
      <div className="max-w-4xl mx-auto space-y-32">
        
        {/* Hero */}
        <div className="space-y-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
            <KineticText text="Engineering the Top 1%" as="span" delay={0.1} />
          </h1>
          <p className="text-xl text-brand-muted max-w-2xl mx-auto">
            SoriKyo Systems is a specialized engineering boutique focused on high-performance digital operating systems.
          </p>
        </div>

        {/* Founder Story */}
        <section className="space-y-8">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-brand-ghost border-b border-border pb-4">Our Origin</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="prose prose-invert prose-lg max-w-none text-brand-muted space-y-6">
              <p>
                The modern web has become sluggish. Overburdened by bloated templates, excessive third-party scripts, and generic design systems, most businesses are operating at a fraction of their digital potential.
              </p>
              <p>
                SoriKyo Systems was founded to reject the status quo. We believe that a company&apos;s digital presence should not just be a brochure, but a highly engineered operating system capable of engaging users and accelerating growth.
              </p>
              <p>
                We blend bleeding-edge web technologies—like WebGL, GSAP, and Next.js—with robust backend infrastructure using Supabase. The result is a seamless, cinematic digital experience that loads instantly and scales endlessly.
              </p>
            </div>
          </ScrollReveal>
        </section>

        {/* Core Values */}
        <section className="space-y-12">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-brand-ghost border-b border-border pb-4">Core Values</h2>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-navy border border-brand-blue/30 flex items-center justify-center">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-brand-ghost">{value.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed">{value.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="space-y-12 pb-16">
          <ScrollReveal>
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-brand-ghost">Our Arsenal</h2>
              <p className="text-brand-muted">The technologies we use to forge our digital systems.</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {tools.map((tool, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="flex flex-col items-center p-6 rounded-2xl border border-border bg-card/50 hover:bg-card hover:border-brand-blue/50 transition-all text-center group cursor-default">
                  <div className="text-brand-muted group-hover:text-brand-blue transition-colors mb-4">
                    {tool.icon}
                  </div>
                  <h4 className="font-semibold text-brand-ghost">{tool.name}</h4>
                  <span className="text-xs text-brand-muted uppercase tracking-wider mt-1">{tool.category}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}

function Database(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>
}

function Layers(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>
}

function Monitor(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>
}
