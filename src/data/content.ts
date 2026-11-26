/** Official details from Bureau of Emigration & Overseas Employment (BEOE). */
export const company = {
  name: 'Hira Corporation',
  shortName: 'Hira',
  tagline: 'Your trusted overseas employment partner',
  description:
    'Hira Corporation is a Government of Pakistan licensed Overseas Employment Promoter (OEP), connecting Pakistani workers with verified employers across the Gulf and beyond.',
  licenceNo: '1061 / RWP',
  licenceShort: '1061/RWP',
  licenceStatus: 'Valid',
  licenceExpiry: '31 December 2028',
  proprietor: 'Muhammad Asghar',
  peOffice: 'Rawalpindi',
  permissionsNote: 'Permissions available under BEOE licence',
  beoeUrl: 'https://beoe.gov.pk/list-of-oeps',
  email: 'info@hiracorp.pk',
  phone: '051-5960641',
  phoneTel: '+92515960641',
  phoneDisplay: '+92 51 5960641',
  whatsapp: '+92 51 5960641',
  address: 'Office No. 10-A, 1st Floor, Al-Falah Askaria, Committee Chowk, Rawalpindi, Punjab',
  city: 'Rawalpindi',
  hours: {
    weekdays: 'Monday – Saturday, 9:00 AM – 6:00 PM',
    friday: 'Friday: 9:00 AM – 12:30 PM, 2:30 PM – 6:00 PM',
    sunday: 'Sunday closed',
  },
}

export const navLinks = [
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/submit-cv', label: 'Submit CV' },
  { to: '/contact', label: 'Contact' },
]

export const trustBadges = [
  `Govt. Licensed OEP #${company.licenceShort}`,
  'BEOE Registered',
  'Protector Clearance Support',
  'Gulf & Beyond Placements',
]

export const stats = [
  { value: 'OEP', label: 'Licence 1061/RWP' },
  { value: 'Valid', label: 'Until Dec 2028' },
  { value: 'RWP', label: 'Protectorate Office' },
  { value: 'End-to-End', label: 'Recruitment Support' },
]

export const services = [
  {
    id: 'industrial',
    title: 'Industrial recruitment',
    summary:
      'Skilled and semi-skilled workers for construction, oil & gas, manufacturing, facilities, and hospitality employers across the Gulf region.',
    points: [
      'Trade-tested technicians and operators',
      'Construction and project manpower',
      'Oil, gas, and industrial support staff',
      'Client interview coordination',
    ],
    highlight: 'Skilled & semi-skilled workforce',
  },
  {
    id: 'domestic',
    title: 'Domestic recruitment',
    summary:
      'Household and personal staff recruitment for Gulf families — drivers, cooks, housekeepers, and related roles through compliant channels.',
    points: [
      'Drivers and household staff',
      'Document preparation support',
      'Orientation before travel',
      'Family employer coordination',
    ],
    highlight: 'Household staffing support',
  },
  {
    id: 'visa',
    title: 'Visa processing',
    summary:
      'Work visa processing support for Saudi Arabia, UAE, Qatar, Oman, Bahrain, Kuwait, and other approved destinations.',
    points: [
      'Block and company visa handling',
      'Embassy documentation support',
      'GAMCA / Wafid medical coordination',
      'e-Protector clearance guidance',
    ],
    highlight: 'GCC & overseas visas',
  },
  {
    id: 'attestation',
    title: 'Document attestation',
    summary:
      'Guidance and processing support for educational and professional document attestation required for overseas employment.',
    points: [
      'Degree and certificate attestation',
      'MOFA / embassy legalization support',
      'Contract and CNIC documentation',
      'Pre-departure checklist',
    ],
    highlight: 'Attestation & paperwork',
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Requirement analysis',
    body: 'We review employer demand, job specs, salary, and deployment timelines.',
  },
  {
    step: '02',
    title: 'Sourcing & matching',
    body: 'Candidates are sourced from our network and matched to role requirements.',
  },
  {
    step: '03',
    title: 'Screening & selection',
    body: 'Document checks, skill screening, and employer interviews where required.',
  },
  {
    step: '04',
    title: 'Processing & medical',
    body: 'Visa paperwork, GAMCA medical coordination, and Protector clearance support.',
  },
  {
    step: '05',
    title: 'Deployment',
    body: 'Travel arrangements, orientation, and supervised departure for selected workers.',
  },
  {
    step: '06',
    title: 'Aftercare',
    body: 'Post-deployment coordination for welfare follow-up and replacement cases where applicable.',
  },
]

export const advantages = [
  {
    title: 'Government licensed',
    body: `Official OEP licence #${company.licenceShort} issued under the Bureau of Emigration & Overseas Employment.`,
  },
  {
    title: 'Transparent process',
    body: 'Clear steps from sourcing to Protector clearance — so employers and workers know what happens next.',
  },
  {
    title: 'Gulf-focused placements',
    body: 'Strong focus on Saudi Arabia, UAE, Qatar, and other GCC destinations with verified demand.',
  },
  {
    title: 'Document & visa support',
    body: 'Attestation guidance, medical coordination, and embassy paperwork handled with care.',
  },
  {
    title: 'Candidate screening',
    body: 'We prioritize fit, documentation readiness, and trade skills before shortlisting.',
  },
  {
    title: 'Local Rawalpindi office',
    body: 'Visit us at Al-Falah Askaria, Committee Chowk — easy access for candidates and employers.',
  },
]

export const countries = [
  'Saudi Arabia',
  'UAE',
  'Qatar',
  'Oman',
  'Bahrain',
  'Kuwait',
  'Malaysia',
  'Other approved destinations',
]

export const industries = [
  'Construction',
  'Oil & Gas',
  'Manufacturing',
  'Hospitality',
  'Facilities & Maintenance',
  'Transport & Driving',
  'Domestic Services',
  'Healthcare Support',
]

/** Sample openings — replace with live vacancies from Hira Corporation. */
export const jobs = [
  {
    id: 'mech-tech-sa',
    title: 'Mechanical Technician',
    country: 'Saudi Arabia',
    countryCode: 'SA',
    sector: 'Maintenance',
    salary: 'SAR 1,800+',
    type: 'Free recruitment',
  },
  {
    id: 'elec-tech-sa',
    title: 'Electrical Technician',
    country: 'Saudi Arabia',
    countryCode: 'SA',
    sector: 'Industrial',
    salary: 'SAR 1,500+',
    type: 'Free recruitment',
  },
  {
    id: 'hvac-uae',
    title: 'HVAC / Refrigeration Technician',
    country: 'UAE',
    countryCode: 'AE',
    sector: 'Facilities',
    salary: 'AED negotiable',
    type: 'Company visa',
  },
  {
    id: 'driver-sa',
    title: 'Light Vehicle Driver',
    country: 'Saudi Arabia',
    countryCode: 'SA',
    sector: 'Transport',
    salary: 'SAR 1,400+',
    type: 'Domestic / company',
  },
  {
    id: 'welder-qa',
    title: 'Arc / TIG Welder',
    country: 'Qatar',
    countryCode: 'QA',
    sector: 'Construction',
    salary: 'QAR negotiable',
    type: 'Project based',
  },
  {
    id: 'cook-sa',
    title: 'Cook / Kitchen Staff',
    country: 'Saudi Arabia',
    countryCode: 'SA',
    sector: 'Hospitality',
    salary: 'SAR 1,200+',
    type: 'Domestic / hotel',
  },
]

export const aboutMilestones = [
  {
    title: 'Licensed OEP',
    body: `Hira Corporation operates under BEOE licence ${company.licenceNo}, with Protectorate office Rawalpindi.`,
  },
  {
    title: 'Proprietor',
    body: `The licence is held by ${company.proprietor}, responsible for compliant overseas recruitment operations.`,
  },
  {
    title: 'Current validity',
    body: `Licence status: ${company.licenceStatus}. Expiry date on BEOE record: ${company.licenceExpiry}.`,
  },
  {
    title: 'Head office',
    body: company.address,
  },
]
