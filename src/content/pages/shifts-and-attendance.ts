import { createPage } from './helpers'

export const shiftsAttendancePage = createPage(
  'Shifts and attendance',
  'People operations',
  'Configure shifts, collect check-ins, and turn attendance records into accurate payroll inputs.',
  [
    [
      'Configure shifts and rosters',
      'Set working hours, thresholds, grace periods, and auto-attendance rules, then use shift planning to build team schedules.',
    ],
    [
      'Capture employee check-ins',
      'Collect check-ins from supported devices or the mobile app. Geolocation can provide additional work-location context.',
    ],
    [
      'Review and regularize attendance',
      'Use attendance requests, bulk tools, and monthly reports to correct missing records before payroll is processed.',
    ],
  ],
)
