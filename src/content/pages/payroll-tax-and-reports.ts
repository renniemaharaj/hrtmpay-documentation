import { createPage } from './helpers'

export const payrollTaxPage = createPage(
  'Payroll tax and reports',
  'Pay and benefits',
  'Configure regional tax rules, collect declarations, and review the reports that support every payroll cycle.',
  [
    [
      'Configure income tax slabs',
      "Create the tax bands, rates, and conditions required for each payroll period. Link the employee's selected tax regime through their salary structure assignment.",
      [
        {
          alt: 'Income tax slab configuration',
          href: 'https://frappe.io/files/tax-slab.webp',
          mediaType: 'image',
        },
        {
          alt: 'Income tax computation walkthrough',
          href: 'https://frappe.io/files/income-tax-computation.mp4',
          mediaType: 'video',
        },
      ],
    ],
    [
      'Declarations and exemption proofs',
      'Employees can submit declarations at the beginning of the period and attach supporting proof later. Define how missing or rejected proofs affect deductions.',
      [
        {
          alt: 'Employee tax declaration',
          href: 'https://frappe.io/files/tax-declaration.webp',
          mediaType: 'image',
        },
        {
          alt: 'Salary slip tax breakup',
          href: 'https://frappe.io/files/tax-breakup.webp',
          mediaType: 'image',
        },
      ],
    ],
    [
      'Salary register',
      'Review payment days, earnings, deductions, statutory components, loan repayments, gross pay, and net pay before finalizing payroll.',
      [
        {
          alt: 'Salary register walkthrough',
          href: 'https://frappe.io/files/salary-register.mp4',
          mediaType: 'video',
        },
      ],
    ],
    [
      'Compliance and accounting reports',
      'Use statutory reports, the general ledger, bank remittance, and employee payable reports to verify payroll and support reconciliation.',
      [
        {
          alt: 'Payroll compliance reports',
          href: 'https://frappe.io/files/compliance-reports.webp',
          mediaType: 'image',
        },
      ],
    ],
  ],
  'https://frappe.io/hr/payroll-tax-and-reports',
)
