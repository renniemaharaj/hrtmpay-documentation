import type { DocumentPage } from '../../types/documentation'

export const payrollPage: DocumentPage = {
  title: 'Payroll',
  category: 'Pay and benefits',
  description:
    'Build flexible salary structures, process accurate payroll, and keep accounting entries synchronized from one workspace.',
  note: 'This starter uses the Payroll page as its fully worked documentation example. Replace the sample policy notes with the rules for your organization.',
  sourceUrl: 'https://frappe.io/hr/payroll',
  sections: [
    {
      title: 'Create salary structures',
      media: [
        {
          alt: 'Salary structure form in HrtmPay',
          href: 'https://frappe.io/files/salary-structureb0489a.webp',
          mediaType: 'image',
        },
      ],
      body: [
        "Salary structures define an employee's earnings and deductions. Components can use conditions and formulas to cover statutory deductions, allowances, bonuses, and organization-specific benefits.",
        'Before assigning a structure, confirm its payroll frequency, currency, payment mode, and calculation rules. Formula changes can be synchronized with existing structures when required.',
      ],
      steps: [
        'Create earning and deduction components.',
        'Add components to a salary structure.',
        'Validate formulas with a preview salary slip.',
      ],
    },
    {
      title: 'Assign structures and preview salary slips',
      media: [
        {
          alt: 'Bulk salary structure assignment walkthrough',
          href: 'https://frappe.io/files/bulk-salary-assignment-4k.mp4',
          mediaType: 'video',
        },
        {
          alt: 'Salary slip preview in HrtmPay',
          href: 'https://frappe.io/files/preview-slips.webp',
          mediaType: 'image',
        },
      ],
      body: [
        'Use salary structure assignments to connect a structure to employees and record their base and variable pay. Filters make it possible to prepare assignments for a specific branch, department, or employee group.',
        'Preview a salary slip before the payroll run to catch missing components, unexpected deductions, or formula errors.',
      ],
    },
    {
      title: 'Run a payroll cycle',
      body: [
        'Payroll entries can be monthly, fortnightly, or weekly. Select the company, payroll period, and employee filters, then generate salary slips for review.',
        'Once reviewed, submit the salary slips, book employee-wise accruals, create the bank entry, and send password-protected slips to employees.',
      ],
      callout: {
        title: 'Before you submit',
        text: 'Review payment days, leave without pay, additional salary records, and the salary register. Submitted slips affect accounting and should follow your approval process.',
      },
      media: [
        {
          alt: 'Payroll entry walkthrough',
          href: 'https://frappe.io/files/payroll-entry.mp4',
          mediaType: 'video',
        },
      ],
    },
    {
      title: 'Additional salary and off-cycle payments',
      media: [
        {
          alt: 'Additional salary and off-cycle payment form in HrtmPay',
          href: 'https://frappe.io/files/off-cycle.webp',
          mediaType: 'image',
        },
        {
          alt: 'Employee loan management in HrtmPay',
          href: 'https://frappe.io/files/loans1b4a4b.webp',
          mediaType: 'image',
        },
        {
          alt: 'Timesheet-based payroll in HrtmPay',
          href: 'https://frappe.io/files/timesheet.webp',
          mediaType: 'image',
        },
      ],
      body: [
        'Record one-time or recurring adjustments without changing the salary structure. Common examples include bonuses, arrears, incentives, deputation allowances, and pay cuts.',
        "For reimbursements or advances outside the regular payroll cycle, follow your organization's off-cycle payment workflow and record the related journal entry.",
      ],
    },
    {
      title: 'Book payroll against cost centers',
      media: [
        {
          alt: 'Payroll cost center allocation in HrtmPay',
          href: 'https://frappe.io/files/cost-center.webp',
          mediaType: 'image',
        },
      ],
      body: [
        'Salary expenses can be allocated by employee or department. When an employee supports more than one business unit, define the cost center split on their salary structure assignment.',
      ],
    },
    {
      title: 'Handle multi-currency payroll',
      media: [
        {
          alt: 'Multi-currency payroll totals in HrtmPay',
          href: 'https://frappe.io/files/multi-currency.webp',
          mediaType: 'image',
        },
      ],
      body: [
        'For global teams, salary structures and assignments can use a different currency from the company currency. Review exchange rates and totals in both currencies before posting accounting entries.',
      ],
    },
  ],
}
