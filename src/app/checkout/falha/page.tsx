'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { XCircle, Home, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'

export default function CheckoutFailurePage() {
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
            <div className="flex size-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <XCircle className="size-8" />
            </div>
            <h1 className="mt-6 text-2xl font-bold">Falha no pagamento</h1>
            <p className="mt-2 text-muted-foreground">
              Não foi possível processar seu pagamento. Sua vaga pode ter expirado ou houve um
              erro. Tente novamente ou escolha outra forma de pagamento.
            </p>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button className="w-full" asChild>
              <Link href="/" className="flex items-center gap-2">
                <RefreshCw className="size-4" />
                Escolher outro pacote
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
