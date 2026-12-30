export function readBaseUrl(value: string | undefined, fallback: string) {
  const url = value?.trim() || fallback
  return url.replace(/\/$/, '')
}

function joinUrl(base: string, path: string) {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${base}${normalized}`
}

export async function request(base: string, path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers)
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json')
  }
  if (init.body != null && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  return await fetch(joinUrl(base, path), {
    ...init,
    credentials: 'include',
    headers,
  })
}
