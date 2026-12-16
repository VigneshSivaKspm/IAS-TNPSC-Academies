export const LEARNING_FORMATS = [
  {
    id: 'classroom',
    title: 'Classroom Coaching',
    description: 'Structured in-person academic sessions and guided discussions.',
    icon: 'Users',
  },
  {
    id: 'online',
    title: 'Online Coaching',
    description: 'Conceptual remote-learning arrangements and digital resource formats.',
    icon: 'Laptop',
  },
  {
    id: 'hybrid',
    title: 'Hybrid Coaching',
    description: 'Illustrative combination of classroom and online learning.',
    icon: 'MonitorPlay',
  },
  {
    id: 'weekend',
    title: 'Weekend Coaching',
    description: 'Conceptual scheduled learning sessions for learners with weekday responsibilities.',
    icon: 'CalendarDays',
  },
];

export const BATCH_FILTERS = ['All Batches', 'UPSC', 'TNPSC', 'Morning', 'Evening', 'Weekend', 'Online'];

export const SAMPLE_BATCHES = [
  {
    id: 'batch-upsc-morning',
    name: 'UPSC Morning Foundation',
    days: 'Monday–Friday',
    time: '6:30–8:30 AM',
    format: 'Classroom',
    preferenceValue: 'Morning',
    tags: ['UPSC', 'Morning'],
  },
  {
    id: 'batch-upsc-regular',
    name: 'UPSC Regular Batch',
    days: 'Monday–Friday',
    time: '10:00 AM–1:00 PM',
    format: 'Classroom',
    preferenceValue: 'Day',
    tags: ['UPSC'],
  },
  {
    id: 'batch-tnpsc-day',
    name: 'TNPSC Day Batch',
    days: 'Monday–Friday',
    time: '10:00 AM–12:00 PM',
    format: 'Classroom',
    preferenceValue: 'Day',
    tags: ['TNPSC'],
  },
  {
    id: 'batch-tnpsc-evening',
    name: 'TNPSC Evening Batch',
    days: 'Monday–Friday',
    time: '6:00–8:00 PM',
    format: 'Hybrid',
    preferenceValue: 'Evening',
    tags: ['TNPSC', 'Evening'],
  },
  {
    id: 'batch-tamil-medium',
    name: 'Tamil Medium Preparation',
    days: 'Monday–Friday',
    time: '4:00–6:00 PM',
    format: 'Classroom',
    preferenceValue: 'Afternoon',
    tags: ['TNPSC'],
  },
  {
    id: 'batch-weekend-foundation',
    name: 'Weekend Foundation',
    days: 'Saturday–Sunday',
    time: '10:00 AM–1:00 PM',
    format: 'Weekend',
    preferenceValue: 'Weekend',
    tags: ['UPSC', 'TNPSC', 'Weekend'],
  },
  {
    id: 'batch-answer-writing',
    name: 'Answer-Writing Discussion',
    days: 'Saturday',
    time: '2:00–4:00 PM',
    format: 'Hybrid',
    preferenceValue: 'Weekend',
    tags: ['UPSC', 'TNPSC', 'Weekend'],
  },
  {
    id: 'batch-ca-review',
    name: 'Current Affairs Review',
    days: 'Sunday',
    time: '4:00–5:30 PM',
    format: 'Online',
    preferenceValue: 'Online',
    tags: ['UPSC', 'TNPSC', 'Weekend', 'Online'],
  },
];

export const BATCH_DISCLAIMER =
  'All batch schedules, days, times, languages and learning formats are fictional examples. They do not represent actual scheduled classes or available seats.';
