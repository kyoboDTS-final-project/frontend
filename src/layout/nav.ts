export const NAV_ITEMS = [
  { id: 'exams', label: '시험' },
  { id: 'authoring', label: '출제' },
  { id: 'grading', label: '채점 및 검수' },
  { id: 'stats', label: '통계' },
  { id: 'org', label: '조직' },
] as const

export type NavId = (typeof NAV_ITEMS)[number]['id']
