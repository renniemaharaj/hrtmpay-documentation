import { createGuide } from '../helpers'

const category = 'Leave management'

export const leaveGuides = {
  leaves: createGuide({
    title: 'Leaves',
    category,
    description:
      'Understand how leave types, periods, policies, allocations, applications, and ledgers work together.',
    sourcePath: 'leaves',
    prerequisites:
      'Define organization holidays, leave rules, approval responsibilities, and the period in which balances apply.',
    workflow:
      'Create leave types and periods, build policies, assign or allocate balances, process applications, and review ledger reports.',
    guidance:
      'Complete policy setup before accepting requests so balances and payroll treatment remain consistent.',
  }),
  'leave-adjustment': createGuide({
    title: 'Leave adjustment',
    category,
    description: 'Apply an approved correction to an employee leave balance.',
    sourcePath: 'hr/leave-management/leave-adjustment',
    prerequisites:
      'Confirm the employee, leave type, effective date, adjustment amount, and documented authorization.',
    workflow:
      'Create the adjustment, enter its reason and balance change, then submit it to update the leave ledger.',
    guidance:
      'Use adjustments for controlled corrections, not as a replacement for policy assignments or normal leave allocation.',
  }),
  'holiday-list': createGuide({
    title: 'Holiday list',
    category,
    description: 'Maintain weekly offs and public or company holidays for a defined period.',
    sourcePath: 'holiday-list',
    prerequisites:
      'Confirm the applicable region, date range, weekly offs, and organization-specific closures.',
    workflow:
      'Create the list, add weekly holidays and individual dates, verify coverage, then assign it to employees or company defaults.',
    guidance:
      'Publish holiday lists before leave and payroll periods begin because they affect working-day calculations.',
  }),
  'holiday-list-assignment': createGuide({
    title: 'Holiday list assignment',
    category,
    description: 'Assign the correct holiday calendar to an employee for an effective period.',
    sourcePath: 'hr/leave-management/holiday-list-assignment',
    prerequisites: 'Create the employee and holiday list and confirm the effective dates.',
    workflow: 'Select the employee, holiday list, and date range, then submit the assignment.',
    guidance:
      'Use assignments when employees require calendars different from the company default.',
  }),
  'leave-type': createGuide({
    title: 'Leave type',
    category,
    description: 'Define the calculation and usage rules for a category of leave.',
    sourcePath: 'leave-type',
    prerequisites:
      'Document carry-forward, expiry, payment, earned leave, encashment, and maximum usage rules.',
    workflow:
      'Create the type, configure its rules and payroll effect, then include it in leave policies or allocations.',
    guidance:
      'Test edge cases such as half days, holidays, consecutive leave, and leave without pay before rollout.',
  }),
  'leave-period': createGuide({
    title: 'Leave period',
    category,
    description: 'Define the date range within which leave policies and allocations apply.',
    sourcePath: 'leave-period',
    prerequisites:
      'Confirm the company leave year and whether allocations are annual or use another cycle.',
    workflow:
      'Create the period with start and end dates, then use it for policy assignments and leave control operations.',
    guidance:
      'Avoid overlapping periods for the same company unless the business rules explicitly require them.',
  }),
  'leave-policy': createGuide({
    title: 'Leave policy',
    category,
    description: 'Bundle leave types and annual entitlement amounts into a reusable policy.',
    sourcePath: 'leave-policy',
    prerequisites:
      'Create every required leave type and approve entitlement levels for the target employee group.',
    workflow:
      'Add leave types and annual allocations to the policy, save it, then assign it to eligible employees.',
    guidance:
      'Use separate policies only when entitlements differ materially and name them by policy purpose.',
  }),
  'leave-policy-assignment': createGuide({
    title: 'Leave policy assignment',
    category,
    description: 'Apply a leave policy to an employee for a leave period.',
    sourcePath: 'leave-policy-assignment',
    prerequisites: 'Create the employee, leave period, and approved leave policy.',
    workflow:
      'Select the employee and policy, confirm effective dates, submit the assignment, and create allocations when required.',
    guidance:
      'Review prior assignments before changes to prevent duplicate or conflicting entitlements.',
  }),
  'leave-control-panel': createGuide({
    title: 'Leave control panel',
    category,
    description:
      'Assign leave policies or create allocations for filtered employee groups in bulk.',
    sourcePath: 'leave-control-panel',
    prerequisites: 'Confirm the leave period, policy, employee filters, and assignment action.',
    workflow:
      'Filter employees, review eligibility, select the target group, and run the policy assignment or allocation operation.',
    guidance:
      'Use narrow filters and reconcile the generated records immediately after bulk processing.',
  }),
  'leave-application': createGuide({
    title: 'Leave application',
    category,
    description: 'Request and approve employee time away against an available leave balance.',
    sourcePath: 'leave-application',
    prerequisites:
      'Configure the employee, leave approver, leave type, holiday list, and available allocation.',
    workflow:
      'Choose the leave type and dates, review the calculated days and balance, add a reason, then submit for approval.',
    guidance:
      'Use workflows for multi-level approval and resolve overlapping attendance before payroll.',
  }),
  'compensatory-leave-request': createGuide({
    title: 'Compensatory leave request',
    category,
    description: 'Request compensatory leave credit for approved work on a holiday or rest day.',
    sourcePath: 'compensatory-leave-request',
    prerequisites:
      'Configure an eligible compensatory leave type and ensure work attendance can be verified.',
    workflow:
      'Select the worked dates and reason, submit for approval, then create the approved leave allocation.',
    guidance: 'Define eligibility, approval evidence, and expiry rules in the organization policy.',
  }),
  'leave-encashment': createGuide({
    title: 'Leave encashment',
    category,
    description: 'Convert eligible unused leave into a payable amount.',
    sourcePath: 'leave-encashment',
    prerequisites:
      'Enable encashment on the leave type and configure the salary component or calculation rules.',
    workflow:
      'Select the employee and leave type, verify eligible days and value, submit the record, and process payment through payroll.',
    guidance:
      'Confirm tax, rounding, approval, and final-settlement treatment with the local payroll policy.',
  }),
  'leave-block-list': createGuide({
    title: 'Leave block list',
    category,
    description: 'Restrict leave applications during defined peak or protected dates.',
    sourcePath: 'leave-block-list',
    prerequisites:
      'Approve the restricted dates, affected company or groups, and exception approvers.',
    workflow:
      'Create the blocked period, define its scope and approvers, then communicate the restriction before it starts.',
    guidance: 'Use the smallest necessary date range and document how exceptions are requested.',
  }),
  'leave-allocation': createGuide({
    title: 'Leave allocation',
    category,
    description: 'Grant a specific number of leave days to an employee for a leave period.',
    sourcePath: 'leave-allocation',
    prerequisites:
      'Create the employee, leave type, and applicable leave period or policy assignment.',
    workflow:
      'Select the employee and type, enter the allocation period and days, then submit to create ledger balance.',
    guidance:
      'Prefer policy-driven bulk allocation for standard entitlement and individual allocation for approved exceptions.',
  }),
  'earned-leaves': createGuide({
    title: 'Earned leaves',
    category,
    description: 'Accrue leave gradually according to configured frequency and eligibility rules.',
    sourcePath: 'earned-leaves',
    prerequisites:
      'Enable earned leave on the leave type and define accrual frequency, rounding, and maximum allocation.',
    workflow:
      'Assign the applicable policy or allocation, run scheduled accrual, and review generated ledger entries.',
    guidance:
      'Test joining dates, partial periods, and missed scheduler runs before relying on automated balances.',
  }),
  'leave-ledger-entry': createGuide({
    title: 'Leave ledger entry',
    category,
    description: 'Understand the transaction record behind every leave balance change.',
    sourcePath: 'leave-ledger-entry',
    prerequisites:
      'Identify the employee, leave type, transaction, and effective date being investigated.',
    workflow:
      'Review allocations, applications, expiries, encashments, and adjustments in chronological order.',
    guidance:
      'Correct the source transaction where possible. Use controlled adjustments only when the source cannot be corrected.',
  }),
  'leave-ledger-report': createGuide({
    title: 'Leave ledger report',
    category,
    description: 'Audit opening balances, credits, leave usage, adjustments, and closing balances.',
    sourcePath: 'leave-ledger-report',
    prerequisites: 'Choose the company, employee or group, leave type, and reporting period.',
    workflow:
      'Run the report, trace unexpected balances to their source entries, and export evidence when needed.',
    guidance:
      'Use the ledger report for reconciliation before payroll cutoffs and final settlements.',
  }),
} as const
