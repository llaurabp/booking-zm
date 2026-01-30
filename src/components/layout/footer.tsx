'use client'

import Link from 'next/link'
import { MapPin, Mail, Instagram } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <MapPin className="size-4" />
              </span>
              Chile Tour
            </Link>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              Pacotes turísticos exclusivos para o Chile. Explore Santiago, Atacama, Patagônia e muito mais
              com roteiros cuidadosamente elaborados.
            </p>
          </div>
          <div>
            <h4 className="font-medium">Links</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">
                  Pacotes
                </Link>
              </li>
              <li>
                <Link href="/#como-funciona" className="hover:text-foreground transition-colors">
                  Como funciona
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-foreground transition-colors">
                  Entrar
                </Link>
              </li>
              <li>
                <Link href="/cadastro" className="hover:text-foreground transition-colors">
                  Cadastrar
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium">Contato</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" />
                contato@chiletour.com
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="size-4 shrink-0" />
                @chiletour
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Chile Tour. Pacotes turísticos para o Chile.
        </div>
      </div>
    </footer>
  )
}
