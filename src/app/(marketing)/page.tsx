import { HeroCanvas } from "@/components/webgl/HeroCanvas"
import { KineticText } from "@/components/animations/KineticText"
import { ScrollReveal } from "@/components/animations/ScrollReveal"
import { Button } from "@/components/ui/Button"
import { PricingCard } from "@/components/ui/PricingCard"
import Link from "next/link"

export default function Home() {
  const pricingTiers = [
    {
      name: "Starter",
      price: 1500,
      currency: "USD",
      features: ["Custom Landing Page", "Headless CMS Setup", "Basic Analytics", "1 Month Support"],
    },
    {
      name: "Pro",
      price: 4500,
      currency: "USD",
      recommended: true,
      features: ["Full Web Application", "Authentication & DB", "Advanced Animations", "E-commerce Integration"],
    },
    {
      name: "Enterprise",
      price: 10000,
      currency: "USD",
      features: ["Custom Infrastructure", "Dedicated Team", "SLA & 24/7 Support", "White-label Solutions"],
    }
  ]

  return (
    <div className="relative min-h-screen">
      {/* Target for GSAP MatchMedia scoping */}
      <div id="marketing-home-page">
        
        {/* Hero Section */}
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
          <HeroCanvas />
          
          <div className="max-w-5xl text-center space-y-8 z-10">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-tight perspective-1000">
              <KineticText 
                text="Engineering the" 
                as="span" 
                className="block mb-2" 
                delay={0.1}
              />
              <KineticText 
                text="Top 1% of the Web." 
                as="span" 
                className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600 pb-2" 
                delay={0.4}
              />
            </h1>
            
            <ScrollReveal animation="fade-up" delay={1.2}>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                An ultra-premium web design agency in Nigeria, powered by a global collective of elite engineering talent. Setting the standard for high-performance website design in Lagos and beyond.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={1.4}>
              <div className="pt-8 flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" variant="solar-eclipse" asChild>
                  <Link href="/onboarding">Start a Project</Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-background/20 backdrop-blur-md" asChild>
                  <Link href="/architecture">View Architecture</Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32 bg-background relative z-10 border-t">
          <div className="container px-6">
            <ScrollReveal>
              <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center tracking-tight">
                Our Capabilities
              </h2>
            </ScrollReveal>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Digital Operating Systems", desc: "Custom portals, CRM, and ERPs built on Next.js and Supabase." },
                { title: "Immersive WebGL Experiences", desc: "Three.js and GSAP fueled marketing sites that command attention." },
                { title: "Headless Commerce", desc: "High-performance storefronts decoupled from legacy platforms." }
              ].map((service, i) => (
                <ScrollReveal key={i} delay={i * 0.1} animation="fade-up" triggerOffset="top 85%">
                  <div className="p-8 rounded-2xl border bg-card/50 backdrop-blur-sm h-full hover:border-primary/50 transition-colors">
                    <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                    <p className="text-muted-foreground">{service.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-32 bg-zinc-950 relative z-10 border-t">
          <div className="container px-6">
            <ScrollReveal>
              <div className="text-center mb-16 space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                  Transparent Pricing
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Premium engineering with predictable costs. No hidden fees.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {pricingTiers.map((tier, i) => (
                <ScrollReveal key={tier.name} delay={i * 0.15} triggerOffset="top 80%">
                  <PricingCard tier={tier} className="h-full" />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}
