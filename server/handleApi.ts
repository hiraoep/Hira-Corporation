import {
  clearSessionCookie,
  checkRateLimit,
  credentialsConfigured,
  destroySession,
  readSession,
  setSessionCookie,
  verifyLogin,
} from './auth'
import {
  checkCvRateLimit,
  createCandidate,
  getCandidateFile,
  listCandidates,
  validateCvFile,
} from './candidatesRepo'
import { createJob, deleteJob, listJobs, updateJob } from './jobsRepo'
import type { CandidateInput, Env, JobInput } from './types'

function json(data: unknown, init: ResponseInit = {}): Response {
  const headers = new Headers(init.headers)
  headers.set('Content-Type', 'application/json; charset=utf-8')
  headers.set('Cache-Control', 'no-store')
  return new Response(JSON.stringify(data), { ...init, headers })
}

function clientIp(request: Request): string {
  return (
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown'
  )
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('Origin')
  if (!origin) return true
  try {
    return new URL(origin).origin === new URL(request.url).origin
  } catch {
    return false
  }
}

function parseJobInput(body: Record<string, unknown>): JobInput | string {
  const title = String(body.title || '').trim()
  const country = String(body.country || '').trim()
  const countryCode = String(body.countryCode || '').trim().toLowerCase()
  const sector = String(body.sector || '').trim()
  const trade = String(body.trade || body.sector || '').trim()
  const salary = String(body.salary || '').trim()
  const type = String(body.type || '').trim()
  const description = String(body.description || '').trim()
  const closingDate = String(body.closingDate || '').trim()
  const vacanciesRaw = Number(body.vacancies)
  const vacancies = Number.isFinite(vacanciesRaw) && vacanciesRaw > 0 ? Math.floor(vacanciesRaw) : 1
  if (!title || title.length > 120) return 'Title is required (max 120 chars).'
  if (!country || country.length > 60) return 'Country is required.'
  if (!/^[a-z]{2}$/.test(countryCode)) return 'Country code must be 2 letters (e.g. sa, ae).'
  if (!sector || sector.length > 80) return 'Sector is required.'
  if (!trade || trade.length > 80) return 'Trade is required.'
  if (!salary || salary.length > 80) return 'Salary is required.'
  if (!type || type.length > 80) return 'Type is required.'
  if (!description || description.length > 2000) return 'Description is required (max 2000 chars).'
  if (closingDate && !/^\d{4}-\d{2}-\d{2}$/.test(closingDate)) {
    return 'Closing date must be YYYY-MM-DD.'
  }
  return {
    title,
    country,
    countryCode,
    sector,
    trade,
    salary,
    vacancies,
    type,
    description,
    closingDate: closingDate || undefined,
    active: body.active !== false,
  }
}

export async function handleApi(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url)
  const path = url.pathname.replace(/\/+$/, '') || '/'
  const method = request.method.toUpperCase()

  if (method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Credentials': 'true',
      },
    })
  }

  try {
    if (path === '/api/health' && method === 'GET') {
      const authConfigured = await credentialsConfigured(env)
      return json({
        ok: true,
        store: Boolean(env.STORE),
        db: Boolean(env.DB),
        cvStorage: Boolean(env.CV_FILES || env.CV_R2),
        authConfigured,
      })
    }

    if (path === '/api/candidates' && method === 'POST') {
      if (!sameOrigin(request)) return json({ error: 'Invalid origin' }, { status: 403 })
      if (!env.DB) return json({ error: 'Candidate database is not configured yet.' }, { status: 503 })
      if (!env.CV_FILES && !env.CV_R2) {
        return json({ error: 'CV file storage is not configured yet.' }, { status: 503 })
      }
      const rate = await checkCvRateLimit(env, clientIp(request))
      if (!rate.ok) {
        return json({ error: 'Too many submissions from this network. Try again in an hour.' }, { status: 429 })
      }

      const form = await request.formData()
      const file = form.get('cv')
      const cvFile = file instanceof File ? file : null
      const fileError = validateCvFile(cvFile)
      if (fileError) return json({ error: fileError }, { status: 400 })

      const fullName = String(form.get('fullName') || '').trim()
      const phone = String(form.get('phone') || '').trim()
      const city = String(form.get('city') || '').trim()
      const trade = String(form.get('trade') || '').trim()
      if (!fullName || fullName.length > 120) return json({ error: 'Full name is required.' }, { status: 400 })
      if (!phone || phone.length > 40) return json({ error: 'Phone is required.' }, { status: 400 })
      if (!city || city.length > 80) return json({ error: 'City is required.' }, { status: 400 })
      if (!trade || trade.length > 120) return json({ error: 'Trade is required.' }, { status: 400 })

      const input: CandidateInput = {
        fullName,
        fatherName: String(form.get('fatherName') || '').trim().slice(0, 120),
        phone,
        whatsapp: String(form.get('whatsapp') || '').trim().slice(0, 40),
        email: String(form.get('email') || '').trim().slice(0, 120),
        city,
        trade,
        experience: String(form.get('experience') || '').trim().slice(0, 80),
        preferredCountry: String(form.get('preferredCountry') || '').trim().slice(0, 60),
        passportStatus: String(form.get('passportStatus') || '').trim().slice(0, 80),
        tradeTest: String(form.get('tradeTest') || '').trim().slice(0, 80),
        education: String(form.get('education') || '').trim().slice(0, 200),
        notes: String(form.get('notes') || '').trim().slice(0, 2000),
        source: String(form.get('source') || 'submit-cv').trim().slice(0, 40),
        jobTitle: String(form.get('jobTitle') || '').trim().slice(0, 120),
      }

      const candidate = await createCandidate(env, input, cvFile!)
      return json(
        {
          ok: true,
          id: candidate.id,
          message: 'CV received. Our recruiters will review within 3 business days.',
        },
        { status: 201 },
      )
    }

    if (path === '/api/jobs' && method === 'GET') {
      const jobs = await listJobs(env)
      return json({
        jobs: jobs.filter((j) => j.active),
        source: env.STORE ? 'live' : 'seed',
      })
    }

    if (path === '/api/admin/session' && method === 'GET') {
      const authConfigured = await credentialsConfigured(env)
      const session = await readSession(request, env)
      return json({
        authenticated: Boolean(session),
        user: session?.user ?? null,
        authConfigured,
        store: Boolean(env.STORE),
        db: Boolean(env.DB),
        cvStorage: Boolean(env.CV_FILES || env.CV_R2),
      })
    }

    if (path === '/api/admin/login' && method === 'POST') {
      if (!sameOrigin(request)) return json({ error: 'Invalid origin' }, { status: 403 })
      if (!(await credentialsConfigured(env))) {
        return json(
          {
            error:
              'Admin studio is not configured yet. STORE KV is missing, or studio auth could not be initialized.',
          },
          { status: 503 },
        )
      }
      const rate = await checkRateLimit(env, clientIp(request))
      if (!rate.ok) {
        return json({ error: 'Too many login attempts. Try again later.' }, { status: 429 })
      }
      const body = (await request.json().catch(() => ({}))) as {
        username?: string
        password?: string
      }
      const username = String(body.username || '')
      const password = String(body.password || '')
      const ok = await verifyLogin(env, username, password)
      if (!ok) return json({ error: 'Invalid username or password.' }, { status: 401 })
      const cookie = await setSessionCookie(env, username)
      return json(
        { ok: true, user: username },
        { status: 200, headers: { 'Set-Cookie': cookie } },
      )
    }

    if (path === '/api/admin/logout' && method === 'POST') {
      if (!sameOrigin(request)) return json({ error: 'Invalid origin' }, { status: 403 })
      await destroySession(request, env)
      return json({ ok: true }, { headers: { 'Set-Cookie': clearSessionCookie() } })
    }

    const session = await readSession(request, env)

    if (path === '/api/admin/jobs' && method === 'GET') {
      if (!session) return json({ error: 'Unauthorized' }, { status: 401 })
      const jobs = await listJobs(env)
      return json({ jobs })
    }

    if (path === '/api/admin/candidates' && method === 'GET') {
      if (!session) return json({ error: 'Unauthorized' }, { status: 401 })
      if (!env.DB) return json({ error: 'Candidate database missing' }, { status: 503 })
      const candidates = await listCandidates(env)
      return json({ candidates })
    }

    const candidateFileMatch = path.match(/^\/api\/admin\/candidates\/([^/]+)\/file$/)
    if (candidateFileMatch && method === 'GET') {
      if (!session) return json({ error: 'Unauthorized' }, { status: 401 })
      const id = decodeURIComponent(candidateFileMatch[1]!)
      const file = await getCandidateFile(env, id)
      if (!file) return json({ error: 'File not found' }, { status: 404 })
      const headers = new Headers({
        'Content-Type': file.contentType || 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${file.candidate.fileName.replace(/"/g, '')}"`,
        'Cache-Control': 'no-store',
      })
      return new Response(file.body, { status: 200, headers })
    }

    if (path === '/api/admin/jobs' && method === 'POST') {
      if (!session) return json({ error: 'Unauthorized' }, { status: 401 })
      if (!sameOrigin(request)) return json({ error: 'Invalid origin' }, { status: 403 })
      if (!env.STORE) return json({ error: 'STORE KV binding missing' }, { status: 503 })
      const body = (await request.json().catch(() => ({}))) as Record<string, unknown>
      const parsed = parseJobInput(body)
      if (typeof parsed === 'string') return json({ error: parsed }, { status: 400 })
      const job = await createJob(env, parsed)
      return json({ job }, { status: 201 })
    }

    const jobMatch = path.match(/^\/api\/admin\/jobs\/([^/]+)$/)
    if (jobMatch) {
      if (!session) return json({ error: 'Unauthorized' }, { status: 401 })
      if (!sameOrigin(request)) return json({ error: 'Invalid origin' }, { status: 403 })
      if (!env.STORE) return json({ error: 'STORE KV binding missing' }, { status: 503 })
      const id = decodeURIComponent(jobMatch[1]!)

      if (method === 'PUT') {
        const body = (await request.json().catch(() => ({}))) as Record<string, unknown>
        if (
          body.title ||
          body.country ||
          body.countryCode ||
          body.sector ||
          body.trade ||
          body.salary ||
          body.type ||
          body.description ||
          body.vacancies != null ||
          body.closingDate
        ) {
          const parsed = parseJobInput({
            title: body.title,
            country: body.country,
            countryCode: body.countryCode,
            sector: body.sector,
            trade: body.trade,
            salary: body.salary,
            vacancies: body.vacancies,
            type: body.type,
            description: body.description,
            closingDate: body.closingDate,
            active: body.active,
          })
          if (typeof parsed === 'string') return json({ error: parsed }, { status: 400 })
          const job = await updateJob(env, id, parsed)
          if (!job) return json({ error: 'Job not found' }, { status: 404 })
          return json({ job })
        }
        const job = await updateJob(env, id, { active: Boolean(body.active) } as Partial<JobInput>)
        if (!job) return json({ error: 'Job not found' }, { status: 404 })
        return json({ job })
      }

      if (method === 'DELETE') {
        const ok = await deleteJob(env, id)
        if (!ok) return json({ error: 'Job not found' }, { status: 404 })
        return json({ ok: true })
      }
    }

    return json({ error: 'Not found' }, { status: 404 })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Server error'
    if (message === 'STORE_KV_MISSING') {
      return json({ error: 'STORE KV binding missing' }, { status: 503 })
    }
    if (message === 'DB_MISSING') {
      return json({ error: 'Candidate database missing' }, { status: 503 })
    }
    if (message === 'CV_STORAGE_MISSING') {
      return json({ error: 'CV file storage missing' }, { status: 503 })
    }
    console.error('API error', message)
    return json({ error: 'Internal server error' }, { status: 500 })
  }
}
