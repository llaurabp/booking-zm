'use client'

import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Mail, MapPin, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'

const schema = z.object({
  email: z.string().email('E-mail inválido'),
})

type FormData = z.infer<typeof schema>

export default function ForgotPasswordPage() {
  const { forgotPassword } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const isSuccess = forgotPassword.isSuccess

  const onSubmit = (data: FormData) => {
    forgotPassword.mutate(data, {
      onError: (err: Error & { body?: { message?: string } }) => {
        setError('root', {
          message: err?.body?.message ?? err.message ?? 'Erro ao enviar. Tente novamente.',
        })
      },
    })
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <Card>
          <CardHeader className="text-center">
            <Link
              href="/"
              className="mx-auto mb-2 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground"
            >
              <MapPin className="size-6" />
            </Link>
            <CardTitle>Recuperar senha</CardTitle>
            <CardDescription>
              {isSuccess
                ? 'Se existir uma conta com esse e-mail, você receberá um link para redefinir sua senha.'
                : 'Informe seu e-mail e enviaremos um link para redefinir sua senha.'}
            </CardDescription>
          </CardHeader>
          {!isSuccess && (
            <form onSubmit={handleSubmit(onSubmit)}>
              <CardContent className="space-y-4">
                {(errors as { root?: { message?: string } }).root && (
                  <div className="rounded-lg border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {(errors as { root?: { message?: string } }).root?.message}
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      className={cn('pl-9', errors.email && 'border-destructive')}
                      {...register('email')}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email.message}</p>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-4">
                <Button
                  type="submit"
                  className="w-full"
                  disabled={forgotPassword.isPending}
                >
                  {forgotPassword.isPending ? 'Enviando…' : 'Enviar link'}
                </Button>
              </CardFooter>
            </form>
          )}
          <CardFooter className="flex flex-col gap-2 border-t pt-6">
            <Button variant="ghost" className="w-full" asChild>
              <Link href="/login" className="flex items-center gap-2">
                <ArrowLeft className="size-4" />
                Voltar ao login
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  )
}
