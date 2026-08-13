import { useAtom } from 'jotai'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { DocumentPage } from '../components/documentation/DocumentPage'
import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'
import { Sidebar } from '../components/layout/Sidebar'
import { SearchDialog } from '../components/search/SearchDialog'
import { pages } from '../content/pages'
import { getBrowserStorage } from '../lib/browserStorage'
import { darkThemeAtom, searchOpenAtom, sidebarOpenAtom } from '../state/ui'
import type { PageSlug } from '../types/documentation'

interface AppProps {
  pageSlug: PageSlug
}

export function App({ pageSlug }: AppProps) {
  const location = useLocation()
  const page = pages[pageSlug]
  const [darkTheme] = useAtom(darkThemeAtom)
  const [, setSearchOpen] = useAtom(searchOpenAtom)
  const [, setSidebarOpen] = useAtom(sidebarOpenAtom)

  useEffect(() => {
    document.documentElement.dataset.theme = darkTheme ? 'dark' : 'light'
    getBrowserStorage()?.setItem('hr-docs-theme', darkTheme ? 'dark' : 'light')
  }, [darkTheme])

  useEffect(() => {
    const handleKeyboardShortcut = (event: KeyboardEvent): void => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
      if (event.key === 'Escape') {
        setSearchOpen(false)
        setSidebarOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyboardShortcut)
    return () => window.removeEventListener('keydown', handleKeyboardShortcut)
  }, [setSearchOpen, setSidebarOpen])

  useEffect(() => {
    const section = decodeURIComponent(location.hash.replace(/^#/, ''))
    window.requestAnimationFrame(() => {
      if (section) document.getElementById(section)?.scrollIntoView()
      else window.scrollTo(0, 0)
    })
  }, [location.hash, location.pathname])

  return (
    <div className="app-shell">
      <Sidebar activePage={pageSlug} />
      <div className="page-shell">
        <Header page={page} />
        <DocumentPage page={page} pageSlug={pageSlug} />
        <Footer />
      </div>
      <SearchDialog />
    </div>
  )
}
