import { createPage } from './helpers'

export const shiftsAttendancePage = createPage(
  'Shifts and attendance',
  'People operations',
  'Configure shifts, collect check-ins, and turn attendance records into accurate payroll inputs.',
  [
    [
      'Configure shifts and rosters',
      'Set working hours, thresholds, grace periods, and auto-attendance rules, then use shift planning to build team schedules.',
      [
        {
          alt: 'Configure shifts',
          href: 'https://frappe.io/files/configure-shifts.webp',
          mediaType: 'image',
        },
        {
          alt: 'Employee roster',
          href: 'https://frappe.io/files/roster.webp',
          mediaType: 'image',
        },
        {
          alt: 'Shift request',
          href: 'https://frappe.io/files/shift-request.webp',
          mediaType: 'image',
        },
      ],
    ],
    [
      'Capture employee check-ins',
      'Collect check-ins from supported devices or the mobile app. Geolocation can provide additional work-location context.',
      [
        {
          alt: 'Employee check-in',
          href: 'https://frappe.io/files/employee-checkin.webp',
          mediaType: 'image',
        },
        {
          alt: 'Geolocation check-in walkthrough',
          href: 'https://frappe.io/files/geolocation-checkinc81c1b.mp4',
          mediaType: 'video',
        },
        {
          alt: 'Automatic attendance',
          href: 'https://frappe.io/files/auto-attendance.webp',
          mediaType: 'image',
        },
      ],
    ],
    [
      'Review and regularize attendance',
      'Use attendance requests, bulk tools, and monthly reports to correct missing records before payroll is processed.',
      [
        {
          alt: 'Attendance request',
          href: 'https://frappe.io/files/attendance-request.webp',
          mediaType: 'image',
        },
        {
          alt: 'Attendance tool walkthrough',
          href: 'https://frappe.io/files/attendance-tool-4k.mp4',
          mediaType: 'video',
        },
        {
          alt: 'Attendance sheet',
          href: 'https://frappe.io/files/attendance-sheet.webp',
          mediaType: 'image',
        },
      ],
    ],
  ],
  'https://frappe.io/hr/shifts-and-attendance',
)
