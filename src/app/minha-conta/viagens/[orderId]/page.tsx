'use client'

import { use } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowLeft, FileText, Calendar, Users, CreditCard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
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

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ orderId: string }>
}) {
  const { orderId } = use(params)
  const { data: orders = [], isLoading } = useOrders()
  const order = orders.find((o) => o.id === orderId)

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 md:px-6">
        <Skeleton className="mb-6 h-8 w-40" />
        <Skeleton className="aspect-video w-full rounded-xl" />
        <div className="mt-8 space-y-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="container mx-auto flex min-h-[40vh] flex-col items-center justify-center gap-4 px-4">
        <p className="text-muted-foreground">Reserva não encontrada.</p>
        <Button asChild variant="outline">
          <Link href="/minha-conta/viagens">Voltar</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Button variant="ghost" size="sm" className="mb-6 -ml-2" asChild>
          <Link href="/minha-conta/viagens" className="flex items-center gap-2">
            <ArrowLeft className="size-4" />
            Minhas viagens
          </Link>
        </Button>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted">
              {order.packageImage && (
                <Image
                  src={order.packageImage}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  unoptimized={order.packageImage.includes('unsplash')}
                />
              )}
              <div className="absolute left-4 bottom-4">
                <Badge
                  className={
                    order.status === 'confirmed' || order.status === 'paid'
                      ? 'bg-primary'
                      : ''
                  }
                >
                  {STATUS_LABEL[order.status] ?? order.status}
                </Badge>
              </div>
            </div>

            <Card>
              <CardHeader>
                <h1 className="text-xl font-bold">{order.packageName}</h1>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Calendar className="size-4" />
                  <span>{formatDate(order.date)}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Users className="size-4" />
                  <span>
                    {order.guests} {order.guests === 1 ? 'pessoa' : 'pessoas'}
                  </span>
                </div>
                {order.paymentStatus && (
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <CreditCard className="size-4" />
                    <span>Pagamento: {STATUS_LABEL[order.paymentStatus] ?? order.paymentStatus}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <h2 className="text-lg font-semibold">Resumo</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total</span>
                  <span className="font-semibold">
                    {formatPrice(order.totalAmount, order.currency)}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Pedido</span>
                  <span className="font-mono">#{order.id}</span>
                </div>
                {order.voucherUrl && (
                  <Button className="w-full gap-2" asChild>
                    <Link
                      href={order.voucherUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FileText className="size-4" />
                      Baixar voucher
                    </Link>
                  </Button>
                )}
                <Button variant="outline" className="w-full" asChild>
                  <Link href={`/pacotes/${order.packageId}`}>Ver pacote</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
