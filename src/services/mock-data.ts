import type { TourPackage, DateAvailability } from '@/types'

export const MOCK_PACKAGES: TourPackage[] = [
  {
    id: '1',
    name: 'Santiago e Valle Nevado',
    slug: 'santiago-valle-nevado',
    description: 'Conheça a capital chilena e as pistas de Valle Nevado.',
    longDescription:
      'Um roteiro perfeito que combina a vibração urbana de Santiago com a neve de Valle Nevado. Inclui traslados, hospedagem e ingressos.',
    city: 'Santiago',
    region: 'Región Metropolitana',
    country: 'Chile',
    priceFrom: 890000,
    currency: 'CLP',
    durationDays: 5,
    durationNights: 4,
    images: [
      'https://images.unsplash.com/photo-1582385278348-46d2c26e1e90?w=800',
      'https://images.unsplash.com/photo-1578645510447-e2b6919818cd?w=800',
      'https://images.unsplash.com/photo-1551524559-8af4e6624178?w=800',
    ],
    itinerary: [
      { day: 1, title: 'Chegada em Santiago', description: 'Recepção e transfer ao hotel. Resto do dia livre.' },
      { day: 2, title: 'City tour', description: 'Visita a centros históricos, museus e bairros característicos.' },
      { day: 3, title: 'Valle Nevado', description: 'Dia inteiro em Valle Nevado com equipamentos incluídos.' },
      { day: 4, title: 'Dia livre', description: 'Opção de vinícolas ou Cordilheira.' },
      { day: 5, title: 'Check-out', description: 'Transfer ao aeroporto.' },
    ],
    included: ['4 noites de hospedagem', 'Traslados', 'City tour', 'Passe Valle Nevado', 'Café da manhã'],
    excluded: ['Voos', 'Almoços e jantares', 'Despesas pessoais'],
    highlights: ['Valle Nevado', 'Centro histórico', 'Cordilheira dos Andes'],
    reviews: [
      { id: 'r1', author: 'Ana S.', rating: 5, comment: 'Experiência incrível!', date: '2024-01-15', avatar: undefined },
      { id: 'r2', author: 'Carlos M.', rating: 4, comment: 'Muito bem organizado.', date: '2024-02-01', avatar: undefined },
    ],
    averageRating: 4.5,
    reviewCount: 2,
  },
  {
    id: '2',
    name: 'Deserto do Atacama',
    slug: 'deserto-atacama',
    description: 'Lagunas, geysers e céu estrelado no deserto mais árido do mundo.',
    longDescription:
      'O Atacama oferece paisagens únicas: Valle de la Luna, Geisers del Tatio, lagunas altiplânicas e observação de estrelas.',
    city: 'San Pedro de Atacama',
    region: 'Antofagasta',
    country: 'Chile',
    priceFrom: 1450000,
    currency: 'CLP',
    durationDays: 6,
    durationNights: 5,
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
      'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?w=800',
    ],
    itinerary: [
      { day: 1, title: 'Chegada', description: 'Transfer Calama – San Pedro. Passeio Valle de la Luna.' },
      { day: 2, title: 'Geisers del Tatio', description: 'Madrugada nos geysers. Termas Puritama.' },
      { day: 3, title: 'Lagunas altiplânicas', description: 'Miñiques, Miscanti e busca de flamingos.' },
      { day: 4, title: 'Salar e aldeias', description: 'Toconao, Salar de Atacama.' },
      { day: 5, title: 'Observação de estrelas', description: 'Tour astronômico.' },
      { day: 6, title: 'Retorno', description: 'Transfer para Calama.' },
    ],
    included: ['5 noites', 'Traslados', 'Todos os passeios mencionados', 'Café da manhã', 'Guia local'],
    excluded: ['Voos', 'Almoços e jantares', 'Entrada Parque Nacional'],
    highlights: ['Valle de la Luna', 'Geisers del Tatio', 'Lagunas', 'Céu estrelado'],
    reviews: [
      { id: 'r3', author: 'Maria L.', rating: 5, comment: 'Lugar mágico!', date: '2024-03-10', avatar: undefined },
    ],
    averageRating: 5,
    reviewCount: 1,
  },
  {
    id: '3',
    name: 'Patagônia Chilena',
    slug: 'patagonia-chilena',
    description: 'Torres del Paine, geleiras e natureza selvagem.',
    longDescription:
      'Conheça Torres del Paine, navegação até a geleira Grey e trilhas emblemáticas na Patagônia chilena.',
    city: 'Puerto Natales',
    region: 'Magallanes',
    country: 'Chile',
    priceFrom: 2100000,
    currency: 'CLP',
    durationDays: 8,
    durationNights: 7,
    images: [
      'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800',
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
    ],
    itinerary: [
      { day: 1, title: 'Chegada', description: 'Transfer Punta Arenas – Puerto Natales.' },
      { day: 2, title: 'Torres del Paine', description: 'Entrada no parque. Cueva del Milodón.' },
      { day: 3, title: 'Base Torres', description: 'Trilha até a base das torres.' },
      { day: 4, title: 'Navegação Grey', description: 'Catamarã até a geleira Grey.' },
      { day: 5, title: 'Valle Francés', description: 'Trilha Valle Francés.' },
      { day: 6, title: 'Dia livre', description: 'Opção kayak ou descanso.' },
      { day: 7, title: 'Último dia no parque', description: 'Salto Grande, Lago Nordenskjöld.' },
      { day: 8, title: 'Retorno', description: 'Transfer Puerto Natales – Punta Arenas.' },
    ],
    included: ['7 noites', 'Traslados', 'Ingressos ao parque', 'Navegação Grey', 'Café da manhã', 'Guia'],
    excluded: ['Voos', 'Refeições não indicadas', 'Seguro'],
    highlights: ['Torres del Paine', 'Geleira Grey', 'Trilhas', 'Fauna patagônica'],
    reviews: [],
    averageRating: undefined,
    reviewCount: 0,
  },
  {
    id: '4',
    name: 'Vinícolas do Valle Central',
    slug: 'vinicolas-valle-central',
    description: 'Rota do vinho: Concha y Toro, Montes e paisagens do Valle Central.',
    longDescription:
      'Conheça as principais vinícolas chilenas com degustações, almoços e paisagens do Valle Central.',
    city: 'Santa Cruz',
    region: 'Valle Central',
    country: 'Chile',
    priceFrom: 650000,
    currency: 'CLP',
    durationDays: 3,
    durationNights: 2,
    images: [
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800',
      'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800',
    ],
    itinerary: [
      { day: 1, title: 'Santiago – Valle', description: 'Transfer. Vinícola Concha y Toro.' },
      { day: 2, title: 'Rota do vinho', description: 'Montes, Viña Vik, almoço em vinícola.' },
      { day: 3, title: 'Retorno', description: 'Manhã livre. Transfer Santiago.' },
    ],
    included: ['2 noites', 'Traslados', 'Visitas e degustações', '1 almoço em vinícola'],
    excluded: ['Voos', 'Jantares', 'Bebidas extras'],
    highlights: ['Concha y Toro', 'Valle Central', 'Degustações'],
    reviews: [],
    averageRating: undefined,
    reviewCount: 0,
  },
]

function addMonths(d: Date, n: number) {
  const x = new Date(d)
  x.setMonth(x.getMonth() + n)
  return x
}

function formatYMD(d: Date) {
  return d.toISOString().slice(0, 10)
}

export function mockAvailability(packageId: string, from?: string, to?: string): DateAvailability[] {
  const start = from ? new Date(from) : new Date()
  const end = to ? new Date(to) : addMonths(start, 3)
  const out: DateAvailability[] = []
  const cursor = new Date(start)
  cursor.setHours(0, 0, 0, 0)
  const endTime = end.getTime()
  const prices: Record<string, number> = {
    '1': 185000,
    '2': 265000,
    '3': 320000,
    '4': 125000,
  }
  const base = prices[packageId] ?? 200000
  while (cursor.getTime() <= endTime) {
    const day = cursor.getDay()
    const d = formatYMD(cursor)
    const soldOut = day === 0 || (packageId === '2' && day === 6)
    out.push({
      date: d,
      status: soldOut ? 'sold_out' : 'available',
      pricePerPerson: base + Math.floor(Math.random() * 20000),
    })
    cursor.setDate(cursor.getDate() + 1)
  }
  return out
}
