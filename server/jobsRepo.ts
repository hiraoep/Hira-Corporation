import { seedJobs } from './seedJobs'
import { JOBS_KEY, type Env, type Job, type JobInput } from './types'

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40)
}

export async function listJobs(env: Env): Promise<Job[]> {
  if (!env.STORE) return [...seedJobs]
  const raw = await env.STORE.get(JOBS_KEY)
  if (!raw) {
    await env.STORE.put(JOBS_KEY, JSON.stringify(seedJobs))
    return [...seedJobs]
  }
  try {
    const parsed = JSON.parse(raw) as Job[]
    return Array.isArray(parsed) ? parsed : [...seedJobs]
  } catch {
    return [...seedJobs]
  }
}

export async function saveJobs(env: Env, jobs: Job[]): Promise<void> {
  if (!env.STORE) throw new Error('STORE_KV_MISSING')
  await env.STORE.put(JOBS_KEY, JSON.stringify(jobs))
}

export async function createJob(env: Env, input: JobInput): Promise<Job> {
  const jobs = await listJobs(env)
  const now = new Date().toISOString()
  const job: Job = {
    id: `${slugify(input.title) || 'job'}-${crypto.randomUUID().slice(0, 8)}`,
    title: input.title.trim(),
    country: input.country.trim(),
    countryCode: input.countryCode.trim().toLowerCase(),
    sector: input.sector.trim(),
    trade: input.trade.trim(),
    salary: input.salary.trim(),
    vacancies: Math.max(1, Math.floor(input.vacancies || 1)),
    type: input.type.trim(),
    description: input.description.trim(),
    closingDate: input.closingDate?.trim() || undefined,
    active: input.active !== false,
    createdAt: now,
    updatedAt: now,
  }
  jobs.unshift(job)
  await saveJobs(env, jobs)
  return job
}

export async function updateJob(env: Env, id: string, input: Partial<JobInput>): Promise<Job | null> {
  const jobs = await listJobs(env)
  const idx = jobs.findIndex((j) => j.id === id)
  if (idx < 0) return null
  const current = jobs[idx]!
  const updated: Job = {
    ...current,
    title: input.title?.trim() ?? current.title,
    country: input.country?.trim() ?? current.country,
    countryCode: input.countryCode?.trim().toLowerCase() ?? current.countryCode,
    sector: input.sector?.trim() ?? current.sector,
    trade: input.trade?.trim() ?? current.trade ?? '',
    salary: input.salary?.trim() ?? current.salary,
    vacancies:
      typeof input.vacancies === 'number' && Number.isFinite(input.vacancies)
        ? Math.max(1, Math.floor(input.vacancies))
        : (current.vacancies ?? 1),
    type: input.type?.trim() ?? current.type,
    description: input.description?.trim() ?? current.description,
    closingDate:
      input.closingDate !== undefined ? input.closingDate.trim() || undefined : current.closingDate,
    active: typeof input.active === 'boolean' ? input.active : current.active,
    updatedAt: new Date().toISOString(),
  }
  jobs[idx] = updated
  await saveJobs(env, jobs)
  return updated
}

export async function deleteJob(env: Env, id: string): Promise<boolean> {
  const jobs = await listJobs(env)
  const next = jobs.filter((j) => j.id !== id)
  if (next.length === jobs.length) return false
  await saveJobs(env, next)
  return true
}
