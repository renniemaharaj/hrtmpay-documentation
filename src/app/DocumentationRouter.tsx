import { BrowserRouter, Routes } from 'react-router-dom'
import { publicRoutesFunc } from './routing'
import { publicRoutes } from './routes'

export function DocumentationRoutes() {
  return <Routes>{publicRoutesFunc(publicRoutes)}</Routes>
}

export function DocumentationRouter() {
  return (
    <BrowserRouter>
      <DocumentationRoutes />
    </BrowserRouter>
  )
}
