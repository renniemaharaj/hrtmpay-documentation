import { useAtom } from 'jotai'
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
          <a aria-label="HrtmPay documentation home" className="brand" href={pageHref('payroll')}>
            <img alt="HrtmPay" className="brand-logo" src="/assets/logo.svg" />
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
        <SearchTrigger />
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
      </aside>
    </>
  )
}
