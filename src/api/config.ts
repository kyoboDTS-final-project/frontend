function readBaseUrl(value: string | undefined, fallback: string) {
  const url = value?.trim() || fallback
  return url.replace(/\/$/, '')
}

export const API_BASE_URL = readBaseUrl(import.meta.env.VITE_API_URL, 'http://localhost:8080')
export const AUTH_BASE_URL = readBaseUrl(import.meta.env.VITE_AUTH_URL, 'http://localhost:9000')
