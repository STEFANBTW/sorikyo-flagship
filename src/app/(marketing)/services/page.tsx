import { Metadata } from 'next'
import { ScrollReveal } from "@/components/animations/ScrollReveal"
import { KineticText } from "@/components/animations/KineticText"
import { PricingCard } from "@/components/ui/PricingCard"
import { Button } from "@/components/ui/Button"
import Link from "next/link"
import { Monitor, Layers, ShoppingBag, Database, Search } from "lucide-react"

export const metadata: Metadata = {
  title: 'Services & Pricing',
  description: 'SoriKyo Systems offers premium web engineering services — Digital OS, WebGL Experiences, Headless Commerce, and more. Transparent 3-tier pricing.',
}

export default function ServicesPage() {
  const services = [
    {
      title: "Digital Operating Systems",
      desc: "Custom portals, CRM, and ERPs built on Next.js and Supabase. Streamline your operations with a bespoke system.",
      icon: <Database className="w-6 h-6 text-brand-blue" />
    },
    {
      title: "Immersive WebGL Experiences",
      desc: "Three.js and GSAP fueled marketing sites that command attention and drive conversions through interactive storytelling.",
      icon: <Layers className="w-6 h-6 text-brand-blue" />
    },
    {
      title: "Headless Commerce",
      desc: "High-performance storefronts decoupled from legacy platforms. Blazing fast load times and limitless customization.",
      icon: <ShoppingBag className="w-6 h-6 text-brand-blue" />
    },
    {
      title: "Enterprise Web Applications",
      desc: "Scalable, secure, and accessible SaaS platforms designed for enterprise needs with robust authentication and authz.",
      icon: <Monitor className="w-6 h-6 text-brand-blue" />
    },
    {
      title: "Performance & UX Audits",
      desc: "Deep-dive technical audits to identify bottlenecks, improve Core Web Vitals, and optimize conversion rates.",
      icon: <Search className="w-6 h-6 text-brand-blue" />
    }
  ]

  const pricingTiers = [
    {
      name: "Starter",
      priceNGN: 2400000,
      features: ["Custom Landing Page", "Headless CMS Setup", "Basic Analytics", "1 Month Support"],
    },
    {
      name: "Pro",
      priceNGN: 7200000,
      recommended: true,
      features: ["Full Web Application", "Authentication & DB", "Advanced Animations", "E-commerce Integration"],
    },
    {
      name: "Enterprise",
      priceNGN: 16000000,
      features: ["Custom Infrastructure", "Dedicated Team", "SLA & 24/7 Support", "White-label Solutions"],
    }
  ]

  return (
    <div className="pt-32 pb-24 px-6 relative z-10 min-h-screen bg-background text-foreground">
      <div className="max-w-6xl mx-auto space-y-32">
        
        {/* Header */}
        <div className="space-y-6 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
            <KineticText text="Capabilities & Pricing" as="span" delay={0.1} />
          </h1>
          <p className="text-xl text-brand-muted">
            We engineer high-performance digital solutions tailored to ambitious brands. Transparent pricing. Uncompromising quality.
          </p>
        </div>

        {/* Services Grid */}
        <section className="space-y-12">
          <ScrollReveal>
            <h2 className="text-3xl font-bold tracking-tight text-brand-ghost">Our Services</h2>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <ScrollReveal key={i} delay={i * 0.1} animation="fade-up">
                <div className="p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm h-full hover:border-brand-blue/50 transition-colors group">
                  <div className="mb-6 inline-flex p-3 rounded-xl bg-background border border-border group-hover:border-brand-blue/30 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-brand-ghost">{service.title}</h3>
                  <p className="text-brand-muted leading-relaxed">{service.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="space-y-16 py-16 border-t border-border">
          <ScrollReveal>
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-ghost">
                Transparent Pricing
              </h2>
              <p className="text-brand-muted text-lg max-w-2xl mx-auto">
                No hidden fees. Select a tier that fits your scope, or contact us for a custom engagement.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier, i) => (
              <ScrollReveal key={tier.name} delay={i * 0.15}>
                <PricingCard tier={tier} className="h-full" />
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Enquiry CTA */}
        <section className="py-16 rounded-3xl border border-brand-blue/20 bg-brand-navy/30 backdrop-blur-md relative overflow-hidden text-center space-y-8">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/10 to-transparent pointer-events-none" />
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-brand-ghost">Ready to discuss your project?</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="text-brand-muted max-w-xl mx-auto">
              Fill out our comprehensive onboarding form to provide your brief. Our lead engineers will review it and follow up shortly.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <Button size="lg" variant="solar-eclipse" asChild className="mt-4">
              <Link href="/onboarding">Start the Onboarding Process</Link>
            </Button>
          </ScrollReveal>
        </section>
        
      </div>
    </div>
  )
}
