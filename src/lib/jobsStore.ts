export type Job = {
  id: string
  title: string
  country: string
  countryCode: string
  sector: string
  trade: string
  salary: string
  vacancies: number
  type: string
  description: string
  closingDate?: string
  active: boolean
  createdAt: string
  updatedAt?: string
}

export const seedJobs: Job[] = [
  {
    id: 'htv-driver-az',
    title: 'HTV Driver (Pakistani Licence)',
    country: 'Azerbaijan',
    countryCode: 'az',
    sector: 'Transport',
    trade: 'Driving',
    salary: 'USD 1,100',
    vacancies: 1,
    type: 'Company visa',
    description:
      'Heavy Transport Vehicle (HTV) driver for Azerbaijan. Valid Pakistani HTV driving licence required. Experienced HTV operators only.',
    closingDate: '2026-12-31',
    active: true,
    createdAt: '2026-11-29T00:00:00.000Z',
  },
  {
    id: 'mech-tech-sa',
    title: 'Mechanical Technician',
    country: 'Saudi Arabia',
    countryCode: 'sa',
    sector: 'Maintenance',
    trade: 'Mechanical',
    salary: 'SAR 1,800+',
    vacancies: 12,
    type: 'Free recruitment',
    description: 'Industrial maintenance role for Gulf facility. Trade test preferred.',
    closingDate: '2026-12-31',
    active: true,
    createdAt: '2026-11-26T00:00:00.000Z',
  },
  {
    id: 'elec-tech-sa',
    title: 'Electrical Technician',
    country: 'Saudi Arabia',
    countryCode: 'sa',
    sector: 'Industrial',
    trade: 'Electrical',
    salary: 'SAR 1,500+',
    vacancies: 20,
    type: 'Free recruitment',
    description: 'Electrical installation and troubleshooting for industrial projects.',
    closingDate: '2026-12-31',
    active: true,
    createdAt: '2026-11-26T00:00:00.000Z',
  },
  {
    id: 'hvac-uae',
    title: 'HVAC / Refrigeration Technician',
    country: 'UAE',
    countryCode: 'ae',
    sector: 'Facilities',
    trade: 'HVAC',
    salary: 'AED negotiable',
    vacancies: 8,
    type: 'Company visa',
    description: 'HVAC installation and service for commercial buildings.',
    closingDate: '2026-12-20',
    active: true,
    createdAt: '2026-11-26T00:00:00.000Z',
  },
  {
    id: 'welder-qa',
    title: 'Arc / TIG Welder',
    country: 'Qatar',
    countryCode: 'qa',
    sector: 'Construction',
    trade: 'Welding',
    salary: 'QAR negotiable',
    vacancies: 15,
    type: 'Project based',
    description: 'Structural welding for construction and industrial sites.',
    closingDate: '2026-12-15',
    active: true,
    createdAt: '2026-11-26T00:00:00.000Z',
  },
  {
    id: 'driver-sa',
    title: 'Light Vehicle Driver',
    country: 'Saudi Arabia',
    countryCode: 'sa',
    sector: 'Transport',
    trade: 'Driving',
    salary: 'SAR 1,400+',
    vacancies: 10,
    type: 'Domestic / company',
    description: 'Valid driving licence required. Gulf experience preferred.',
    closingDate: '2026-12-31',
    active: true,
    createdAt: '2026-11-26T00:00:00.000Z',
  },
  {
    id: 'cook-sa',
    title: 'Cook / Kitchen Staff',
    country: 'Saudi Arabia',
    countryCode: 'sa',
    sector: 'Hospitality',
    trade: 'Kitchen',
    salary: 'SAR 1,200+',
    vacancies: 6,
    type: 'Domestic / hotel',
    description: 'Kitchen staff for hotels and private households. Musaned pathway available.',
    closingDate: '2026-12-31',
    active: true,
    createdAt: '2026-11-26T00:00:00.000Z',
  },
]

/** Live jobs from /api/jobs, with static JSON / seed fallbacks. */
export async function loadJobsAsync(): Promise<Job[]> {
  try {
    const res = await fetch(`/api/jobs?t=${Date.now()}`, { credentials: 'same-origin' })
    if (res.ok) {
      const data = (await res.json()) as { jobs?: Job[] }
      if (Array.isArray(data.jobs) && data.jobs.length) return data.jobs
    }
  } catch {
    /* fall through */
  }

  try {
    const res = await fetch(`/jobs.json?t=${Date.now()}`)
    if (res.ok) {
      const parsed = (await res.json()) as Job[]
      if (Array.isArray(parsed) && parsed.length) return parsed.filter((j) => j.active !== false)
    }
  } catch {
    /* fall through */
  }

  return seedJobs.filter((j) => j.active)
}
