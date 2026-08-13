import { createGuide } from '../helpers'

const category = 'Organization management'

export const organizationGuides = {
  employee: createGuide({
    title: 'Employee',
    category,
    description: 'Create and maintain the central personal and employment record for each worker.',
    sourcePath: 'employee',
    prerequisites:
      'Create the company and relevant employment types, branches, departments, designations, grades, and holiday lists before adding employees.',
    workflow:
      'Enter personal details, company and joining information, then add organization, leave, payroll, contact, and approver details. Use Data Import for controlled bulk creation.',
    guidance:
      'Keep one employee record per person, link user accounts only when system access is required, and treat company email and status changes as governed data.',
  }),
  'employment-type': createGuide({
    title: 'Employment type',
    category,
    description:
      'Classify workers as permanent, contract, intern, probationary, or another local category.',
    sourcePath: 'employment-type',
    prerequisites:
      'Agree on a short organization-wide list of worker classifications and their policy meaning.',
    workflow:
      'Create each employment type once, then select it on employee records and use it consistently in filters, assignments, and reports.',
    guidance:
      'Avoid duplicate labels with similar meaning. Changes can affect policy targeting and historical reporting.',
  }),
  branch: createGuide({
    title: 'Branch',
    category,
    description:
      'Represent offices or operating locations used to organize employees and HR transactions.',
    sourcePath: 'branch',
    prerequisites:
      'Define which physical or operational locations require separate reporting or policy application.',
    workflow:
      'Create a branch for each approved location and assign it to relevant employees and transactions.',
    guidance:
      'Use stable names and avoid using branches as a substitute for departments or legal companies.',
  }),
  department: createGuide({
    title: 'Department',
    category,
    description: 'Build the functional hierarchy used for reporting, permissions, and approvals.',
    sourcePath: 'department',
    prerequisites:
      'Confirm department ownership, parent relationships, and the company to which each department belongs.',
    workflow:
      'Create parent departments first, then add child departments and assign employees and approvers.',
    guidance:
      'Keep the hierarchy aligned with actual accountability. Review approval and permission behavior after reorganizations.',
  }),
  designation: createGuide({
    title: 'Designation',
    category,
    description: 'Maintain standardized job titles for employee records, staffing, and reporting.',
    sourcePath: 'designation',
    prerequisites:
      'Prepare an approved list of job titles distinct from individual employee names or grades.',
    workflow:
      'Create reusable designations and assign the appropriate title to each employee or staffing requirement.',
    guidance:
      'Prefer durable role titles. Use grades for seniority and departments for function rather than encoding both into a designation.',
  }),
  'employee-grade': createGuide({
    title: 'Employee grade',
    category,
    description: 'Group employees by seniority, level, or compensation band.',
    sourcePath: 'employee-grade',
    prerequisites:
      'Define the organization grading framework and any default leave or expense behavior connected to it.',
    workflow:
      'Create each grade, configure applicable defaults, and assign it to employee records.',
    guidance:
      'Use grades consistently across departments and document what movement between grades means.',
  }),
  'employee-group': createGuide({
    title: 'Employee group',
    category,
    description:
      'Create reusable collections of employees for operational targeting and reporting.',
    sourcePath: 'employee-group',
    prerequisites:
      'Identify a business use that cannot be represented reliably by department, branch, grade, or employment type.',
    workflow:
      'Name the group, add the applicable employees, and maintain membership as responsibilities change.',
    guidance: 'Use groups sparingly and assign a clear owner so memberships do not become stale.',
  }),
} as const
