export const NAV_ITEMS = [
  { id: 'exams', label: '시험', path: 'exams' },
  { id: 'exam-categories', label: '시험 분류', path: 'exam-categories' },
  { id: 'authoring', label: '출제', path: 'authoring' },
  { id: 'grading', label: '채점 및 검수', path: 'grading' },
  { id: 'stats', label: '통계', path: 'stats' },
  { id: 'org', label: '조직', path: 'members' },
] as const

export type NavId = (typeof NAV_ITEMS)[number]['id']
