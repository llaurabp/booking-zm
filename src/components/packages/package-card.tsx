'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatPrice, formatDuration } from '@/utils/format'
import type { TourPackage } from '@/types'
import { cn } from '@/lib/utils'

interface PackageCardProps {
  pkg: TourPackage
  index?: number
}

export function PackageCard({ pkg, index = 0 }: PackageCardProps) {
  const img = pkg.images?.[0] ?? 'https://images.unsplash.com/photo-1582385278348-46d2c26e1e90?w=800'

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Card className="overflow-hidden transition-shadow hover:shadow-lg">
        <Link href={`/pacotes/${pkg.id}`} className="block">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
            <Image
              src={img}
              alt={pkg.name}
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              unoptimized={img.startsWith('http') && img.includes('unsplash')}
            />
            <div className="absolute left-2 top-2">
              <Badge variant="secondary" className="bg-background/90 text-foreground">
                {pkg.city}
              </Badge>
            </div>
            {pkg.averageRating != null && (
              <div className="absolute right-2 top-2 flex items-center gap-1 rounded-md bg-background/90 px-2 py-1 text-sm font-medium">
                ★ {pkg.averageRating.toFixed(1)}
              </div>
            )}
          </div>
        </Link>
        <CardContent className="p-4">
          <Link href={`/pacotes/${pkg.id}`}>
            <h3 className="font-semibold leading-tight tracking-tight line-clamp-2 hover:text-primary transition-colors">
              {pkg.name}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
            {pkg.description}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="size-3.5" />
              {pkg.city}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" />
              {formatDuration(pkg.durationDays, pkg.durationNights)}
            </span>
          </div>
        </CardContent>
        <CardFooter className="flex items-center justify-between border-t px-4 py-3">
          <div>
            <span className="text-xs text-muted-foreground">A partir de</span>
            <p className="text-lg font-semibold">{formatPrice(pkg.priceFrom, pkg.currency)}</p>
            <span className="text-xs text-muted-foreground">por pessoa</span>
          </div>
          <Button asChild size="sm">
            <Link href={`/pacotes/${pkg.id}`}>Ver detalhes</Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
