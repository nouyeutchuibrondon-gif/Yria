import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifySessionCookieValue } from './lib/auth'

export async function middleware(request: NextRequest) {
  // Check if the request is for admin routes (except login)
  if (request.nextUrl.pathname.startsWith('/admin') &&
      !request.nextUrl.pathname.startsWith('/admin/login')) {

    // Check for admin session cookie
    const sessionCookie = request.cookies.get('admin-session')

    if (!sessionCookie) {
      // Redirect to login if no session
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }

    try {
      const payload = await verifySessionCookieValue(sessionCookie.value)
      if (!payload || payload.username !== (process.env.ADMIN_USERNAME || 'nouyeutchui')) {
        return NextResponse.redirect(new URL('/admin/login', request.url))
      }

      const now = Date.now()
      const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000
      if (typeof payload.iat !== 'number' || (now - payload.iat) >= sevenDaysInMs) {
        return NextResponse.redirect(new URL('/admin/login', request.url))
      }
    } catch (error) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*']
};