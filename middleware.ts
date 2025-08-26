import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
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
      // Basic validation
      const sessionData = Buffer.from(sessionCookie.value, 'base64').toString()
      const [username, timestamp] = sessionData.split(':')

      const sessionTime = parseInt(timestamp)
      const now = Date.now()
      const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000

      // Check if session is valid
      if (username !== 'bruns' || (now - sessionTime) >= sevenDaysInMs) {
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