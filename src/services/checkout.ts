import { api } from './api'
import { USE_MOCK } from '@/lib/config'
import type { CheckoutPayload } from '@/types'

export interface PayResult {
  orderId: string
  status: 'success' | 'pending' | 'failed'
  redirectUrl?: string
}

export const checkoutService = {
  pay: async (data: CheckoutPayload): Promise<PayResult> => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 800))
      return {
        orderId: `ord-${Date.now()}`,
        status: 'success',
      }
    }
    return api.post<PayResult>('/checkout/pay', data)
  },
}
