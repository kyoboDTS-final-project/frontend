export const paths = {
  login: '/login',
  signup: '/signup',
  findAccount: '/find-account',
  orgs: '/orgs',
  org: {
    exams: (orgId: string) => `/orgs/${orgId}/exams`,
    examCategories: (orgId: string) => `/orgs/${orgId}/exam-categories`,
    authoring: (orgId: string) => `/orgs/${orgId}/authoring`,
    grading: (orgId: string) => `/orgs/${orgId}/grading`,
    stats: (orgId: string) => `/orgs/${orgId}/stats`,
    members: (orgId: string) => `/orgs/${orgId}/members`,
  },
} as const
