import { use, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { HeaderActionsSlotContext } from './HeaderActionsSlotContext'

export function HeaderActions({ children }: { children: ReactNode }) {
  const slot = use(HeaderActionsSlotContext)
  if (!slot) return null
  return createPortal(children, slot)
}
