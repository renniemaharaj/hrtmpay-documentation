import type { DocumentPage } from '../../../types/documentation'

const category = 'Regional payroll reference'

export const regionalPayrollGuides = {
  'trinidad-and-tobago-payroll': {
    title: 'Trinidad and Tobago payroll',
    category,
    description:
      'Configure HrtmPay statutory payroll calculations for NIS, PAYE, and Health Surcharge in Trinidad and Tobago.',
    sections: [],
  },
  'guyana-payroll': {
    title: 'Guyana payroll',
    category,
    description:
      'A structured regional payroll shell for the team to complete with approved Guyana statutory requirements.',
    sections: [],
  },
} as const satisfies Readonly<Record<string, DocumentPage>>
