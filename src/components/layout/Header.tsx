import { useAtom } from 'jotai'
import { darkThemeAtom, sidebarOpenAtom } from '../../state/ui'
import type { DocumentPage } from '../../types/documentation'
import { SearchTrigger } from '../search/SearchTrigger'
import { Icon } from '../ui/Icon'

interface HeaderProps {
  page: DocumentPage
}

export function Header({ page }: HeaderProps) {
  const [darkTheme, setDarkTheme] = useAtom(darkThemeAtom)
  const [, setSidebarOpen] = useAtom(sidebarOpenAtom)

  return (
    <header className="topbar">
      <button
        aria-label="Open menu"
        className="icon-button mobile-menu"
        onClick={() => setSidebarOpen(true)}
        type="button"
      >
        <Icon name="menu" />
      </button>
      <div className="breadcrumbs">
        <span>Docs</span>
        <b>/</b>
        <span>{page.category}</span>
        <b>/</b>
        <strong>{page.title}</strong>
      </div>
      <div className="top-actions">
        <SearchTrigger />
        <button
          aria-label={`Use ${darkTheme ? 'light' : 'dark'} theme`}
          className="icon-button"
          onClick={() => setDarkTheme((current) => !current)}
          type="button"
        >
          <Icon name={darkTheme ? 'sun' : 'moon'} />
        </button>
      </div>
    </header>
  )
}
