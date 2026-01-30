import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'
import { setAuthCookie, removeAuthCookie } from '@/lib/auth-cookies'

const STORAGE_KEY = 'booking-auth'

interface AuthState {
  user: User | null
  accessToken: string | null
  setAuth: (user: User | null, accessToken: string | null) => void
  logout: () => void
  getToken: () => string | null
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      setAuth: (user, accessToken) => {
        if (typeof window !== 'undefined' && accessToken) setAuthCookie(accessToken)
        set({ user, accessToken })
      },
      logout: () => {
        if (typeof window !== 'undefined') removeAuthCookie()
        set({ user: null, accessToken: null })
      },
      getToken: () => get().accessToken,
    }),
    { name: STORAGE_KEY, partialize: (s) => ({ accessToken: s.accessToken, user: s.user }) }
  )
)
