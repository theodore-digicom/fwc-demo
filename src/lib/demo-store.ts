import type { DemoSession, PredictionPick } from './demo-types'

const STORAGE_KEY = 'daily-strike-demo-session'
const DEMO_OTP = '123456'

const defaultSession: DemoSession = {
  phone: '',
  isAuthenticated: false,
  onboardingComplete: false,
  selectedTeamIds: [],
  topScorerIds: [],
  topAssistIds: [],
  predictions: [],
  streak: 3,
  points: 84,
  dailyChallenge: {
    lastAttemptAt: null,
    lastClaimAt: null,
    nextAvailableAt: null,
    lastClaimedRewardPoints: 0,
  },
}

const DAILY_CHALLENGE_WINDOW_MS = 24 * 60 * 60 * 1000

function isBrowser() {
  return typeof window !== 'undefined'
}

export function getDemoOtp() {
  return DEMO_OTP
}

export function getSession() {
  if (!isBrowser()) return defaultSession

  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return defaultSession

  try {
    const parsed = JSON.parse(raw) as Partial<DemoSession>
    return {
      ...defaultSession,
      ...parsed,
      dailyChallenge: {
        ...defaultSession.dailyChallenge,
        ...parsed.dailyChallenge,
      },
    }
  } catch {
    return defaultSession
  }
}

export function saveSession(next: DemoSession) {
  if (!isBrowser()) return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
}

export function startPhoneLogin(phone: string) {
  const next = { ...getSession(), phone }
  saveSession(next)
}

export function verifyOtp(otp: string) {
  if (otp !== DEMO_OTP) return false

  const next = {
    ...getSession(),
    isAuthenticated: true,
  }
  saveSession(next)
  return true
}

export function completeOnboarding(payload: {
  selectedTeamIds: string[]
  topScorerIds: string[]
  topAssistIds: string[]
}) {
  const next = {
    ...getSession(),
    ...payload,
    onboardingComplete: true,
  }

  saveSession(next)
}

export function addPrediction(matchId: string, pick: PredictionPick) {
  const current = getSession()

  const withoutExisting = current.predictions.filter((item) => item.matchId !== matchId)
  const next = {
    ...current,
    predictions: [
      ...withoutExisting,
      {
        matchId,
        pick,
        createdAt: new Date().toISOString(),
      },
    ],
  }

  saveSession(next)
}

function isDailyChallengeLocked(nextAvailableAt: string | null, now: number) {
  return Boolean(nextAvailableAt && now < new Date(nextAvailableAt).getTime())
}

export function attemptDailyTrivia() {
  const current = getSession()
  const now = Date.now()
  if (isDailyChallengeLocked(current.dailyChallenge.nextAvailableAt, now)) {
    return { ok: false as const, reason: 'locked' as const }
  }

  const nowIso = new Date(now).toISOString()
  const next = {
    ...current,
    dailyChallenge: {
      ...current.dailyChallenge,
      lastAttemptAt: nowIso,
    },
  }
  saveSession(next)

  return { ok: true as const, reason: 'attempted' as const }
}

export function addTriviaWin(points = 5) {
  const current = getSession()
  const now = Date.now()
  if (isDailyChallengeLocked(current.dailyChallenge.nextAvailableAt, now)) {
    return { ok: false as const, reason: 'locked' as const }
  }
  if (!current.dailyChallenge.lastAttemptAt) {
    return { ok: false as const, reason: 'attempt-required' as const }
  }

  const nowIso = new Date(now).toISOString()
  const next = {
    ...current,
    points: current.points + points,
    streak: current.streak + 1,
    dailyChallenge: {
      ...current.dailyChallenge,
      lastClaimAt: nowIso,
      nextAvailableAt: new Date(now + DAILY_CHALLENGE_WINDOW_MS).toISOString(),
      lastClaimedRewardPoints: points,
    },
  }
  saveSession(next)

  return { ok: true as const, reason: 'claimed' as const, points }
}

export function signOut() {
  saveSession(defaultSession)
}
