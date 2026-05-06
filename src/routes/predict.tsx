import { Link, createFileRoute } from '@tanstack/react-router'
import { Calendar } from 'lucide-react'
import { Kicker } from '#/components/demo-ui'
import { MobileShell, SurfaceCard } from '#/components/mobile-shell'
import { getSession } from '#/lib/demo-store'
import { requireDemoAccess } from '#/lib/demo-guards'
import { getTeamById, matches } from '#/lib/mock-data'

export const Route = createFileRoute('/predict')({
  beforeLoad: requireDemoAccess,
  component: PredictPage,
})

function PredictPage() {
  const now = Date.now()
  const upcoming = matches.filter((match) => match.status === 'upcoming')
  const picks = getSession().predictions
  const pickedMatchIds = new Set(picks.map((pick) => pick.matchId))
  const availableMatches = upcoming.filter((match) => new Date(match.kickoff).getTime() > now)
  const lockedMatches = upcoming.filter((match) => new Date(match.kickoff).getTime() <= now)
  const completionRate =
    upcoming.length === 0 ? 0 : Math.round((pickedMatchIds.size / upcoming.length) * 100)

  return (
    <MobileShell title="Match Predictions" subtitle="Lock your picks before kickoff">
      <SurfaceCard>
        <Kicker>Matchday Briefing</Kicker>
        <p className="mt-1 text-sm font-semibold text-[color:var(--sea-ink-soft)]">
          You have locked <strong>{picks.length}</strong> picks with <strong>{completionRate}%</strong>{' '}
          coverage for upcoming fixtures.
        </p>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.11em] text-[color:var(--sea-ink-soft)]">
          {availableMatches.length} open now • {lockedMatches.length} closed
        </p>
      </SurfaceCard>

      {upcoming.length === 0 ? (
        <SurfaceCard>
          <Kicker>No Fixtures Available</Kicker>
          <p className="mt-1 text-sm text-[color:var(--sea-ink-soft)]">
            New prediction windows will appear when the next matchday is published.
          </p>
        </SurfaceCard>
      ) : (
        upcoming.map((match, index) => {
          const kickoffAt = new Date(match.kickoff)
          const dateLabel = kickoffAt.toLocaleDateString(undefined, {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })
          const isClosed = kickoffAt.getTime() <= now
          const hasPick = pickedMatchIds.has(match.id)
          const home = getTeamById(match.homeTeamId)
          const away = getTeamById(match.awayTeamId)
          const title = home && away ? `${home.name} vs ${away.name}` : 'Fixture not available'

          return (
            <SurfaceCard key={match.id}>
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold tracking-[-0.01em] text-[color:var(--sea-ink)]">
                  Match {index + 1}
                </p>
                <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--glass-border)] bg-black/15 px-3 py-1.5 text-xs font-semibold text-[color:var(--sea-ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <Calendar className="h-4 w-4 opacity-90" strokeWidth={2.25} />
                  <span>{dateLabel}</span>
                </div>
              </div>
              <div className="mb-1 flex items-center justify-between">
                <p className="hud-chip">Fixture</p>
                <p className={`status-pill ${isClosed ? 'is-locked' : ''}`}>
                  {isClosed ? 'Locked' : hasPick ? 'Pick Saved' : 'Open'}
                </p>
              </div>
              <h2 className="mt-1 text-[1.03rem] font-black uppercase tracking-[0.03em] text-[color:var(--sea-ink)]">
                {title}
              </h2>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.1em] text-[color:var(--sea-ink-soft)]">
                {hasPick ? 'Prediction ready for scoring' : 'Select a result to stay in the race'}
              </p>
              <Link
                to="/match/$matchId"
                params={{ matchId: match.id }}
                className="pressable mt-3 inline-flex rounded-xl border border-[#0e251b] bg-[color:var(--dark-contrast)] px-4 py-2 text-xs font-black uppercase tracking-[0.09em] text-white transition hover:-translate-y-0.5 hover:brightness-110"
              >
                {isClosed ? 'View Locked Pick' : hasPick ? 'Review Your Pick' : 'Make Prediction'}
              </Link>
            </SurfaceCard>
          )
        })
      )}
    </MobileShell>
  )
}
