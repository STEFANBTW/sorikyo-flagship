"use client"

import * as React from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [sent, setSent] = React.useState(false)
  const [errorMessage, setErrorMessage] = React.useState("")
  const supabase = createClient()

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMessage("")

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      })

      if (error) throw error
      setSent(true)
    } catch (error: any) {
      setErrorMessage(error.message || "Failed to send reset email. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8 bg-zinc-950 p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] aspect-square bg-brand-blue/10 rounded-full blur-[100px] pointer-events-none -z-10" />

        {sent ? (
          <div className="text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
            <h1 className="text-xl font-semibold text-white">Check your email</h1>
            <p className="text-sm text-zinc-400">
              We sent a password reset link to <strong className="text-white">{email}</strong>.
              Check your inbox and follow the link to set a new password.
            </p>
            <p className="text-xs text-zinc-600">
              Didn&apos;t receive it? Check your spam folder or{" "}
              <button
                onClick={() => setSent(false)}
                className="text-brand-sky hover:text-white transition-colors"
              >
                try again
              </button>
              .
            </p>
          </div>
        ) : (
          <>
            <div className="text-center space-y-2">
              <div className="font-bold text-2xl tracking-tighter text-white mb-6">SoriKyo.</div>
              <h1 className="text-2xl font-semibold tracking-tight text-white">Reset password</h1>
              <p className="text-sm text-zinc-400">
                Enter your email and we&apos;ll send you a reset link.
              </p>
            </div>

            <form onSubmit={handleReset} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-zinc-300">
                  Email address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="bg-zinc-900 border-zinc-800 focus-visible:ring-brand-sky w-full h-12"
                />
              </div>

              {errorMessage && (
                <p className="text-sm text-red-400 text-center">{errorMessage}</p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-white text-black hover:bg-zinc-200 transition-colors font-medium"
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </Button>
            </form>

            <Link
              href="/login"
              className="flex items-center justify-center gap-2 text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to sign in
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
