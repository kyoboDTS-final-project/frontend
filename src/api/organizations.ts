import { apiFetch } from './api'

/** GET /organizations 한 행. 역할 필드 없음. */
export type Organization = {
  organizationId: number
  name: string
  superAdminId: number
}

/** GET /organizations 성공 본문. */
export type ListOrganizationsResponse = {
  success: true
  data: Organization[]
}

export function parseOrganizationsResponse(payload: unknown): Organization[] {
  if (!payload || typeof payload !== 'object') {
    throw new Error('조직 목록을 불러오지 못했습니다.')
  }

  const body = payload as { success?: unknown; data?: unknown }
  if (body.success !== true) {
    throw new Error('조직 목록을 불러오지 못했습니다.')
  }
  if (!Array.isArray(body.data)) {
    throw new Error('조직 목록을 불러오지 못했습니다.')
  }

  const items: Organization[] = []
  for (const row of body.data) {
    if (!row || typeof row !== 'object') continue
    const rec = row as Record<string, unknown>
    if (typeof rec.organizationId !== 'number' || !Number.isFinite(rec.organizationId)) continue;
    if (typeof rec.name !== 'string' || !rec.name.trim()) continue;
    if (typeof rec.superAdminId !== 'number' || !rec.superAdminId) continue;
    items.push({ organizationId: rec.organizationId, name: rec.name.trim(), superAdminId: rec.superAdminId })
  }
  return items
}

/**
 * GET /organizations
 * Query/path 파라미터 없음. Request body 없음.
 * 인증: JWT 쿠키. `apiFetch`의 `credentials: 'include'`로 전달. adminId를 쿼리/바디로 보내지 않음.
 * 성공: `{ success: true, data: [{ organizationId: number, name: string }] }`
 * 역할 필드 없음.
 */
export async function listOrganizations(): Promise<Organization[]> {
  const response = await apiFetch('/organizations')
  if (!response.ok) {
    throw new Error('조직 목록을 불러오지 못했습니다.')
  }
  return parseOrganizationsResponse(await response.json())
}
