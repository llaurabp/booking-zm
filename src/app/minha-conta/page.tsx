'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, ChevronRight, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuth } from '@/hooks/useAuth'
import { useOrders } from '@/hooks/useOrders'
import { formatPrice, formatDate } from '@/utils/format'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const STATUS_LABEL: Record<string, string> = {
  pending: 'Pendente',
  paid: 'Pago',
  confirmed: 'Confirmado',
  cancelled: 'Cancelado',
  refunded: 'Reembolsado',
}

export default function MinhaContaPage() {
  const { user } = useAuth()
  const { data: orders = [], isLoading } = useOrders()

  const nextTrip = orders.find((o) => o.status !== 'cancelled' && new Date(o.date) >= new Date())
  const past = orders.filter((o) => new Date(o.date) < new Date() || o.status === 'cancelled')

  return (
    <div className="container mx-auto px-4 py-8 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="mb-2 text-2xl font-bold">Minha conta</h1>
        <p className="text-muted-foreground">Olá, {user?.name ?? 'usuário'}.</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <section>
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                <MapPin className="size-5" />
                Próximas viagens
              </h2>
              {isLoading ? (
                <Card>
                  <CardContent className="flex gap-4 p-4">
                    <Skeleton className="h-20 w-28 shrink-0 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  </CardContent>
                </Card>
              ) : nextTrip ? (
                <Card className="overflow-hidden">
                  <Link href={`/minha-conta/viagens/${nextTrip.id}`}>
                    <CardContent className="flex gap-4 p-0">
                      <div className="relative h-24 w-32 shrink-0 bg-muted md:h-28 md:w-40">
                        {nextTrip.packageImage && (
                          <Image
                            src={nextTrip.packageImage}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="160px"
                            unoptimized={nextTrip.packageImage.includes('unsplash')}
                          />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col justify-center py-4 pr-4">
                        <p className="font-semibold">{nextTrip.packageName}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(nextTrip.date)} · {nextTrip.guests}{' '}
                          {nextTrip.guests === 1 ? 'pessoa' : 'pessoas'}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <Badge
                            variant={nextTrip.status === 'confirmed' ? 'default' : 'secondary'}
                          >
                            {STATUS_LABEL[nextTrip.status] ?? nextTrip.status}
                          </Badge>
                          {nextTrip.voucherUrl && (
                            <a
                              href={nextTrip.voucherUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs font-medium hover:bg-accent hover:text-accent-foreground"
                            >
                              <FileText className="size-3" />
                              Voucher
                            </a>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="my-auto mr-4 size-5 text-muted-foreground" />
                    </CardContent>
                  </Link>
                </Card>
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                    <MapPin className="size-12 text-muted-foreground" />
                    <p className="mt-4 font-medium">Nenhuma viagem programada</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Reserve um pacote e aparecerá aqui.
                    </p>
                    <Button className="mt-4" asChild>
                      <Link href="/">Ver pacotes</Link>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </section>

            <section>
              <h2 className="mb-4 text-lg font-semibold">Histórico</h2>
              {isLoading ? (
                <div className="space-y-2">
                  {[1, 2].map((i) => (
                    <Skeleton key={i} className="h-16 w-full rounded-lg" />
                  ))}
                </div>
              ) : past.length > 0 ? (
                <ul className="space-y-2">
                  {past.map((o) => (
                    <li key={o.id}>
                      <Link href={`/minha-conta/viagens/${o.id}`}>
                        <Card className="transition-colors hover:bg-muted/50">
                          <CardContent className="flex items-center justify-between p-4">
                            <div>
                              <p className="font-medium">{o.packageName}</p>
                              <p className="text-sm text-muted-foreground">
                                {formatDate(o.date)} · {formatPrice(o.totalAmount, o.currency)}
                              </p>
                            </div>
                            <Badge variant="outline">
                              {STATUS_LABEL[o.status] ?? o.status}
                            </Badge>
                          </CardContent>
                        </Card>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <Card>
                  <CardContent className="py-8 text-center text-muted-foreground">
                    Nenhuma reserva no histórico.
                  </CardContent>
                </Card>
              )}
            </section>
          </div>

          <div>
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold">Minhas viagens</h2>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Veja todos os seus pacotes reservados, status de pagamento e baixe seus
                  vouchers.
                </p>
                <Button className="mt-4 w-full" variant="outline" asChild>
                  <Link href="/minha-conta/viagens">Ver todas</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
