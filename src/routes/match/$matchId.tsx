import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from 'react'
import { DemoButton, Kicker } from '#/components/demo-ui'
import { MatchPredictionHeaderCard } from '#/components/match-prediction-header-card'
import { MobileShell, SurfaceCard } from '#/components/mobile-shell'
import { requireDemoAccess } from '#/lib/demo-guards'
import type { PredictionPick } from '#/lib/demo-types'
import { addPrediction, getSession } from '#/lib/demo-store'
import { getTeamById, matchGoalScorersById, matchMetaById, matches } from '#/lib/mock-data'

export const Route = createFileRoute('/match/$matchId')({
  beforeLoad: requireDemoAccess,
  component: MatchDetailsPage,
})

function MatchDetailsPage() {
  const { matchId } = Route.useParams()
  const match = matches.find((item) => item.id === matchId)
  const existingPick = useMemo(
    () => getSession().predictions.find((item) => item.matchId === matchId)?.pick,
    [matchId],
  )
  const [selectedPick, setSelectedPick] = useState<PredictionPick | undefined>(existingPick)
  const [isLoadingOptions, setIsLoadingOptions] = useState(true)
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle')

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoadingOptions(false), 200)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    setSelectedPick(existingPick)
    setSaveState('idle')
  }, [existingPick, matchId])

  if (!match) {
    return (
      <MobileShell title="Match not found" subtitle="This fixture is unavailable">
        <SurfaceCard>
          <Kicker>Fixture Error</Kicker>
          <p className="text-sm text-[color:var(--sea-ink-soft)]">
            The selected match does not exist in demo data.
          </p>
        </SurfaceCard>
      </MobileShell>
    )
  }

  const kickoffAt = new Date(match.kickoff)
  const isLocked = match.status !== 'upcoming' || kickoffAt.getTime() <= Date.now()
  const homeTeam = getTeamById(match.homeTeamId)
  const awayTeam = getTeamById(match.awayTeamId)
  const meta = matchMetaById[match.id]
  const scorers = matchGoalScorersById[match.id]

  const selectedLabel = selectedPick
    ? formatPickLabel(selectedPick, homeTeam?.name, awayTeam?.name)
    : null
  const canSubmit = !isLocked && !isLoadingOptions && Boolean(selectedPick) && saveState !== 'saving'

  function onSubmitPick() {
    if (!selectedPick || isLocked) return
    setSaveState('saving')
    window.setTimeout(() => {
      addPrediction(match.id, selectedPick)
      setSaveState('saved')
    }, 180)
  }

  return (
    <MobileShell title="Match Predictions" subtitle="Select one result and confirm your pick">
      <SurfaceCard>
        <MatchPredictionHeaderCard
          kickoff={kickoffAt}
          stageLine={meta?.stageLine ?? 'First Stage'}
          venueLine={meta?.venueLine ?? 'Stadium'}
          home={{
            name: homeTeam?.name ?? 'Home team',
            flag: homeTeam?.flag ?? '🏳️',
          }}
          away={{
            name: awayTeam?.name ?? 'Away team',
            flag: awayTeam?.flag ?? '🏳️',
          }}
          score={match.status !== 'upcoming' ? match.score ?? null : null}
          homeScorers={scorers?.home}
          awayScorers={scorers?.away}
        />
        <div className="mt-3 flex items-center gap-2">
          <span className={`status-pill ${isLocked ? 'is-locked' : ''}`}>
            {isLocked ? 'Locked' : 'Open'}
          </span>
          <span className="hud-chip">{match.status}</span>
        </div>
      </SurfaceCard>

      <SurfaceCard>
        <h3 className="text-[15px] font-black uppercase tracking-[0.05em] text-[color:var(--sea-ink)]">
          Choose Match Outcome
        </h3>
        {isLoadingOptions ? (
          <div className="mt-3 space-y-2">
            <div className="h-11 animate-pulse rounded-xl bg-[color:var(--chip-bg)]" />
            <div className="h-11 animate-pulse rounded-xl bg-[color:var(--chip-bg)]" />
            <div className="h-11 animate-pulse rounded-xl bg-[color:var(--chip-bg)]" />
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-1 gap-2 list-stagger">
            <PickButton
              label={`${homeTeam?.name ?? 'Home team'} win`}
              selected={selectedPick === 'home'}
              disabled={isLocked}
              onClick={() => setSelectedPick('home')}
            />
            <PickButton
              label="Draw"
              selected={selectedPick === 'draw'}
              disabled={isLocked}
              onClick={() => setSelectedPick('draw')}
            />
            <PickButton
              label={`${awayTeam?.name ?? 'Away team'} win`}
              selected={selectedPick === 'away'}
              disabled={isLocked}
              onClick={() => setSelectedPick('away')}
            />
          </div>
        )}
        <p className="mt-3 text-xs text-[color:var(--sea-ink-soft)]">
          {selectedPick
            ? `Current selection: ${selectedLabel}`
            : 'No selection yet. Choose one outcome to enable submit.'}
        </p>
        {saveState === 'saved' ? (
          <p className="mt-2 text-xs font-semibold text-[color:var(--sea-ink-soft)]">
            Pick submitted. You can still update before kickoff.
          </p>
        ) : null}
        <DemoButton type="button" disabled={!canSubmit} onClick={onSubmitPick} className="mt-3 w-full">
          {isLocked
            ? 'Predictions Closed'
            : saveState === 'saving'
              ? 'Submitting...'
              : saveState === 'saved'
                ? 'Pick Submitted'
                : 'Submit Pick'}
        </DemoButton>
      </SurfaceCard>
    </MobileShell>
  )
}

function PickButton({
  label,
  selected,
  disabled,
  onClick,
}: {
  label: string
  selected: boolean
  disabled: boolean
  onClick: () => void
}) {
  return (
    <DemoButton
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={
        selected
          ? 'justify-start border border-[color:var(--dark-contrast)]'
          : 'justify-start border border-[color:var(--line)] bg-[color:var(--chip-bg)] text-[color:var(--sea-ink)]'
      }
    >
      {selected ? `Selected - ${label}` : label}
    </DemoButton>
  )
}

function formatPickLabel(pick: PredictionPick, homeName?: string, awayName?: string) {
  if (pick === 'home') return `${homeName ?? 'Home team'} win`
  if (pick === 'away') return `${awayName ?? 'Away team'} win`
  return 'Draw'
}
