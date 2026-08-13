import { createGuide } from '../helpers'

const category = 'Payroll operations'

export const payrollGuides = {
  'payroll-setup': createGuide({
    title: 'Payroll setup',
    category,
    description:
      'Configure the components, structures, assignments, tax rules, and accounts required before processing payroll.',
    sourcePath: 'payroll-setup',
    prerequisites:
      'Confirm payroll frequency, company accounts, currencies, working-day rules, tax requirements, and approved compensation policies.',
    workflow:
      'Create an optional payroll period and tax slabs, define salary components and structures, assign structures, then generate payroll entries and accounting records.',
    guidance:
      'Validate every structure with representative preview slips before the first live payroll.',
  }),
  'payroll-management': createGuide({
    title: 'Payroll management',
    category,
    description:
      'Manage the recurring workflow from compensation setup through salary slips and accounting.',
    sourcePath: 'payroll-management',
    prerequisites:
      'Complete payroll setup and agree on preparation, review, approval, submission, payment, and reconciliation responsibilities.',
    workflow:
      'Review employee assignments and variable inputs, create the payroll entry, generate slips, validate reports, submit, and post payment entries.',
    guidance:
      'Use a documented payroll calendar with cutoffs and sign-off evidence for every cycle.',
  }),
  'payroll-period': createGuide({
    title: 'Payroll period',
    category,
    description:
      'Define a tax and payroll year used for slabs, declarations, and flexible benefits.',
    sourcePath: 'payroll-period',
    prerequisites: 'Confirm the company, start and end dates, tax year, and related tax slabs.',
    workflow:
      'Create the period, add applicable income tax slabs, and use it for payroll and employee tax transactions.',
    guidance:
      'Payroll periods are optional when tax slabs and flexible benefits are not used, but dates must never overlap unexpectedly.',
  }),
  'income-tax-slab': createGuide({
    title: 'Income tax slab',
    category,
    description: 'Configure taxable income bands, rates, conditions, and additional tax charges.',
    sourcePath: 'income-tax-slab',
    prerequisites:
      'Obtain approved regional rates, thresholds, effective dates, regimes, cess, and surcharge rules.',
    workflow:
      'Create the slab, define each income range and rate, add conditions or other charges, then link it to a payroll period.',
    guidance:
      'Keep legal references and approval evidence outside the formula and test boundary values before use.',
  }),
  'salary-component': createGuide({
    title: 'Salary component',
    category,
    description:
      'Define a reusable earning or deduction with its accounting and calculation behavior.',
    sourcePath: 'salary-component',
    prerequisites:
      'Confirm whether the component is an earning or deduction, its account, tax treatment, formula, and leave dependency.',
    workflow:
      'Create the component, configure flags and accounts, add conditions or a formula, then include it in salary structures.',
    guidance:
      'Use clear abbreviations and test formula dependencies, rounding, and statistical components carefully.',
  }),
  'salary-structure': createGuide({
    title: 'Salary structure',
    category,
    description: 'Combine earnings and deductions into a reusable compensation calculation.',
    sourcePath: 'salary-structure',
    prerequisites:
      'Create all salary components and confirm payroll frequency, currency, payment mode, and working-day behavior.',
    workflow:
      'Add components, amounts, conditions, and formulas, validate totals, submit the structure, and preview representative salary slips.',
    guidance:
      'Version material compensation changes rather than silently changing rules during an active payroll cycle.',
  }),
  'salary-structure-assignment': createGuide({
    title: 'Salary structure assignment',
    category,
    description: 'Assign an approved salary structure and base compensation to an employee.',
    sourcePath: 'salary-structure-assignment',
    prerequisites:
      'Create and submit the employee and salary structure, then confirm base pay, variable amount, currency, and effective date.',
    workflow:
      'Select the employee and structure, enter effective and compensation values, review income-tax settings, then submit.',
    guidance:
      'Use new dated assignments for compensation changes so historical payroll remains reproducible.',
  }),
  'salary-structure-assignment-tool': createGuide({
    title: 'Salary structure assignment tool',
    category,
    description: 'Create salary structure assignments for filtered employees in bulk.',
    sourcePath: 'salary-structure-assignment-tool',
    prerequisites:
      'Confirm the structure, effective date, payroll frequency, target filters, and employee-specific base or variable amounts.',
    workflow:
      'Filter employees, enter or import compensation values, review every row, and create assignments.',
    guidance:
      'Export the approved compensation sheet and reconcile generated assignments before payroll.',
  }),
  'salary-slip': createGuide({
    title: 'Salary slip',
    category,
    description:
      'Review the employee-level calculation of working days, earnings, deductions, taxes, and net pay.',
    sourcePath: 'salary-slip',
    prerequisites:
      'Ensure the employee has an active structure assignment and that attendance, leave, additional salary, and tax inputs are complete.',
    workflow:
      'Generate the slip manually or from payroll entry, review all calculations and year-to-date values, then submit and distribute it.',
    guidance:
      'Correct source data or configuration before submission rather than editing calculated values without evidence.',
  }),
  'payroll-entry': createGuide({
    title: 'Payroll entry',
    category,
    description: 'Generate and submit salary slips for a company or filtered employee group.',
    sourcePath: 'payroll-entry',
    prerequisites:
      'Finalize the payroll period, dates, employee filters, cost center, payment account, and all payroll inputs.',
    workflow:
      'Create the entry, fetch employees, generate slips, review the salary register, submit slips, book accruals, and create the bank entry.',
    guidance:
      'Do not submit until exceptions and totals are independently reviewed against the approved payroll control totals.',
  }),
  'additional-salary': createGuide({
    title: 'Additional salary',
    category,
    description: 'Add a one-time or recurring earning or deduction outside the standard structure.',
    sourcePath: 'additional-salary',
    prerequisites:
      'Confirm the employee, salary component, payroll date, amount, tax treatment, and approval.',
    workflow:
      'Create the record, select overwrite or recurring behavior where applicable, submit it, and verify inclusion in the intended slip.',
    guidance:
      'Use descriptive references and prevent duplicate imports or manual entries for the same adjustment.',
  }),
  'retention-bonus': createGuide({
    title: 'Retention bonus',
    category,
    description: 'Record a retention award with its payment schedule and service conditions.',
    sourcePath: 'retention-bonus',
    prerequisites:
      'Approve the employee, award amount, effective dates, payout schedule, component, and recovery terms.',
    workflow:
      'Create and submit the bonus record, monitor eligibility milestones, and process scheduled amounts through payroll.',
    guidance: 'Document cancellation and repayment handling before the award becomes effective.',
  }),
  'employee-incentive': createGuide({
    title: 'Employee incentive',
    category,
    description: 'Record an approved employee incentive for inclusion in payroll.',
    sourcePath: 'employee-incentive',
    prerequisites:
      'Confirm the employee, payroll date, earning component, amount, currency, and approval evidence.',
    workflow:
      'Create the incentive, submit it, and verify that the intended salary slip includes the earning.',
    guidance:
      'Reconcile incentive records to the source performance or commission approval before payroll submission.',
  }),
  'setting-up-income-tax-deduction': createGuide({
    title: 'Set up income tax deduction',
    category,
    description:
      'Configure automatic employee income-tax calculation from slabs and taxable salary components.',
    sourcePath: 'setting-up-income-tax-deduction',
    prerequisites:
      'Create the payroll period, income tax slabs, tax deduction component, taxable earnings, and employee assignments.',
    workflow:
      'Link the slab and tax component, configure declarations and exemptions, preview annual tax, and verify monthly deductions.',
    guidance:
      'Test multiple income levels, midyear joining, bonuses, exemptions, and tax regime changes with local specialists.',
  }),
  overtime: createGuide({
    title: 'Overtime',
    category,
    description:
      'Calculate and approve payable overtime from eligible attendance or shift records.',
    sourcePath: 'overtime',
    prerequisites:
      'Define overtime eligibility, rates, calculation basis, approval, and payroll component.',
    workflow:
      'Capture eligible hours, create or calculate overtime, approve the result, and include the amount in payroll.',
    guidance:
      'Reconcile overtime hours to attendance and prevent duplicate payment across imports and manual entries.',
  }),
  'employee-flexible-benefits': createGuide({
    title: 'Employee flexible benefits',
    category,
    description:
      'Allow eligible employees to claim or receive flexible benefit amounts within configured limits.',
    sourcePath: 'employee-flexible-benefits',
    prerequisites:
      'Configure flexible benefit salary components, payroll period, claim rules, maximum amounts, and employee assignments.',
    workflow:
      'Employees select or claim eligible benefits, approvers review evidence, and approved amounts flow into salary slips.',
    guidance:
      'Document pro rata, carry-forward, tax, and unclaimed-balance behavior before enrollment.',
  }),
  'payroll-correction': createGuide({
    title: 'Payroll correction',
    category,
    description:
      'Correct an already processed payroll difference through a controlled follow-up transaction.',
    sourcePath: 'payroll-correction',
    prerequisites:
      'Identify the original slip, root cause, corrected amount, affected components, accounting impact, and approval.',
    workflow:
      'Create the correction against the affected employee and period, review the delta, submit it, and reconcile payment and ledger entries.',
    guidance:
      'Never erase the original payroll evidence. Record why the correction was required and how recurrence will be prevented.',
  }),
} as const
