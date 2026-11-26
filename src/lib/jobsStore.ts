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
}

const STORAGE_KEY = 'hira_jobs_v1'
const AUTH_KEY = 'hira_admin_auth_v1'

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

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function loadJobsSync(): Job[] {
  if (!canUseStorage()) return seedJobs
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return seedJobs
    const parsed = JSON.parse(raw) as Job[]
    return Array.isArray(parsed) && parsed.length ? parsed : seedJobs
  } catch {
    return seedJobs
  }
}

/** Prefer admin local drafts; otherwise public jobs.json; else seed. */
export async function loadJobsAsync(): Promise<Job[]> {
  if (canUseStorage()) {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Job[]
        if (Array.isArray(parsed) && parsed.length) return parsed
      } catch {
        /* fall through */
      }
    }
  }

  try {
    const res = await fetch(`/jobs.json?t=${Date.now()}`)
    if (res.ok) {
      const parsed = (await res.json()) as Job[]
      if (Array.isArray(parsed) && parsed.length) return parsed
    }
  } catch {
    /* fall through */
  }

  return seedJobs
}

export function loadJobs(): Job[] {
  return loadJobsSync()
}

export function saveJobs(jobs: Job[]) {
  if (!canUseStorage()) return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs))
  window.dispatchEvent(new Event('hira-jobs-updated'))
}

export function upsertJob(job: Job) {
  const jobs = loadJobsSync()
  const index = jobs.findIndex((j) => j.id === job.id)
  if (index >= 0) jobs[index] = job
  else jobs.unshift(job)
  saveJobs(jobs)
  return jobs
}

export function deleteJob(id: string) {
  const jobs = loadJobsSync().filter((j) => j.id !== id)
  saveJobs(jobs)
  return jobs
}

export function exportJobsJson(jobs: Job[]) {
  const blob = new Blob([JSON.stringify(jobs, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'jobs.json'
  a.click()
  URL.revokeObjectURL(url)
}

export function isAdminAuthed() {
  if (!canUseStorage()) return false
  return window.localStorage.getItem(AUTH_KEY) === '1'
}

export function setAdminAuthed(value: boolean) {
  if (!canUseStorage()) return
  if (value) window.localStorage.setItem(AUTH_KEY, '1')
  else window.localStorage.removeItem(AUTH_KEY)
}

export function createJobId(title: string) {
  return `${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}-${Date.now()}`
}
