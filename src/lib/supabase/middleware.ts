import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { safeNext } from '@/lib/auth-next'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // IMPORTANT: Avoid writing any logic between createServerClient and
  // supabase.auth.getUser(). A simple mistake could make it very hard to debug
  // issues with users being randomly logged out.

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl

  // API routes and auth handlers handle their own auth/responses and should never be 307 redirected to /
  if (pathname.startsWith('/api') || pathname.startsWith('/auth')) {
    return supabaseResponse
  }

  // Public routes that don't require authentication
  const publicRoutes = ['/', '/login', '/register', '/forgot-password', '/about', '/terms', '/privacy', '/lex-ai']
  const authRoutes = ['/login', '/register']
  // Bab pertama tetap terbuka; guard server page juga memeriksa chapter_number.
  const chapterRoute = pathname.match(/^\/materials\/[^/]+\/chapter\/[^/]+-(\d+)\/?$/)
  const requiresChapterLogin = chapterRoute && Number(chapterRoute[1]) > 1
  const isPublicRoute = !requiresChapterLogin && (
    publicRoutes.includes(pathname) || pathname === '/materials' || pathname.startsWith('/materials/')
  )
  const isAuthRoute = authRoutes.includes(pathname)

  // If user is NOT logged in and trying to access a protected route, redirect to login
  if (!user && !isPublicRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.search = ''
    url.searchParams.set('next', pathname + request.nextUrl.search)
    return NextResponse.redirect(url)
  }

  // If user IS logged in and trying to access auth pages, redirect to dashboard
  if (user && isAuthRoute) {
    const url = request.nextUrl.clone()
    return NextResponse.redirect(new URL(safeNext(request.nextUrl.searchParams.get('next')), request.url))
  }

  return supabaseResponse
}
