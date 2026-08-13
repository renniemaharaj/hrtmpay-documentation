import type { PageSlug } from '../../types/documentation'

const articleModules = import.meta.glob<string>('./[a-z]*.md', {
  eager: true,
  import: 'default',
  query: '?raw',
})

export const articles: Partial<Record<PageSlug, string>> = Object.fromEntries(
  Object.entries(articleModules).map(([filePath, content]) => {
    const slug = filePath.replace('./', '').replace('.md', '')
    return [slug, content]
  }),
)
