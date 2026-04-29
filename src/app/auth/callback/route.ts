import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

/**
 * This route handles the OAuth callback and Magic Link redirects.
 * Supabase exchanges the `code` for a session and sets the auth cookies.
 * The user is then redirected to their dashboard (or a custom next URL).
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")
  const next = searchParams.get("next") ?? "/dashboard"

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      // Successfully authenticated — redirect to dashboard
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // Something went wrong — redirect back to login with an error
  console.error("[auth/callback] Code exchange failed")
  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`)
}
