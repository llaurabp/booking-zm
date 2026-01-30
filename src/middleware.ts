import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PRIVATE_PATHS = ['/checkout', '/minha-conta']
const PUBLIC_CHECKOUT_PATHS = ['/checkout/sucesso', '/checkout/falha']
const AUTH_PATHS = ['/login', '/cadastro', '/recuperar-senha']

export function middleware(request: NextRequest) {
  const token = request.cookies.get('booking_token')?.value
  const { pathname } = request.nextUrl

  const isPublicCheckout = PUBLIC_CHECKOUT_PATHS.some((p) => pathname.startsWith(p))
  const isPrivate = PRIVATE_PATHS.some((p) => pathname.startsWith(p)) && !isPublicCheckout
  const isAuth = AUTH_PATHS.some((p) => pathname.startsWith(p))

  if (isPrivate && !token) {
    const login = new URL('/login', request.url)
    login.searchParams.set('redirect', pathname)
    return NextResponse.redirect(login)
  }

  if (isAuth && token) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/checkout',
    '/checkout/sucesso',
    '/checkout/falha',
    '/minha-conta/:path*',
    '/login',
    '/cadastro',
    '/recuperar-senha',
  ],
}
