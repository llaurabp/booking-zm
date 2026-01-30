'use client'

import { useQuery } from '@tanstack/react-query'
import { packagesService } from '@/services/packages'
import { addMonths, format } from 'date-fns'

export function useAvailability(packageId: string | null) {
  const from = format(new Date(), 'yyyy-MM-dd')
  const to = format(addMonths(new Date(), 4), 'yyyy-MM-dd')

  return useQuery({
    queryKey: ['availability', packageId, from, to],
    queryFn: () => packagesService.getAvailability(packageId!, from, to),
    enabled: !!packageId,
  })
}
