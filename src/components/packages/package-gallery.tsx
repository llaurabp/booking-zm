'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface PackageGalleryProps {
  images: string[]
  name: string
}

export function PackageGallery({ images, name }: PackageGalleryProps) {
  const [index, setIndex] = useState(0)
  const list = images?.length
    ? images
    : ['https://images.unsplash.com/photo-1582385278348-46d2c26e1e90?w=800']

  const go = (delta: number) => {
    setIndex((i) => (i + delta + list.length) % list.length)
  }

  return (
    <div className="relative aspect-[21/9] w-full overflow-hidden rounded-xl bg-muted md:aspect-[3/1]">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0"
        >
          <Image
            src={list[index]}
            alt={`${name} - ${index + 1}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 80vw"
            priority
            unoptimized={list[index]?.startsWith('http') && list[index]?.includes('unsplash')}
          />
        </motion.div>
      </AnimatePresence>
      {list.length > 1 && (
        <>
          <Button
            variant="secondary"
            size="icon"
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full shadow-lg"
            onClick={() => go(-1)}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full shadow-lg"
            onClick={() => go(1)}
          >
            <ChevronRight className="size-4" />
          </Button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {list.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={cn(
                  'h-1.5 rounded-full transition-all',
                  i === index ? 'w-4 bg-primary' : 'w-1.5 bg-primary/40'
                )}
                aria-label={`Ir para imagem ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
