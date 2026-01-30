import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ReservationHold } from '@/types'

const STORAGE_KEY = 'booking-reservation-hold'

interface ReservationState {
  hold: ReservationHold | null
  expiresAt: number | null
  setHold: (hold: ReservationHold | null) => void
  clearHold: () => void
  setExpiresAt: (ts: number | null) => void
}

export const useReservationStore = create<ReservationState>()(
  persist(
    (set) => ({
      hold: null,
      expiresAt: null,
      setHold: (hold) => set({ hold }),
      clearHold: () => set({ hold: null, expiresAt: null }),
      setExpiresAt: (expiresAt) => set({ expiresAt }),
    }),
    { name: STORAGE_KEY }
  )
)
