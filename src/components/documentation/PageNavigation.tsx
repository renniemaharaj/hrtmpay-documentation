import { pageOrder } from '../../config/navigation'
import { pages } from '../../content/pages'
import { pageHref } from '../../lib/routing'
import type { PageSlug } from '../../types/documentation'
import { Icon } from '../ui/Icon'

interface PageNavigationProps {
  pageSlug: PageSlug
}

export function PageNavigation({ pageSlug }: PageNavigationProps) {
  const index = pageOrder.indexOf(pageSlug)
  const previousSlug = pageOrder[index - 1]
  const nextSlug = pageOrder[index + 1]

  return (
    <nav aria-label="Previous and next pages" className="page-nav">
      {previousSlug ? (
        <a href={pageHref(previousSlug)}>
          <small>Previous</small>
          <span className="nav-link-label previous-label">
            <Icon name="next" size={15} /> {pages[previousSlug].title}
          </span>
        </a>
      ) : (
        <span />
      )}
      {nextSlug && (
        <a className="next" href={pageHref(nextSlug)}>
          <small>Next</small>
          <span className="nav-link-label">
            {pages[nextSlug].title} <Icon name="next" size={15} />
          </span>
        </a>
      )}
    </nav>
  )
}
