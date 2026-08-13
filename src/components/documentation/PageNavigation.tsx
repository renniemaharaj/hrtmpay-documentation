import { Link } from 'react-router-dom'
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
        <Link to={pageHref(previousSlug)}>
          <small>Previous</small>
          <span className="nav-link-label previous-label">
            <Icon name="next" size={15} /> {pages[previousSlug].title}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {nextSlug && (
        <Link className="next" to={pageHref(nextSlug)}>
          <small>Next</small>
          <span className="nav-link-label">
            {pages[nextSlug].title} <Icon name="next" size={15} />
          </span>
        </Link>
      )}
    </nav>
  )
}
