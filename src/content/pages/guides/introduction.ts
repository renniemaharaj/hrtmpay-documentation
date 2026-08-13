import { createGuide } from '../helpers'

export const introductionGuides = {
  introduction: createGuide({
    title: 'Introduction to HrtmPay',
    category: 'Getting started',
    description:
      'Understand the major HrtmPay modules and how employee data connects to attendance, leave, payroll, and reporting.',
    sourcePath: 'introduction',
    prerequisites:
      'Confirm your organization structure, payroll requirements, leave rules, approval roles, and the modules your implementation will use.',
    workflow:
      'Start with organization and employee masters. Configure attendance, shifts, and leave before payroll so working days and leave without pay can flow into salary calculations.',
    guidance:
      'Use this guide as the entry point for your customized implementation. Document local policies beside each module and restrict setup permissions to the responsible administrators.',
  }),
} as const
