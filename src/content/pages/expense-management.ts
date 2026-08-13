import { createPage } from './helpers'

export const expenseManagementPage = createPage(
  'Expense management',
  'Pay and benefits',
  'Capture claims and advances, route approvals, and preserve a clean accounting trail.',
  [
    [
      'Claim expenses',
      'Employees can submit categorized expenses and attach receipts. Reviewers may sanction individual claim items according to policy.',
      [
        {
          alt: 'Employee expense claim',
          href: 'https://frappe.io/files/claim-expense5b2054.webp',
          mediaType: 'image',
        },
        {
          alt: 'Expense approval',
          href: 'https://frappe.io/files/expense%20approval.webp',
          mediaType: 'image',
        },
      ],
    ],
    [
      'Manage advances',
      'Issue employee or salary advances, monitor balances, and allocate unused amounts against later expenses.',
      [
        {
          alt: 'Employee advances',
          href: 'https://frappe.io/files/employee-advancesf9d3d9.webp',
          mediaType: 'image',
        },
        {
          alt: 'Settle employee advances',
          href: 'https://frappe.io/files/settle-advances.webp',
          mediaType: 'image',
        },
      ],
    ],
    [
      'Accounting and analytics',
      'Assign projects, cost centers, and departments to expenses, then review unpaid claims, advance summaries, and ledgers.',
      [
        {
          alt: 'Expense accounting integration',
          href: 'https://frappe.io/files/accounting-integration.webp',
          mediaType: 'image',
        },
        {
          alt: 'Expense claim analytics',
          href: 'https://frappe.io/files/claim-analyticsd1c971.webp',
          mediaType: 'image',
        },
      ],
    ],
  ],
  'https://frappe.io/hr/expense-management',
)
