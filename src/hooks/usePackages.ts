'use client'

import { useQuery } from '@tanstack/react-query'
import { packagesService } from '@/services/packages'
import type { PackageFilters } from '@/types'

export function usePackages(filters?: PackageFilters) {
  return useQuery({
    queryKey: ['packages', filters],
    queryFn: () => packagesService.list(filters),
  })
}
