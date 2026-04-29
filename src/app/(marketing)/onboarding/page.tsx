"use client"

import * as React from "react"
import { useOnboardingStore, type OnboardingStep } from "@/lib/store/onboarding"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { cn } from "@/lib/utils"
import { submitOnboarding } from "@/app/actions/onboarding"
// Ensure this imports GSAP dynamically or safely
import { KineticText } from "@/components/animations/KineticText"

export default function OnboardingPage() {
  const { step, data, setStep, updateData } = useOnboardingStore()
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState("")
  const supabase = createClient()

  // Prevent hydration mismatch
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  const handleSubmit = async () => {
    setLoading(true)
    setError("")

    try {
      // 1. Write lead to Supabase via Server Action
      await submitOnboarding(data)

      // 2. Trigger Welcome Email
      const emailRes = await fetch("/api/emails/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          name: data.name,
          projectType: data.project_type,
          template: "welcome"
        })
      })

      if (!emailRes.ok) {
        console.warn("Email trigger failed, but lead was captured")
        // Proceed to success anyway so the user isn't confused, as their data is safe
      }

      setStep("success")
    } catch (err: any) {
      console.error("Onboarding submission failed:", err)
      setError(err.message || "Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const QuestionBlock = ({ 
    title, desc, children, onNext, backStep, disableNext 
  }: { 
    title: string, desc?: string, children: React.ReactNode, onNext: () => void, backStep?: OnboardingStep, disableNext?: boolean 
  }) => (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-in slide-in-from-right-16 fade-in duration-500">
      <div className="space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">{title}</h2>
        {desc && <p className="text-lg text-zinc-400">{desc}</p>}
      </div>
      
      <div className="pt-4">{children}</div>
      
      {error && <p className="text-red-500 text-sm mt-4">{error}</p>}

      <div className="flex items-center gap-4 pt-8">
        {backStep && (
          <Button variant="ghost" onClick={() => setStep(backStep)} className="h-14 px-6 gap-2">
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>
        )}
        <Button 
          variant="solar-eclipse" 
          size="lg" 
          onClick={onNext} 
          disabled={disableNext || loading}
          className="h-14 px-8 text-lg ml-auto min-w-[140px]"
        >
          {loading ? "Processing..." : (
            <>Continue <ArrowRight className="w-5 h-5 ml-2" /></>
          )}
        </Button>
      </div>
    </div>
  )

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-black flex flex-col pt-24 pb-12 px-6">
      {/* Progress Bar */}
      {step !== "success" && (
        <div className="fixed top-0 left-0 w-full h-1 bg-zinc-900 z-50">
          <div 
            className="h-full bg-orange-500 transition-all duration-500"
            style={{ 
              width: `${
                step === "name" ? 15 : 
                step === "email" ? 30 : 
                step === "company" ? 45 : 
                step === "project_type" ? 60 : 
                step === "budget" ? 80 : 95
              }%` 
            }}
          />
        </div>
      )}

      <div className="flex-1 flex items-center justify-center">
        {step === "name" && (
          <QuestionBlock 
            title="Let's start with your name." 
            onNext={() => setStep("email")}
            disableNext={!data.name.trim()}
          >
            <Input 
              value={data.name} 
              onChange={(e) => updateData({ name: e.target.value })} 
              autoFocus 
              className="text-2xl h-16 bg-transparent border-0 border-b border-zinc-800 rounded-none px-0 focus-visible:ring-0 focus-visible:border-orange-500" 
              placeholder="Elon Musk" 
            />
          </QuestionBlock>
        )}

        {step === "email" && (
          <QuestionBlock 
            title={`Nice to meet you, ${data.name.split(' ')[0]}. What's your email?`} 
            desc="We'll send the onboarding details here."
            backStep="name"
            onNext={() => setStep("company")}
            disableNext={!data.email.includes("@")}
          >
            <Input 
              type="email"
              value={data.email} 
              onChange={(e) => updateData({ email: e.target.value })} 
              autoFocus 
              className="text-2xl h-16 bg-transparent border-0 border-b border-zinc-800 rounded-none px-0 focus-visible:ring-0 focus-visible:border-orange-500" 
              placeholder="elon@x.com" 
            />
          </QuestionBlock>
        )}

        {step === "company" && (
          <QuestionBlock 
            title="What company do you represent?"
            backStep="email"
            onNext={() => setStep("project_type")}
            disableNext={!data.company.trim()}
          >
            <div className="space-y-6">
              <Input 
                value={data.company} 
                onChange={(e) => updateData({ company: e.target.value })} 
                autoFocus 
                className="text-2xl h-16 bg-transparent border-0 border-b border-zinc-800 rounded-none px-0 focus-visible:ring-0 focus-visible:border-orange-500" 
                placeholder="Company Name" 
              />
              <Input 
                value={data.url} 
                onChange={(e) => updateData({ url: e.target.value })} 
                className="text-2xl h-16 bg-transparent border-0 border-b border-zinc-800 rounded-none px-0 focus-visible:ring-0 focus-visible:border-orange-500" 
                placeholder="Website URL (optional)" 
              />
            </div>
          </QuestionBlock>
        )}

        {step === "project_type" && (
          <QuestionBlock 
            title="What are we building?"
            backStep="company"
            onNext={() => setStep("budget")}
            disableNext={!data.project_type}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["Marketing/Campaign Site", "Web Application / SaaS", "E-Commerce", "Internal Tools / Admin", "Mobile App (React Native)", "Design System / Audit"].map((type) => (
                <button
                  key={type}
                  onClick={() => updateData({ project_type: type })}
                  className={cn(
                    "text-left p-6 rounded-xl border transition-all text-sm font-medium",
                    data.project_type === type 
                      ? "border-orange-500 bg-orange-500/10 text-orange-400" 
                      : "border-zinc-800 bg-zinc-950/50 text-zinc-400 hover:bg-zinc-900 hover:border-zinc-700 hover:text-white"
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </QuestionBlock>
        )}

        {step === "budget" && (
          <QuestionBlock 
            title="What is the allocated budget?"
            desc="This helps us propose the right team and architecture."
            backStep="project_type"
            onNext={() => setStep("notes")}
            disableNext={!data.budget_range}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["<$10k", "$10k - $25k", "$25k - $50k", "$50k - $100k", "$100k+"].map((tier) => (
                <button
                  key={tier}
                  onClick={() => updateData({ budget_range: tier })}
                  className={cn(
                    "text-left p-6 rounded-xl border transition-all text-sm font-medium",
                    data.budget_range === tier 
                      ? "border-orange-500 bg-orange-500/10 text-orange-400" 
                      : "border-zinc-800 bg-zinc-950/50 text-zinc-400 hover:bg-zinc-900 hover:border-zinc-700 hover:text-white"
                  )}
                >
                  {tier}
                </button>
              ))}
            </div>
          </QuestionBlock>
        )}

        {step === "notes" && (
          <QuestionBlock 
            title="Any final details?"
            desc="Timelines, tech stack requirements, similar products you admire."
            backStep="budget"
            onNext={handleSubmit}
          >
            <textarea 
              value={data.notes}
              onChange={(e) => updateData({ notes: e.target.value })}
              className="w-full h-40 bg-transparent border border-zinc-800 rounded-xl p-6 focus-visible:ring-1 focus-visible:ring-orange-500 text-lg resize-none"
              placeholder="Tell us more about your vision..."
            />
          </QuestionBlock>
        )}

        {step === "success" && (
          <div className="w-full max-w-2xl mx-auto text-center space-y-8 animate-in zoom-in-95 duration-700">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-500/10 text-green-500 mb-4">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              SoriKyo has received your brief.
            </h2>
            
            <p className="text-xl text-zinc-400 max-w-lg mx-auto mb-10">
              We've sent a welcome email to <span className="text-white">{data.email}</span>. 
              Our lead engineers are reviewing your requirements and will reach out shortly.
            </p>

            <Button variant="outline" size="lg" className="h-14 px-8" asChild>
              <a href="/">Return to Home</a>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
