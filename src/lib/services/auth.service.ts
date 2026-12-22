'use server'

import { redirect } from 'next/navigation'
import { api } from '@/lib/api'
import { ApiRequestError } from '@/lib/api/api-error'
import { ENDPOINTS } from '@/lib/constants/endpoints'
import {
  loginSchema,
  type LoginResponse,
  type LoginValues,
} from '@/lib/types/login'
import { setSession } from '@/lib/auth/session'

export async function login(payload: LoginValues) {
  const parsed = loginSchema.safeParse(payload)
  if (!parsed.success) {
    throw new ApiRequestError({
      message: 'Email hoặc mật khẩu không hợp lệ',
      status: 400,
      method: 'POST',
      url: ENDPOINTS.LOGIN,
      body: null,
    })
  }

  const res = await api.post<LoginResponse>(ENDPOINTS.LOGIN, parsed.data)
  await setSession(res.data)

  redirect('/home')
}
