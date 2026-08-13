import type { JSX } from 'react'
import { Route } from 'react-router-dom'

export interface PrimitiveRoute {
  element: JSX.Element
}

export interface CustomRoute extends PrimitiveRoute {
  path: string
}

export interface IndexRoute extends PrimitiveRoute {
  index: true
}

export function publicRoutesFunc(routes: readonly (CustomRoute | IndexRoute)[]) {
  return routes.map((route, index) =>
    'index' in route ? (
      <Route element={route.element} index key={`public-index-${index}`} />
    ) : (
      <Route element={route.element} key={`public-${route.path}`} path={route.path} />
    ),
  )
}
