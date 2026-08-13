import { employeeLifecyclePage } from './employee-lifecycle'
import { expenseManagementPage } from './expense-management'
import { leaveManagementPage } from './leave-management'
// import { mobileAppPage } from './mobile-app'
import { payrollTaxPage } from './payroll-tax-and-reports'
import { payrollPage } from './payroll'
import { performanceManagementPage } from './performance-management'
import { recruitmentPage } from './recruitment'
import { shiftsAttendancePage } from './shifts-and-attendance'
import { attendanceGuides } from './guides/attendance'
import { introductionGuides } from './guides/introduction'
import { leaveGuides } from './guides/leave'
import { lifecycleGuides } from './guides/lifecycle'
import { organizationGuides } from './guides/organization'
import { payrollGuides } from './guides/payroll'
import { additionalPayrollGuides } from './guides/payroll-additional'
import { regionalPayrollGuides } from './guides/regional-payroll'
import { setupReportGuides } from './guides/setup-and-reports'
import { shiftGuides } from './guides/shifts'
import type { DocumentPage, PageSlug } from '../../types/documentation'
import { pageSlugs } from '../../types/documentation'
import { articles } from '../articles'

const pageSummaries: Readonly<Record<PageSlug, DocumentPage>> = {
  ...introductionGuides,
  ...organizationGuides,
  ...attendanceGuides,
  ...shiftGuides,
  ...leaveGuides,
  ...lifecycleGuides,
  ...payrollGuides,
  ...additionalPayrollGuides,
  ...regionalPayrollGuides,
  ...setupReportGuides,
  recruitment: recruitmentPage,
  'employee-lifecycle': employeeLifecyclePage,
  'shifts-and-attendance': shiftsAttendancePage,
  'leave-management': leaveManagementPage,
  'expense-management': expenseManagementPage,
  'performance-management': performanceManagementPage,
  payroll: payrollPage,
  'payroll-tax-and-reports': payrollTaxPage,
  // 'mobile-app': mobileAppPage,
}

export const pages: Readonly<Record<PageSlug, DocumentPage>> = Object.fromEntries(
  pageSlugs.map((slug) => {
    const summary = pageSummaries[slug]
    const articleContent = articles[slug]
    return [slug, articleContent ? { ...summary, articleContent } : summary]
  }),
) as Readonly<Record<PageSlug, DocumentPage>>
