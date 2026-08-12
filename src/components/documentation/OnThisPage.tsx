import { pageHref } from '../../lib/routing'
import { slugify } from '../../lib/slugify'
import type { DocumentSection, PageSlug } from '../../types/documentation'

interface OnThisPageProps {
  pageSlug: PageSlug
  sections: readonly DocumentSection[]
  mobile?: boolean
}

export function OnThisPage({ mobile = false, pageSlug, sections }: OnThisPageProps) {
  const className = mobile ? 'mobile-on-page' : 'toc'

  return (
    <aside className={className}>
      <strong>On this page</strong>
      {sections.map((section) => (
        <a href={pageHref(pageSlug, slugify(section.title))} key={section.title}>
          {section.title}
        </a>
      ))}
    </aside>
  )
}
