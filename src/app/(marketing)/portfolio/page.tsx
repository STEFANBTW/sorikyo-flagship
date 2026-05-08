import { ScrollReveal } from "@/components/animations/ScrollReveal"
import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { TiltCard } from "@/components/ui/TiltCard"
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'SoriKyo Systems portfolio — case studies of digital operating systems, commerce platforms, and immersive web applications engineered for global impact.',
}

export const revalidate = 3600 // ISR revalidate every hour

export default async function PortfolioPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const supabase = await createClient()
  const resolvedParams = await searchParams
  const activeCategory = resolvedParams.category

  // Build the main query
  let query = supabase
    .from("portfolio_cases")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false })

  if (activeCategory && activeCategory !== "All") {
    query = query.eq("category", activeCategory)
  }

  const { data: cases } = await query

  // Fetch all to get unique categories for the filter bar
  const { data: allCases } = await supabase.from("portfolio_cases").select("category").eq("published", true)
  const categories = ["All", ...Array.from(new Set(allCases?.map(c => c.category).filter(Boolean)))]

  return (
    <div className="pt-32 pb-24 px-6 relative z-10 min-h-screen bg-background text-foreground">
      <div className="max-w-6xl mx-auto space-y-16">
        
        <div className="space-y-6 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-brand-ghost">
            Selected Works
          </h1>
          <p className="text-xl text-brand-muted">
            Case studies of digital operating systems, commerce platforms, and web applications engineered by SoriKyo.
          </p>
        </div>

        {/* Filter Bar */}
        {categories.length > 1 && (
          <ScrollReveal delay={0.1}>
            <div className="flex flex-wrap gap-3 pb-4">
              {categories.map((cat) => {
                const isActive = (activeCategory === cat) || (!activeCategory && cat === "All")
                return (
                  <Link 
                    key={cat} 
                    href={cat === "All" ? "/portfolio" : `/portfolio?category=${encodeURIComponent(cat)}`}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                      isActive 
                        ? "bg-brand-blue text-white border border-brand-blue" 
                        : "bg-card border border-border text-brand-muted hover:text-white hover:border-brand-blue/50"
                    }`}
                  >
                    {cat}
                  </Link>
                )
              })}
            </div>
          </ScrollReveal>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases && cases.length > 0 ? (
            cases.map((project, i) => (
              <ScrollReveal key={project.id} delay={i * 0.1}>
                <TiltCard>
                  <Link href={`/portfolio/${project.slug}`} className="group block h-full">
                    <div className="aspect-[4/3] rounded-2xl border border-border bg-card mb-6 overflow-hidden relative">
                      {project.thumbnail_url ? (
                        /* Using Image component for optimization */
                        <Image 
                          src={project.thumbnail_url} 
                          alt={project.title}
                          fill
                          className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-brand-muted bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-card to-background">
                          No image provided
                        </div>
                      )}
                      <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-transparent transition-colors duration-500" />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-brand-sky">{project.category}</p>
                        <ArrowUpRight className="w-5 h-5 text-brand-muted group-hover:text-brand-ghost transition-colors group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                      <h2 className="text-2xl font-bold text-brand-ghost group-hover:text-brand-ice transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-brand-muted line-clamp-2">
                        {project.summary}
                      </p>
                    </div>
                  </Link>
                </TiltCard>
              </ScrollReveal>
            ))
          ) : (
            <div className="col-span-full py-24 text-center border border-dashed border-border rounded-3xl bg-card/50">
              <div className="text-brand-muted text-lg mb-4">No portfolio cases found.</div>
              <p className="text-sm text-brand-muted/70">Check back later or try a different category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
