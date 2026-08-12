import type { DocumentPage } from '../../types/documentation'

export const payrollPage: DocumentPage = {
  title: 'Payroll',
  category: 'Pay and benefits',
  description:
    'Build flexible salary structures, process accurate payroll, and keep accounting entries synchronized from one workspace.',
  note: 'This starter uses the Payroll page as its fully worked documentation example. Replace the sample policy notes with the rules for your organization.',
  sections: [
    {
      title: 'Create salary structures',
      image: '/assets/salary-structure.webp',
      imageAlt: 'Salary structure form in Frappe HR',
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
      image: '/assets/preview-slips.webp',
      imageAlt: 'Salary slip preview in Frappe HR',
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
    },
    {
      title: 'Additional salary and off-cycle payments',
      image: '/assets/off-cycle.webp',
      imageAlt: 'Additional salary form in Frappe HR',
      body: [
        'Record one-time or recurring adjustments without changing the salary structure. Common examples include bonuses, arrears, incentives, deputation allowances, and pay cuts.',
        "For reimbursements or advances outside the regular payroll cycle, follow your organization's off-cycle payment workflow and record the related journal entry.",
      ],
    },
    {
      title: 'Book payroll against cost centers',
      image: '/assets/cost-center.webp',
      imageAlt: 'Payroll cost center allocation in Frappe HR',
      body: [
        'Salary expenses can be allocated by employee or department. When an employee supports more than one business unit, define the cost center split on their salary structure assignment.',
      ],
    },
    {
      title: 'Handle multi-currency payroll',
      image: '/assets/multi-currency.webp',
      imageAlt: 'Multi-currency payroll totals in Frappe HR',
      body: [
        'For global teams, salary structures and assignments can use a different currency from the company currency. Review exchange rates and totals in both currencies before posting accounting entries.',
      ],
    },
  ],
}
