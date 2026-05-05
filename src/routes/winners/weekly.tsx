import { createFileRoute } from '@tanstack/react-router'
import { Kicker } from '#/components/demo-ui'
import { MobileShell, SurfaceCard } from '#/components/mobile-shell'
import { requireDemoAccess } from '#/lib/demo-guards'
import { weeklyWinners } from '#/lib/mock-data'

export const Route = createFileRoute('/winners/weekly')({
  beforeLoad: requireDemoAccess,
  component: WeeklyWinnersPage,
})

function WeeklyWinnersPage() {
  return (
    <MobileShell title="Weekly Winners" subtitle="Big tournament rewards and premium badges">
      <SurfaceCard>
        <Kicker>Weekly rewards</Kicker>
        <p className="mt-2 text-sm font-semibold text-[color:var(--sea-ink-soft)]">
          These players led the week on verified points, consistency, and momentum against all active competitors.
        </p>
        <div className="mt-3 grid grid-cols-3 gap-1.5 text-center">
          <p className="hud-list-item px-2 py-1 text-[10px] font-black uppercase text-[color:var(--sea-ink)]">
            Points rank
          </p>
          <p className="hud-list-item px-2 py-1 text-[10px] font-black uppercase text-[color:var(--sea-ink)]">
            Streak quality
          </p>
          <p className="hud-list-item px-2 py-1 text-[10px] font-black uppercase text-[color:var(--sea-ink)]">
            Fair play
          </p>
        </div>
      </SurfaceCard>
      <div className="list-stagger hud-row">
        {weeklyWinners.map((winner) => (
          <SurfaceCard
            key={winner.id}
            className={winner.rank === 1 ? 'competition-highlight' : ''}
          >
            <p className="hud-chip">{winner.rank === 1 ? 'Weekly Champion' : `Rank #${winner.rank}`}</p>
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
              Why they won: sustained top performance and verified fair-play.
            </p>
            <p className="mt-1 text-xs font-bold text-[color:var(--sea-ink)]">{winner.reward.badge}</p>
          </SurfaceCard>
        ))}
      </div>
    </MobileShell>
  )
}
