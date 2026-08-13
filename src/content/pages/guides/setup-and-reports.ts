import { createGuide } from '../helpers'

export const setupReportGuides = {
  'human-resource-setup': createGuide({
    title: 'Human resource setup',
    category: 'Setup',
    description:
      'Prepare the organization, leave, payroll, and recruitment masters required by HrtmPay.',
    sourcePath: 'human-resource-setup',
    prerequisites:
      'Document the organization structure, workforce classifications, calendars, leave policies, payroll rules, and recruitment process.',
    workflow:
      'Create organization masters and employees first, then configure leave and attendance, payroll, recruitment, and role permissions.',
    guidance:
      'Complete setup in a non-production environment and validate representative end-to-end scenarios before launch.',
  }),
  'hr-settings': createGuide({
    title: 'HR settings',
    category: 'Setup',
    description:
      'Control global HR behavior for employee naming, leave, attendance, expenses, and other shared processes.',
    sourcePath: 'hr-settings',
    prerequisites:
      'Review each global option with HR, payroll, finance, and system administrators.',
    workflow:
      'Configure settings by functional area, save the changes, and retest affected employee workflows.',
    guidance:
      'Treat settings changes as controlled configuration because they can alter calculations and behavior across all employees.',
  }),
  'human-resources-reports': createGuide({
    title: 'Human resources reports',
    category: 'Reports',
    description:
      'Use standard reports to monitor employee, attendance, leave, recruitment, expense, and payroll information.',
    sourcePath: 'human-resources-reports',
    prerequisites:
      'Confirm reporting purpose, data owner, filters, access permissions, and the period being reviewed.',
    workflow:
      'Select the relevant report, apply company and employee filters, review totals, drill into source transactions, and export only when required.',
    guidance:
      'Reconcile critical reports to source records and restrict sensitive payroll or personal data by role.',
  }),
  'employee-ctc-break-up': createGuide({
    title: 'Employee CTC break-up',
    category: 'Reports',
    description:
      'Review employee cost-to-company values across salary components for a selected period.',
    sourcePath: 'reports/employee-ctc-break-up',
    prerequisites:
      'Confirm active salary structures, employee filters, company, and reporting period.',
    workflow:
      'Run the report, compare component values and totals, investigate unexpected results in assignments or salary slips, and export when approved.',
    guidance:
      'Define which employer costs belong in CTC so report interpretation is consistent across finance and HR.',
  }),
} as const
