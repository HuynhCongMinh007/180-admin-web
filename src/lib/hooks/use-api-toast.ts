import { proxyService, type Services } from '@/lib/services/proxy.service'
import { useState } from 'react'
import { toast } from 'sonner'

export function useApiToast() {
  const [loading, setLoading] = useState(false)
  async function callApi<K extends keyof Services>(
    key: K,
    payload: Parameters<Services[K]>[0],
  ) {
    setLoading(true)
    try {
      const result = await proxyService(key, payload)
      if (!result.success) {
        toast.error(result.message)
      }
      return result
    } catch {
      toast.error('Có lỗi xảy ra, vui lòng thử lại')
    } finally {
      setLoading(false)
    }
  }
  return { loading, callApi }
}
