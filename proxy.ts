import { NextResponse, type NextRequest } from 'next/server'

import { createSupabaseMiddlewareClient } from '@/lib/supabase-server'

function redirectWithCookies(url: URL, response: NextResponse) {
  const redirectResponse = NextResponse.redirect(url)

  response.cookies.getAll().forEach((cookie) => {
    const { name, value, ...options } = cookie
    redirectResponse.cookies.set(name, value, options)
  })

  return redirectResponse
}

export async function proxy(request: NextRequest) {
  const response = NextResponse.next({ request: { headers: request.headers } })
  const supabase = createSupabaseMiddlewareClient(request, response)
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl

  if (pathname.startsWith('/dashboard') && !user) {
    return redirectWithCookies(new URL('/login', request.url), response)
  }

  if (pathname === '/login' && user) {
    return redirectWithCookies(new URL('/dashboard', request.url), response)
  }

  return response
}

export const config = {
  matcher: ['/dashboard/:path*', '/login'],
}