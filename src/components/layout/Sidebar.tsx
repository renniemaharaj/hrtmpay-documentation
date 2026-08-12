import { useAtom } from 'jotai'
import { navigation } from '../../config/navigation'
import { pages } from '../../content/pages'
import { pageHref } from '../../lib/routing'
import { searchOpenAtom, sidebarOpenAtom } from '../../state/ui'
import type { PageSlug } from '../../types/documentation'
import { Icon } from '../ui/Icon'

interface SidebarProps {
  activePage: PageSlug
}

export function Sidebar({ activePage }: SidebarProps) {
  const [sidebarOpen, setSidebarOpen] = useAtom(sidebarOpenAtom)
  const [, setSearchOpen] = useAtom(searchOpenAtom)

  const closeSidebar = (): void => setSidebarOpen(false)

  return (
    <>
      <button
        aria-label="Close menu overlay"
        className={`scrim ${sidebarOpen ? 'visible' : ''}`}
        onClick={closeSidebar}
        type="button"
      />
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand-row">
          <a className="brand" href={pageHref('payroll')}>
            <span className="brand-mark">F</span>
            <span>Frappe HR</span>
          </a>
          <button
            aria-label="Close menu"
            className="icon-button sidebar-close"
            onClick={closeSidebar}
            type="button"
          >
            <Icon name="close" />
          </button>
        </div>
        <button className="side-search" onClick={() => setSearchOpen(true)} type="button">
          <Icon name="search" size={16} />
          <span>Search documentation</span>
          <kbd>Ctrl K</kbd>
        </button>
        <nav aria-label="Documentation navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.label}>
              <div className="nav-label">{group.label}</div>
              {group.pages.map((slug) => (
                <a
                  className={activePage === slug ? 'active' : undefined}
                  href={pageHref(slug)}
                  key={slug}
                >
                  {pages[slug].title}
                </a>
              ))}
            </div>
          ))}
        </nav>
        <a
          className="github-link"
          href="https://github.com/frappe/hrms"
          rel="noreferrer"
          target="_blank"
        >
          <Icon name="github" /> Frappe HR on GitHub
        </a>
      </aside>
    </>
  )
}
