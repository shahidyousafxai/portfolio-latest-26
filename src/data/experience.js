import {
  Gauge,
  GraduationCap,
  HeartHandshake,
  Layers,
  MessagesSquare,
  Palette,
  Puzzle,
  ShieldCheck,
  Users,
} from 'lucide-react'

// start / end are 'YYYY-MM'; end: null means current role. Tenure is computed from these.
export const experience = [
  {
    company: 'Maqware Solutions',
    initials: 'MQ',
    role: 'Senior Software Engineer (MERN Stack)',
    promotion: ['Software Engineer', 'Senior Software Engineer'],
    start: '2023-04',
    end: null,
    location: 'Lahore, Pakistan',
    metrics: [
      { value: '20%', label: 'Faster page loads' },
      { value: '40%', label: 'Smaller build size' },
      { value: '5', label: 'Client products' },
      { value: '4', label: 'Interns mentored' },
    ],
    highlights: [
      {
        icon: Layers,
        title: 'Full-stack ownership',
        text: 'Owned features from API to UI across 5 client products with MongoDB, Express.js, Node.js, React.js, Next.js and React Native, so releases never waited on backend–frontend handoffs.',
      },
      {
        icon: Gauge,
        title: 'Performance',
        text: 'Improved page load speed by 20% and cut build size by 40% with a reusable, scalable component architecture.',
      },
      {
        icon: ShieldCheck,
        title: 'Secure APIs',
        text: 'Built RESTful APIs with Node.js, Express.js, MongoDB and JWT authentication that supply secure data to the React.js and Next.js front ends.',
      },
      {
        icon: MessagesSquare,
        title: 'Client & sprint lead',
        text: 'Managed client communication and Jira sprint planning, giving stakeholders one clear point of contact and clear sprint priorities.',
      },
      {
        icon: GraduationCap,
        title: 'Mentorship',
        text: 'Mentored 4 interns for 1.5 years in an Agile/Scrum team, helping them become productive contributors.',
      },
    ],
    tech: ['MongoDB', 'Express.js', 'Node.js', 'React.js', 'Next.js', 'React Native', 'REST APIs', 'JWT Auth', 'Jira', 'Agile/Scrum'],
  },
  {
    company: 'BITLogix (Pvt) Ltd.',
    initials: 'BL',
    role: 'Associate Software Engineer (React.js)',
    start: '2022-01',
    end: '2023-04',
    location: 'Lahore, Pakistan',
    highlights: [
      {
        icon: Puzzle,
        title: 'Atomic Design',
        text: 'Built responsive React.js interfaces from reusable components following Atomic Design, so new screens were quicker to build and stayed consistent.',
      },
      {
        icon: Palette,
        title: 'Design system',
        text: 'Contributed to a scalable design system that improved UI consistency and user experience across the product.',
      },
      {
        icon: Users,
        title: 'Cross-team delivery',
        text: 'Collaborated with backend, design and QA teams in Agile sprints to deliver clean, interactive interfaces.',
      },
    ],
    tech: ['React.js', 'Atomic Design', 'Design Systems', 'Agile/Scrum'],
  },
  {
    company: 'DevNation',
    initials: 'DN',
    role: 'Mentor',
    start: '2021-07',
    end: '2021-12',
    highlights: [
      {
        icon: HeartHandshake,
        title: 'Mentoring',
        text: 'Mentored others in software development over 6 months, providing technical guidance and support.',
      },
    ],
    tech: ['Mentoring', 'Software Development'],
  },
]
