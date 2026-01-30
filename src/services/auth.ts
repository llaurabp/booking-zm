import { api } from './api'
import { USE_MOCK } from '@/lib/config'
import type { User } from '@/types'

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
}

export interface ForgotPasswordPayload {
  email: string
}

export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken?: string
  expiresIn?: number
}

const MOCK_USER: User = {
  id: 'mock-user',
  email: 'usuario@chiletour.com',
  name: 'Usuário Demo',
}

const MOCK_TOKEN = 'mock-jwt-token'

export const authService = {
  login: async (data: LoginPayload): Promise<AuthResponse> => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 600))
      return {
        user: { ...MOCK_USER, email: data.email, name: data.email.split('@')[0] || 'Usuário' },
        accessToken: MOCK_TOKEN,
      }
    }
    return api.post<AuthResponse>('/auth/login', data)
  },

  register: async (data: RegisterPayload): Promise<AuthResponse> => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 600))
      return {
        user: { id: 'mock-1', email: data.email, name: data.name },
        accessToken: MOCK_TOKEN,
      }
    }
    return api.post<AuthResponse>('/auth/register', data)
  },

  forgotPassword: async (data: ForgotPasswordPayload): Promise<{ message: string }> => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 500))
      return { message: 'Se o e-mail existir, você receberá um link.' }
    }
    return api.post<{ message: string }>('/auth/forgot-password', data)
  },

  me: async (): Promise<User> => {
    if (USE_MOCK) return MOCK_USER
    return api.get<User>('/auth/me')
  },
}
