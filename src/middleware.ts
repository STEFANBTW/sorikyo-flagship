import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient, type CookieOptions } from '@supabase/ssr'

export async function middleware(request: NextRequest) {
  const url = request.nextUrl
  const hostname = request.headers.get('host') || ''
  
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
        return NextResponse.redirect(new URL('/(portal)/login', request.url))
      }
      
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()
        
      if (profile?.role !== 'admin') {
        return NextResponse.redirect(new URL('/', request.url)) // Or a 403 page
      }
      
      if (!url.pathname.startsWith('/api') && !url.pathname.includes('.')) {
         return NextResponse.rewrite(new URL(`/(admin)${url.pathname.replace('/admin', '') || '/'}`, request.url))
      }
    } else {
       // Standard Marketing Domain Routing
       // Rewrite sorikyo.com/anything to /app/(marketing)/anything
       if (!url.pathname.startsWith('/api') && !url.pathname.includes('.')) {
          
          // 4. Geo-IP Currency Detection (Only run on marketing pages)
          // Default to USD if no country is detected
          let country = request.geo?.country || request.headers.get('x-vercel-ip-country') || 'US'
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
