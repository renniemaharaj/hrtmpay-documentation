import { createGuide } from '../helpers'

const category = 'Attendance'

export const attendanceGuides = {
  attendance: createGuide({
    title: 'Attendance',
    category,
    description: 'Record whether an employee was present, absent, on leave, or working a half day.',
    sourcePath: 'attendance',
    prerequisites:
      'Create the employee and, when applicable, the shift type for the attendance date.',
    workflow:
      'Select the employee, date, optional shift, and status, then save and submit the record. Future attendance cannot be marked.',
    guidance:
      'Use one authoritative attendance route per workforce group and review unmarked days before payroll.',
  }),
  'employee-attendance-tool': createGuide({
    title: 'Employee attendance tool',
    category,
    description: 'Mark attendance for a filtered group of employees in one operation.',
    sourcePath: 'employee-attendance-tool',
    prerequisites: 'Confirm the target company, employee filters, date, and attendance status.',
    workflow:
      'Filter the employee list, review existing attendance, select employees, set a status, and submit the bulk operation.',
    guidance:
      'Use narrow filters and verify the date before submission because the tool creates operational records in bulk.',
  }),
  'attendance-request': createGuide({
    title: 'Attendance request',
    category,
    description: 'Let employees request corrections for missing or incorrect attendance.',
    sourcePath: 'attendance-request',
    prerequisites:
      'Configure employee approvers and confirm which dates are eligible for regularization.',
    workflow:
      'The employee selects a date range, reason, and status. The approver reviews the request before attendance records are updated.',
    guidance: 'Document acceptable reasons and submission deadlines to keep payroll inputs timely.',
  }),
  'upload-attendance': createGuide({
    title: 'Upload attendance',
    category,
    description: 'Create attendance records from a prepared spreadsheet file.',
    sourcePath: 'upload-attendance',
    prerequisites:
      'Prepare valid employee identifiers, dates, statuses, and optional shift values in the supported template.',
    workflow:
      'Download the template, populate and validate the rows, upload the file, then review failures before completing the import.',
    guidance: 'Test a small batch first and retain the approved source file for reconciliation.',
  }),
  'employee-checkin': createGuide({
    title: 'Employee checkin',
    category,
    description:
      'Store timestamped entry and exit logs from devices, imports, or employee actions.',
    sourcePath: 'employee-checkin',
    prerequisites:
      'Link the attendance device identifier to each employee and configure shifts when checkins drive attendance.',
    workflow:
      'Capture employee, timestamp, log type, device, and optional location information, then let auto attendance process eligible logs.',
    guidance:
      'Preserve raw checkins as source evidence and correct mapping or shift setup instead of manually rewriting large log sets.',
  }),
  'auto-attendance': createGuide({
    title: 'Auto attendance',
    category,
    description: 'Generate attendance automatically from employee checkin logs and shift rules.',
    sourcePath: 'auto-attendance',
    prerequisites:
      'Configure shift timing, checkin interpretation, working-hour thresholds, and employee shift assignments.',
    workflow:
      'Collect checkins, allow the shift processing window to close, run or schedule auto attendance, and review skipped or incomplete records.',
    guidance:
      'Pilot thresholds with real checkin patterns before enabling automated payroll dependencies.',
  }),
} as const
