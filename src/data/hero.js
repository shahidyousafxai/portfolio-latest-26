// Requests the hero's live stack can run. Every value comes from the resume / data files.
export const requests = [
  {
    id: 'impact',
    label: 'Impact',
    path: '/shahid/impact',
    doc: [
      ['pageLoad', '"20% faster"'],
      ['buildSize', '"40% smaller"'],
      ['products', '5'],
    ],
  },
  {
    id: 'experience',
    label: 'Experience',
    path: '/shahid/experience',
    doc: [
      ['title', '"Senior Engineer"'],
      ['company', '"Maqware"'],
      ['since', '"2023-04"'],
    ],
  },
  {
    id: 'availability',
    label: 'Availability',
    path: '/shahid/availability',
    doc: [
      ['joining', '"immediate"'],
      ['cities', '["Lahore", "Islamabad"]'],
      ['remote', 'true'],
    ],
  },
]
