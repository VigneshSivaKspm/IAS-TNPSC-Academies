export const PREPARATION_PLANS = [
  {
    id: 'full-time',
    label: 'Full-Time Aspirant',
    summary:
      'Illustrative preparation arrangement involving foundational learning, subject practice, reading and revision with protected rest.',
    schedule: [
      { day: 'Monday', primary: 'Indian Polity', supporting: 'Current-Affairs Reading' },
      { day: 'Tuesday', primary: 'History', supporting: 'Concept Revision' },
      { day: 'Wednesday', primary: 'Geography', supporting: 'Map-Based Learning' },
      { day: 'Thursday', primary: 'Economy', supporting: 'Aptitude Practice' },
      { day: 'Friday', primary: 'Environment', supporting: 'Answer-Writing Practice' },
      { day: 'Saturday', primary: 'General Studies Review', supporting: 'Practice Question Discussion' },
      { day: 'Sunday', primary: 'Flexible Revision', supporting: 'Rest and Weekly Reflection' },
    ],
  },
  {
    id: 'college-student',
    label: 'College Student',
    summary:
      'Illustrative arrangement involving shorter, balanced preparation periods alongside college coursework and academic responsibilities.',
    schedule: [
      { day: 'Monday', primary: 'Polity Concepts (Focused Block)', supporting: 'Headline Context Reading' },
      { day: 'Tuesday', primary: 'History Foundations', supporting: 'Short Note Summary' },
      { day: 'Wednesday', primary: 'Geography Basics', supporting: 'Regional Map Familiarisation' },
      { day: 'Thursday', primary: 'Economy Terms', supporting: 'Light Aptitude Practice' },
      { day: 'Friday', primary: 'Tamil / Language Reading', supporting: 'Weekly Key Point Review' },
      { day: 'Saturday', primary: 'General Studies Consolidation', supporting: 'Sample Question Discussion' },
      { day: 'Sunday', primary: 'College Priority & Light Review', supporting: 'Rest and Academic Balance' },
    ],
  },
  {
    id: 'working-professional',
    label: 'Working Professional',
    summary:
      'Illustrative arrangement involving manageable morning or evening blocks and dedicated weekend learning opportunities.',
    schedule: [
      { day: 'Monday', primary: 'Evening Polity Study', supporting: 'Curated Current-Affairs Brief' },
      { day: 'Tuesday', primary: 'Morning / Evening History Block', supporting: '15-Minute Concept Recap' },
      { day: 'Wednesday', primary: 'Geography & Map Overview', supporting: 'Audio / Notes Review' },
      { day: 'Thursday', primary: 'Economy & Governance Concepts', supporting: 'Short Aptitude Set' },
      { day: 'Friday', primary: 'Weekly Consolidation', supporting: 'Light Reading & Unwind' },
      { day: 'Saturday', primary: 'Weekend Deep Study Session', supporting: 'Structured Answer-Writing Practice' },
      { day: 'Sunday', primary: 'Practice Discussion & Review', supporting: 'Personal Rest and Family Time' },
    ],
  },
];

export const PLANNER_DISCLAIMER =
  'These are illustrative educational schedules, not individual recommendations or guaranteed examination preparation plans.';
