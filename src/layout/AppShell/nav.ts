import { paths } from '../../app/paths'

export const NAV_ITEMS = [
  { id: 'exams', label: '시험', path: paths.exams },
  { id: 'exam-categories', label: '시험 분류', path: paths.examCategories },
  { id: 'authoring', label: '출제', path: paths.authoring },
  { id: 'grading', label: '채점 및 검수', path: paths.grading },
  { id: 'stats', label: '통계', path: paths.stats },
  { id: 'org', label: '조직', path: paths.orgs },
] as const

export type NavId = (typeof NAV_ITEMS)[number]['id']
