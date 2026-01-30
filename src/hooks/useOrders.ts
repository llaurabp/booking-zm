'use client'

import { useQuery } from '@tanstack/react-query'
import { userService } from '@/services/user'

export function useOrders() {
  return useQuery({
    queryKey: ['user', 'orders'],
    queryFn: userService.orders,
  })
}
