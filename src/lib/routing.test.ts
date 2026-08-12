import { getRoute, getSection, pageHref } from './routing'

describe('documentation routing', () => {
  it('reads a valid page and section from the hash', () => {
    expect(getRoute('#/payroll/run-a-payroll-cycle')).toBe('payroll')
    expect(getSection('#/payroll/run-a-payroll-cycle')).toBe('run-a-payroll-cycle')
  })

  it('uses payroll when the hash does not identify a known page', () => {
    expect(getRoute('#/unknown-page')).toBe('payroll')
    expect(getRoute('')).toBe('payroll')
  })

  it('creates stable page and section links', () => {
    expect(pageHref('leave-management')).toBe('#/leave-management')
    expect(pageHref('leave-management', 'leave-calendar')).toBe('#/leave-management/leave-calendar')
  })
})
