'use client'

import { useCallback, useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/stores/auth'
import { authService, type LoginPayload, type RegisterPayload, type ForgotPasswordPayload } from '@/services/auth'
import { setApiTokenGetter } from '@/services/api'
import { USE_MOCK } from '@/lib/config'

export function useAuth() {
  const { user, accessToken, setAuth, logout: storeLogout, getToken } = useAuthStore()
  const router = useRouter()
  const queryClient = useQueryClient()

  useEffect(() => {
    setApiTokenGetter(getToken)
  }, [getToken])

  const { data: me, isPending: isLoading } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: authService.me,
    enabled: !!accessToken && !USE_MOCK,
    retry: false,
    staleTime: 5 * 60 * 1000,
  })

  const userResolved = USE_MOCK ? user : (me ?? user)

  const login = useMutation({
    mutationFn: (data: LoginPayload) => authService.login(data),
    onSuccess: (res) => {
      setAuth(res.user, res.accessToken)
      queryClient.setQueryData(['auth', 'me'], res.user)
      router.push('/')
    },
  })

  const register = useMutation({
    mutationFn: (data: RegisterPayload) => authService.register(data),
    onSuccess: (res) => {
      setAuth(res.user, res.accessToken)
      queryClient.setQueryData(['auth', 'me'], res.user)
      router.push('/')
    },
  })

  const forgotPassword = useMutation({
    mutationFn: (data: ForgotPasswordPayload) => authService.forgotPassword(data),
  })

  const logout = useCallback(() => {
    storeLogout()
    queryClient.clear()
    router.push('/')
  }, [storeLogout, queryClient, router])

  return {
    user: userResolved,
    isAuthenticated: !!accessToken,
    isLoading: !!accessToken && isLoading,
    login,
    register,
    forgotPassword,
    logout,
  }
}
