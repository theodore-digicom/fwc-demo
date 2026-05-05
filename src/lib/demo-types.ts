export type TeamRegion =
  | 'Africa'
  | 'Asia'
  | 'Europe'
  | 'North America'
  | 'Oceania'
  | 'South America'

export type Team = {
  id: string
  name: string
  flag: string
  region: TeamRegion
}

export type Player = {
  id: string
  name: string
  teamId: string
  stat: number
  position: 'Forward' | 'Midfielder' | 'Winger' | 'Attacker'
  avatarUrl: string
}

export type MatchStatus = 'upcoming' | 'live' | 'completed'

export type Match = {
  id: string
  homeTeamId: string
  awayTeamId: string
  kickoff: string
  status: MatchStatus
  score?: {
    home: number
    away: number
  }
}

export type NewsItem = {
  id: string
  title: string
  summary: string
  timestamp: string
}

export type PredictionPick = 'home' | 'draw' | 'away'

export type Prediction = {
  matchId: string
  pick: PredictionPick
  createdAt: string
}

export type Reward = {
  cash: string
  airtime: string
  badge: string
}

export type Winner = {
  id: string
  rank: number
  name: string
  points: number
  reward: Reward
}

export type DemoSession = {
  phone: string
  isAuthenticated: boolean
  onboardingComplete: boolean
  selectedTeamIds: string[]
  topScorerIds: string[]
  topAssistIds: string[]
  predictions: Prediction[]
  streak: number
  points: number
  dailyChallenge: {
    lastAttemptAt: string | null
    lastClaimAt: string | null
    nextAvailableAt: string | null
    lastClaimedRewardPoints: number
  }
}
