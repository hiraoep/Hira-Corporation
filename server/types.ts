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

export type JobInput = {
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
  active?: boolean
}

export type Env = {
  STORE?: KVNamespace
  ASSETS?: Fetcher
  ADMIN_USERNAME?: string
  ADMIN_PASSWORD?: string
  ADMIN_PASSWORD_HASH?: string
  SESSION_SECRET?: string
}

export type StudioAuth = {
  username: string
  passwordHash: string
  sessionSecret: string
}

export const JOBS_KEY = 'jobs:v1'
export const AUTH_KEY = 'studio:auth:v1'
export const SESSION_PREFIX = 'session:'
export const RATE_PREFIX = 'login-rate:'
export const COOKIE_NAME = 'hira_studio'
export const SESSION_TTL_SECONDS = 60 * 60 * 12
