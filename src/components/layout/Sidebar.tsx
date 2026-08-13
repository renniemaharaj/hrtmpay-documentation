import { useAtom } from 'jotai'
import { Link } from 'react-router-dom'
import { navigation } from '../../config/navigation'
import { pages } from '../../content/pages'
import { pageHref } from '../../lib/routing'
import { sidebarOpenAtom } from '../../state/ui'
import type { PageSlug } from '../../types/documentation'
import { SearchTrigger } from '../search/SearchTrigger'
import { Icon } from '../ui/Icon'

interface SidebarProps {
  activePage: PageSlug
}

export function Sidebar({ activePage }: SidebarProps) {
  const [sidebarOpen, setSidebarOpen] = useAtom(sidebarOpenAtom)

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
          <Link aria-label="HrtmPay documentation home" className="brand" to={pageHref('payroll')}>
            <img alt="HrtmPay" className="brand-logo" src="/assets/logo.svg" />
          </Link>
          <button
            aria-label="Close menu"
            className="icon-button sidebar-close"
            onClick={closeSidebar}
            type="button"
          >
            <Icon name="close" />
          </button>
        </div>
        <SearchTrigger />
        <nav aria-label="Documentation navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.label}>
              <div className="nav-label">{group.label}</div>
              {group.pages.map((slug) => (
                <Link
                  className={activePage === slug ? 'active' : undefined}
                  key={slug}
                  onClick={closeSidebar}
                  to={pageHref(slug)}
                >
                  {pages[slug].title}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </aside>
    </>
  )
}
