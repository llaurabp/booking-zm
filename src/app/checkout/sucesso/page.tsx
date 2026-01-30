'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle, FileText, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'

function SuccessContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId')

  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <Card>
          <CardContent className="flex flex-col items-center pt-10 pb-6 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle className="size-8" />
            </div>
            <h1 className="mt-6 text-2xl font-bold">Pagamento confirmado!</h1>
            <p className="mt-2 text-muted-foreground">
              Sua reserva foi realizada com sucesso. Em instantes você receberá o voucher por
              e-mail.
            </p>
            {orderId && (
              <p className="mt-4 rounded-lg bg-muted px-4 py-2 font-mono text-sm">
                Pedido #{orderId}
              </p>
            )}
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button className="w-full" asChild>
              <Link href="/minha-conta" className="flex items-center gap-2">
                <FileText className="size-4" />
                Ver minha conta
              </Link>
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/" className="flex items-center gap-2">
                <Home className="size-4" />
                Voltar ao início
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  )
}
