import { useEffect, useState } from 'react'
import { getRoute, getSection } from '../lib/routing'
import type { PageSlug } from '../types/documentation'

export function useRoute(): PageSlug {
  const [route, setRoute] = useState<PageSlug>(() => getRoute(window.location.hash))

  useEffect(() => {
    const handleHashChange = (): void => {
      setRoute(getRoute(window.location.hash))
      const section = getSection(window.location.hash)
      window.requestAnimationFrame(() => {
        if (section) document.getElementById(section)?.scrollIntoView()
        else window.scrollTo(0, 0)
      })
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return route
}
