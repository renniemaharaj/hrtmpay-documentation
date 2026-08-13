import { pages } from '../content/pages'
import { getMarkdownHeadings } from './markdown'
import { slugify } from './slugify'
import { pageSlugs, type SearchResult } from '../types/documentation'

interface SearchIndexItem extends SearchResult {
  searchableText: string
}

const searchIndex: readonly SearchIndexItem[] = pageSlugs.flatMap((pageSlug) => {
  const page = pages[pageSlug]
  const headings = page.articleContent
    ? getMarkdownHeadings(page.articleContent)
    : page.sections.map((section) => ({ id: slugify(section.title), title: section.title }))
  return [
    {
      pageSlug,
      title: page.title,
      context: page.category,
      searchableText: `${page.title} ${page.category} ${page.description} ${page.articleContent ?? ''}`,
    },
    ...headings.map((heading) => ({
      pageSlug,
      title: heading.title,
      context: page.title,
      section: heading.id,
      searchableText: `${heading.title} ${page.title}`,
    })),
  ]
})

export function searchDocumentation(query: string, limit = 8): readonly SearchResult[] {
  const term = query.trim().toLowerCase()
  const results = term
    ? searchIndex.filter((item) => item.searchableText.toLowerCase().includes(term))
    : searchIndex

  return results.slice(0, limit)
}
