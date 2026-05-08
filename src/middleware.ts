import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient, type CookieOptions } from '@supabase/ssr'

// ---------------------------------------------------------------------------
// Edge-compatible in-memory rate limiter
// Resets on cold start — sufficient for Vercel free tier (frequent cold starts
// are actually beneficial here). For production scale, swap with Upstash Redis.
// ---------------------------------------------------------------------------
const rateLimitStore = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT_REQUESTS = 15 // max requests per window
const RATE_LIMIT_WINDOW_MS = 60_000 // 60 second window

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitStore.get(ip)

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return false
  }

  if (entry.count >= RATE_LIMIT_REQUESTS) return true

  entry.count++
  return false
}

export default async function proxy(request: NextRequest) {
  const url = request.nextUrl
  const hostname = request.headers.get('host') || ''

  // 0. Rate Limiting — protect sensitive POST endpoints
  const isRateLimitedPath =
    (url.pathname === '/login' || url.pathname.startsWith('/onboarding')) &&
    request.method === 'POST'

  if (isRateLimitedPath) {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown'

    if (isRateLimited(ip)) {
      return new NextResponse(
        JSON.stringify({ error: 'Too many requests. Please wait a moment and try again.' }),
        { status: 429, headers: { 'Content-Type': 'application/json', 'Retry-After': '60' } }
      )
    }
  }
  
  // 1. Determine Zone (Public Marketing vs Client Portal vs Admin)
  const isPortal = hostname.startsWith('portal.') || hostname.includes('-portal.')
  const isAdmin = url.pathname.startsWith('/admin')
  
  // 2. Refresh Supabase Auth Session
  let supabaseResponse = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value,
            ...options,
          })
          supabaseResponse.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value: '',
            ...options,
          })
          supabaseResponse.cookies.set({
            name,
            value: '',
            ...options,
          })
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // 3. Subdomain Routing & Auth Guards
  
  if (isPortal) {
    // If it's the portal subdomain but they're not authenticated and not already on the login page
    if (!user && !url.pathname.startsWith('/login')) {
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect_to', url.pathname)
      return NextResponse.redirect(loginUrl)
    }

    // Rewrite portal.sorikyo.com/anything to /app/(portal)/anything
    // But don't rewrite if it's an API route or static file
    if (!url.pathname.startsWith('/api') && !url.pathname.includes('.')) {
      return NextResponse.rewrite(new URL(`/(portal)${url.pathname === '/' ? '/dashboard' : url.pathname}`, request.url))
    }
  } else {
    // Administrative Guard
    if (isAdmin) {
      if (!user) {
        // Redirect to login page (URL path, not route group path)
        const loginUrl = new URL('/login', request.url)
        loginUrl.searchParams.set('redirect_to', url.pathname)
        return NextResponse.redirect(loginUrl)
      }
      
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()
        
      if (profile?.role !== 'admin') {
        return NextResponse.redirect(new URL('/', request.url))
      }
      
      // Admin is verified — let Next.js handle the /admin/* routes directly
      return supabaseResponse
    } else {
       // Standard Marketing Domain Routing
       // Rewrite sorikyo.com/anything to /app/(marketing)/anything
       if (!url.pathname.startsWith('/api') && !url.pathname.includes('.')) {
          
          // 4. Geo-IP Currency Detection (Only run on marketing pages)
          // Default to USD if no country is detected
          let country = request.headers.get('x-vercel-ip-country') || 'US'
          let currency = 'USD'
          
          if (['NG'].includes(country)) currency = 'NGN'
          else if (['GB'].includes(country)) currency = 'GBP'
          else if (['FR', 'DE', 'IT', 'ES', 'NL', 'BE', 'AT', 'PT', 'FI', 'IE'].includes(country)) currency = 'EUR'
          
          supabaseResponse.cookies.set('NEXT_PUBLIC_CURRENCY', currency, { maxAge: 60 * 60 * 24 * 30 }) // Set for 30 days
          
          // Apply rewrite
          const rewriteUrl = new URL(`/(marketing)${url.pathname}`, request.url)
          rewriteUrl.searchParams.forEach((val, key) => rewriteUrl.searchParams.delete(key)) // Clean up search params to prevent cache bursting if not needed
          
          // Return the specific rewrite, ensuring cookies are attached
          const finalResponse = NextResponse.rewrite(rewriteUrl)
          // Copy cookies from supabaseResponse to finalResponse
          supabaseResponse.cookies.getAll().forEach(cookie => {
             finalResponse.cookies.set(cookie.name, cookie.value)
          })
          
          return finalResponse
       }
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
