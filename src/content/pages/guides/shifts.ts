import { createGuide } from '../helpers'

const category = 'Shift management'

export const shiftGuides = {
  'shift-management': createGuide({
    title: 'Shift management',
    category,
    description:
      'Coordinate shift definitions, employee requests, assignments, schedules, and attendance processing.',
    sourcePath: 'shift-management',
    prerequisites:
      'Define workforce scheduling rules and decide whether checkin logs will generate attendance automatically.',
    workflow:
      'Create shift types and locations, assign schedules or individual shifts, collect checkins, then process attendance.',
    guidance:
      'Treat shift types as reusable rules and assignments as dated employee records. Avoid overlapping assignments.',
  }),
  'shift-type': createGuide({
    title: 'Shift type',
    category,
    description:
      'Define working hours, checkin windows, and auto-attendance behavior for a reusable shift.',
    sourcePath: 'shift-type',
    prerequisites:
      'Confirm start and end times, grace periods, working-hour calculations, holiday behavior, and attendance thresholds.',
    workflow:
      'Create the shift, configure timing and auto-attendance settings, save it, then assign it to employees.',
    guidance:
      'Use separate shift types when attendance rules differ, even if display names or hours appear similar.',
  }),
  'shift-location': createGuide({
    title: 'Shift location',
    category,
    description: 'Define a work location and optional geolocation boundary for shift operations.',
    sourcePath: 'shift-location',
    prerequisites:
      'Confirm the approved location name, coordinates, and radius used for location validation.',
    workflow:
      'Create the location, record its geographic details, and associate it with relevant scheduling workflows.',
    guidance:
      'Validate coordinates on site and account for reasonable device accuracy before enforcing location rules.',
  }),
  'shift-request': createGuide({
    title: 'Shift request',
    category,
    description: 'Allow an employee to request a shift for a specific period.',
    sourcePath: 'shift-request',
    prerequisites: 'Configure shift approvers and ensure requested shifts exist.',
    workflow:
      'Select the employee, shift, dates, and reason, then submit the request for approval and assignment creation.',
    guidance: 'Require enough notice for roster planning and document how conflicts are resolved.',
  }),
  'shift-assignment': createGuide({
    title: 'Shift assignment',
    category,
    description: 'Assign a shift to an employee for a defined date range.',
    sourcePath: 'shift-assignment',
    prerequisites:
      'Create the employee and shift type, then review existing assignments for conflicts.',
    workflow:
      'Choose the employee, shift, start date, optional end date, and status, then submit the assignment.',
    guidance: 'Use explicit date ranges and resolve overlaps before attendance processing begins.',
  }),
  'shift-schedule': createGuide({
    title: 'Shift schedule',
    category,
    description: 'Define a repeating pattern of shifts for long-term roster planning.',
    sourcePath: 'shift-schedule',
    prerequisites: 'Create the required shift types and agree on the repeating sequence.',
    workflow:
      'Build the schedule pattern, review the cycle, then use schedule assignments to apply it to employees.',
    guidance:
      'Keep schedules simple enough for managers and employees to understand without manual interpretation.',
  }),
  'shift-schedule-assignment': createGuide({
    title: 'Shift schedule assignment',
    category,
    description: 'Apply a repeating shift schedule to an employee from an effective date.',
    sourcePath: 'shift-schedule-assignment',
    prerequisites:
      'Create the employee and approved shift schedule and check for active individual assignments.',
    workflow:
      'Select the employee, schedule, and effective period, then submit to generate or govern dated shifts.',
    guidance:
      'Coordinate schedule changes with payroll cutoffs and communicate them before the effective date.',
  }),
  'shift-assignment-tool': createGuide({
    title: 'Shift assignment tool',
    category,
    description: 'Create or update shift assignments for multiple employees.',
    sourcePath: 'shift-assignment-tool',
    prerequisites:
      'Confirm employee filters, shift, date range, and whether existing assignments may be replaced.',
    workflow:
      'Filter employees, review the resulting list, select the target rows, and create assignments in bulk.',
    guidance:
      'Export or record the approved roster before bulk changes so scheduling decisions remain auditable.',
  }),
  roster: createGuide({
    title: 'Roster',
    category,
    description: 'Plan and review employee shifts in a calendar-oriented scheduling workspace.',
    sourcePath: 'roster',
    prerequisites:
      'Create employees, shifts, holiday lists, and any recurring schedules used by the team.',
    workflow:
      'Select the workforce and period, review coverage, then add, move, or replace assignments as permitted.',
    guidance:
      'Check coverage, rest periods, holidays, and overlapping leave before publishing a roster.',
  }),
} as const
