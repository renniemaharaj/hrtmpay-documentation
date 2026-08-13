export interface MarkdownHeading {
  id: string
  title: string
}

export function markdownSlug(value: string): string {
  return value
    .replace(/[*_`]/g, '')
    .replace(/^\d+(?:\.\d+)*\.?\s*/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function getMarkdownHeadings(markdown: string): readonly MarkdownHeading[] {
  return [...markdown.matchAll(/^##\s+(.+)$/gm)].map((match) => {
    const title = match[1]?.replace(/[*_`]/g, '').trim() ?? ''
    return { id: markdownSlug(title), title }
  })
}
