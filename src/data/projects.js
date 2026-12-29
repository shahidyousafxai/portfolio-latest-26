import { asset } from '../lib/asset'

// `image` is a screenshot in public/projects. Projects without one show `visual`,
// an animated illustration drawn in ProjectVisuals.jsx.
export const projects = [
  {
    title: 'ILOLA',
    category: 'Brand–Creator Platform',
    role: 'Frontend Lead · Client Contact',
    visual: 'analytics',
    image: {
      src: asset('projects/ilola.webp'),
      width: 1372,
      height: 756,
      alt: 'ILOLA creator profile with age range, location and follower counts',
    },
    featured: true,
    stat: { value: '10,000', label: 'platform users' },
    summary:
      'Built from scratch: a Next.js platform that connects brands with creators. Led the frontend and managed the client.',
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
    image: {
      src: asset('projects/rylyf.webp'),
      width: 1400,
      height: 679,
      alt: 'Rylyf home page: licensed salons come to you, with the app on a phone',
    },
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
    image: {
      src: asset('projects/shifterp.webp'),
      width: 1400,
      height: 648,
      alt: 'ShiftERP page: built for co-packers, not for a single-brand factory',
    },
    summary:
      'Built real-time inventory, production, order and shipping tracking modules, giving co-packers live visibility across operations.',
    tech: ['React.js', 'Real-time', 'ERP'],
  },
  {
    title: 'LuxeLocker',
    category: 'Luxury Storage Marketplace',
    role: 'Web · Mobile',
    visual: 'lockers',
    image: {
      src: asset('projects/luxelocker.webp'),
      width: 1400,
      height: 605,
      alt: 'LuxeLocker home page: premium storage, an extension of your home',
    },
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
