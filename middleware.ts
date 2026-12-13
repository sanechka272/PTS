import { NextRequest, NextResponse } from 'next/server'
const canonicalHost = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://pts.oleksandr9german.workers.dev').host.toLowerCase()
export function middleware(request:NextRequest) {
  const response=NextResponse.next()
  const host=(request.headers.get('host') || request.nextUrl.host).toLowerCase()
  // This includes preview versions, staging and localhost. Do not redirect them.
  if(host!==canonicalHost || request.nextUrl.pathname==='/next-move-404') response.headers.set('X-Robots-Tag','noindex, nofollow')
  response.headers.set('X-Content-Type-Options','nosniff')
  response.headers.set('Referrer-Policy','strict-origin-when-cross-origin')
  return response
}
export const config={matcher:['/((?!_next/static|_next/image|favicon.ico|.*\\.[a-zA-Z0-9]+$).*)']}
