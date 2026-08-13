import { createGuide } from '../helpers'

const taxCategory = 'Employee tax and benefits'
const payrollCategory = 'Payroll operations'

export const additionalPayrollGuides = {
  'employee-tax-exemption-declaration': createGuide({
    title: 'Employee tax exemption declaration',
    category: taxCategory,
    description: 'Record an employee estimate of eligible tax exemptions for the payroll year.',
    sourcePath: 'employee-tax-exemption-declaration',
    prerequisites:
      'Configure the payroll period, exemption categories, tax slabs, employee assignment, and declaration window.',
    workflow:
      'The employee enters expected amounts by category, reviews annual tax impact, and submits the declaration for payroll calculation.',
    guidance:
      'Treat declarations as estimates until valid proofs are reviewed and apply HrtmPay regional tax rules before use.',
  }),
  'employee-tax-exemption-proof-submission': createGuide({
    title: 'Employee tax exemption proof submission',
    category: taxCategory,
    description: 'Collect evidence supporting an employee tax exemption declaration.',
    sourcePath: 'employee-tax-exemption-proof-submission',
    prerequisites:
      'Define proof requirements, submission dates, categories, reviewers, and treatment of missing evidence.',
    workflow:
      'The employee enters actual eligible amounts and attaches proofs. A reviewer validates them before final tax deductions.',
    guidance:
      'Store only necessary evidence, protect sensitive files, and document rejection or adjustment reasons.',
  }),
  'employee-other-income': createGuide({
    title: 'Employee other income',
    category: taxCategory,
    description:
      'Include declared external income and tax deducted elsewhere in annual tax calculations.',
    sourcePath: 'employee-other-income',
    prerequisites:
      'Confirm which external income and prior tax amounts must be reported under local rules.',
    workflow:
      'Record the employee, payroll period, income amount, source, and tax already deducted, then submit before final tax processing.',
    guidance:
      'Require employee certification and avoid treating external income as an HrtmPay payroll earning.',
  }),
  'employee-benefit-application': createGuide({
    title: 'Employee benefit application',
    category: taxCategory,
    description: 'Let an employee select eligible flexible benefits within the assigned limit.',
    sourcePath: 'employee-benefit-application',
    prerequisites:
      'Configure flexible benefit components, payroll period, assignment limits, and application dates.',
    workflow:
      'The employee distributes the available amount across eligible components and submits the application.',
    guidance: 'Validate totals, tax treatment, and effective dates before accepting applications.',
  }),
  'employee-benefit-claim': createGuide({
    title: 'Employee benefit claim',
    category: taxCategory,
    description:
      'Request reimbursement or payment against an approved flexible benefit allocation.',
    sourcePath: 'employee-benefit-claim',
    prerequisites:
      'Confirm employee eligibility, available benefit amount, required evidence, approver, and payroll cutoff.',
    workflow:
      'Select the benefit, enter the claimed amount, attach evidence, submit for approval, and include approved value in payroll.',
    guidance:
      'Prevent claims above the assigned limit and reconcile rejected or partially approved claims.',
  }),
  gratuity: createGuide({
    title: 'Gratuity',
    category: payrollCategory,
    description:
      'Calculate an employee gratuity entitlement from service history and an applicable rule.',
    sourcePath: 'gratuity',
    prerequisites:
      'Create a gratuity rule and confirm employee service dates, salary basis, eligibility, and separation details.',
    workflow:
      'Select the employee and rule, review service years and calculated amount, then submit the approved gratuity record.',
    guidance:
      'Validate statutory eligibility and accounting with local specialists before payment.',
  }),
  'gratuity-rule': createGuide({
    title: 'Gratuity rule',
    category: payrollCategory,
    description: 'Define service thresholds and calculation factors for employee gratuity.',
    sourcePath: 'gratuity-rule',
    prerequisites:
      'Document regional service thresholds, salary basis, slabs, rounding, and maximum payment rules.',
    workflow:
      'Create the rule, add service ranges and factors, configure salary components, and test representative employees.',
    guidance:
      'Version legal changes and retain the rule used by each submitted gratuity calculation.',
  }),
  'loan-type': createGuide({
    title: 'Loan type',
    category: payrollCategory,
    description: 'Configure reusable employee loan defaults and accounting behavior.',
    sourcePath: 'loan-type',
    prerequisites:
      'Confirm lending integration, accounts, interest method, limits, and eligible employees.',
    workflow:
      'Create the loan type and defaults, then use it in employee loan applications and approved loans.',
    guidance:
      'HrtmPay loan behavior may depend on the configured lending integration. Confirm the installed integration before publishing this workflow.',
  }),
  'loan-application': createGuide({
    title: 'Loan application',
    category: payrollCategory,
    description: 'Capture an employee request for a company loan and proposed repayment terms.',
    sourcePath: 'loan-application',
    prerequisites:
      'Configure the loan type, employee eligibility, limits, approvers, and repayment rules.',
    workflow:
      'The employee selects a loan type, amount, term, and reason, then submits the request for review.',
    guidance:
      'Do not disburse from an application. Complete credit, policy, and approval checks first.',
  }),
  loan: createGuide({
    title: 'Employee loan',
    category: payrollCategory,
    description: 'Manage an approved loan from disbursement through scheduled payroll recovery.',
    sourcePath: 'loan',
    prerequisites:
      'Approve the application and confirm disbursement account, interest, repayment schedule, and payroll component.',
    workflow:
      'Create and submit the loan, disburse funds, generate the schedule, and recover installments through payroll.',
    guidance:
      'Reconcile balances after each payroll and handle early settlement or restructuring through approved transactions.',
  }),
  arrears: createGuide({
    title: 'Arrears',
    category: payrollCategory,
    description: 'Calculate and pay retrospective salary differences for a prior effective period.',
    sourcePath: 'arrears',
    prerequisites:
      'Approve the revised compensation, effective date, affected payroll periods, and components eligible for recalculation.',
    workflow:
      'Create the arrears record, calculate differences, review employee-level amounts, and add approved results to payroll.',
    guidance: 'Reconcile arrears to original slips and document tax and contribution treatment.',
  }),
  'payroll-settings': createGuide({
    title: 'Payroll settings',
    category: 'Setup',
    description: 'Control global salary-slip, working-day, tax, and payroll accounting behavior.',
    sourcePath: 'payroll-settings',
    prerequisites: 'Review every setting with payroll, finance, HR, and system administrators.',
    workflow:
      'Configure working days, leave treatment, component behavior, tax options, and accounting defaults, then test a complete payroll.',
    guidance:
      'Treat settings changes as versioned configuration because they can alter calculations for the entire workforce.',
  }),
  'create-payroll-entry-with-timesheets': createGuide({
    title: 'Create payroll entry with timesheets',
    category: payrollCategory,
    description:
      'Pay eligible employees from approved timesheet hours and hourly salary structures.',
    sourcePath: 'create-payroll-entry-with-timesheets',
    prerequisites:
      'Configure timesheet-based salary structures, hourly rates, projects, approved timesheets, and payroll dates.',
    workflow:
      'Create a payroll entry for timesheet employees, generate slips from eligible hours, validate totals, and submit payroll.',
    guidance:
      'Lock or approve source timesheets before payroll and prevent hours from being paid twice.',
  }),
  'how-to-process-payroll-in-frappehr': createGuide({
    title: 'How to process payroll',
    category: payrollCategory,
    description: 'Follow the complete recurring payroll process from setup validation to payment.',
    sourcePath: 'how-to-process-payroll-in-frappehr',
    prerequisites:
      'Complete employee, attendance, leave, salary, tax, accounting, and approval setup.',
    workflow:
      'Finalize inputs, create payroll entry, generate and review slips, submit accruals, make payment, distribute slips, and reconcile.',
    guidance:
      'Use an HrtmPay payroll checklist with owners, cutoff evidence, control totals, and final sign-off.',
  }),
  'income-tax-calculation-in-frappehr': createGuide({
    title: 'Income tax calculation',
    category: taxCategory,
    description:
      'Understand how projected annual income, exemptions, slabs, and prior deductions produce payroll tax.',
    sourcePath: 'income-tax-calculation-in-frappehr',
    prerequisites:
      'Configure the payroll period, slabs, taxable components, declarations, proofs, other income, and employee regime.',
    workflow:
      'Review projected earnings, subtract eligible exemptions, apply slab rates and additional charges, then distribute remaining tax across payroll periods.',
    guidance:
      'Adapt all examples to HrtmPay regional tax law and verify calculations independently.',
  }),
  'salary-structure-and-payroll': createGuide({
    title: 'Salary structure and payroll',
    category: payrollCategory,
    description:
      'Understand how components, structures, assignments, and slips form the payroll calculation chain.',
    sourcePath: 'salary-structure-and-payroll',
    prerequisites:
      'Define compensation policies, components, formulas, payroll frequency, and assignment effective dates.',
    workflow:
      'Build components, assemble structures, assign them to employees, preview slips, and run payroll entries.',
    guidance:
      'Keep calculations modular and test dependencies whenever a component or formula changes.',
  }),
  'working-days-calculation-in-the-salary-slip': createGuide({
    title: 'Working days calculation in salary slips',
    category: payrollCategory,
    description:
      'Understand how holidays, attendance, leave, joining, and relieving dates affect payment days.',
    sourcePath: 'working-days-calculation-in-the-salary-slip',
    prerequisites:
      'Configure payroll settings, holiday lists, shifts, attendance, leave types, and employee service dates.',
    workflow:
      'Review total working days, leave without pay, absent days, and payment days on preview slips before payroll submission.',
    guidance:
      'Document the HrtmPay working-day policy and test month boundaries, midmonth joining, and holidays.',
  }),
  'setting-flexible-benefits-against-a-benefit-claim': createGuide({
    title: 'Set flexible benefits against a claim',
    category: taxCategory,
    description: 'Pay flexible benefit components only when an eligible claim has been approved.',
    sourcePath: 'setting-flexible-benefits-against-a-benefit-claim',
    prerequisites:
      'Configure the component as a claim-based flexible benefit and assign employee limits.',
    workflow:
      'Collect the benefit application, approve supported claims, and generate payroll with the sanctioned amount.',
    guidance:
      'Reconcile applications, claims, and paid salary components at the end of the payroll period.',
  }),
  'make-bank-entry-from-payroll-entry': createGuide({
    title: 'Make a bank entry from payroll entry',
    category: payrollCategory,
    description: 'Create the payment accounting entry for submitted salary slips.',
    sourcePath: 'payroll-articles/make-bank-entry-from-payroll-entry',
    prerequisites:
      'Submit salary slips and accrual entries and confirm payable and bank accounts, payment date, and total.',
    workflow:
      'Open the payroll entry, create the bank entry, review employee allocations and accounts, submit it, and reconcile the bank transaction.',
    guidance:
      'Use control totals and separation of duties between payroll approval and payment release.',
  }),
} as const
