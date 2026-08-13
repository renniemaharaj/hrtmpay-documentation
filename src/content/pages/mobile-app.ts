import { createPage } from './helpers'

export const mobileAppPage = createPage(
  'Mobile app',
  'Employee tools',
  'Give employees and approvers access to everyday HR tasks wherever work happens.',
  [
    [
      'Check in and check out',
      'Employees can record attendance from a simple mobile interface, with optional location capture when enabled.',
      [
        {
          alt: 'Mobile check-in screen',
          href: 'https://frappe.io/files/imagec5c97f.webp',
          mediaType: 'image',
        },
        {
          alt: 'Geolocation check-in walkthrough',
          href: 'https://frappe.io/files/geolocation-checkinc81c1b.mp4',
          mediaType: 'video',
        },
      ],
    ],
    [
      'Requests and approvals',
      'Create and review leave, expense, and advance requests from a focused mobile request panel.',
      [
        {
          alt: 'Mobile request panel',
          href: 'https://frappe.io/files/request-panel748ac0.webp',
          mediaType: 'image',
        },
        {
          alt: 'Mobile leaves and holidays',
          href: 'https://frappe.io/files/leaves-and-holidays.webp',
          mediaType: 'image',
        },
        {
          alt: 'Mobile expenses and advances',
          href: 'https://frappe.io/files/expenses-and-advances.webp',
          mediaType: 'image',
        },
      ],
    ],
    [
      'Salary and notifications',
      'View salary history, download slips, and receive notifications when a request needs attention or changes status.',
      [
        {
          alt: 'Mobile salary view',
          href: 'https://frappe.io/files/salary.webp',
          mediaType: 'image',
        },
        {
          alt: 'Mobile employee profile',
          href: 'https://frappe.io/files/employee-profile.webp',
          mediaType: 'image',
        },
        {
          alt: 'Mobile notifications',
          href: 'https://frappe.io/files/notifications5b1d88.webp',
          mediaType: 'image',
        },
      ],
    ],
  ],
  'https://frappe.io/hr/mobile-app',
)
