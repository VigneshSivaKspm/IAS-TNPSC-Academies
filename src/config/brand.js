/**
 * Centralised Brand Configuration for LEO IAS & TNPSC Academy
 * All branding, contact placeholders, navigation links, and developer attribution
 * are managed here for effortless customisation.
 */

export const BRAND_CONFIG = {
  name: 'LEO IAS & TNPSC Academy',
  shortName: 'LEO',
  tagline: 'Prepare With Discipline. Lead With Purpose.',
  creativeDirection: 'The Civil Services Chronicle — Knowledge. Character. Service.',
  industry: 'Civil Services Coaching, UPSC & TNPSC Examination Preparation',

  logo: {
    localPath: '/assets/branding/logo.png',
    remoteFallbackUrl: 'https://www.legendaryone.in/logo.png',
    alt: 'LEO IAS & TNPSC Academy Official Logo',
  },

  contact: {
    location: 'Coimbatore, Tamil Nadu, India',
    infoBarLocation: 'Coimbatore, Tamil Nadu — Demo Academy',
    addressNote: 'Full academy address to be provided by the client.',
    phone: '+91 XXXXX XXXXX',
    emails: {
      general: 'hello@leoiasacademy.example',
      upsc: 'upsc@leoiasacademy.example',
      tnpsc: 'tnpsc@leoiasacademy.example',
    },
    officeHours: [
      { days: 'Monday – Saturday', time: '8:00 AM – 8:00 PM' },
      { days: 'Sunday', time: '9:00 AM – 2:00 PM' },
    ],
  },

  demonstrationStatus: {
    isDemo: true,
    shortLabel: 'Demonstration Website',
    infoBarMobile: 'LEO IAS & TNPSC Academy — Demonstration Website',
    heroNotice: 'Fictional civil services academy website demonstration.',
    institutionalDisclaimer:
      'LEO IAS & TNPSC Academy is a fictional civil services coaching website created solely for portfolio and demonstration purposes. All programmes, subject groupings, faculty profiles, study materials, examination previews, fees, batch schedules, facilities, statistics, aspirant stories and testimonials are illustrative. This website does not represent an actual coaching institution, official examination authority, government affiliation, verified examination result, government appointment or guaranteed selection.',
    examinationReferenceDisclaimer:
      'References to UPSC, TNPSC, IAS, IPS, IFS and other examination or service names are used descriptively for educational demonstration purposes only. No official endorsement or affiliation is implied.',
  },

  navigation: {
    primaryLinks: [
      { id: 'home', label: 'Home', href: '#home' },
      {
        id: 'upsc',
        label: 'UPSC',
        href: '#upsc-pathway',
        dropdown: [
          { label: 'Civil Services Foundation', href: '#programmes', filter: 'UPSC' },
          { label: 'Preliminary Examination Preparation', href: '#prelims-practice' },
          { label: 'Main Examination Preparation', href: '#answer-writing' },
          { label: 'Essay & Ethics Preparation', href: '#optional-essay' },
          { label: 'Optional Subject Awareness', href: '#optional-essay' },
          { label: 'Personality Test Awareness', href: '#interview-awareness' },
        ],
      },
      {
        id: 'tnpsc',
        label: 'TNPSC',
        href: '#tnpsc-pathway',
        dropdown: [
          { label: 'Group I Preparation', href: '#tnpsc-pathway' },
          { label: 'Group II & IIA Preparation', href: '#tnpsc-pathway' },
          { label: 'Group IV Preparation', href: '#tnpsc-pathway' },
          { label: 'Tamil Language Preparation', href: '#bilingual-learning' },
          { label: 'General Studies', href: '#general-studies' },
          { label: 'Aptitude & Reasoning', href: '#prelims-practice' },
        ],
      },
      { id: 'preparation-method', label: 'Preparation Method', href: '#preparation-framework' },
      { id: 'current-affairs', label: 'Current Affairs', href: '#current-affairs' },
      { id: 'faculty', label: 'Faculty', href: '#faculty' },
      { id: 'study-resources', label: 'Study Resources', href: '#study-resources' },
      { id: 'contact', label: 'Contact', href: '#contact' },
    ],
  },

  socialPlaceholders: [
    { name: 'Instagram', handle: '@leoiasacademy.demo' },
    { name: 'Facebook', handle: 'LEO IAS & TNPSC Academy (Demo)' },
    { name: 'YouTube', handle: 'LEO Civil Services Chronicle (Demo)' },
    { name: 'LinkedIn', handle: 'LEO IAS & TNPSC Academy (Demo)' },
    { name: 'Telegram', handle: 'LEO Study Resources (Demo)' },
  ],

  developerAttribution: {
    prefix: 'Crafted By',
    developerName: 'Legendary One',
    url: 'https://www.legendaryone.in/',
  },
};

export default BRAND_CONFIG;
