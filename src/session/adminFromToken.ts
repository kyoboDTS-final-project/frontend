import { getAccessToken } from '../api/token'
import type { AdminProfile } from './session-types'

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  const segment = token.split('.')[1]
  if (!segment) return null
  const padded = segment.replace(/-/g, '+').replace(/_/g, '/')
  const pad = padded.length % 4 === 0 ? '' : '='.repeat(4 - (padded.length % 4))
  try {
    return JSON.parse(atob(padded + pad)) as Record<string, unknown>
  } catch {
    return null
  }
}

export function adminFromAccessToken(): AdminProfile | null {
  const token = getAccessToken()
  if (!token) return null
  const payload = decodeJwtPayload(token)
  if (!payload) return null
  const id = payload.admin_id
  if (typeof id !== 'number' || !Number.isFinite(id)) return null
  return { id, name: '', email: '' }
}
