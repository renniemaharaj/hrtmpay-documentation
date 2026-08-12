import { pageSlugs, type PageSlug } from '../types/documentation'

const defaultPage: PageSlug = 'payroll'

export function isPageSlug(value: string): value is PageSlug {
  return pageSlugs.some((slug) => slug === value)
}

export function getRoute(hash: string): PageSlug {
  const firstSegment = hash.replace(/^#\/?/, '').split('/')[0] ?? ''
  return isPageSlug(firstSegment) ? firstSegment : defaultPage
}

export function getSection(hash: string): string {
  return hash.replace(/^#\/?/, '').split('/')[1] ?? ''
}

export function pageHref(page: PageSlug, section?: string): string {
  return `#/${page}${section ? `/${section}` : ''}`
}
