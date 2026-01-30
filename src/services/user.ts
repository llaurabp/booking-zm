import { api } from './api'
import { USE_MOCK } from '@/lib/config'
import { MOCK_PACKAGES } from './mock-data'
import type { Order } from '@/types'

const MOCK_ORDERS: Order[] = [
  {
    id: 'ord-mock-1',
    packageId: MOCK_PACKAGES[0].id,
    packageName: MOCK_PACKAGES[0].name,
    packageImage: MOCK_PACKAGES[0].images[0],
    date: new Date().toISOString().slice(0, 10),
    guests: 2,
    totalAmount: 370000,
    currency: 'CLP',
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    voucherUrl: '/voucher-example.pdf',
  },
  {
    id: 'ord-mock-2',
    packageId: MOCK_PACKAGES[1].id,
    packageName: MOCK_PACKAGES[1].name,
    packageImage: MOCK_PACKAGES[1].images[0],
    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    guests: 1,
    totalAmount: 1450000,
    currency: 'CLP',
    status: 'paid',
    paymentStatus: 'paid',
    createdAt: new Date().toISOString(),
  },
]

export const userService = {
  orders: async (): Promise<Order[]> => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 400))
      return MOCK_ORDERS
    }
    return api.get<Order[]>('/user/orders')
  },
}
