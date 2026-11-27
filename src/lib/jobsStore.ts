export type Job = {
  id: string
  title: string
  country: string
  countryCode: string
  sector: string
  salary: string
  type: string
  description: string
  active: boolean
  createdAt: string
  updatedAt?: string
}

export const seedJobs: Job[] = [
  {
    id: 'mech-tech-sa',
    title: 'Mechanical Technician',
    country: 'Saudi Arabia',
    countryCode: 'sa',
    sector: 'Maintenance',
    salary: 'SAR 1,800+',
    type: 'Free recruitment',
    description: 'Industrial maintenance role for Gulf facility. Trade test preferred.',
    active: true,
    createdAt: '2026-11-26T00:00:00.000Z',
  },
  {
    id: 'elec-tech-sa',
    title: 'Electrical Technician',
    country: 'Saudi Arabia',
    countryCode: 'sa',
    sector: 'Industrial',
    salary: 'SAR 1,500+',
    type: 'Free recruitment',
    description: 'Electrical installation and troubleshooting for industrial projects.',
    active: true,
    createdAt: '2026-11-26T00:00:00.000Z',
  },
  {
    id: 'hvac-uae',
    title: 'HVAC / Refrigeration Technician',
    country: 'UAE',
    countryCode: 'ae',
    sector: 'Facilities',
    salary: 'AED negotiable',
    type: 'Company visa',
    description: 'HVAC installation and service for commercial buildings.',
    active: true,
    createdAt: '2026-11-26T00:00:00.000Z',
  },
  {
    id: 'welder-qa',
    title: 'Arc / TIG Welder',
    country: 'Qatar',
    countryCode: 'qa',
    sector: 'Construction',
    salary: 'QAR negotiable',
    type: 'Project based',
    description: 'Structural welding for construction and industrial sites.',
    active: true,
    createdAt: '2026-11-26T00:00:00.000Z',
  },
  {
    id: 'driver-sa',
    title: 'Light Vehicle Driver',
    country: 'Saudi Arabia',
    countryCode: 'sa',
    sector: 'Transport',
    salary: 'SAR 1,400+',
    type: 'Domestic / company',
    description: 'Valid driving licence required. Gulf experience preferred.',
    active: true,
    createdAt: '2026-11-26T00:00:00.000Z',
  },
  {
    id: 'cook-sa',
    title: 'Cook / Kitchen Staff',
    country: 'Saudi Arabia',
    countryCode: 'sa',
    sector: 'Hospitality',
    salary: 'SAR 1,200+',
    type: 'Domestic / hotel',
    description: 'Kitchen staff for hotels and private households.',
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
