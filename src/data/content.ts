export const company = {
  name: 'Hira Corporation',
  shortName: 'Hira',
  tagline: 'Your trusted recruitment partner',
  description:
    'Hira Corporation is a Government of Pakistan licensed Overseas Employment Promoter (OEP). We deliver reliable, fast manpower for Gulf employers — backed by trade testing across Pakistan and end-to-end visa processing.',
  licenceNo: '1061 / RWP',
  licenceShort: '1061/RWP',
  licenceStatus: 'Valid',
  licenceExpiry: '31 December 2028',
  proprietor: 'Muhammad Asghar',
  peOffice: 'Rawalpindi',
  beoeUrl: 'https://beoe.gov.pk/list-of-oeps',
  email: 'info@hiracorp.pk',
  phone: '051-5960641',
  phoneTel: '+92515960641',
  phoneDisplay: '+92 51 5960641',
  whatsapp: '+923490307920',
  whatsappDisplay: '+92 349 0307920',
  whatsappLink: 'https://wa.me/923490307920',
  address: 'Office No. 10-A, 1st Floor, Al-Falah Askaria, Committee Chowk, Rawalpindi, Punjab',
  applyFormUrl: 'https://forms.gle/AfB2p3413NBKN6ex9',
  linkedinUrl: 'https://www.linkedin.com/company/hira-corporation',
  hours: {
    weekdays: 'Monday – Saturday, 9:00 AM – 6:00 PM',
    friday: 'Friday: 9:00 AM – 12:30 PM, 2:30 PM – 6:00 PM',
    sunday: 'Sunday closed',
  },
}

export const navLinks = [
  { to: '/hiring', label: 'Hiring' },
  { to: '/jobs', label: 'Gulf Jobs' },
  { to: '/training', label: 'Training Centers' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export const landingPaths = [
  {
    to: '/hiring',
    title: 'Hiring',
    subtitle: 'For employers',
    description: 'Request skilled Pakistani manpower with fast screening, trade testing, and deployment support.',
    image: '/images/hiring.jpg',
    cta: 'Start hiring',
  },
  {
    to: '/jobs',
    title: 'Gulf Jobs',
    subtitle: 'For candidates',
    description: 'Browse open Gulf vacancies and apply online through our official application form.',
    image: '/images/gulf.jpg',
    cta: 'Find a job',
  },
  {
    to: '/training',
    title: 'Technical Training Centers',
    subtitle: 'Trade testing network',
    description: 'Access our network of 50+ technical trade test centers across Pakistan before deployment.',
    image: '/images/training.jpg',
    cta: 'View centers',
  },
]

export const stats = [
  { value: '50+', label: 'Trade test centers' },
  { value: 'Fast', label: 'Manpower deployment' },
  { value: 'OEP', label: `Licence #${company.licenceShort}` },
  { value: 'Gulf', label: 'Focused placements' },
]

export const trustBadges = [
  `Govt. Licensed OEP #${company.licenceShort}`,
  'BEOE Registered',
  '50+ Trade Test Centers',
  'Fast Manpower Provider',
]

export const trustPillars = [
  {
    title: 'Verify us on BEOE',
    body: `Licence #${company.licenceShort} is listed on the official Bureau of Emigration & Overseas Employment OEP register.`,
    href: company.beoeUrl,
    cta: 'Open BEOE list',
  },
  {
    title: 'Valid until 2028',
    body: `Our promoter licence status is Valid, with expiry ${company.licenceExpiry}, under proprietor ${company.proprietor}.`,
    href: '/about',
    cta: 'View licence details',
  },
  {
    title: 'Trade-tested manpower',
    body: 'Candidates can be verified through our network of 50+ technical trade test centers across Pakistan before deployment.',
    href: '/training',
    cta: 'See training network',
  },
  {
    title: 'Follow on LinkedIn',
    body: 'Company updates, hiring calls, and official announcements from Hira Corporation.',
    href: company.linkedinUrl,
    cta: 'LinkedIn page',
  },
]

export const services = [
  {
    id: 'industrial',
    title: 'Industrial Recruitment',
    summary:
      'Skilled and semi-skilled workers for construction, oil & gas, petrochemical, manufacturing, and facilities projects across the Gulf.',
    highlight: 'Trade-tested workforce',
    image: '/images/construction.jpg',
  },
  {
    id: 'domestic',
    title: 'Domestic Recruitment',
    summary:
      'Household staff recruitment for Gulf families — drivers, cooks, housekeepers, and related roles through compliant channels.',
    highlight: 'Household staffing',
    image: '/images/hiring.jpg',
  },
  {
    id: 'visa',
    title: 'Visa Processing',
    summary:
      'Complete work visa processing support for Saudi Arabia, UAE, Qatar, Oman, Bahrain, Kuwait, and other destinations.',
    highlight: 'Embassy & Protector support',
    image: '/images/gulf.jpg',
  },
  {
    id: 'training',
    title: 'Trade Testing & Training',
    summary:
      'Skill verification through our network of more than 50 technical trade test centers across Pakistan.',
    highlight: '50+ centers nationwide',
    image: '/images/training.jpg',
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Requirement analysis',
    body: 'We confirm roles, quantities, salary package, and deployment timeline with the employer.',
  },
  {
    step: '02',
    title: 'Sourcing & matching',
    body: 'Candidates are sourced and shortlisted against trade, experience, and document readiness.',
  },
  {
    step: '03',
    title: 'Trade testing',
    body: 'Workers are tested at our partner technical centers to prove skill before selection.',
  },
  {
    step: '04',
    title: 'Screening & interviews',
    body: 'Document checks, medical readiness, and employer interviews where required.',
  },
  {
    step: '05',
    title: 'Visa & Protector',
    body: 'Visa paperwork, GAMCA medical coordination, and e-Protector clearance support.',
  },
  {
    step: '06',
    title: 'Fast deployment',
    body: 'Orientation, ticketing, and supervised departure — with post-placement follow-up.',
  },
]

export const advantages = [
  {
    title: 'Government licensed',
    body: `Official OEP licence #${company.licenceShort} from BEOE — valid through ${company.licenceExpiry}.`,
  },
  {
    title: '50+ trade test centers',
    body: 'Nationwide technical testing network so employers receive verified, job-ready workers.',
  },
  {
    title: 'Reliable & fast',
    body: 'Streamlined sourcing-to-deployment workflow designed for quick, compliant manpower supply.',
  },
  {
    title: 'Gulf specialist',
    body: 'Strong focus on Saudi Arabia, UAE, Qatar, Oman, Bahrain, and Kuwait demand.',
  },
  {
    title: 'End-to-end support',
    body: 'From trade test to visa, medical, Protector clearance, and travel coordination.',
  },
  {
    title: 'Transparent process',
    body: 'Clear communication for employers and candidates at every stage of recruitment.',
  },
]

export const jobFields = [
  'Electricians & Instrumentation',
  'Mechanical / HVAC Technicians',
  'Welders & Fabricators',
  'Civil & Plumbing',
  'Heavy Equipment Operators',
  'Drivers (LTV / HTV)',
  'Scaffolders & Riggers',
  'Hospitality & Kitchen Staff',
  'Domestic Workers',
  'Security & Facilities',
  'Oil & Gas Helpers',
  'Manufacturing Operators',
]

export const tradeCenters = {
  countLabel: '50+',
  headline: 'More than 50 technical trade test centers across Pakistan',
  summary:
    'Before deployment, candidates can be trade-tested through Hira Corporation’s partner network of technical centers nationwide — so employers get verified skills, not just CVs.',
  regions: [
    {
      region: 'Punjab',
      cities: ['Rawalpindi', 'Islamabad', 'Lahore', 'Faisalabad', 'Multan', 'Gujranwala', 'Sialkot'],
    },
    {
      region: 'Sindh',
      cities: ['Karachi', 'Hyderabad', 'Sukkur'],
    },
    {
      region: 'Khyber Pakhtunkhwa',
      cities: ['Peshawar', 'Abbottabad', 'Mardan'],
    },
    {
      region: 'Balochistan & others',
      cities: ['Quetta', 'Gwadar corridor partners', 'Additional partner centers'],
    },
  ],
  trades: [
    'Electrical',
    'Mechanical',
    'Welding',
    'Plumbing',
    'HVAC',
    'Masonry',
    'Carpentry',
    'Driving assessments',
    'Scaffolding',
    'Pipe fitting',
  ],
}

export const countries = [
  { name: 'Saudi Arabia', code: 'sa' },
  { name: 'UAE', code: 'ae' },
  { name: 'Qatar', code: 'qa' },
  { name: 'Oman', code: 'om' },
  { name: 'Bahrain', code: 'bh' },
  { name: 'Kuwait', code: 'kw' },
  { name: 'Malaysia', code: 'my' },
]
