import { useAtom } from 'jotai'
import { useEffect } from 'react'
import { DocumentPage } from '../components/documentation/DocumentPage'
import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'
import { Sidebar } from '../components/layout/Sidebar'
import { SearchDialog } from '../components/search/SearchDialog'
import { pages } from '../content/pages'
import { useRoute } from '../hooks/useRoute'
import { getBrowserStorage } from '../lib/browserStorage'
import { darkThemeAtom, searchOpenAtom, sidebarOpenAtom } from '../state/ui'

export function App() {
  const route = useRoute()
  const page = pages[route]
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

  return (
    <div className="app-shell">
      <Sidebar activePage={route} />
      <div className="page-shell">
        <Header page={page} />
        <DocumentPage page={page} pageSlug={route} />
        <Footer />
      </div>
      <SearchDialog />
    </div>
  )
}
