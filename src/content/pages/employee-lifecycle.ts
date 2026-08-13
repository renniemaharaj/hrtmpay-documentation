import { createPage } from './helpers'

export const employeeLifecyclePage = createPage(
  'Employee lifecycle',
  'People operations',
  'Maintain reliable employee records from onboarding through internal moves, promotions, and separation.',
  [
    [
      'Employee records',
      'Organize employees by company, branch, department, designation, and reporting relationship. Linked records remain available from the employee dashboard.',
      [
        {
          alt: 'Employee repository walkthrough',
          href: 'https://frappe.io/files/employee-repository.mp4',
          mediaType: 'video',
        },
        {
          alt: 'Organization chart',
          href: 'https://frappe.io/files/org-chart6f6cbc.webp',
          mediaType: 'image',
        },
      ],
    ],
    [
      'Onboarding, transfers, and promotions',
      "Use reusable templates and assigned tasks to coordinate onboarding. Record promotions and transfers so the employee's internal work history stays complete.",
      [
        {
          alt: 'Employee onboarding',
          href: 'https://frappe.io/files/onboard-employees.webp',
          mediaType: 'image',
        },
        {
          alt: 'Employee promotions',
          href: 'https://frappe.io/files/manage-promotions.webp',
          mediaType: 'image',
        },
        {
          alt: 'Employee reminders',
          href: 'https://frappe.io/files/remindersaa8b0e.webp',
          mediaType: 'image',
        },
        {
          alt: 'Employee grievances',
          href: 'https://frappe.io/files/grievancesa9a870.webp',
          mediaType: 'image',
        },
      ],
    ],
    [
      'Separation and final settlement',
      'Track exit interviews, assets, payables, receivables, and final accounting impact in a controlled separation process.',
      [
        {
          alt: 'Employee exits',
          href: 'https://frappe.io/files/employee-exits.webp',
          mediaType: 'image',
        },
        {
          alt: 'Full and final settlement',
          href: 'https://frappe.io/files/fullandfinal.webp',
          mediaType: 'image',
        },
      ],
    ],
  ],
  'https://frappe.io/hr/employee-lifecycle',
)
