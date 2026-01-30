'use client'

import { useEffect, useCallback, useRef, useState } from 'react'
import { useReservationStore } from '@/stores/reservation'
import { reservationsService } from '@/services/reservations'

const HOLD_DURATION_MS = 10 * 60 * 1000 // 10 minutes

export function useReservationTimer() {
  const { hold, expiresAt, setHold, setExpiresAt, clearHold } = useReservationStore()
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const cancelHold = useCallback(async () => {
    if (!hold?.holdId) return
    try {
      await reservationsService.cancelHold(hold.holdId)
    } catch {
      // ignore
    }
    clearHold()
  }, [hold?.holdId, clearHold])

  useEffect(() => {
    if (!hold || !expiresAt) {
      setSecondsLeft(null)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      return
    }

    const tick = () => {
      const now = Date.now()
      const remaining = Math.max(0, Math.floor((expiresAt - now) / 1000))
      setSecondsLeft(remaining)
      if (remaining <= 0) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
        }
        cancelHold()
      }
    }

    tick()
    intervalRef.current = setInterval(tick, 1000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [hold, expiresAt, cancelHold])

  const startHold = useCallback(
    (newHold: import('@/types').ReservationHold) => {
      setHold(newHold)
      setExpiresAt(new Date(newHold.expiresAt).getTime())
    },
    [setHold, setExpiresAt]
  )

  return {
    hold,
    secondsLeft,
    startHold,
    cancelHold,
    clearHold,
    isActive: !!hold && (secondsLeft === null || secondsLeft > 0),
  }
}
