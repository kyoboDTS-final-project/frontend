import { apiFetch } from './api'

export type OrganizationItem = {
    organizationId: number
    name: string
}

export async function getOrganizations(): Promise<OrganizationItem[]> {
    const response = await apiFetch('/organizations')
    if (!response.ok) {
        throw new Error('조직 목록을 불러오지 못했습니다.')
    }
    const result = await response.json()
    return result.data
}