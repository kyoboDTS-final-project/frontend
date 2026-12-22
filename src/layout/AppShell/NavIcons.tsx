import type { ReactElement } from 'react'
import type { NavId } from './nav'

type IconProps = {
  className?: string
}

function ExamIcon({ className }: IconProps) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 3.75h7.25L19.25 9v11.25H7A1.75 1.75 0 0 1 5.25 18.5V5.5A1.75 1.75 0 0 1 7 3.75Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M14 3.75V9h5.25M8.5 13h7M8.5 16.5h5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ExamCategoryIcon({ className }: IconProps) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 8.25A2.25 2.25 0 0 1 6.25 6h3.2c.4 0 .78.17 1.04.46L11.6 8h6.15A2.25 2.25 0 0 1 20 10.25v7.5A2.25 2.25 0 0 1 17.75 20H6.25A2.25 2.25 0 0 1 4 17.75V8.25Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function AuthoringIcon({ className }: IconProps) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4.75 19.25h4.1L19.4 8.7a1.75 1.75 0 0 0 0-2.47l-1.63-1.63a1.75 1.75 0 0 0-2.47 0L4.75 15.15v4.1Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="m13.5 6.5 4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

function GradingIcon({ className }: IconProps) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M8 4.75h8A1.75 1.75 0 0 1 17.75 6.5v12.25H6.25V6.5A1.75 1.75 0 0 1 8 4.75Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9 4.75V3.5h6v1.25M8.75 12.25l2 2 4.5-4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function StatsIcon({ className }: IconProps) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 13.5v5.75M12 5.75v13.5M19 10.5v8.75"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function OrgIcon({ className }: IconProps) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M9.25 8.25a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM19.75 9.25a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M2.75 18.5c.4-2.6 2.35-4 4.5-4s4.1 1.4 4.5 4M13.75 18.5c.3-2 1.8-3.25 3.5-3.25s3.2 1.25 3.5 3.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

const ICONS: Record<NavId, (props: IconProps) => ReactElement> = {
  exams: ExamIcon,
  'exam-categories': ExamCategoryIcon,
  authoring: AuthoringIcon,
  grading: GradingIcon,
  stats: StatsIcon,
  org: OrgIcon,
}

export function NavIcon({ id, className }: { id: NavId; className?: string }) {
  const Icon = ICONS[id]
  return <Icon className={className} />
}
