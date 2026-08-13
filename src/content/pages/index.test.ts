import { pageOrder } from '../../config/navigation'
import { navigation } from '../../config/navigation'
import { pageSlugs } from '../../types/documentation'
import { pages } from './index'

describe('documentation registry', () => {
  it('registers every declared page exactly once in navigation', () => {
    expect(new Set(pageOrder).size).toBe(pageOrder.length)
    expect([...pageOrder].sort()).toEqual([...pageSlugs].sort())
    expect(Object.keys(pages).sort()).toEqual([...pageSlugs].sort())
  })

  it('gives every detailed guide useful content and an official source', () => {
    const detailedPages = pageSlugs.filter(
      (slug) => pages[slug].articleContent && pages[slug].sourceUrl,
    )

    detailedPages.forEach((slug) => {
      const page = pages[slug]
      expect(page.description.length).toBeGreaterThan(30)
      expect(page.sections).toHaveLength(3)
      expect(page.sourceUrl).toMatch(/^https:\/(?:\/docs\.frappe\.io\/hr\/|\/frappe\.io\/hr\/)/)
      expect(page.articleContent?.length).toBeGreaterThan(200)
    })
  })

  it('links feature overview media from the official content host', () => {
    const featurePages = pageSlugs
      .map((slug) => pages[slug])
      .filter((page) => page.sourceUrl?.startsWith('https://frappe.io/hr/'))
    const media = featurePages.flatMap((page) =>
      page.sections.flatMap((section) => section.media ?? []),
    )

    expect(featurePages).toHaveLength(8)
    expect(media.length).toBeGreaterThan(63)
    media.forEach((asset) => expect(asset.href).toMatch(/^https:\/\/frappe\.io\/files\//))
  })

  it('limits regional payroll navigation to Trinidad and Tobago and Guyana', () => {
    const regionalGroup = navigation.find((group) => group.label === 'Regional payroll reference')

    expect(regionalGroup?.pages).toEqual(['trinidad-and-tobago-payroll', 'guyana-payroll'])
  })
})
