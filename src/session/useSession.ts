import { use } from 'react'
import { SessionContext } from './session-context'

export function useSession() {
  const session = use(SessionContext)
  if (!session) {
    throw new Error('useSession은 SessionProvider 안에서만 사용할 수 있습니다.')
  }
  return session
}
