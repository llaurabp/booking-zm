'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowLeft, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useOrders } from '@/hooks/useOrders'
import { formatPrice, formatDate } from '@/utils/format'
import { Badge } from '@/components/ui/badge'

const STATUS_LABEL: Record<string, string> = {
  pending: 'Pendente',
  paid: 'Pago',
  confirmed: 'Confirmado',
  cancelled: 'Cancelado',
  refunded: 'Reembolsado',
}

export default function MinhasViagensPage() {
  const { data: orders = [], isLoading } = useOrders()

  return (
    <div className="container mx-auto px-4 py-8 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Button variant="ghost" size="sm" className="mb-6 -ml-2" asChild>
          <Link href="/minha-conta" className="flex items-center gap-2">
            <ArrowLeft className="size-4" />
            Minha conta
          </Link>
        </Button>

        <h1 className="mb-8 text-2xl font-bold">Minhas viagens</h1>

        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-48 rounded-xl" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <p className="font-medium">Nenhuma reserva encontrada</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Suas reservas aparecerão aqui.
              </p>
              <Button className="mt-4" asChild>
                <Link href="/">Ver pacotes</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {orders.map((o, i) => (
              <motion.div
                key={o.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={`/minha-conta/viagens/${o.id}`}>
                  <Card className="overflow-hidden transition-shadow hover:shadow-md">
                    <div className="relative aspect-video w-full bg-muted">
                      {o.packageImage && (
                        <Image
                          src={o.packageImage}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, 33vw"
                          unoptimized={o.packageImage.includes('unsplash')}
                        />
                      )}
                      <div className="absolute right-2 top-2">
                        <Badge
                          variant={
                            o.status === 'confirmed' || o.status === 'paid'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          {STATUS_LABEL[o.status] ?? o.status}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <p className="font-semibold">{o.packageName}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatDate(o.date)} · {o.guests}{' '}
                        {o.guests === 1 ? 'pessoa' : 'pessoas'}
                      </p>
                      <p className="mt-2 font-medium">
                        {formatPrice(o.totalAmount, o.currency)}
                      </p>
                      {o.voucherUrl && (
                        <a
                          href={o.voucherUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="mt-2 inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
                        >
                          <FileText className="size-3" />
                          Voucher
                        </a>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}
