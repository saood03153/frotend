export const CATEGORIES = {
  Remote_Pakistan: { label: 'Remote 🇵🇰', color: '#10B981', short: 'Remote PK' },
  Remote_International: { label: 'Remote 🌍', color: '#3B82F6', short: 'Remote Intl' },
  Physical_Pakistan: { label: 'Physical 🇵🇰', color: '#F59E0B', short: 'Physical PK' },
  Physical_International: { label: 'Physical 🌍', color: '#8B5CF6', short: 'Physical Intl' },
};

export const CATEGORY_KEYS = Object.keys(CATEGORIES);

export const PROCESSING_MESSAGES = [
  'Reading your CV...',
  'Generating search strategies...',
  'Searching for jobs in Pakistan...',
  'Searching for remote opportunities...',
  'Scoring and analyzing matches...',
  'Categorizing results...',
];

export const SUGGESTED_QUESTIONS = [
  'Why did I score low on some jobs?',
  'What skills should I learn next?',
  'Which companies are best for me?',
  'How can I improve my match scores?',
  'Show me jobs that need Python',
];

export const LS_CV_KEY = 'jobscout_cv_id';
