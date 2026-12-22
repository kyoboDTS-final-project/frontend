import { useMemo, useState, type ReactNode } from 'react'
import { SessionContext } from './session-context'
import type { AdminProfile, Organization } from './session-types'

export function SessionProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminProfile | null>(null)
  const [organization, setOrganization] = useState<Organization | null>(null)
  const value = useMemo(
    () => ({ admin, organization, setAdmin, setOrganization }),
    [admin, organization],
  )

  return <SessionContext value={value}>{children}</SessionContext>
}
