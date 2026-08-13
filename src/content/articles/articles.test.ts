import { articles } from './index'

describe('imported documentation articles', () => {
  it('contains substantial content for every imported article', () => {
    const content = Object.values(articles).filter((article): article is string => Boolean(article))

    expect(content).toHaveLength(85)
    expect(content.join('\n').split('\n').length).toBeGreaterThan(4800)
  })

  it('uses the canonical HrtmPay product name throughout the article corpus', () => {
    const content = Object.values(articles).filter((article): article is string => Boolean(article))
    const articleCorpus = content.join('\n')
    const incorrectCasing = ['HRtm', 'pay'].join('')
    const upstreamBrand = ['Frappe', 'HR'].join(' ')

    expect(articleCorpus).toContain('HrtmPay')
    expect(articleCorpus).not.toContain(incorrectCasing)
    expect(articleCorpus).not.toContain(upstreamBrand)
  })

  it('uses remote media URLs instead of bundled documentation assets', () => {
    const content = Object.values(articles).filter((article): article is string => Boolean(article))
    const articleCorpus = content.join('\n')

    expect(articleCorpus.match(/!\[[^\]]*\]\((?:https?:\/\/|\/files\/)/g)?.length).toBeGreaterThan(
      215,
    )
    expect(articleCorpus).not.toContain('/assets/frappe-reference/')
    expect(articleCorpus).not.toContain('/__media_placeholder__/')
  })

  it('keeps regional payroll content Caribbean-only', () => {
    const content = Object.values(articles).filter((article): article is string => Boolean(article))
    const articleCorpus = content.join('\n').toLowerCase()
    const removedRegion = ['in', 'dia'].join('')

    expect(articleCorpus).toContain('trinidad and tobago payroll')
    expect(articleCorpus).toContain('guyana payroll')
    expect(articleCorpus).not.toContain(removedRegion)
  })

  it('keeps the Trinidad and Tobago guide free of installation and calculation details', () => {
    const guide: string = articles['trinidad-and-tobago-payroll'] ?? ''

    expect(guide).toContain('## PAYE engines')
    expect(guide).toContain('"engine": "projected"')
    expect(guide).not.toContain('## Install')
    expect(guide).not.toContain('bench get-app')
    expect(guide).not.toContain('TT$')
    expect(guide).not.toContain('```text')
  })
})
