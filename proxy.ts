// proxy.ts (at project root, or src/proxy.ts if using src/)
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const SUBDOMAIN_HOST = 'led2lead.inhousewitharovictor.com'

export function proxy(request: NextRequest) {
  const rawHost = request.headers.get('host') || ''
  const host = rawHost.toLowerCase().split(':')[0]
  const url = request.nextUrl.clone()

  const isLed2LeadHost =
    host === SUBDOMAIN_HOST || host.startsWith('led2lead.')

  if (!isLed2LeadHost) {
    return NextResponse.next()
  }

  // Serve Led2Lead's route icon when browsers ask for /favicon.ico on the subdomain
  if (url.pathname === '/favicon.ico') {
    url.pathname = '/led2lead/icon'
    return NextResponse.rewrite(url)
  }

  if (
    url.pathname.startsWith('/_next') ||
    url.pathname.startsWith('/api') ||
    url.pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  const alreadyScoped =
    url.pathname === '/led2lead' || url.pathname.startsWith('/led2lead/')

  if (!alreadyScoped) {
    url.pathname =
      url.pathname === '/' ? '/led2lead' : `/led2lead${url.pathname}`
    return NextResponse.rewrite(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}