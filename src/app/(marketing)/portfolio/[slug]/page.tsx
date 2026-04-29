import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { ScrollReveal } from "@/components/animations/ScrollReveal"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export const revalidate = 3600

export async function generateStaticParams() {
  const supabase = await createClient()
  const { data: cases } = await supabase
    .from("portfolio_cases")
    .select("slug")
    .eq("published", true)

  return cases?.map((c) => ({ slug: c.slug })) || []
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  
  const supabase = await createClient()
  const { data: project } = await supabase
    .from("portfolio_cases")
    .select("*")
    .eq("slug", slug)
    .single()

  if (!project) notFound()

  return (
    <div className="pt-32 pb-24 px-6 relative z-10 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* Back Link */}
        <ScrollReveal>
          <Link href="/portfolio" className="inline-flex items-center text-sm text-zinc-500 hover:text-white transition-colors mb-12">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Portfolio
          </Link>
        </ScrollReveal>

        {/* Header */}
        <ScrollReveal animation="fade-up" delay={0.1}>
          <div className="space-y-6">
            <p className="text-orange-500 font-semibold tracking-wide uppercase text-sm">
              {project.category}
            </p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white leading-tight">
              {project.title}
            </h1>
            <p className="text-2xl text-zinc-400">
              {project.summary}
            </p>
          </div>
        </ScrollReveal>

        {/* Hero Image */}
        {project.thumbnail_url && (
          <ScrollReveal animation="zoom-in" delay={0.2}>
            <div className="aspect-video w-full rounded-3xl overflow-hidden border border-white/10 relative">
              <Image 
                src={project.thumbnail_url} 
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>
        )}

        <div className="grid md:grid-cols-3 gap-12 pt-12 border-t border-white/10">
          
          {/* Metadata Sidebar */}
          <div className="space-y-8">
            <ScrollReveal delay={0.3}>
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">Client</h3>
                <p className="text-lg text-white font-medium">{project.client_name}</p>
              </div>
            </ScrollReveal>
            
            {project.results && (
              <ScrollReveal delay={0.4}>
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">Impact</h3>
                  <div className="space-y-4">
                    {Object.entries(project.results).map(([key, value]) => (
                      <div key={key} className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20">
                        <div className="text-3xl font-bold text-orange-400 mb-1">{String(value)}</div>
                        <div className="text-sm text-orange-200 capitalize">{key.replace(/_/g, " ")}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-16">
            <ScrollReveal delay={0.3}>
              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white">The Challenge</h2>
                <div className="prose prose-invert prose-lg max-w-none text-zinc-400 leading-relaxed">
                  <p>{project.challenge}</p>
                </div>
              </section>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <section className="space-y-6">
                <h2 className="text-3xl font-bold text-white">The Solution</h2>
                <div className="prose prose-invert prose-lg max-w-none text-zinc-400 leading-relaxed">
                  <p>{project.solution}</p>
                </div>
              </section>
            </ScrollReveal>
          </div>
          
        </div>

        {/* CTA */}
        <ScrollReveal animation="fade-up" delay={0.5}>
          <div className="text-center pt-24 border-t border-white/10">
            <h2 className="text-3xl font-bold mb-6">Need similar results?</h2>
            <Link href="/onboarding" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full bg-white text-black hover:bg-zinc-200 transition-colors">
              Start Your Project
            </Link>
          </div>
        </ScrollReveal>

      </div>
    </div>
  )
}
