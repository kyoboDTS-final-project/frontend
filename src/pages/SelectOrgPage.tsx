import { useEffect, useRef, useState } from 'react'
import { getOrganizations, type OrganizationItem } from '../api/organizations'

export function SelectOrgPage() {
    const [organizations, setOrganizations] = useState<OrganizationItem[] | null>(null)
    const [failed, setFailed] = useState(false)
    const started = useRef(false)

    useEffect(() => {
        if (started.current) return
        started.current = true

        getOrganizations()
            .then((list) => setOrganizations(list))
            .catch(() => setFailed(true))
    }, [])

    if (failed) return <p>조직 목록을 불러오지 못했습니다.</p>
    if (organizations === null) return <p>불러오는 중입니다...</p>
    if (organizations.length === 0) return <p>속한 조직이 없습니다.</p>

    return (
        <main>
            <h1>조직 목록</h1>
            <ul>
                {organizations.map((organization) => (
                    <li key={organization.organizationId}>{organization.name}</li>
                ))}
            </ul>
        </main>
    )
}