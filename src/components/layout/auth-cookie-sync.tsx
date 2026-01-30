'use client'

import { useEffect } from 'react'
import { useAuthStore } from '@/stores/auth'
import { setAuthCookie, getAuthCookie } from '@/lib/auth-cookies'

export function AuthCookieSync() {
  const accessToken = useAuthStore((s) => s.accessToken)

  useEffect(() => {
    if (accessToken && !getAuthCookie()) setAuthCookie(accessToken)
  }, [accessToken])

  return null
}
