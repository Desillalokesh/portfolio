import type { ExperienceItem, YearMonth } from '../types/portfolio';

const FULL_STACK_RESPONSIBILITIES = [
  'Full-stack web application development.',
  'Cross-platform mobile application development.',
  'REST API development and integration.',
  'Database management and data synchronization.',
  'Third-party service integrations.',
  'Production troubleshooting and bug resolution.',
  'Application performance improvements.',
  'Software deployment and maintenance.',
];

// Newest first. Durations are calculated from these dates.
export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Junior Full Stack Developer',
    company: 'Mahiti Infotech',
    start: '2026-04',
    end: null,
    note: 'Moved from SocialBytes Technologies, its sister company, based on project requirements.',
    responsibilities: FULL_STACK_RESPONSIBILITIES,
  },
  {
    role: 'Junior Full Stack Developer',
    company: 'SocialBytes Technologies',
    start: '2025-08',
    end: '2026-03',
    responsibilities: FULL_STACK_RESPONSIBILITIES,
  },
  {
    role: 'Software Development Intern',
    company: 'SocialBytes Technologies',
    start: '2025-06',
    end: '2025-07',
    responsibilities: [
      'Full-stack application development.',
      'API integration and database operations.',
      'Feature implementation and debugging.',
      'Practical software engineering experience.',
    ],
  },
];

/** Start of the earliest role, internship included. */
export const CAREER_START: YearMonth = EXPERIENCE.reduce<YearMonth>(
  (earliest, item) => (item.start < earliest ? item.start : earliest),
  EXPERIENCE[0].start,
);

/** Company of the role that has no end date. */
export const CURRENT_COMPANY: string = EXPERIENCE.find((item) => item.end === null)?.company ?? EXPERIENCE[0].company;
