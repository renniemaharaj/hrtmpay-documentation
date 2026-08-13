import { pageHref } from '../../lib/routing'
import { slugify } from '../../lib/slugify'
import type { MarkdownHeading } from '../../lib/markdown'
import type { DocumentSection, PageSlug } from '../../types/documentation'

interface OnThisPageProps {
  headings?: readonly MarkdownHeading[] | undefined
  pageSlug: PageSlug
  sections: readonly DocumentSection[]
  mobile?: boolean
}

export function OnThisPage({ headings, mobile = false, pageSlug, sections }: OnThisPageProps) {
  const className = mobile ? 'mobile-on-page' : 'toc'
  const links =
    headings ?? sections.map((section) => ({ id: slugify(section.title), title: section.title }))

  return (
    <aside className={className}>
      <strong>On this page</strong>
      {links.map((section) => (
        <a href={pageHref(pageSlug, section.id)} key={section.id}>
          {section.title}
        </a>
      ))}
    </aside>
  )
}
