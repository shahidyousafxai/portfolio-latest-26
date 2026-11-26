// `visual` picks the animated illustration drawn in ProjectVisuals.jsx.
export const projects = [
  {
    title: 'ILOLA',
    category: 'Brand–Creator Platform',
    role: 'Frontend Lead · Client Contact',
    visual: 'analytics',
    featured: true,
    stat: { value: '10,000', label: 'platform users' },
    summary:
      'Led frontend development and client communication for a Next.js platform that connects brands with creators.',
    highlights: [
      'Built analytics event tracking to measure user behavior',
      'Designed a per-theme font system for flexible branding',
      'Single point of contact between the client and the team',
    ],
    tech: ['Next.js', 'React.js', 'Analytics', 'Theming'],
  },
  {
    title: 'Rylyf',
    category: 'Backend · Customer App · Pro App',
    role: 'Full-Stack · Mobile',
    visual: 'oneApi',
    stat: { value: '1 → 2', label: 'one API, two mobile apps' },
    summary:
      'Designed and built a single REST API and MongoDB data layer, plus the two React Native mobile apps it serves (Customer and Pro), so one backend powers both products.',
    tech: ['React Native', 'Node.js', 'MongoDB', 'REST APIs'],
  },
  {
    title: 'ShiftERP',
    category: 'ERP for Co-Packers',
    role: 'Frontend',
    visual: 'pipeline',
    summary:
      'Built real-time inventory, production, order and shipping tracking modules, giving co-packers live visibility across operations.',
    tech: ['React.js', 'Real-time', 'ERP'],
  },
  {
    title: 'LuxeLocker',
    category: 'Luxury Storage Marketplace',
    role: 'Web · Mobile',
    visual: 'lockers',
    summary:
      'Built smart access and owner management tools for a luxury storage marketplace, across both the React.js web app and the React Native mobile app.',
    tech: ['React.js', 'React Native', 'Access Control', 'Marketplace'],
  },
  {
    title: 'DealNest',
    category: 'Digital Transactions & Business Deals',
    role: 'Frontend',
    visual: 'deals',
    summary:
      'Built key frontend features for a platform that facilitates digital transactions and business deals, including real-time buyer–seller conversations over Socket.io, auth, subscriptions and privacy-compliant data handling.',
    tech: ['React.js', 'Next.js', 'Socket.io', 'MUI', 'Tailwind CSS', 'Redux Toolkit'],
  },
]
