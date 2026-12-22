import { readBaseUrl, request } from './http'

export const API_BASE_URL = readBaseUrl(import.meta.env.VITE_API_URL, 'http://localhost:8080')

export function apiFetch(path: string, init?: RequestInit) {
  return request(API_BASE_URL, path, init)
}
