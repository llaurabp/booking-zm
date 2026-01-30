'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { usePackages } from '@/hooks/usePackages'
import { PackageCard } from '@/components/packages/package-card'
import { PackageCardSkeleton } from '@/components/packages/package-card-skeleton'
import { PackageFiltersForm } from '@/components/packages/package-filters'
import type { PackageFilters } from '@/types'

export default function HomePage() {
  const [filters, setFilters] = useState<PackageFilters>({})
  const { data: packages, isLoading, isFetching, refetch } = usePackages(filters)

  return (
    <div className="container mx-auto px-4 py-8 md:px-6">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-10 text-center"
      >
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Pacotes turísticos para o Chile
        </h1>
        <p className="mt-2 text-muted-foreground md:text-lg">
          Descubra Santiago, Atacama, Patagônia e mais. Reserve com facilidade e garanta sua vaga.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="mb-8"
      >
        <PackageFiltersForm
          filters={filters}
          onChange={setFilters}
          resultCount={packages?.length}
        />
      </motion.section>

      <section className="relative">
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <PackageCardSkeleton key={i} />
            ))}
          </div>
        ) : !packages?.length ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center"
          >
            <MapPin className="size-12 text-muted-foreground" />
            <h2 className="mt-4 font-semibold">Nenhum pacote encontrado</h2>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Tente ajustar os filtros ou o termo de busca.
            </p>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
              hidden: {},
            }}
          >
            {packages.map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} index={i} />
            ))}
          </motion.div>
        )}
        {isFetching && !isLoading && (
          <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-background/20" />
        )}
      </section>

      <section id="como-funciona" className="mt-20 scroll-mt-8">
        <h2 className="mb-6 text-xl font-semibold">Como funciona</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border bg-card p-6">
            <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
              1
            </span>
            <h3 className="mt-4 font-medium">Escolha o pacote</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Navegue pelos pacotes, filtre por cidade, preço e duração e escolha sua viagem.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-6">
            <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
              2
            </span>
            <h3 className="mt-4 font-medium">Selecione data e pessoas</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Escolha a data no calendário e a quantidade de pessoas. Sua vaga fica garantida por 10 minutos.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-6">
            <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
              3
            </span>
            <h3 className="mt-4 font-medium">Pague e confirme</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Finalize o pagamento no checkout e receba seu voucher por e-mail.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
