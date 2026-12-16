export const PRACTICE_FORMATS = [
  'General Studies Questions',
  'Statement-Based Questions',
  'Concept Review',
  'Quantitative Aptitude',
  'Reading Comprehension',
  'Mixed-Topic Revision',
];

export const PRACTICE_QUESTIONS = [
  {
    id: 'pq-01',
    reference: 'DEMO-GS-01',
    category: 'Governance',
    format: 'General Studies Questions',
    question: "Which principle refers most directly to being answerable for one's decisions and actions?",
    options: [
      { label: 'A', text: 'Centralisation' },
      { label: 'B', text: 'Accountability', isReferenceAnswer: true },
      { label: 'C', text: 'Delegation' },
      { label: 'D', text: 'Specialisation' },
    ],
    explanation: 'Accountability concerns the responsibility to explain and answer for decisions and actions.',
  },
  {
    id: 'pq-02',
    reference: 'DEMO-APT-02',
    category: 'Aptitude',
    format: 'Quantitative Aptitude',
    question: 'What is 20% of 350?',
    options: [
      { label: 'A', text: '35' },
      { label: 'B', text: '60' },
      { label: 'C', text: '70', isReferenceAnswer: true },
      { label: 'D', text: '75' },
    ],
    explanation: '20% of 350 = 0.20 × 350 = 70.',
  },
  {
    id: 'pq-03',
    reference: 'DEMO-ENV-03',
    category: 'Environment',
    format: 'Concept Review',
    question: 'Which of the following is a renewable energy source?',
    options: [
      { label: 'A', text: 'Coal' },
      { label: 'B', text: 'Petroleum' },
      { label: 'C', text: 'Solar Energy', isReferenceAnswer: true },
      { label: 'D', text: 'Natural Gas' },
    ],
    explanation:
      'Solar energy is renewable because it is derived from sunlight, a naturally replenished energy source.',
  },
];

export const PRACTICE_DISCLAIMER =
  'These original practice questions are educational demonstration examples, not official examination questions or an actual mock test.';
