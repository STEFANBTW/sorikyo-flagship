import { HeroCanvas } from "@/components/webgl/HeroCanvas"
import { AmbientOrbs } from "@/components/animations/AmbientOrbs"
import { KineticText } from "@/components/animations/KineticText"
import { ScrollReveal } from "@/components/animations/ScrollReveal"
import { Button } from "@/components/ui/Button"
import { PricingCard } from "@/components/ui/PricingCard"
import { SocialProofTicker } from "@/components/marketing/SocialProofTicker"
import { StatsBar } from "@/components/marketing/StatsBar"
import { ProcessStrip } from "@/components/marketing/ProcessStrip"
import { Testimonials } from "@/components/marketing/Testimonials"
import { CTABanner } from "@/components/marketing/CTABanner"
import { FAQ } from "@/components/marketing/FAQ"
import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, ArrowDown, ArrowRight } from "lucide-react"

export default async function Home() {
  const supabase = await createClient()
  
  // Fetch featured work
  const { data: featuredCases } = await supabase
    .from("portfolio_cases")
    .select("*")
    .eq("published", true)
    .limit(3)
    .order("created_at", { ascending: false })

  const pricingTiers = [
    {
      name: "Starter",
      priceNGN: 2500000,
      features: ["Custom Landing Page", "Headless CMS Setup", "Basic Analytics", "1 Month Support"],
    },
    {
      name: "Pro",
      priceNGN: 6500000,
      recommended: true,
      features: ["Full Web Application", "Authentication & DB", "Advanced Animations", "E-commerce Integration"],
    },
    {
      name: "Enterprise",
      priceNGN: 15000000,
      features: ["Custom Infrastructure", "Dedicated Team", "SLA & 24/7 Support", "White-label Solutions"],
    }
  ]

  const services = [
    { title: "Digital Operating Systems", desc: "Custom portals, CRM, and ERPs built on Next.js and Supabase." },
    { title: "Immersive WebGL Experiences", desc: "Three.js and GSAP fueled marketing sites that command attention." },
    { title: "Headless Commerce", desc: "High-performance storefronts decoupled from legacy platforms." },
    { title: "Mobile Engineering", desc: "Native-quality iOS and Android apps built with React Native." },
    { title: "UI/UX Design Systems", desc: "Scalable design architectures that unify your brand across all platforms." }
  ]

  return (
    <div className="relative min-h-screen">
      <div id="marketing-home-page">
        
        {/* Hero Section */}
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
          <AmbientOrbs />
          <HeroCanvas />
          
          <div className="max-w-5xl text-center space-y-8 z-10">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-tight perspective-1000">
              <KineticText 
                text="Engineering the" 
                as="span" 
                className="block mb-2 text-white" 
                delay={0.1}
              />
              <KineticText 
                text="Top 1% of the Web." 
                as="span" 
                className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-sky to-brand-blue pb-2" 
                delay={0.4}
              />
            </h1>
            
            <ScrollReveal animation="fade-up" delay={1.2}>
              <p className="text-lg md:text-xl text-brand-muted max-w-2xl mx-auto">
                An ultra-premium web design agency in Nigeria, powered by a global collective of elite engineering talent. Setting the standard for high-performance website design in Lagos and beyond.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={1.4}>
              <div className="pt-8 flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" variant="solar-eclipse" asChild>
                  <Link href="/onboarding">Start a Project</Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-background/20 backdrop-blur-md border-brand-blue/30 text-brand-ghost" asChild>
                  <Link href="/portfolio">See Our Work</Link>
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={2.0} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
              <div className="flex flex-col items-center gap-2 text-brand-sky/50 animate-bounce">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
                <ArrowDown className="w-4 h-4" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Social Proof Ticker */}
        <SocialProofTicker />

        {/* Stats Section */}
        <StatsBar />

        {/* Services Section */}
        <section id="services" className="py-32 bg-background relative z-10 border-y border-border">
          <div className="container px-6">
            <ScrollReveal>
              <div className="text-center mb-20 space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-brand-ghost">
                  Our Capabilities
                </h2>
                <p className="text-brand-muted text-lg max-w-2xl mx-auto">
                  We don't just build websites. We engineer high-performance business engines.
                </p>
              </div>
            </ScrollReveal>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <ScrollReveal key={i} delay={i * 0.1} animation="fade-up">
                  <div className="p-10 rounded-3xl border border-border bg-card/50 backdrop-blur-sm h-full hover:border-brand-sky/50 transition-all duration-500 group flex flex-col">
                    <h3 className="text-2xl font-bold mb-4 text-brand-ghost group-hover:text-brand-sky transition-colors">{service.title}</h3>
                    <p className="text-brand-muted mb-8 flex-1 leading-relaxed">{service.desc}</p>
                    <Link href="/services" className="text-sm font-bold text-brand-sky flex items-center gap-2 hover:gap-3 transition-all">
                      Learn More <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Work Section */}
        <section id="portfolio" className="py-32 bg-zinc-950 relative z-10">
          <div className="container px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <ScrollReveal>
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-brand-ghost">
                    Featured Work
                  </h2>
                  <p className="text-brand-muted text-lg max-w-xl">
                    A selection of premium digital products engineered for global impact.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <Button variant="ghost" className="text-brand-sky hover:text-white group" asChild>
                  <Link href="/portfolio">
                    View All Projects <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </ScrollReveal>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {featuredCases && featuredCases.length > 0 ? (
                featuredCases.map((project, i) => (
                  <ScrollReveal key={project.id} delay={i * 0.15}>
                    <Link href={`/portfolio/${project.slug}`} className="group block">
                      <div className="aspect-[16/10] rounded-3xl overflow-hidden border border-border bg-card mb-6 relative">
                        {project.thumbnail_url ? (
                          <Image 
                            src={project.thumbnail_url} 
                            alt={project.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-brand-muted uppercase tracking-widest text-xs font-bold">
                            Case Study
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-brand-sky uppercase tracking-widest">{project.category}</p>
                        <h3 className="text-2xl font-bold text-brand-ghost group-hover:text-brand-sky transition-colors">{project.title}</h3>
                      </div>
                    </Link>
                  </ScrollReveal>
                ))
              ) : (
                [1, 2, 3].map((_, i) => (
                  <div key={i} className="aspect-[16/10] rounded-3xl bg-card/50 border border-dashed border-border flex items-center justify-center text-brand-muted italic">
                    Placeholder Project {i + 1}
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <ProcessStrip />

        {/* Pricing Section */}
        <section id="pricing" className="py-32 bg-background relative z-10 border-y border-border">
          <div className="container px-6">
            <ScrollReveal>
              <div className="text-center mb-20 space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-brand-ghost">
                  Transparent Pricing
                </h2>
                <p className="text-brand-muted text-lg max-w-2xl mx-auto">
                  Premium engineering with predictable costs. No hidden fees.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {pricingTiers.map((tier, i) => (
                <ScrollReveal key={tier.name} delay={i * 0.15}>
                  <PricingCard tier={tier} className="h-full border-border/50" />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <Testimonials />

        {/* FAQ Section */}
        <FAQ />

        {/* CTA Banner */}
        <CTABanner />

      </div>
    </div>
  )
}
