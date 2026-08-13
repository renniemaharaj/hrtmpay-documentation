import { isPageSlug, pageHref } from './routing'

describe('documentation routing', () => {
  it('recognizes documentation page slugs', () => {
    expect(isPageSlug('payroll')).toBe(true)
    expect(isPageSlug('unknown-page')).toBe(false)
  })

  it('creates stable page and section links', () => {
    expect(pageHref('leave-management')).toBe('/leave-management')
    expect(pageHref('leave-management', 'leave-calendar')).toBe('/leave-management#leave-calendar')
  })
})
