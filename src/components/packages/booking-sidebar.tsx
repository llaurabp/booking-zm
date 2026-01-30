'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { format } from 'date-fns'
import { CalendarIcon, Users, Clock, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { AvailabilityCalendar } from './availability-calendar'
import { useReservationTimer } from '@/hooks/useReservationTimer'
import { reservationsService } from '@/services/reservations'
import { useAuth } from '@/hooks/useAuth'
import { formatPrice } from '@/utils/format'
import type { TourPackage, DateAvailability } from '@/types'
import { cn } from '@/lib/utils'

interface BookingSidebarProps {
  pkg: TourPackage
  availability: DateAvailability[]
  isLoadingAvailability?: boolean
}

export function BookingSidebar({
  pkg,
  availability,
  isLoadingAvailability,
}: BookingSidebarProps) {
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const { hold, secondsLeft, startHold, cancelHold, isActive } = useReservationTimer()

  const [selectedDate, setSelectedDate] = useState<Date | undefined>()
  const [guests, setGuests] = useState(1)
  const [isHolding, setIsHolding] = useState(false)
  const [holdError, setHoldError] = useState<string | null>(null)

  const isThisPackage = hold?.packageId === pkg.id

  const priceForDate = useMemo(() => {
    if (!selectedDate) return null
    const key = format(selectedDate, 'yyyy-MM-dd')
    const a = availability.find((x) => x.date === key)
    return a?.status === 'available' ? a.pricePerPerson : null
  }, [selectedDate, availability])

  const total = priceForDate != null ? priceForDate * guests : null

  const handleGarantirVaga = async () => {
    if (!selectedDate || !total || !isAuthenticated) return
    setHoldError(null)
    setIsHolding(true)
    try {
      const res = await reservationsService.hold({
        packageId: pkg.id,
        date: format(selectedDate, 'yyyy-MM-dd'),
        guests,
      })
      startHold(res)
    } catch (e) {
      setHoldError((e as Error).message ?? 'Erro ao garantir vaga.')
    } finally {
      setIsHolding(false)
    }
  }

  const handleReservarAgora = () => {
    if (isThisPackage && hold) router.push('/checkout')
  }

  const formatTimer = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <Card className="sticky top-24 overflow-hidden">
      <CardHeader>
        <p className="text-sm text-muted-foreground">A partir de</p>
        <p className="text-2xl font-bold">
          {formatPrice(pkg.priceFrom, pkg.currency)}
          <span className="text-sm font-normal text-muted-foreground"> / pessoa</span>
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Data da viagem</Label>
          <AvailabilityCalendar
            availability={availability}
            value={selectedDate}
            onChange={setSelectedDate}
            disabled={isLoadingAvailability}
          />
        </div>
        <div className="space-y-2">
          <Label>Pessoas</Label>
          <Select value={String(guests)} onValueChange={(v) => setGuests(Number(v))}>
            <SelectTrigger className="w-full">
              <Users className="mr-2 size-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n} {n === 1 ? 'pessoa' : 'pessoas'}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {total != null && (
          <div className="flex items-center justify-between rounded-lg border bg-muted/50 px-3 py-2">
            <span className="text-sm text-muted-foreground">Total</span>
            <span className="font-semibold">{formatPrice(total, pkg.currency)}</span>
          </div>
        )}
        {holdError && (
          <div className="flex items-center gap-2 rounded-lg border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            <AlertCircle className="size-4 shrink-0" />
            {holdError}
          </div>
        )}
        {isActive && isThisPackage && secondsLeft != null && (
          <div className="flex items-center justify-between rounded-lg border border-amber-500/50 bg-amber-500/10 px-3 py-2">
            <span className="flex items-center gap-2 text-sm">
              <Clock className="size-4" />
              Vaga reservada por
            </span>
            <span
              className={cn(
                'font-mono font-semibold',
                secondsLeft <= 60 && 'text-destructive animate-pulse'
              )}
            >
              {formatTimer(secondsLeft)}
            </span>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        {!isAuthenticated && (
          <p className="text-center text-sm text-muted-foreground">
            <Link href="/login" className="font-medium text-primary hover:underline">
              Faça login
            </Link>{' '}
            para reservar.
          </p>
        )}
        {isAuthenticated && (
          <>
            {isActive && isThisPackage ? (
              <Button className="w-full" onClick={handleReservarAgora} size="lg">
                Reservar agora
              </Button>
            ) : (
              <Button
                className="w-full"
                size="lg"
                disabled={!selectedDate || !total || isHolding}
                onClick={handleGarantirVaga}
              >
                {isHolding ? 'Garantindo…' : 'Garantir vaga'}
              </Button>
            )}
            {isActive && isThisPackage && (
              <Button
                variant="ghost"
                size="sm"
                className="w-full text-muted-foreground"
                onClick={cancelHold}
              >
                Cancelar reserva
              </Button>
            )}
          </>
        )}
      </CardFooter>
    </Card>
  )
}
