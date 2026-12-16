export const UPSC_PATHWAY = {
  sectionLabel: '01 / NATIONAL CIVIL SERVICES',
  heading: 'Understanding the Civil Services Journey.',
  description:
    'Civil services preparation involves academic understanding, analytical thinking, written communication, awareness of society and governance, and familiarity with the relevant examination process.',
  stages: [
    {
      id: 'prelims',
      number: '01',
      title: 'Preliminary Examination',
      subtitle: 'Stage 01 — Conceptual Screening & Objective Readiness',
      description:
        'Explore preparation concepts associated with the preliminary examination stage and the development of objective-question practice skills.',
      focusAreas: [
        'General studies foundations',
        'Objective question practice',
        'Analytical reasoning',
        'Quantitative aptitude',
        'Reading comprehension',
        'Revision strategies',
      ],
      image: '/assets/images/upsc/stage-prelims.jpg',
      imageAlt: 'Study notebook and objective practice workbooks arranged on a desk',
    },
    {
      id: 'mains',
      number: '02',
      title: 'Main Examination',
      subtitle: 'Stage 02 — Analytical Depth & Descriptive Articulation',
      description:
        'Explore structured writing, subject understanding, analytical thinking and the communication of ideas through descriptive examination preparation.',
      focusAreas: [
        'General studies',
        'Descriptive answer writing',
        'Essay writing',
        'Ethics-related concepts',
        'Optional subject awareness',
        'Language-related preparation awareness',
      ],
      image: '/assets/images/upsc/stage-mains.jpg',
      imageAlt: 'Handwritten analytical notes and reference books for descriptive answer writing',
    },
    {
      id: 'interview',
      number: '03',
      title: 'Personality Test / Interview',
      subtitle: 'Stage 03 — Balanced Judgement & Public Service Awareness',
      description:
        'Explore illustrative preparation activities supporting thoughtful communication, awareness of public issues and interview-format familiarity.',
      focusAreas: [
        'Communication',
        'Current-affairs discussion',
        'Public service awareness',
        'Personal reflection',
        'Ethical reasoning',
        'Structured expression',
      ],
      image: '/assets/images/upsc/stage-interview.jpg',
      imageAlt: 'Academic seminar room prepared for mentor dialogue and communication practice',
    },
  ],
  careerAwareness: {
    heading: 'Public Service Career Awareness',
    note: 'Examples of public service career pathways explored within general civil services education — not guaranteed outcomes of coaching.',
    services: [
      {
        code: 'IAS',
        name: 'Indian Administrative Service',
        focus: 'District & public policy administration, institutional coordination and civic governance.',
      },
      {
        code: 'IPS',
        name: 'Indian Police Service',
        focus: 'Public order, rule-of-law institutions, civic safety and law enforcement administration.',
      },
      {
        code: 'IFS',
        name: 'Indian Foreign Service',
        focus: 'Diplomatic representation, international cooperation and global public affairs.',
      },
      {
        code: 'OTHER',
        name: 'Other Civil Services',
        focus: 'Various central administrative, revenue, audit and public service cadres covered under the applicable examination process.',
      },
    ],
  },
  notice:
    'This section provides a broad educational overview, not a complete or current official examination notification. Examination rules, subjects, eligibility, service allocation and selection requirements must be verified with the relevant official authority.',
};

export default UPSC_PATHWAY;
