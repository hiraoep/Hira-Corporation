export const company = {
  name: 'Hira Corporation',
  shortName: 'Hira',
  tagline: 'Your trusted recruitment partner since 1990',
  description:
    'Hira Corporation is a Government of Pakistan licensed Overseas Employment Promoter (OEP #1061/RWP) operating since 1990. We deliver reliable Gulf manpower — backed by Musaned registration, trade testing across Pakistan, and end-to-end visa processing.',
  foundedYear: 1990,
  yearsExperienceLabel: '35+ Years',
  licenceNo: '1061 / RWP',
  licenceShort: '1061/RWP',
  licenceStatus: 'Valid',
  licenceExpiry: '31 December 2028',
  proprietor: 'Muhammad Asghar',
  peOffice: 'Rawalpindi',
  beoeUrl: 'https://beoe.gov.pk/list-of-oeps',
  musaned: true,
  musanedLabel: 'Musaned Registered',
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
  googleReviewsUrl:
    'https://www.google.com/search?q=Hira+Corporation+OEP+1061+Rawalpindi+reviews',
  hours: {
    weekdays: 'Monday – Saturday, 9:00 AM – 6:00 PM',
    friday: 'Friday: 9:00 AM – 12:30 PM, 2:30 PM – 6:00 PM',
    sunday: 'Sunday closed',
  },
}

export const navLinks = [
  { to: '/hiring', label: 'Hiring' },
  { to: '/jobs', label: 'Gulf Jobs' },
  { to: '/submit-cv', label: 'Submit CV' },
  { to: '/training', label: 'Training Centers' },
  { to: '/services', label: 'Services' },
  { to: '/leadership', label: 'Leadership' },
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
  { value: 'Since 1990', label: 'Overseas employment' },
  { value: '50+', label: 'Trade test centers' },
  { value: 'OEP', label: `Licence #${company.licenceShort}` },
  { value: 'Musaned', label: 'Saudi domestic platform' },
]

/** Proof strip facts — only claims we can defend publicly. */
export const proofStats = [
  { value: '1990', label: 'Operating since' },
  { value: '50+', label: 'Trade test centers' },
  { value: '2028', label: 'Licence valid through' },
  { value: 'Musaned', label: 'Saudi domestic platform' },
]

export const trustBadges = [
  `Govt. Licensed Since 1990 · OEP #${company.licenceShort}`,
  'BEOE Registered',
  'Musaned Registered',
  '50+ Trade Test Centers',
]

export const trustPillars = [
  {
    title: 'Verify us on BEOE',
    body: `Licence #${company.licenceShort} is listed on the official Bureau of Emigration & Overseas Employment OEP register — operating since 1990.`,
    href: company.beoeUrl,
    cta: 'Open BEOE list',
  },
  {
    title: 'Since 1990 · Valid to 2028',
    body: `Decades of overseas employment experience under proprietor ${company.proprietor}. Current licence status Valid until ${company.licenceExpiry}.`,
    href: '/about',
    cta: 'View licence details',
  },
  {
    title: 'Musaned registered',
    body: 'Registered on Saudi Arabia’s Musaned platform for compliant domestic worker recruitment for Gulf households.',
    href: '/services',
    cta: 'View domestic services',
  },
  {
    title: 'Trade-tested manpower',
    body: 'Candidates can be verified through our network of 50+ technical trade test centers across Pakistan before deployment.',
    href: '/training',
    cta: 'See training network',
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
      'Musaned-registered domestic worker recruitment for Saudi and Gulf households — drivers, cooks, housekeepers, and related roles through compliant channels.',
    highlight: 'Musaned registered',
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
    title: 'Licensed since 1990',
    body: `Official OEP licence #${company.licenceShort} from BEOE — serving overseas employment since 1990, valid through ${company.licenceExpiry}.`,
  },
  {
    title: 'Musaned registered',
    body: 'Registered on Saudi Arabia’s Musaned platform for compliant domestic worker recruitment.',
  },
  {
    title: '50+ trade test centers',
    body: 'Nationwide technical testing network so employers receive verified, job-ready workers.',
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

/** Destinations with Pakistani overseas employment / BEOE placement history. */
export const countries = [
  // Gulf (highest volume)
  { name: 'Saudi Arabia', code: 'sa' },
  { name: 'UAE', code: 'ae' },
  { name: 'Qatar', code: 'qa' },
  { name: 'Oman', code: 'om' },
  { name: 'Bahrain', code: 'bh' },
  { name: 'Kuwait', code: 'kw' },
  // Asia & Caucasus
  { name: 'Azerbaijan', code: 'az' },
  { name: 'Malaysia', code: 'my' },
  { name: 'South Korea', code: 'kr' },
  { name: 'Japan', code: 'jp' },
  { name: 'China', code: 'cn' },
  { name: 'Singapore', code: 'sg' },
  { name: 'Brunei', code: 'bn' },
  { name: 'Hong Kong', code: 'hk' },
  { name: 'Thailand', code: 'th' },
  { name: 'Uzbekistan', code: 'uz' },
  { name: 'Kazakhstan', code: 'kz' },
  { name: 'Georgia', code: 'ge' },
  // Middle East & nearby
  { name: 'Türkiye', code: 'tr' },
  { name: 'Iraq', code: 'iq' },
  { name: 'Jordan', code: 'jo' },
  { name: 'Lebanon', code: 'lb' },
  { name: 'Iran', code: 'ir' },
  { name: 'Libya', code: 'ly' },
  { name: 'Egypt', code: 'eg' },
  { name: 'Algeria', code: 'dz' },
  { name: 'Morocco', code: 'ma' },
  { name: 'Tunisia', code: 'tn' },
  // Europe
  { name: 'Romania', code: 'ro' },
  { name: 'Poland', code: 'pl' },
  { name: 'Portugal', code: 'pt' },
  { name: 'Cyprus', code: 'cy' },
  { name: 'Italy', code: 'it' },
  { name: 'Germany', code: 'de' },
  { name: 'Greece', code: 'gr' },
  { name: 'Spain', code: 'es' },
  { name: 'United Kingdom', code: 'gb' },
  { name: 'Croatia', code: 'hr' },
  { name: 'Hungary', code: 'hu' },
  { name: 'Malta', code: 'mt' },
  { name: 'Serbia', code: 'rs' },
  { name: 'Albania', code: 'al' },
  { name: 'Montenegro', code: 'me' },
  { name: 'Moldova', code: 'md' },
  { name: 'Sweden', code: 'se' },
  { name: 'Switzerland', code: 'ch' },
  // Africa & others with BEOE records
  { name: 'South Africa', code: 'za' },
  { name: 'Nigeria', code: 'ng' },
  { name: 'Cameroon', code: 'cm' },
  { name: 'Angola', code: 'ao' },
  { name: 'Gabon', code: 'ga' },
  { name: 'Mauritius', code: 'mu' },
  { name: 'Maldives', code: 'mv' },
  { name: 'Russia', code: 'ru' },
]

export const vision = {
  eyebrow: 'Our vision',
  title: 'A new shape of manpower and staffing',
  lead:
    'We believe overseas employment should be dignified, verified, and fast — for Gulf employers who need reliable teams, and for Pakistani workers who deserve a clear path abroad.',
  points: [
    {
      title: 'People first, always',
      body: 'Every placement protects the worker’s dignity and the employer’s trust — with transparent process and licensed compliance.',
    },
    {
      title: 'Skill before speed',
      body: 'Trade testing across 50+ centers turns CVs into proven capability, so projects receive job-ready manpower.',
    },
    {
      title: 'Gulf-ready delivery',
      body: 'From sourcing to visa, medical, and Protector clearance — one accountable partner from Pakistan to the Gulf.',
    },
  ],
}

export const leadership = {
  owner: {
    name: 'Muhammad Asghar',
    role: 'Owner & OEP Licence Holder',
    image: '/images/team/owner-muhammad-asghar.jpg',
    phone: '+92 334 5554091',
    phoneTel: '+923345554091',
    whatsappLink: 'https://wa.me/923345554091',
    messageTitle: 'Owner’s message',
    quote:
      'Since 1990, Hira Corporation has stood on a simple promise: honest overseas employment under a valid Government of Pakistan OEP licence. We treat every worker as a responsibility and every employer as a long-term partner.',
    body:
      'As proprietor of OEP licence #1061/RWP, my duty is compliance, fairness, and trust — including Musaned-compliant domestic recruitment and trade-tested industrial manpower. We will keep strengthening our Gulf relationships so Pakistani talent reaches the right workplaces with pride.',
  },
  ceo: {
    name: 'Salaar Khan',
    role: 'CEO & Manager',
    image: '/images/team/ceo-salaar-khan.jpg',
    phone: '+92 349 0307920',
    phoneTel: '+923490307920',
    whatsappLink: 'https://wa.me/923490307920',
    messageTitle: 'CEO’s message',
    quote:
      'The future of manpower is not paperwork alone — it is speed with verification, clarity for candidates, and dependable delivery for employers.',
    body:
      'Our team is reshaping staffing with digital job access, rigorous screening, and end-to-end deployment support. Whether you are hiring for a Gulf project or preparing for your next overseas role, Hira Corporation is built to move with you — professionally, legally, and fast.',
  },
  technical: {
    name: 'Shahzad Hussain',
    role: 'Head of Technical Manpower & Trade Testing',
    image: '/images/team/shahzad-hussain.jpg',
    phone: '+92 309 5887570',
    phoneTel: '+923095887570',
    whatsappLink: 'https://wa.me/923095887570',
    messageTitle: 'Technical leadership message',
    quote:
      'Gulf employers do not just need manpower — they need verified skills. Our trade-test network is how we turn promises into proven workers.',
    body:
      'I coordinate technical assessments across our partner trade test centers nationwide, so electricians, welders, HVAC technicians, operators, and other skilled trades are checked before deployment. Clear standards, faster matching, and stronger confidence for every Gulf placement.',
  },
  team: [
    {
      name: 'Muhammad Asghar',
      role: 'Owner · OEP #1061/RWP',
      focus: 'Licence stewardship, compliance & employer trust',
      image: '/images/team/owner-muhammad-asghar.jpg',
      phone: '+92 334 5554091',
      phoneTel: '+923345554091',
      whatsappLink: 'https://wa.me/923345554091',
    },
    {
      name: 'Salaar Khan',
      role: 'CEO & Manager',
      focus: 'Operations, Gulf hiring & candidate experience',
      image: '/images/team/ceo-salaar-khan.jpg',
      phone: '+92 349 0307920',
      phoneTel: '+923490307920',
      whatsappLink: 'https://wa.me/923490307920',
    },
    {
      name: 'Shahzad Hussain',
      role: 'Head of Technical Manpower & Trade Testing',
      focus: 'Technical workforce assessment and nationwide coordination with 50+ trade test centers',
      image: '/images/team/shahzad-hussain.jpg',
      phone: '+92 309 5887570',
      phoneTel: '+923095887570',
      whatsappLink: 'https://wa.me/923095887570',
    },
  ],
}
