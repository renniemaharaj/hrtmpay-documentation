import { createPage } from './helpers'

export const recruitmentPage = createPage(
  'Recruitment',
  'People operations',
  'Plan hiring, publish openings, evaluate applicants, and move successful candidates into a consistent onboarding flow.',
  [
    [
      'Plan your hiring needs',
      'Use job requisitions and staffing plans to define roles, vacancies, ownership, estimated cost, and approval before recruiting starts.',
      [
        {
          alt: 'Anticipate hiring needs',
          href: 'https://frappe.io/files/anticipate-hiring-needs.webp',
          mediaType: 'image',
        },
        {
          alt: 'Staffing plans',
          href: 'https://frappe.io/files/staffing-plans.webp',
          mediaType: 'image',
        },
        {
          alt: 'Recruitment dashboard',
          href: 'https://frappe.io/files/recruitment-dashboardef6b4b.webp',
          mediaType: 'image',
        },
      ],
    ],
    [
      'Manage applicants and interviews',
      "Keep each applicant's status, communications, interview schedule, feedback, and ratings together throughout the hiring process.",
      [
        {
          alt: 'Manage job applicants',
          href: 'https://frappe.io/files/manage-job-applicants869c0c.webp',
          mediaType: 'image',
        },
        {
          alt: 'Job listing walkthrough',
          href: 'https://frappe.io/files/job-listing-4k.mp4',
          mediaType: 'video',
        },
        {
          alt: 'Schedule interviews',
          href: 'https://frappe.io/files/schedule-interviews.webp',
          mediaType: 'image',
        },
        {
          alt: 'Interview walkthrough',
          href: 'https://frappe.io/files/interview-4k.mp4',
          mediaType: 'video',
        },
      ],
    ],
    [
      'Send job offers',
      'Generate offers from approved templates and complete the handoff from candidate to employee.',
      [
        {
          alt: 'Send job offers walkthrough',
          href: 'https://frappe.io/files/send-job-offers39e42c.mp4',
          mediaType: 'video',
        },
      ],
    ],
  ],
  'https://frappe.io/hr/recruitment',
)
