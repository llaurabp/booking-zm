'use client'

import { useQuery } from '@tanstack/react-query'
import { packagesService } from '@/services/packages'

export function usePackage(id: string | null) {
  return useQuery({
    queryKey: ['package', id],
    queryFn: () => packagesService.getById(id!),
    enabled: !!id,
  })
}
