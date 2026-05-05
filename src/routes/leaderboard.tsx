import { Link, createFileRoute } from '@tanstack/react-router'
import { Kicker, StatPill } from '#/components/demo-ui'
import { MobileShell, SurfaceCard } from '#/components/mobile-shell'
import { requireDemoAccess } from '#/lib/demo-guards'
import { getSession } from '#/lib/demo-store'
import { leaderboard } from '#/lib/mock-data'

export const Route = createFileRoute('/leaderboard')({
  beforeLoad: requireDemoAccess,
  component: LeaderboardPage,
})

function LeaderboardPage() {
  const session = getSession()
  const period = 'weekly'
  const enhancedLeaderboard = leaderboard.map((entry, idx) => ({
    ...entry,
    rank: idx + 1,
    movement: idx === 0 ? '+1' : idx === 1 ? '-1' : idx === 2 ? '+2' : '0',
    winRate: `${92 - idx * 4}%`,
  }))
  const podium = enhancedLeaderboard.slice(0, 3)
  const userRank = [...enhancedLeaderboard, { id: 'you', name: 'You', points: session.points, rank: 0 }]
    .sort((a, b) => b.points - a.points)
    .findIndex((entry) => entry.id === 'you')
  const topScore = enhancedLeaderboard[0]?.points ?? session.points

  return (
    <MobileShell title="Leaderboard" subtitle="Daily and weekly competition standings">
      <SurfaceCard>
        <Kicker>Investor-ready visibility</Kicker>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          <StatPill label="Active players" value="12,480" />
          <StatPill label="Prize pool" value="42,000 ETB" />
        </div>
      </SurfaceCard>

      <SurfaceCard>
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[15px] font-black uppercase tracking-[0.05em] text-[color:var(--sea-ink)]">
            Elite standings
          </h2>
          <div className="segmented-control">
            <button type="button" className="segmented-button is-active">
              Weekly
            </button>
            <button type="button" className="segmented-button">
              Daily
            </button>
          </div>
        </div>
        <p className="mt-2 text-xs font-semibold text-[color:var(--sea-ink-soft)]">
          Ranking updates every 5 minutes with anti-fraud verification.
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {podium.map((entry, idx) => (
            <div key={entry.id} className={`competition-podium ${idx === 0 ? 'is-champion' : ''}`}>
              <p className="text-[10px] font-black uppercase tracking-[0.08em] text-[color:var(--kicker)]">
                {idx === 0 ? 'Champion' : idx === 1 ? 'Runner-up' : 'Third'}
              </p>
              <p className="mt-1 text-xs font-black uppercase text-[color:var(--sea-ink)]">{entry.name}</p>
              <p className="text-xs font-extrabold text-[color:var(--sea-ink-soft)]">{entry.points} pts</p>
            </div>
          ))}
        </div>
        <div className="list-stagger hud-row mt-3">
          {enhancedLeaderboard.map((entry) => (
            <div
              key={entry.id}
              className="hud-list-item flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-extrabold text-[color:var(--sea-ink)]">
                  #{entry.rank} {entry.name}
                </p>
                <p className="text-[11px] font-bold text-[color:var(--sea-ink-soft)]">
                  Momentum {entry.movement} • Win rate {entry.winRate}
                </p>
              </div>
              <p className="text-sm font-black text-[color:var(--kicker)]">{entry.points} pts</p>
            </div>
          ))}
        </div>
        <div className="competition-highlight mt-3 rounded-2xl p-3">
          <p className="text-[10px] font-black uppercase tracking-[0.08em] text-[color:var(--kicker)]">
            Your position ({period})
          </p>
          <p className="mt-1 text-sm font-black uppercase text-[color:var(--sea-ink)]">
            Rank #{userRank + 1} • {session.points} pts
          </p>
          <p className="text-xs font-semibold text-[color:var(--sea-ink-soft)]">
            {Math.max(topScore - session.points, 0)} pts to overtake #1
          </p>
        </div>
      </SurfaceCard>

      <SurfaceCard className="grid grid-cols-2 gap-2">
        <Link
          to="/winners/daily"
          className="hud-list-item pressable px-3 py-3 text-center text-xs font-black uppercase tracking-[0.09em] text-[color:var(--sea-ink)]"
        >
          Daily Winners
        </Link>
        <Link
          to="/winners/weekly"
          className="hud-list-item pressable px-3 py-3 text-center text-xs font-black uppercase tracking-[0.09em] text-[color:var(--sea-ink)]"
        >
          Weekly Winners
        </Link>
      </SurfaceCard>
    </MobileShell>
  )
}
