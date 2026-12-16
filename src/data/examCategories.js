export const EXAM_CATEGORIES = [
  {
    id: 'upsc',
    name: 'UPSC Civil Services',
    shortLabel: 'UPSC',
    colorToken: '#103E46',
    bgToken: '#E2EFF0',
    description:
      'Foundational general studies, analytical reasoning, answer writing, essay preparation and personality test awareness associated with civil services preparation.',
  },
  {
    id: 'tnpsc-group-1',
    name: 'TNPSC Group I',
    shortLabel: 'Group I',
    colorToken: '#8A4032',
    bgToken: '#F3E7E1',
    description:
      'Structured preparation concept exploring subject knowledge, Tamil Nadu administration and analytical writing skills associated with Group I examination preparation.',
  },
  {
    id: 'tnpsc-group-2',
    name: 'TNPSC Group II & IIA',
    shortLabel: 'Group II & IIA',
    colorToken: '#24656D',
    bgToken: '#E2EFF0',
    description:
      'Preparation concept designed around general studies, General Tamil and language learning, Tamil Nadu development awareness, aptitude and reasoning.',
  },
  {
    id: 'tnpsc-group-4',
    name: 'TNPSC Group IV',
    shortLabel: 'Group IV',
    colorToken: '#8D592C',
    bgToken: '#F1E3D2',
    description:
      'Foundational preparation concept focused on General Tamil learning, general studies, basic mathematics, organised question practice and revision.',
  },
];

export const PATHWAY_COMPARISON = {
  upsc: {
    id: 'upsc-pathway',
    eyebrow: 'Pathway A — UPSC Civil Services',
    title: 'National Civil Services Preparation',
    description:
      'Explore foundational general studies, analytical reasoning, answer writing, essay preparation and personality test awareness associated with civil services preparation.',
    areas: [
      'General Studies',
      'Preliminary Examination',
      'Main Examination',
      'Essay Writing',
      'Ethics',
      'Optional Subject Awareness',
      'Personality Test Preparation',
    ],
    ctaLabel: 'Explore UPSC Pathway',
    ctaHref: '#upsc-pathway',
    image: '/assets/images/upsc/upsc-pathway.jpg',
    imageAlt: 'Civil services aspirant studying constitutional and general studies references at a library desk',
  },
  tnpsc: {
    id: 'tnpsc-pathway',
    eyebrow: 'Pathway B — TNPSC Examinations',
    title: 'Tamil Nadu Public Service Preparation',
    tamilLine: 'தமிழ்நாடு அரசுப் பணித் தேர்வுகளுக்கான வழிகாட்டுதல்',
    description:
      'Explore preparation concepts focused on general studies, Tamil Nadu history, governance, Tamil language learning, aptitude and selected TNPSC examination pathways.',
    areas: [
      'Group I',
      'Group II & IIA',
      'Group IV',
      'General Tamil',
      'Tamil Nadu Administration',
      'Aptitude and Reasoning',
      'Current Affairs',
    ],
    ctaLabel: 'Explore TNPSC Pathway',
    ctaHref: '#tnpsc-pathway',
    image: '/assets/images/tnpsc/tnpsc-pathway.jpg',
    imageAlt: 'Traditional Tamil Nadu heritage architecture representing regional historical and administrative studies',
  },
};

export const ACADEMY_HIGHLIGHTS = [
  { value: '15+', label: 'Fictional Years of Academic Experience' },
  { value: '3,000+', label: 'Sample Aspirant Community' },
  { value: '25+', label: 'Illustrative Faculty and Mentors' },
  { value: '12', label: 'Featured Coaching Programmes' },
  { value: '500+', label: 'Illustrative Practice Resources' },
  { value: '4', label: 'Sample Learning Formats' },
];

export const HIGHLIGHTS_DISCLAIMER =
  'All statistics are fictional examples created solely for website demonstration. They do not represent verified institutional experience, enrolment, faculty strength or student outcomes.';
