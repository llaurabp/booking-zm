import { api } from './api'
import { USE_MOCK } from '@/lib/config'
import { MOCK_PACKAGES, mockAvailability } from './mock-data'
import type { TourPackage, PackageFilters, DateAvailability } from '@/types'

function filtersToParams(f?: PackageFilters): Record<string, string | number> | undefined {
  if (!f) return undefined
  const p: Record<string, string | number> = {}
  if (f.city) p.city = f.city
  if (f.minPrice != null) p.minPrice = f.minPrice
  if (f.maxPrice != null) p.maxPrice = f.maxPrice
  if (f.dateFrom) p.dateFrom = f.dateFrom
  if (f.dateTo) p.dateTo = f.dateTo
  if (f.durationMin != null) p.durationMin = f.durationMin
  if (f.durationMax != null) p.durationMax = f.durationMax
  if (f.search) p.search = f.search
  return Object.keys(p).length ? p : undefined
}

function applyFilters(list: TourPackage[], f?: PackageFilters): TourPackage[] {
  if (!f) return list
  let out = list
  if (f.city) {
    const c = f.city.toLowerCase()
    out = out.filter((p) => p.city.toLowerCase().includes(c))
  }
  if (f.minPrice != null) out = out.filter((p) => p.priceFrom >= f.minPrice!)
  if (f.maxPrice != null) out = out.filter((p) => p.priceFrom <= f.maxPrice!)
  if (f.durationMin != null) out = out.filter((p) => p.durationDays >= f.durationMin!)
  if (f.durationMax != null) out = out.filter((p) => p.durationDays <= f.durationMax!)
  if (f.search) {
    const s = f.search.toLowerCase()
    out = out.filter(
      (p) =>
        p.name.toLowerCase().includes(s) ||
        p.city.toLowerCase().includes(s) ||
        (p.description && p.description.toLowerCase().includes(s))
    )
  }
  return out
}

export const packagesService = {
  list: async (filters?: PackageFilters): Promise<TourPackage[]> => {
    if (USE_MOCK) return Promise.resolve(applyFilters([...MOCK_PACKAGES], filters))
    return api.get<TourPackage[]>('/packages', filtersToParams(filters))
  },

  getById: async (id: string): Promise<TourPackage> => {
    if (USE_MOCK) {
      const p = MOCK_PACKAGES.find((x) => x.id === id)
      if (!p) throw new Error('Pacote não encontrado') as Error & { status: number }
      return p
    }
    return api.get<TourPackage>(`/packages/${id}`)
  },

  getAvailability: async (id: string, from?: string, to?: string): Promise<DateAvailability[]> => {
    if (USE_MOCK) return Promise.resolve(mockAvailability(id, from, to))
    const params: Record<string, string> = {}
    if (from) params.from = from
    if (to) params.to = to
    return api.get<DateAvailability[]>(
      `/packages/${id}/availability`,
      Object.keys(params).length ? params : undefined
    )
  },
}
