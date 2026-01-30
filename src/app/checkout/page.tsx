'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { CreditCard, Wallet, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card'
import { useReservationTimer } from '@/hooks/useReservationTimer'
import { useAuth } from '@/hooks/useAuth'
import { checkoutService } from '@/services/checkout'
import { formatPrice, formatDate } from '@/utils/format'
import type { PaymentProvider } from '@/types'
import { cn } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Nome obrigatório'),
  email: z.string().email('E-mail inválido'),
  phone: z.string().min(8, 'Telefone obrigatório'),
})

type FormData = z.infer<typeof schema>

const PAYMENT_OPTIONS: { value: PaymentProvider; label: string; icon: typeof CreditCard }[] = [
  { value: 'mock', label: 'Simulação (demo)', icon: Wallet },
  { value: 'stripe', label: 'Cartão (Stripe)', icon: CreditCard },
  { value: 'mercadopago', label: 'Mercado Pago', icon: Wallet },
]

export default function CheckoutPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { hold, isActive, clearHold } = useReservationTimer()
  const [provider, setProvider] = useState<PaymentProvider>('mock')
  const [payError, setPayError] = useState<string | null>(null)
  const [isPaying, setIsPaying] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: user?.name ?? '',
      email: user?.email ?? '',
      phone: '',
    },
  })

  useEffect(() => {
    if (user) {
      setValue('name', user.name)
      setValue('email', user.email)
    }
  }, [user, setValue])

  useEffect(() => {
    if (!hold) {
      router.replace('/')
      return
    }
    if (!isActive) {
      router.replace('/')
    }
  }, [hold, isActive, router])

  const onPay = async (data: FormData) => {
    if (!hold) return
    setPayError(null)
    setIsPaying(true)
    try {
      const res = await checkoutService.pay({
        holdId: hold.holdId,
        paymentProvider: provider,
        buyer: {
          name: data.name,
          email: data.email,
          phone: data.phone,
        },
      })
      clearHold()
      if (res.status === 'success') {
        router.push(`/checkout/sucesso?orderId=${res.orderId}`)
      } else if (res.status === 'pending' && res.redirectUrl) {
        window.location.href = res.redirectUrl
      } else {
        router.push('/checkout/falha')
      }
    } catch (e) {
      setPayError((e as Error).message ?? 'Erro ao processar pagamento.')
    } finally {
      setIsPaying(false)
    }
  }

  if (!hold) return null

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="mb-8 text-2xl font-bold">Checkout</h1>

        <div className="grid gap-8 md:grid-cols-5">
          <div className="md:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold">Dados do comprador</h2>
              </CardHeader>
              <form id="checkout-form" onSubmit={handleSubmit(onPay)}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome completo</Label>
                    <Input
                      id="name"
                      className={cn(errors.name && 'border-destructive')}
                      {...register('name')}
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive">{errors.name.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      type="email"
                      className={cn(errors.email && 'border-destructive')}
                      {...register('email')}
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive">{errors.email.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+56 9 1234 5678"
                      className={cn(errors.phone && 'border-destructive')}
                      {...register('phone')}
                    />
                    {errors.phone && (
                      <p className="text-sm text-destructive">{errors.phone.message}</p>
                    )}
                  </div>
                </CardContent>
              </form>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold">Forma de pagamento</h2>
              </CardHeader>
              <CardContent className="space-y-3">
                {PAYMENT_OPTIONS.map((opt) => {
                  const Icon = opt.icon
                  return (
                    <label
                      key={opt.value}
                      className={cn(
                        'flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors',
                        provider === opt.value
                          ? 'border-primary bg-primary/5'
                          : 'hover:bg-muted/50'
                      )}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={opt.value}
                        checked={provider === opt.value}
                        onChange={() => setProvider(opt.value as PaymentProvider)}
                        className="sr-only"
                      />
                      <Icon className="size-5 text-muted-foreground" />
                      <span className="font-medium">{opt.label}</span>
                    </label>
                  )
                })}
              </CardContent>
            </Card>

            {payError && (
              <div className="flex items-center gap-2 rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-destructive">
                <AlertCircle className="size-4 shrink-0" />
                {payError}
              </div>
            )}
          </div>

          <div className="md:col-span-2">
            <Card className="sticky top-24">
              <CardHeader>
                <h2 className="text-lg font-semibold">Resumo da reserva</h2>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="font-medium">{hold.packageName}</p>
                <p className="text-sm text-muted-foreground">
                  {formatDate(hold.date)} · {hold.guests}{' '}
                  {hold.guests === 1 ? 'pessoa' : 'pessoas'}
                </p>
                <div className="flex items-center justify-between border-t pt-3">
                  <span className="text-muted-foreground">Total</span>
                  <span className="text-lg font-semibold">
                    {formatPrice(hold.totalAmount, hold.currency)}
                  </span>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  form="checkout-form"
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isPaying}
                >
                  {isPaying ? 'Processando…' : 'Confirmar pagamento'}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
