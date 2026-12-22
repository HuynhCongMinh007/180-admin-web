'use server'

import { ApiRequestError } from '@/lib/api/api-error'
import { login } from '@/lib/services/auth.service'
import { unstable_rethrow } from 'next/navigation'

const services = {
  login: login,
}
export type Services = typeof services
export async function proxyService<K extends keyof Services>(
  key: K,
  payload: Parameters<Services[K]>[0],
) {
  try {
    const fn = services[key]
    const data = await fn(payload)
    return { success: true as const, data }
  } catch (error) {
    unstable_rethrow(error)
    console.error(error)
    const message =
      error instanceof ApiRequestError && error.status !== 0
        ? error.message
        : 'Có lỗi xảy ra, vui lòng thử lại'
    return {
      success: false as const,
      message,
    }
  }
}
