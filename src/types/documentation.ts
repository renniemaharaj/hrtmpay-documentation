export const pageSlugs = [
  'introduction',
  'employee',
  'employment-type',
  'branch',
  'department',
  'designation',
  'employee-grade',
  'employee-group',
  'attendance',
  'employee-attendance-tool',
  'attendance-request',
  'upload-attendance',
  'employee-checkin',
  'auto-attendance',
  'shift-management',
  'shift-type',
  'shift-location',
  'shift-request',
  'shift-assignment',
  'shift-schedule',
  'shift-schedule-assignment',
  'shift-assignment-tool',
  'roster',
  'leaves',
  'leave-adjustment',
  'holiday-list',
  'holiday-list-assignment',
  'leave-type',
  'leave-period',
  'leave-policy',
  'leave-policy-assignment',
  'leave-control-panel',
  'leave-application',
  'compensatory-leave-request',
  'leave-encashment',
  'leave-block-list',
  'leave-allocation',
  'earned-leaves',
  'leave-ledger-entry',
  'leave-ledger-report',
  'employee-lifecycle-management',
  'employee-onboarding',
  'employee-transfer',
  'payroll-setup',
  'payroll-management',
  'payroll-period',
  'income-tax-slab',
  'salary-component',
  'salary-structure',
  'salary-structure-assignment',
  'salary-structure-assignment-tool',
  'salary-slip',
  'payroll-entry',
  'additional-salary',
  'retention-bonus',
  'employee-incentive',
  'setting-up-income-tax-deduction',
  'overtime',
  'employee-flexible-benefits',
  'payroll-correction',
  'human-resource-setup',
  'hr-settings',
  'human-resources-reports',
  'employee-ctc-break-up',
  'employee-tax-exemption-declaration',
  'employee-tax-exemption-proof-submission',
  'employee-other-income',
  'employee-benefit-application',
  'employee-benefit-claim',
  'gratuity',
  'gratuity-rule',
  'loan-type',
  'loan-application',
  'loan',
  'arrears',
  'payroll-settings',
  'create-payroll-entry-with-timesheets',
  'how-to-process-payroll-in-frappehr',
  'income-tax-calculation-in-frappehr',
  'salary-structure-and-payroll',
  'working-days-calculation-in-the-salary-slip',
  'setting-flexible-benefits-against-a-benefit-claim',
  'make-bank-entry-from-payroll-entry',
  'trinidad-and-tobago-payroll',
  'guyana-payroll',
  'recruitment',
  'employee-lifecycle',
  'shifts-and-attendance',
  'leave-management',
  'expense-management',
  'performance-management',
  'payroll',
  'payroll-tax-and-reports',
  // 'mobile-app',
] as const

export type PageSlug = (typeof pageSlugs)[number]

export interface CalloutContent {
  title: string
  text: string
}

export interface DocumentMedia {
  alt: string
  href: string
  mediaType: 'image' | 'video'
}

export interface DocumentSection {
  title: string
  body: readonly string[]
  steps?: readonly string[]
  callout?: CalloutContent
  media?: readonly DocumentMedia[]
}

export interface DocumentPage {
  articleContent?: string
  title: string
  category: string
  description: string
  note?: string
  sourceUrl?: string
  sections: readonly DocumentSection[]
}

export interface NavigationGroup {
  label: string
  pages: readonly PageSlug[]
}

export interface SearchResult {
  pageSlug: PageSlug
  title: string
  context: string
  section?: string
}
