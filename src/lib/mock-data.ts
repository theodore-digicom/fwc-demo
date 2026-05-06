import type { Match, NewsItem, Player, Team, Winner } from './demo-types'

/** FIFA World Cup 2026 — 48 qualified nations (demo list aligned with published qualifiers). */
const teamsUnsorted: Team[] = [
  { id: 'alg', name: 'Algeria', flag: '🇩🇿', region: 'Africa' },
  { id: 'arg', name: 'Argentina', flag: '🇦🇷', region: 'South America' },
  { id: 'aus', name: 'Australia', flag: '🇦🇺', region: 'Asia' },
  { id: 'aut', name: 'Austria', flag: '🇦🇹', region: 'Europe' },
  { id: 'bel', name: 'Belgium', flag: '🇧🇪', region: 'Europe' },
  { id: 'bih', name: 'Bosnia & Herzegovina', flag: '🇧🇦', region: 'Europe' },
  { id: 'bra', name: 'Brazil', flag: '🇧🇷', region: 'South America' },
  { id: 'cpv', name: 'Cape Verde', flag: '🇨🇻', region: 'Africa' },
  { id: 'can', name: 'Canada', flag: '🇨🇦', region: 'North America' },
  { id: 'col', name: 'Colombia', flag: '🇨🇴', region: 'South America' },
  { id: 'cod', name: 'DR Congo', flag: '🇨🇩', region: 'Africa' },
  { id: 'cro', name: 'Croatia', flag: '🇭🇷', region: 'Europe' },
  { id: 'cuw', name: 'Curaçao', flag: '🇨🇼', region: 'North America' },
  { id: 'cze', name: 'Czechia', flag: '🇨🇿', region: 'Europe' },
  { id: 'ecu', name: 'Ecuador', flag: '🇪🇨', region: 'South America' },
  { id: 'egy', name: 'Egypt', flag: '🇪🇬', region: 'Africa' },
  { id: 'eng', name: 'England', flag: '🇬🇧', region: 'Europe' },
  { id: 'fra', name: 'France', flag: '🇫🇷', region: 'Europe' },
  { id: 'gha', name: 'Ghana', flag: '🇬🇭', region: 'Africa' },
  { id: 'ger', name: 'Germany', flag: '🇩🇪', region: 'Europe' },
  { id: 'hai', name: 'Haiti', flag: '🇭🇹', region: 'North America' },
  { id: 'irn', name: 'Iran', flag: '🇮🇷', region: 'Asia' },
  { id: 'irq', name: 'Iraq', flag: '🇮🇶', region: 'Asia' },
  { id: 'jpn', name: 'Japan', flag: '🇯🇵', region: 'Asia' },
  { id: 'jor', name: 'Jordan', flag: '🇯🇴', region: 'Asia' },
  { id: 'mar', name: 'Morocco', flag: '🇲🇦', region: 'Africa' },
  { id: 'mex', name: 'Mexico', flag: '🇲🇽', region: 'North America' },
  { id: 'ned', name: 'Netherlands', flag: '🇳🇱', region: 'Europe' },
  { id: 'nzl', name: 'New Zealand', flag: '🇳🇿', region: 'Oceania' },
  { id: 'nor', name: 'Norway', flag: '🇳🇴', region: 'Europe' },
  { id: 'pan', name: 'Panama', flag: '🇵🇦', region: 'North America' },
  { id: 'par', name: 'Paraguay', flag: '🇵🇾', region: 'South America' },
  { id: 'por', name: 'Portugal', flag: '🇵🇹', region: 'Europe' },
  { id: 'qat', name: 'Qatar', flag: '🇶🇦', region: 'Asia' },
  { id: 'ksa', name: 'Saudi Arabia', flag: '🇸🇦', region: 'Asia' },
  { id: 'sco', name: 'Scotland', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', region: 'Europe' },
  { id: 'sen', name: 'Senegal', flag: '🇸🇳', region: 'Africa' },
  { id: 'rsa', name: 'South Africa', flag: '🇿🇦', region: 'Africa' },
  { id: 'kor', name: 'South Korea', flag: '🇰🇷', region: 'Asia' },
  { id: 'esp', name: 'Spain', flag: '🇪🇸', region: 'Europe' },
  { id: 'swe', name: 'Sweden', flag: '🇸🇪', region: 'Europe' },
  { id: 'sui', name: 'Switzerland', flag: '🇨🇭', region: 'Europe' },
  { id: 'tun', name: 'Tunisia', flag: '🇹🇳', region: 'Africa' },
  { id: 'tur', name: 'Turkey', flag: '🇹🇷', region: 'Europe' },
  { id: 'usa', name: 'United States', flag: '🇺🇸', region: 'North America' },
  { id: 'uru', name: 'Uruguay', flag: '🇺🇾', region: 'South America' },
  { id: 'uzb', name: 'Uzbekistan', flag: '🇺🇿', region: 'Asia' },
  { id: 'civ', name: 'Ivory Coast', flag: '🇨🇮', region: 'Africa' },
]

export const teams: Team[] = [...teamsUnsorted].sort((a, b) => a.name.localeCompare(b.name))

export const topScorerCandidates: Player[] = [
  {
    id: 'scorer_1',
    name: 'Kylian Mbappe',
    teamId: 'fra',
    stat: 6,
    position: 'Forward',
    avatarUrl: 'https://api.dicebear.com/9.x/identicon/svg?seed=Kylian+Mbappe',
  },
  {
    id: 'scorer_2',
    name: 'Julian Alvarez',
    teamId: 'arg',
    stat: 4,
    position: 'Attacker',
    avatarUrl: 'https://api.dicebear.com/9.x/identicon/svg?seed=Julian+Alvarez',
  },
  {
    id: 'scorer_3',
    name: 'Harry Kane',
    teamId: 'eng',
    stat: 4,
    position: 'Forward',
    avatarUrl: 'https://api.dicebear.com/9.x/identicon/svg?seed=Harry+Kane',
  },
  {
    id: 'scorer_4',
    name: 'Rodrygo',
    teamId: 'bra',
    stat: 3,
    position: 'Winger',
    avatarUrl: 'https://api.dicebear.com/9.x/identicon/svg?seed=Rodrygo',
  },
  {
    id: 'scorer_5',
    name: 'Alvaro Morata',
    teamId: 'esp',
    stat: 3,
    position: 'Forward',
    avatarUrl: 'https://api.dicebear.com/9.x/identicon/svg?seed=Alvaro+Morata',
  },
]

export const topAssistCandidates: Player[] = [
  {
    id: 'assist_1',
    name: 'Bruno Fernandes',
    teamId: 'por',
    stat: 4,
    position: 'Midfielder',
    avatarUrl: 'https://api.dicebear.com/9.x/identicon/svg?seed=Bruno+Fernandes',
  },
  {
    id: 'assist_2',
    name: 'Antoine Griezmann',
    teamId: 'fra',
    stat: 4,
    position: 'Attacker',
    avatarUrl: 'https://api.dicebear.com/9.x/identicon/svg?seed=Antoine+Griezmann',
  },
  {
    id: 'assist_3',
    name: 'Jude Bellingham',
    teamId: 'eng',
    stat: 3,
    position: 'Midfielder',
    avatarUrl: 'https://api.dicebear.com/9.x/identicon/svg?seed=Jude+Bellingham',
  },
  {
    id: 'assist_4',
    name: 'Jamal Musiala',
    teamId: 'ger',
    stat: 3,
    position: 'Midfielder',
    avatarUrl: 'https://api.dicebear.com/9.x/identicon/svg?seed=Jamal+Musiala',
  },
  {
    id: 'assist_5',
    name: 'Pedri',
    teamId: 'esp',
    stat: 2,
    position: 'Midfielder',
    avatarUrl: 'https://api.dicebear.com/9.x/identicon/svg?seed=Pedri',
  },
]

export const matches: Match[] = [
  {
    id: 'm1',
    homeTeamId: 'arg',
    awayTeamId: 'eng',
    kickoff: '2026-05-06T18:00:00.000Z',
    status: 'upcoming',
  },
  {
    id: 'm2',
    homeTeamId: 'fra',
    awayTeamId: 'por',
    kickoff: '2026-05-06T21:00:00.000Z',
    status: 'upcoming',
  },
  {
    id: 'm3',
    homeTeamId: 'bra',
    awayTeamId: 'esp',
    kickoff: '2026-05-05T17:00:00.000Z',
    status: 'completed',
    score: { home: 2, away: 1 },
  },
  {
    id: 'm4',
    homeTeamId: 'ger',
    awayTeamId: 'ned',
    kickoff: '2026-05-05T19:30:00.000Z',
    status: 'completed',
    score: { home: 1, away: 1 },
  },
]

export const matchMetaById: Record<string, { stageLine: string; venueLine: string }> = {
  m1: { stageLine: 'First Stage • Group A', venueLine: 'Miami Stadium' },
  m2: { stageLine: 'First Stage • Group B', venueLine: 'Los Angeles Stadium' },
  m3: { stageLine: 'First Stage • Group C', venueLine: 'Dallas Stadium' },
  m4: { stageLine: 'First Stage • Group D', venueLine: 'Houston Stadium' },
}

export const matchGoalScorersById: Record<
  string,
  {
    home: Array<{ name: string; minute: number }>
    away: Array<{ name: string; minute: number }>
  }
> = {
  m3: {
    home: [
      { name: 'V. Júnior', minute: 23 },
      { name: 'Raphinha', minute: 71 },
    ],
    away: [{ name: 'Á. Morata', minute: 55 }],
  },
  m4: {
    home: [{ name: 'J. Musiala', minute: 42 }],
    away: [{ name: 'M. Depay', minute: 77 }],
  },
}

export const newsFeed: NewsItem[] = [
  {
    id: 'n1',
    title: 'Quarter-Final Pressure Rises As Giants Clash',
    summary:
      'Coaches rotate squads as title favorites balance recovery and momentum.',
    timestamp: '2h ago',
  },
  {
    id: 'n2',
    title: 'Golden Boot Race Tightens Overnight',
    summary:
      'Three players now sit within a single goal, setting up a dramatic finish.',
    timestamp: '4h ago',
  },
  {
    id: 'n3',
    title: 'Defensive Lines Becoming Tournament Decider',
    summary:
      'Analysts point to pressing systems as key to late-stage knockouts.',
    timestamp: '6h ago',
  },
]

export const leaderboard = [
  { id: 'u1', name: 'Meron T', points: 232 },
  { id: 'u2', name: 'Sami A', points: 227 },
  { id: 'u3', name: 'Hana K', points: 220 },
  { id: 'u4', name: 'Abel M', points: 214 },
  { id: 'u5', name: 'Liya R', points: 210 },
]

export const dailyWinners: Winner[] = [
  {
    id: 'dw1',
    rank: 1,
    name: 'Meron T',
    points: 29,
    reward: { cash: '300 ETB', airtime: '75 ETB', badge: 'Daily Crown' },
  },
  {
    id: 'dw2',
    rank: 2,
    name: 'Nathan B',
    points: 27,
    reward: { cash: '200 ETB', airtime: '50 ETB', badge: 'Silver Pulse' },
  },
  {
    id: 'dw3',
    rank: 3,
    name: 'Sara F',
    points: 26,
    reward: { cash: '120 ETB', airtime: '40 ETB', badge: 'Rising Star' },
  },
]

export const weeklyWinners: Winner[] = [
  {
    id: 'ww1',
    rank: 1,
    name: 'Liya R',
    points: 168,
    reward: { cash: '2,000 ETB', airtime: '500 ETB', badge: 'Weekly Legend' },
  },
  {
    id: 'ww2',
    rank: 2,
    name: 'Abel M',
    points: 161,
    reward: { cash: '1,200 ETB', airtime: '300 ETB', badge: 'Elite Runner' },
  },
  {
    id: 'ww3',
    rank: 3,
    name: 'Sami A',
    points: 155,
    reward: { cash: '750 ETB', airtime: '200 ETB', badge: 'Top Challenger' },
  },
]

export const dailyTrivia = {
  question: 'Who provided the most assists in the 2010 World Cup?',
  options: ['Mesut Ozil', 'Thomas Muller', 'Bastian Schweinsteiger', 'Xavi'],
  answer: 'Mesut Ozil',
  expiresAt: '2026-05-06T17:00:00.000Z',
}

export function getTeamById(teamId: string) {
  return teams.find((team) => team.id === teamId)
}
