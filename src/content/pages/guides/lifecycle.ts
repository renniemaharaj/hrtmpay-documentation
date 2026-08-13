import { createGuide } from '../helpers'

const category = 'Employee lifecycle'

export const lifecycleGuides = {
  'employee-lifecycle-management': createGuide({
    title: 'Employee lifecycle management',
    category,
    description:
      'Coordinate onboarding, internal movement, promotion, separation, and final settlement records.',
    sourcePath: 'employee-lifecycle-management',
    prerequisites:
      'Define standard lifecycle events, responsible teams, approval roles, and reusable activity templates.',
    workflow:
      'Start from the employee record, create the relevant lifecycle transaction, assign activities, complete approvals, and verify linked records.',
    guidance:
      'Use dated transactions instead of overwriting employee history so movement and accountability remain visible.',
  }),
  'employee-onboarding': createGuide({
    title: 'Employee onboarding',
    category,
    description: 'Assign and track the activities required to prepare a new employee for work.',
    sourcePath: 'employee-onboarding',
    prerequisites:
      'Create the employee or applicant, onboarding template, activities, responsible users, and expected completion dates.',
    workflow:
      'Create the onboarding record, select or add activities, assign owners, submit it, and monitor completion.',
    guidance:
      'Keep templates role-specific and include access, assets, compliance, orientation, and manager actions.',
  }),
  'employee-transfer': createGuide({
    title: 'Employee transfer',
    category,
    description:
      'Record an approved change to employee organization details while preserving history.',
    sourcePath: 'employee-transfer',
    prerequisites:
      'Approve the effective date and new company, branch, department, designation, grade, or reporting values.',
    workflow:
      'Create the transfer, add each property change and new value, submit it, then verify the employee history and downstream assignments.',
    guidance:
      'Coordinate transfers with payroll, leave, shift, approver, and permission changes that may not update automatically.',
  }),
} as const
