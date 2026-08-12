import { employeeLifecyclePage } from './employee-lifecycle'
import { expenseManagementPage } from './expense-management'
import { leaveManagementPage } from './leave-management'
import { mobileAppPage } from './mobile-app'
import { payrollTaxPage } from './payroll-tax-and-reports'
import { payrollPage } from './payroll'
import { performanceManagementPage } from './performance-management'
import { recruitmentPage } from './recruitment'
import { shiftsAttendancePage } from './shifts-and-attendance'
import type { DocumentPage, PageSlug } from '../../types/documentation'

export const pages: Readonly<Record<PageSlug, DocumentPage>> = {
  recruitment: recruitmentPage,
  'employee-lifecycle': employeeLifecyclePage,
  'shifts-and-attendance': shiftsAttendancePage,
  'leave-management': leaveManagementPage,
  'expense-management': expenseManagementPage,
  'performance-management': performanceManagementPage,
  payroll: payrollPage,
  'payroll-tax-and-reports': payrollTaxPage,
  'mobile-app': mobileAppPage,
}
