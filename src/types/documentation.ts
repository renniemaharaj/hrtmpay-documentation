export const pageSlugs = [
  'recruitment',
  'employee-lifecycle',
  'shifts-and-attendance',
  'leave-management',
  'expense-management',
  'performance-management',
  'payroll',
  'payroll-tax-and-reports',
  'mobile-app',
] as const

export type PageSlug = (typeof pageSlugs)[number]

export interface CalloutContent {
  title: string
  text: string
}

export interface DocumentSection {
  title: string
  body: readonly string[]
  steps?: readonly string[]
  callout?: CalloutContent
  image?: string
  imageAlt?: string
}

export interface DocumentPage {
  title: string
  category: string
  description: string
  note?: string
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
