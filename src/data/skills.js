import {
  Boxes,
  Database,
  Languages,
  Monitor,
  Palette,
  Puzzle,
  Server,
  Smartphone,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react'

// The three layers of the "API to UI" diagram, top (what users see) to bottom (data).
export const stackLayers = [
  {
    icon: Monitor,
    altIcon: Smartphone,
    layer: 'UI',
    title: 'Web & mobile apps',
    items: ['React.js', 'Next.js', 'React Native', 'Expo'],
  },
  {
    icon: Server,
    layer: 'API',
    title: 'REST & real-time services',
    items: ['Node.js', 'Express.js', 'JWT Auth', 'Socket.io'],
  },
  {
    icon: Database,
    layer: 'DATA',
    title: 'Storage & modeling',
    items: ['MongoDB', 'Mongoose', 'Data Modeling'],
  },
]

export const skillGroups = [
  {
    icon: Smartphone,
    category: 'Frontend & Mobile',
    items: ['React.js', 'Next.js', 'React Native', 'Expo', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    icon: Server,
    category: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'JWT Auth', 'WebSockets (Socket.io)'],
  },
  { icon: Database, category: 'Database', items: ['MongoDB', 'Mongoose', 'Data Modeling'] },
  { icon: Boxes, category: 'State Management', items: ['Redux Toolkit', 'Zustand', 'React Query'] },
  {
    icon: Palette,
    category: 'UI Libraries',
    items: ['Tailwind CSS', 'Material UI', 'HeroUI (NextUI)', 'Ant Design', 'Bootstrap'],
  },
  {
    icon: Puzzle,
    category: 'Architecture',
    items: ['Reusable Components', 'Atomic Design', 'Design Systems'],
  },
  {
    icon: Wrench,
    category: 'Tools & Practices',
    items: ['Git', 'GitHub', 'Postman', 'Jira', 'Agile/Scrum', 'Code Review'],
  },
  { icon: Sparkles, category: 'AI-Assisted Dev', items: ['Claude', 'Cursor', 'Codex', 'Copilot'] },
  {
    icon: Users,
    category: 'Beyond Code',
    items: ['Client Communication', 'Sprint Planning', 'Mentored 4 Interns', 'App Store / Play Releases'],
  },
]

export const spokenLanguages = [{ icon: Languages, name: 'English', level: 'Professional · PTE 62/90' }]

export const marqueeRows = [
  ['React.js', 'Next.js', 'React Native', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript', 'GraphQL', 'Socket.io', 'Expo'],
  ['Redux Toolkit', 'Zustand', 'React Query', 'Tailwind CSS', 'Material UI', 'Ant Design', 'Jira', 'Postman', 'Git', 'Claude'],
]
