import Cookies from 'js-cookie'

const TOKEN_KEY = 'booking_token'
const MAX_AGE_DAYS = 7

export function setAuthCookie(token: string) {
  Cookies.set(TOKEN_KEY, token, {
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    expires: MAX_AGE_DAYS,
  })
}

export function removeAuthCookie() {
  Cookies.remove(TOKEN_KEY, { path: '/' })
}

export function getAuthCookie(): string | undefined {
  return Cookies.get(TOKEN_KEY)
}
