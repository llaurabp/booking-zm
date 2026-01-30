'use client'

import { useCallback, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import type { PackageFilters } from '@/types'
import { cn } from '@/lib/utils'

const CITIES = [
  'Santiago',
  'San Pedro de Atacama',
  'Puerto Natales',
  'Santa Cruz',
  'Valparaíso',
]

interface PackageFiltersProps {
  filters: PackageFilters
  onChange: (f: PackageFilters) => void
  resultCount?: number
}

export function PackageFiltersForm({
  filters,
  onChange,
  resultCount,
}: PackageFiltersProps) {
  const [search, setSearch] = useState(filters.search ?? '')
  const [open, setOpen] = useState(false)

  const update = useCallback(
    (patch: Partial<PackageFilters>) => {
      onChange({ ...filters, ...patch })
    },
    [filters, onChange]
  )

  const clearFilters = useCallback(() => {
    onChange({})
    setSearch('')
    setOpen(false)
  }, [onChange])

  const hasFilters =
    filters.city ||
    filters.minPrice != null ||
    filters.maxPrice != null ||
    filters.durationMin != null ||
    filters.durationMax != null ||
    !!filters.search

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome do passeio ou cidade..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && update({ search: search || undefined })}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          <Button onClick={() => update({ search: search || undefined })}>
            Buscar
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon" className={cn(hasFilters && 'border-primary')}>
                <SlidersHorizontal className="size-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-sm">
              <DialogHeader>
                <DialogTitle>Filtros</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label>Cidade</Label>
                  <Select
                    value={filters.city ?? 'all'}
                    onValueChange={(v) => update({ city: v === 'all' ? undefined : v })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Qualquer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Qualquer</SelectItem>
                      {CITIES.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Preço mín. (CLP)</Label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={filters.minPrice ?? ''}
                      onChange={(e) =>
                        update({
                          minPrice: e.target.value ? Number(e.target.value) : undefined,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Preço máx. (CLP)</Label>
                    <Input
                      type="number"
                      placeholder="—"
                      value={filters.maxPrice ?? ''}
                      onChange={(e) =>
                        update({
                          maxPrice: e.target.value ? Number(e.target.value) : undefined,
                        })
                      }
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Duração mín. (dias)</Label>
                    <Input
                      type="number"
                      min={1}
                      placeholder="1"
                      value={filters.durationMin ?? ''}
                      onChange={(e) =>
                        update({
                          durationMin: e.target.value ? Number(e.target.value) : undefined,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Duração máx. (dias)</Label>
                    <Input
                      type="number"
                      min={1}
                      placeholder="—"
                      value={filters.durationMax ?? ''}
                      onChange={(e) =>
                        update({
                          durationMax: e.target.value ? Number(e.target.value) : undefined,
                        })
                      }
                    />
                  </div>
                </div>
                {hasFilters && (
                  <Button variant="ghost" onClick={clearFilters} className="text-destructive">
                    <X className="size-4" />
                    Limpar filtros
                  </Button>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      {resultCount != null && (
        <p className="text-sm text-muted-foreground">
          {resultCount} {resultCount === 1 ? 'pacote encontrado' : 'pacotes encontrados'}
        </p>
      )}
    </div>
  )
}
