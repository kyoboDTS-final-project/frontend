import { readBaseUrl, request } from './http'
import { startAuthorize } from './authorize'
import { getAccessToken } from './token'

export const API_BASE_URL = readBaseUrl(
  import.meta.env.VITE_API_URL, 'http://localhost:8080')

export async function apiFetch(path: string, init: RequestInit = {}) {

  const headers = new Headers(init.headers)
  const token = getAccessToken()
  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }


  const response = await request(API_BASE_URL, path, { ...init, headers })


  if (response.status !== 401) {
    sessionStorage.removeItem('reissue_tried')
    return response
  }


  if (sessionStorage.getItem('reissue_tried')) {
    sessionStorage.removeItem('reissue_tried')
    return response
  }


  sessionStorage.setItem('reissue_tried', 'yes')
  await startAuthorize()
  return new Promise<Response>(() => { })
}