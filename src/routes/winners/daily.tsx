import { createFileRoute } from '@tanstack/react-router'
import { Kicker } from '#/components/demo-ui'
import { MobileShell, SurfaceCard } from '#/components/mobile-shell'
import { requireDemoAccess } from '#/lib/demo-guards'
import { dailyWinners } from '#/lib/mock-data'

export const Route = createFileRoute('/winners/daily')({
  beforeLoad: requireDemoAccess,
  component: DailyWinnersPage,
})

function DailyWinnersPage() {
  return (
    <MobileShell title="Daily Winners" subtitle="Verified rewards every 24 hours">
      <SurfaceCard>
        <Kicker>Reward details</Kicker>
        <p className="mt-2 text-sm font-semibold text-[color:var(--sea-ink-soft)]">
          Winners are selected by highest verified points, then tie-broken by pick accuracy and earliest submission.
        </p>
        <div className="mt-3 grid grid-cols-3 gap-1.5 text-center">
          <p className="hud-list-item px-2 py-1 text-[10px] font-black uppercase text-[color:var(--sea-ink)]">
            Rank score
          </p>
          <p className="hud-list-item px-2 py-1 text-[10px] font-black uppercase text-[color:var(--sea-ink)]">
            Accuracy
          </p>
          <p className="hud-list-item px-2 py-1 text-[10px] font-black uppercase text-[color:var(--sea-ink)]">
            Time edge
          </p>
        </div>
      </SurfaceCard>
      <div className="list-stagger hud-row">
        {dailyWinners.map((winner) => (
          <SurfaceCard
            key={winner.id}
            className={winner.rank === 1 ? 'competition-highlight' : ''}
          >
            <p className="hud-chip">{winner.rank === 1 ? 'Daily Champion' : `Rank #${winner.rank}`}</p>
            <p className="mt-1 text-[1.04rem] font-black uppercase tracking-[0.03em] text-[color:var(--sea-ink)]">
              {winner.name}
            </p>
            <p className="text-sm text-[color:var(--sea-ink-soft)]">{winner.points} points</p>
            <div className="hud-list-item mt-2 p-2">
              <p className="text-[10px] font-black uppercase tracking-[0.08em] text-[color:var(--sea-ink-soft)]">
                What they won
              </p>
              <p className="text-xs font-semibold text-[color:var(--sea-ink)]">
                Cash: {winner.reward.cash} • Airtime: {winner.reward.airtime}
              </p>
            </div>
            <p className="mt-2 text-xs text-[color:var(--sea-ink-soft)]">
              Why they won: highest verified score in the period.
            </p>
            <p className="mt-1 text-xs font-bold text-[color:var(--sea-ink)]">{winner.reward.badge}</p>
          </SurfaceCard>
        ))}
      </div>
    </MobileShell>
  )
}
