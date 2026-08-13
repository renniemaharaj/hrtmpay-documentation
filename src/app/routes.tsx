import { Navigate } from 'react-router-dom'
import { pageSlugs } from '../types/documentation'
import { App } from './App'
import type { CustomRoute, IndexRoute } from './routing'

export const publicRoutes: readonly (CustomRoute | IndexRoute)[] = [
  { index: true, element: <Navigate replace to="/payroll" /> },
  ...pageSlugs.map((pageSlug) => ({
    path: pageSlug,
    element: <App pageSlug={pageSlug} />,
  })),
  { path: '*', element: <Navigate replace to="/payroll" /> },
]
