export const navigation = [
  {
    label: 'People operations',
    pages: ['recruitment', 'employee-lifecycle', 'shifts-and-attendance', 'leave-management'],
  },
  {
    label: 'Pay & benefits',
    pages: ['expense-management', 'performance-management', 'payroll', 'payroll-tax-and-reports'],
  },
  { label: 'Employee tools', pages: ['mobile-app'] },
]

export const pages = {
  payroll: {
    title: 'Payroll',
    eyebrow: 'Pay & benefits',
    description:
      'Build flexible salary structures, process accurate payroll, and keep accounting entries synchronized from one workspace.',
    note: 'This starter uses the Payroll page as its fully worked documentation example. Replace the sample policy notes with the rules for your organization.',
    sections: [
      {
        title: 'Create salary structures',
        image: '/assets/salary-structure.webp',
        imageAlt: 'Salary structure form in Frappe HR',
        body: [
          'Salary structures define an employee’s earnings and deductions. Components can use conditions and formulas to cover statutory deductions, allowances, bonuses, and organization-specific benefits.',
          'Before assigning a structure, confirm its payroll frequency, currency, payment mode, and calculation rules. Formula changes can be synchronized with existing structures when required.',
        ],
        steps: ['Create earning and deduction components.', 'Add components to a salary structure.', 'Validate formulas with a preview salary slip.'],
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
        callout: { title: 'Before you submit', text: 'Review payment days, leave without pay, additional salary records, and the salary register. Submitted slips affect accounting and should follow your approval process.' },
      },
      {
        title: 'Additional salary and off-cycle payments',
        image: '/assets/off-cycle.webp',
        imageAlt: 'Additional salary form in Frappe HR',
        body: [
          'Record one-time or recurring adjustments without changing the salary structure. Common examples include bonuses, arrears, incentives, deputation allowances, and pay cuts.',
          'For reimbursements or advances outside the regular payroll cycle, follow your organization’s off-cycle payment workflow and record the related journal entry.',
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
  },
  'payroll-tax-and-reports': {
    title: 'Payroll tax & reports',
    eyebrow: 'Pay & benefits',
    description: 'Configure regional tax rules, collect declarations, and review the reports that support every payroll cycle.',
    sections: simpleSections([
      ['Configure income tax slabs', 'Create the tax bands, rates, and conditions required for each payroll period. Link the employee’s selected tax regime through their salary structure assignment.'],
      ['Declarations and exemption proofs', 'Employees can submit declarations at the beginning of the period and attach supporting proof later. Define how missing or rejected proofs affect deductions.'],
      ['Salary register', 'Review payment days, earnings, deductions, statutory components, loan repayments, gross pay, and net pay before finalizing payroll.'],
      ['Compliance and accounting reports', 'Use statutory reports, the general ledger, bank remittance, and employee payable reports to verify payroll and support reconciliation.'],
    ]),
  },
  recruitment: page('Recruitment', 'People operations', 'Plan hiring, publish openings, evaluate applicants, and move successful candidates into a consistent onboarding flow.', [
    ['Plan your hiring needs', 'Use job requisitions and staffing plans to define roles, vacancies, ownership, estimated cost, and approval before recruiting starts.'],
    ['Manage applicants and interviews', 'Keep each applicant’s status, communications, interview schedule, feedback, and ratings together throughout the hiring process.'],
    ['Send job offers', 'Generate offers from approved templates and complete the handoff from candidate to employee.'],
  ]),
  'employee-lifecycle': page('Employee lifecycle', 'People operations', 'Maintain reliable employee records from onboarding through internal moves, promotions, and separation.', [
    ['Employee records', 'Organize employees by company, branch, department, designation, and reporting relationship. Linked records remain available from the employee dashboard.'],
    ['Onboarding, transfers, and promotions', 'Use reusable templates and assigned tasks to coordinate onboarding. Record promotions and transfers so the employee’s internal work history stays complete.'],
    ['Separation and final settlement', 'Track exit interviews, assets, payables, receivables, and final accounting impact in a controlled separation process.'],
  ]),
  'shifts-and-attendance': page('Shifts & attendance', 'People operations', 'Configure shifts, collect check-ins, and turn attendance records into accurate payroll inputs.', [
    ['Configure shifts and rosters', 'Set working hours, thresholds, grace periods, and auto-attendance rules, then use shift planning to build team schedules.'],
    ['Capture employee check-ins', 'Collect check-ins from supported devices or the mobile app. Geolocation can provide additional work-location context.'],
    ['Review and regularize attendance', 'Use attendance requests, bulk tools, and monthly reports to correct missing records before payroll is processed.'],
  ]),
  'leave-management': page('Leave management', 'People operations', 'Define leave rules, assign policies, and give employees a clear way to plan and request time away.', [
    ['Configure leave policies', 'Model carry-forward, expiry, earned leave, leave without pay, encashment, and consecutive leave rules for each leave type.'],
    ['Allocate and approve leave', 'Assign policies in bulk and use approval workflows so employees always know the status of a request.'],
    ['Plan with the leave calendar', 'See employee availability, upcoming holidays, and overlapping requests in a shared calendar.'],
  ]),
  'expense-management': page('Expense management', 'Pay & benefits', 'Capture claims and advances, route approvals, and preserve a clean accounting trail.', [
    ['Claim expenses', 'Employees can submit categorized expenses and attach receipts. Reviewers may sanction individual claim items according to policy.'],
    ['Manage advances', 'Issue employee or salary advances, monitor balances, and allocate unused amounts against later expenses.'],
    ['Accounting and analytics', 'Assign projects, cost centers, and departments to expenses, then review unpaid claims, advance summaries, and ledgers.'],
  ]),
  'performance-management': page('Performance management', 'Pay & benefits', 'Turn organization goals into repeatable appraisal cycles with timely, useful feedback.', [
    ['Appraisal templates and cycles', 'Standardize evaluation criteria and key result areas, then group employees into the appropriate assessment period.'],
    ['Goals and feedback', 'Track measurable goals and gather feedback from managers, peers, and other participants throughout the cycle.'],
    ['Scores and insights', 'Configure score formulas and use appraisal reports to understand completion, outcomes, and areas for improvement.'],
  ]),
  'mobile-app': page('Mobile app', 'Employee tools', 'Give employees and approvers access to everyday HR tasks wherever work happens.', [
    ['Check in and check out', 'Employees can record attendance from a simple mobile interface, with optional location capture when enabled.'],
    ['Requests and approvals', 'Create and review leave, expense, and advance requests from a focused mobile request panel.'],
    ['Salary and notifications', 'View salary history, download slips, and receive notifications when a request needs attention or changes status.'],
  ]),
}

function simpleSections(entries) {
  return entries.map(([title, text]) => ({ title, body: [text] }))
}

function page(title, eyebrow, description, entries) {
  return { title, eyebrow, description, sections: simpleSections(entries) }
}

export function slugify(value) {
  return value.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}
