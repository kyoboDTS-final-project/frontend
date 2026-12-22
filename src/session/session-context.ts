import { createContext } from 'react'
import type { AdminProfile, Organization } from './session-types'

export type SessionValue = {
  admin: AdminProfile | null
  organization: Organization | null
  setAdmin: (admin: AdminProfile | null) => void
  setOrganization: (organization: Organization | null) => void
}

export const SessionContext = createContext<SessionValue | null>(null)
