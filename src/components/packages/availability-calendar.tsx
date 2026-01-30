'use client'

import { useMemo } from 'react'
import { format, isBefore, startOfDay } from 'date-fns'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { CalendarIcon } from 'lucide-react'
import type { DateAvailability } from '@/types'
import { cn } from '@/lib/utils'

interface AvailabilityCalendarProps {
  availability: DateAvailability[]
  value?: Date
  onChange: (date: Date | undefined) => void
  placeholder?: string
  disabled?: boolean
}

export function AvailabilityCalendar({
  availability,
  value,
  onChange,
  placeholder = 'Selecione a data',
  disabled,
}: AvailabilityCalendarProps) {
  const availableSet = useMemo(() => {
    const s = new Set<string>()
    availability
      .filter((a) => a.status === 'available')
      .forEach((a) => s.add(a.date))
    return s
  }, [availability])

  const soldOutSet = useMemo(() => {
    const s = new Set<string>()
    availability.filter((a) => a.status === 'sold_out').forEach((a) => s.add(a.date))
    return s
  }, [availability])

  const today = startOfDay(new Date())

  const isDisabled = (date: Date) => {
    if (isBefore(date, today)) return true
    const key = format(date, 'yyyy-MM-dd')
    if (soldOutSet.has(key)) return true
    if (!availableSet.has(key)) return true
    return false
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            'w-full justify-start text-left font-normal',
            !value && 'text-muted-foreground'
          )}
          disabled={disabled}
        >
          <CalendarIcon className="mr-2 size-4" />
          {value ? format(value, 'dd/MM/yyyy') : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={onChange}
          disabled={isDisabled}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  )
}
