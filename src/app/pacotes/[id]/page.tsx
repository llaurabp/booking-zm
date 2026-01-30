'use client'

import { use } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Clock, ArrowLeft, Check, X, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { usePackage } from '@/hooks/usePackage'
import { useAvailability } from '@/hooks/useAvailability'
import { PackageGallery } from '@/components/packages/package-gallery'
import { BookingSidebar } from '@/components/packages/booking-sidebar'
import { formatPrice, formatDuration } from '@/utils/format'
import { cn } from '@/lib/utils'

export default function PackageDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { data: pkg, isLoading, error } = usePackage(id)
  const { data: availability = [], isLoading: loadingAvail } = useAvailability(id)

  if (error) {
    return (
      <div className="container mx-auto flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4">
        <p className="text-destructive">Pacote não encontrado.</p>
        <Button asChild variant="outline">
          <Link href="/">Voltar aos pacotes</Link>
        </Button>
      </div>
    )
  }

  if (isLoading || !pkg) {
    return (
      <div className="container mx-auto px-4 py-8 md:px-6">
        <Skeleton className="mb-6 h-8 w-48" />
        <Skeleton className="aspect-[3/1] w-full rounded-xl" />
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
          <Skeleton className="h-96" />
        </div>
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
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="size-4" />
            Voltar aos pacotes
          </Link>
        </Button>

        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{pkg.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-4 text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="size-4" />
              {pkg.city}
              {pkg.region && `, ${pkg.region}`}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="size-4" />
              {formatDuration(pkg.durationDays, pkg.durationNights)}
            </span>
            {pkg.averageRating != null && (
              <span className="flex items-center gap-1">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                {pkg.averageRating.toFixed(1)} ({pkg.reviewCount} avaliações)
              </span>
            )}
          </div>
        </div>

        <PackageGallery images={pkg.images} name={pkg.name} />

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold">Sobre o pacote</h2>
              </CardHeader>
              <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                <p className="text-muted-foreground">
                  {pkg.longDescription ?? pkg.description}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-0">
                <Tabs defaultValue="itinerary">
                  <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
                    <TabsTrigger value="itinerary" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                      Itinerário
                    </TabsTrigger>
                    <TabsTrigger value="included" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                      Inclusos
                    </TabsTrigger>
                    <TabsTrigger value="excluded" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                      Não inclusos
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="itinerary" className="m-0 p-6">
                    <ul className="space-y-4">
                      {pkg.itinerary?.map((day) => (
                        <li key={day.day} className="flex gap-4">
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                            {day.day}
                          </span>
                          <div>
                            <h3 className="font-medium">{day.title}</h3>
                            <p className="mt-0.5 text-sm text-muted-foreground">
                              {day.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                  <TabsContent value="included" className="m-0 p-6">
                    <ul className="space-y-2">
                      {pkg.included?.map((item, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Check className="size-4 shrink-0 text-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                  <TabsContent value="excluded" className="m-0 p-6">
                    <ul className="space-y-2">
                      {pkg.excluded?.map((item, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <X className="size-4 shrink-0 text-muted-foreground" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {pkg.reviews?.length ? (
              <Card>
                <CardHeader>
                  <h2 className="text-lg font-semibold">Avaliações</h2>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {pkg.reviews.map((r) => (
                      <li key={r.id} className="flex gap-4 border-b border-border pb-4 last:border-0 last:pb-0">
                        <Avatar className="size-10">
                          <AvatarFallback className="bg-primary/10 text-primary text-sm">
                            {r.author.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{r.author}</span>
                            <span className="flex text-amber-400">
                              {'★'.repeat(Math.round(r.rating))}
                              {'☆'.repeat(5 - Math.round(r.rating))}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">{r.comment}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{r.date}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ) : null}
          </div>

          <div className="lg:col-span-1">
            <BookingSidebar
              pkg={pkg}
              availability={availability}
              isLoadingAvailability={loadingAvail}
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}
