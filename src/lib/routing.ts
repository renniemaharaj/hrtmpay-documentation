import { pageSlugs, type PageSlug } from '../types/documentation'

export function isPageSlug(value: string): value is PageSlug {
  return pageSlugs.some((slug) => slug === value)
}

export function pageHref(page: PageSlug, section?: string): string {
  return `/${page}${section ? `#${section}` : ''}`
}
