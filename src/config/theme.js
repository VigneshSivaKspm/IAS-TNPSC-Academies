/**
 * Centralised Design System Tokens
 * Matches CSS custom properties in src/styles/globals.css
 */

export const THEME_TOKENS = {
  colors: {
    petroleumTeal: '#103E46',
    deepCivicTeal: '#082B32',
    administrativeTeal: '#24656D',
    burnishedCopper: '#C28B55',
    deepCopper: '#8D592C',
    warmIvory: '#F8F5ED',
    editorialPaper: '#F2EDE2',
    pureWhite: '#FFFFFF',
    inkBlack: '#20282A',
    charcoalInk: '#303B3D',
    mutedSlate: '#5D6B6E',
    terracotta: '#AD5947',
    deepTerracotta: '#8A4032',
    paleTeal: '#E2EFF0',
    paleCopper: '#F1E3D2',
    softClay: '#F3E7E1',
    editorialBorder: '#D8D9D0',
    sageGreen: '#557764',
  },

  categoryColors: {
    'UPSC Civil Services': {
      bg: '#E2EFF0',
      text: '#103E46',
      border: '#103E46',
      solid: '#103E46',
    },
    'TNPSC Group I': {
      bg: '#F3E7E1',
      text: '#8A4032',
      border: '#8A4032',
      solid: '#8A4032',
    },
    'TNPSC Group II & IIA': {
      bg: '#E2EFF0',
      text: '#24656D',
      border: '#24656D',
      solid: '#24656D',
    },
    'TNPSC Group IV': {
      bg: '#F1E3D2',
      text: '#8D592C',
      border: '#8D592C',
      solid: '#8D592C',
    },
    'Current Affairs': {
      bg: '#E6EFE9',
      text: '#3A5847',
      border: '#557764',
      solid: '#557764',
    },
    'General Studies': {
      bg: '#E2EFF0',
      text: '#103E46',
      border: '#103E46',
      solid: '#103E46',
    },
    'Answer Writing': {
      bg: '#F3E7E1',
      text: '#8A4032',
      border: '#8A4032',
      solid: '#8A4032',
    },
    'Aptitude & Reasoning': {
      bg: '#E2EFF0',
      text: '#24656D',
      border: '#24656D',
      solid: '#24656D',
    },
    'Tamil Language Support': {
      bg: '#F1E3D2',
      text: '#8D592C',
      border: '#8D592C',
      solid: '#8D592C',
    },
  },

  aosDefaults: {
    duration: 800,
    easing: 'ease-out-cubic',
    offset: 70,
    once: true,
    mirror: false,
  },
};

export default THEME_TOKENS;
