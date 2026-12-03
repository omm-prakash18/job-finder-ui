// Static job data. In a real app this would come from an API; `fetchJobs`
// simulates that so the UI can show loading / error states.

export const JOB_TYPES = ['Full-Time', 'Part-Time', 'Contract'];

export const jobs = [
  {
    id: 'amazon-senior-uiux',
    company: 'Amazon',
    logo: 'amazon',
    postedDaysAgo: 5,
    title: 'Senior UI/UX Designer',
    type: 'Part-Time',
    tags: ['Senior Level'],
    salary: '$120/hr',
    location: 'Mumbai, India',
    savedByDefault: false,
  },
  {
    id: 'google-graphic',
    company: 'Google',
    logo: 'google',
    postedDaysAgo: 30,
    title: 'Graphic Designer',
    type: 'Part-Time',
    tags: ['Flexible Schedule'],
    salary: '$150-220k',
    location: 'Kochi, India',
    savedByDefault: true,
  },
  {
    id: 'dribbble-motion',
    company: 'Dribbble',
    logo: 'dribbble',
    postedDaysAgo: 18,
    title: 'Senior Motion Designer',
    type: 'Contract',
    tags: ['Remote'],
    salary: '$85/hr',
    location: 'Chennai, India',
    savedByDefault: false,
  },
  {
    id: 'figma-ux',
    company: 'Figma',
    logo: 'figma',
    postedDaysAgo: 5,
    title: 'UX Designer',
    type: 'Full-Time',
    tags: ['In office'],
    salary: '$200-250k',
    location: 'Bangalore, India',
    savedByDefault: true,
  },
  {
    id: 'airbnb-junior-uiux',
    company: 'Airbnb',
    logo: 'airbnb',
    postedDaysAgo: 5,
    title: 'Junior UI/UX Designer',
    type: 'Contract',
    tags: ['Remote'],
    salary: '$100/hr',
    location: 'Delhi, India',
    savedByDefault: false,
  },
  {
    id: 'apple-graphic',
    company: 'Apple',
    logo: 'apple',
    postedDaysAgo: 1,
    title: 'Graphic Designer',
    type: 'Full-Time',
    tags: ['Flexible Schedule'],
    salary: '$85-120k',
    location: 'Kerala, India',
    savedByDefault: true,
  },
];

export function fetchJobs({ delay = 450 } = {}) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(jobs), delay);
  });
}
