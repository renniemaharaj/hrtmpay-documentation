import { createPage } from './helpers'

export const leaveManagementPage = createPage(
  'Leave management',
  'People operations',
  'Define leave rules, assign policies, and give employees a clear way to plan and request time away.',
  [
    [
      'Configure leave policies',
      'Model carry-forward, expiry, earned leave, leave without pay, encashment, and consecutive leave rules for each leave type.',
      [
        {
          alt: 'Leave type settings',
          href: 'https://frappe.io/files/leave-type915c4d.webp',
          mediaType: 'image',
        },
        {
          alt: 'Holiday list',
          href: 'https://frappe.io/files/holiday-listc80489.webp',
          mediaType: 'image',
        },
        {
          alt: 'Holiday list walkthrough',
          href: 'https://frappe.io/files/holiday-list.mp4',
          mediaType: 'video',
        },
        {
          alt: 'Earned leave configuration',
          href: 'https://frappe.io/files/earned-leave6089b8.webp',
          mediaType: 'image',
        },
      ],
    ],
    [
      'Allocate and approve leave',
      'Assign policies in bulk and use approval workflows so employees always know the status of a request.',
      [
        {
          alt: 'Leave application',
          href: 'https://frappe.io/files/leave-applicationdeab89.webp',
          mediaType: 'image',
        },
        {
          alt: 'Leave control panel walkthrough',
          href: 'https://frappe.io/files/leave-control-panel-4k.mp4',
          mediaType: 'video',
        },
        {
          alt: 'Leave block list',
          href: 'https://frappe.io/files/leave-block.webp',
          mediaType: 'image',
        },
        {
          alt: 'Leave encashment',
          href: 'https://frappe.io/files/leave-encashment.webp',
          mediaType: 'image',
        },
        {
          alt: 'Leave ledger',
          href: 'https://frappe.io/files/leave-ledgerebc271.webp',
          mediaType: 'image',
        },
      ],
    ],
    [
      'Plan with the leave calendar',
      'See employee availability, upcoming holidays, and overlapping requests in a shared calendar.',
      [
        {
          alt: 'Leave calendar',
          href: 'https://frappe.io/files/leave-calendar.webp',
          mediaType: 'image',
        },
      ],
    ],
  ],
  'https://frappe.io/hr/leave-management',
)
