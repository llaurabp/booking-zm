import { api } from './api'
import { USE_MOCK } from '@/lib/config'
import { MOCK_PACKAGES } from './mock-data'
import type { ReservationHold } from '@/types'

export interface HoldPayload {
  packageId: string
  date: string
  guests: number
}

export const reservationsService = {
  hold: async (data: HoldPayload): Promise<ReservationHold> => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 400))
      const pkg = MOCK_PACKAGES.find((p) => p.id === data.packageId)
      const price = (pkg?.priceFrom ?? 200000) * data.guests
      const expires = new Date(Date.now() + 10 * 60 * 1000)
      return {
        holdId: `hold-${Date.now()}`,
        packageId: data.packageId,
        packageName: pkg?.name ?? 'Pacote',
        date: data.date,
        guests: data.guests,
        totalAmount: price,
        currency: 'CLP',
        expiresAt: expires.toISOString(),
      }
    }
    return api.post<ReservationHold>('/reservations/hold', data)
  },

  cancelHold: async (holdId: string): Promise<{ message: string }> => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 200))
      return { message: 'Cancelado' }
    }
    return api.delete<{ message: string }>(`/reservations/cancel?holdId=${holdId}`)
  },
}
