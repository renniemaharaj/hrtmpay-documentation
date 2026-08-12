import type { NavigationGroup, PageSlug } from '../types/documentation'

export const navigation: readonly NavigationGroup[] = [
  {
    label: 'People operations',
    pages: ['recruitment', 'employee-lifecycle', 'shifts-and-attendance', 'leave-management'],
  },
  {
    label: 'Pay and benefits',
    pages: ['expense-management', 'performance-management', 'payroll', 'payroll-tax-and-reports'],
  },
  { label: 'Employee tools', pages: ['mobile-app'] },
]

export const pageOrder: readonly PageSlug[] = navigation.flatMap((group) => group.pages)
