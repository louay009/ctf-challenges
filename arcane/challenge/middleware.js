// middleware.js
import { NextResponse } from 'next/server'

export function middleware(request) {
  const { pathname } = request.nextUrl
  const isAuthenticated = request.cookies.get('authToken') === 'secret-token'

  if (pathname.startsWith('/protected') && !isAuthenticated) {
    const url = request.nextUrl.clone()

    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}
