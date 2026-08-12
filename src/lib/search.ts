import { pages } from '../content/pages'
import { slugify } from './slugify'
import { pageSlugs, type SearchResult } from '../types/documentation'

const searchIndex: readonly SearchResult[] = pageSlugs.flatMap((pageSlug) => {
  const page = pages[pageSlug]
  return [
    { pageSlug, title: page.title, context: page.category },
    ...page.sections.map((section) => ({
      pageSlug,
      title: section.title,
      context: page.title,
      section: slugify(section.title),
    })),
  ]
})

export function searchDocumentation(query: string, limit = 8): readonly SearchResult[] {
  const term = query.trim().toLowerCase()
  const results = term
    ? searchIndex.filter((item) => `${item.title} ${item.context}`.toLowerCase().includes(term))
    : searchIndex

  return results.slice(0, limit)
}
