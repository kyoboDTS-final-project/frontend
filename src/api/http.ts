import { API_BASE_URL, AUTH_BASE_URL } from './config'

function joinUrl(base: string, path: string) {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${base}${normalized}`
}

function request(base: string, path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers)
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json')
  }
  if (init.body != null && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  return fetch(joinUrl(base, path), {
    ...init,
    credentials: 'include',
    headers,
  })
}

export function apiFetch(path: string, init?: RequestInit) {
  return request(API_BASE_URL, path, init)
}

export function authFetch(path: string, init?: RequestInit) {
  return request(AUTH_BASE_URL, path, init)
}
