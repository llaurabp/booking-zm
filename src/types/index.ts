export interface User {
  id: string
  email: string
  name: string
  avatar?: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken?: string
  expiresIn?: number
}

export interface PackageFilters {
  city?: string
  minPrice?: number
  maxPrice?: number
  dateFrom?: string
  dateTo?: string
  durationMin?: number
  durationMax?: number
  search?: string
}

export interface TourPackage {
  id: string
  name: string
  slug: string
  description: string
  longDescription?: string
  city: string
  region?: string
  country: string
  priceFrom: number
  currency: string
  durationDays: number
  durationNights?: number
  images: string[]
  itinerary: ItineraryDay[]
  included: string[]
  excluded: string[]
  highlights?: string[]
  reviews: Review[]
  averageRating?: number
  reviewCount?: number
}

export interface ItineraryDay {
  day: number
  title: string
  description: string
  activities?: string[]
}

export interface Review {
  id: string
  author: string
  rating: number
  comment: string
  date: string
  avatar?: string
}

export type AvailabilityStatus = 'available' | 'sold_out' | 'limited'

export interface DateAvailability {
  date: string
  status: AvailabilityStatus
  pricePerPerson: number
  maxGuests?: number
}

export interface ReservationHold {
  holdId: string
  packageId: string
  packageName: string
  date: string
  guests: number
  totalAmount: number
  currency: string
  expiresAt: string
}

export type PaymentProvider = 'stripe' | 'mercadopago' | 'mock'

export interface CheckoutPayload {
  holdId: string
  paymentProvider: PaymentProvider
  buyer: {
    name: string
    email: string
    phone: string
    document?: string
  }
  saveCard?: boolean
}

export interface Order {
  id: string
  packageId: string
  packageName: string
  packageImage?: string
  date: string
  guests: number
  totalAmount: number
  currency: string
  status: 'pending' | 'paid' | 'confirmed' | 'cancelled' | 'refunded'
  paymentStatus?: 'pending' | 'processing' | 'paid' | 'failed'
  createdAt: string
  voucherUrl?: string
}
