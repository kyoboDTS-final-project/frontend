import { createBrowserRouter, Navigate } from 'react-router-dom'
import { paths } from './paths'
import { AuthLayout } from '../layout/AuthLayout'
import { OrgLayout } from '../layout/OrgLayout'
import { ExamsPage } from '../pages/ExamsPage'

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to={paths.login} replace /> },
  {
    element: <AuthLayout />,
    children: [
      { path: 'login', element: null },
      { path: 'signup', element: null },
      { path: 'find-account', element: null },
      { path: 'orgs', element: null },
    ],
  },
  {
    path: 'orgs/:orgId',
    element: <OrgLayout />,
    children: [
      { index: true, element: <Navigate to="exams" replace /> },
      { path: 'exams', element: <ExamsPage /> },
      { path: 'exam-categories', element: null },
      { path: 'authoring', element: null },
      { path: 'grading', element: null },
      { path: 'stats', element: null },
      { path: 'members', element: null },
    ],
  },
])
