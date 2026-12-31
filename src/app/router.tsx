import { createBrowserRouter, Navigate } from 'react-router-dom'
import { paths } from './paths'
import { AuthLayout } from '../layout/AuthLayout'
import { OrgLayout } from '../layout/AppShell'
import { ExamsPage } from '../pages/ExamsPage'
import { LoginPage } from '../pages/LoginPage'
import { SignupPage } from '../pages/SignupPage'
import { CallbackPage } from '../pages/CallbackPage'
import { SelectOrgPage } from '../pages/SelectOrgPage'

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to={paths.login} replace /> },
  { path: 'callback',element:<CallbackPage/>},
  {
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupPage/> },
      { path: 'find-account', element: null },
      { path: 'select-org', element: <SelectOrgPage/> },
    ],
  },
  {
    element: <OrgLayout />,
    children: [
      { path: 'exams', element: <ExamsPage /> },
      { path: 'exam-categories', element: null },
      { path: 'authoring', element: null },
      { path: 'grading', element: null },
      { path: 'stats', element: null },
      { path: 'orgs', element: null },
    ],
  },
])
