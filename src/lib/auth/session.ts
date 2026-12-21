import 'server-only'

import { cookies } from 'next/headers'

export const ACCESS_TOKEN = 'accessToken'
export const REFRESH_TOKEN = 'refreshToken'

const options = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
}

export async function setSession(tokens:{accessToken: string, refreshToken: string}){
  const store = await cookies()
  store.set(ACCESS_TOKEN,tokens.accessToken,options)
  store.set(REFRESH_TOKEN,tokens.refreshToken,options)
}

export async function clearSession() {
  const store = await cookies()
  store.delete(ACCESS_TOKEN)
  store.delete(REFRESH_TOKEN)
}