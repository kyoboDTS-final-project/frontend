import { readBaseUrl, request } from './http'

export const AUTH_BASE_URL = readBaseUrl(import.meta.env.VITE_AUTH_URL, 'http://localhost:9000')

export async function authFetch(path: string, init?: RequestInit) {
  return await request(AUTH_BASE_URL, path, init)
}
