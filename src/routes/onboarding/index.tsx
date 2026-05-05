import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { DemoButton } from '#/components/demo-ui'
import { SurfaceCard } from '#/components/mobile-shell'
import { completeOnboarding, getSession } from '#/lib/demo-store'
import type { Player, Team } from '#/lib/demo-types'
import { getTeamById, teams, topAssistCandidates, topScorerCandidates } from '#/lib/mock-data'

export const Route = createFileRoute('/onboarding/')({
  beforeLoad: () => {
    if (typeof window === 'undefined') return
    const session = getSession()
    if (!session.isAuthenticated) throw redirect({ to: '/auth/phone' })
    if (session.onboardingComplete) throw redirect({ to: '/home' })
  },
  component: OnboardingPage,
})

function OnboardingPage() {
  const navigate = useNavigate()
  const [stepIndex, setStepIndex] = useState(0)
  const [errorText, setErrorText] = useState('')
  const [selectedTeamIds, setSelectedTeamIds] = useState<string[]>([])
  const [topScorerIds, setTopScorerIds] = useState<string[]>([])
  const [topAssistIds, setTopAssistIds] = useState<string[]>([])
  const [countryQuery, setCountryQuery] = useState('')
  const [countryRegionFilter, setCountryRegionFilter] = useState<'all' | Team['region']>('all')
  const [countrySort, setCountrySort] = useState<'alpha' | 'region'>('alpha')
  const [playerQuery, setPlayerQuery] = useState('')
  const [playerTeamFilter, setPlayerTeamFilter] = useState('all')
  const [playerPositionFilter, setPlayerPositionFilter] = useState<'all' | Player['position']>('all')
  const [playerSort, setPlayerSort] = useState<'form' | 'alpha'>('form')

  const stepCount = 3
  const isLastStep = stepIndex === stepCount - 1
  const stepSelections = [selectedTeamIds.length, topScorerIds.length, topAssistIds.length]

  const activePlayerPool = stepIndex === 1 ? topScorerCandidates : topAssistCandidates

  const filteredTeams = useMemo(() => {
    const filtered = teams.filter((team) => {
      const nameMatch = team.name.toLowerCase().includes(countryQuery.toLowerCase().trim())
      const regionMatch = countryRegionFilter === 'all' || team.region === countryRegionFilter
      return nameMatch && regionMatch
    })
    return [...filtered].sort((a, b) =>
      countrySort === 'region'
        ? a.region.localeCompare(b.region) || a.name.localeCompare(b.name)
        : a.name.localeCompare(b.name),
    )
  }, [countryQuery, countryRegionFilter, countrySort])

  const teamOptions = useMemo(() => {
    return Array.from(new Set(activePlayerPool.map((player) => player.teamId)))
  }, [activePlayerPool])

  const filteredPlayers = useMemo(() => {
    const filtered = activePlayerPool.filter((player) => {
      const nameMatch = player.name.toLowerCase().includes(playerQuery.toLowerCase().trim())
      const teamMatch = playerTeamFilter === 'all' || player.teamId === playerTeamFilter
      const positionMatch = playerPositionFilter === 'all' || player.position === playerPositionFilter
      return nameMatch && teamMatch && positionMatch
    })
    return [...filtered].sort((a, b) =>
      playerSort === 'alpha' ? a.name.localeCompare(b.name) : b.stat - a.stat || a.name.localeCompare(b.name),
    )
  }, [activePlayerPool, playerPositionFilter, playerQuery, playerSort, playerTeamFilter])

  const activeSelectionCount = stepSelections[stepIndex]
  const canAdvance = activeSelectionCount === 3

  function goToNextStep() {
    if (!canAdvance) {
      setErrorText('Select exactly 3 picks to continue.')
      return
    }
    setErrorText('')
    if (isLastStep) {
      completeOnboarding({
        selectedTeamIds,
        topScorerIds,
        topAssistIds,
      })
      navigate({ to: '/home' })
      return
    }
    setStepIndex((current) => current + 1)
  }

  function skipCurrentStep() {
    let nextTeams = selectedTeamIds
    let nextScorers = topScorerIds
    let nextAssists = topAssistIds

    if (stepIndex === 0) {
      nextTeams = ['arg', 'fra', 'eng']
      setSelectedTeamIds(nextTeams)
    }
    if (stepIndex === 1) {
      nextScorers = topScorerCandidates.slice(0, 3).map((player) => player.id)
      setTopScorerIds(nextScorers)
    }
    if (stepIndex === 2) {
      nextAssists = topAssistCandidates.slice(0, 3).map((player) => player.id)
      setTopAssistIds(nextAssists)
    }
    setErrorText('')
    if (isLastStep) {
      completeOnboarding({
        selectedTeamIds: nextTeams,
        topScorerIds: nextScorers,
        topAssistIds: nextAssists,
      })
      navigate({ to: '/home' })
      return
    }
    setStepIndex((current) => current + 1)
  }

  const countrySlotLines: [string | null, string | null, string | null] = [
    selectedTeamIds[0] ? formatTeamPickLine(selectedTeamIds[0]) : null,
    selectedTeamIds[1] ? formatTeamPickLine(selectedTeamIds[1]) : null,
    selectedTeamIds[2] ? formatTeamPickLine(selectedTeamIds[2]) : null,
  ]

  const scorerSlotLines = pickPlayerSlotLines(topScorerIds, topScorerCandidates)
  const assistSlotLines = pickPlayerSlotLines(topAssistIds, topAssistCandidates)

  return (
    <main className="app-chrome-root tab-animate">
      <div className="app-chrome-scroll app-chrome-scroll--onboarding app-viewport">
      {stepIndex === 0 ? (
        <>
          <OnboardingStepLead
            stepLabel="Step 1 of 3"
            title="Who will win the Cup?"
            description="Select a country for each place. Your first tap fills spot 1, then 2, then 3."
          />
          <RankedPickSlots
            lines={countrySlotLines}
            emptyLineLabel="Select country"
            className="mb-4"
            slotsLayout="grid"
          />
        <SurfaceCard>
          <div className="mb-3">
            <SearchInput
              value={countryQuery}
              onChange={setCountryQuery}
              placeholder="Search 2026 World Cup nations..."
            />
          </div>
          <div className="mb-3 grid grid-cols-2 gap-2">
            <FilterSelect
              value={countryRegionFilter}
              onChange={(value) => setCountryRegionFilter(value as 'all' | Team['region'])}
              options={[
                { value: 'all', label: 'All zones' },
                { value: 'Africa', label: 'Africa' },
                { value: 'Asia', label: 'Asia' },
                { value: 'Europe', label: 'Europe' },
                { value: 'North America', label: 'N. America' },
                { value: 'Oceania', label: 'Oceania' },
                { value: 'South America', label: 'S. America' },
              ]}
            />
            <FilterSelect
              value={countrySort}
              onChange={(value) => setCountrySort(value as 'alpha' | 'region')}
              options={[
                { value: 'alpha', label: 'Sort: A-Z' },
                { value: 'region', label: 'Sort: Zone' },
              ]}
            />
          </div>
          {selectedTeamIds.length === 3 ? (
            <LockedHint text="Team picks locked. Tap a selected card to remove it and swap." />
          ) : null}
          <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[color:var(--sea-ink-soft)]">
            {filteredTeams.length} nations · FIFA World Cup 2026
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {filteredTeams.map((team) => (
              <CountryPickCard
                key={team.id}
                team={team}
                selected={selectedTeamIds.includes(team.id)}
                pickOrder={
                  selectedTeamIds.includes(team.id)
                    ? selectedTeamIds.indexOf(team.id) + 1
                    : null
                }
                disabled={selectedTeamIds.length === 3 && !selectedTeamIds.includes(team.id)}
                onClick={() => toggleThreePick(team.id, selectedTeamIds, setSelectedTeamIds)}
              />
            ))}
          </div>
          {filteredTeams.length === 0 ? (
            <p className="mt-3 text-sm text-[color:var(--sea-ink-soft)]">No countries match your filters.</p>
          ) : null}
        </SurfaceCard>
        </>
      ) : null}

      {stepIndex === 1 ? (
        <>
          <OnboardingStepLead
            stepLabel="Step 2 of 3"
            title="Who will score the most?"
            description="Pick your top three goal threats in order — 1 is your strongest bet, then 2 and 3."
          />
          <RankedPickSlots lines={scorerSlotLines} emptyLineLabel="Select player" className="mb-4" />
        <SurfaceCard>
          <PlayerSelector
            players={filteredPlayers}
            selectedIds={topScorerIds}
            onToggle={(id) => toggleThreePick(id, topScorerIds, setTopScorerIds)}
            query={playerQuery}
            onQueryChange={setPlayerQuery}
            teamFilter={playerTeamFilter}
            onTeamFilterChange={setPlayerTeamFilter}
            positionFilter={playerPositionFilter}
            onPositionFilterChange={setPlayerPositionFilter}
            teamOptions={teamOptions}
            sort={playerSort}
            onSortChange={setPlayerSort}
            statLabel="Goals"
          />
        </SurfaceCard>
        </>
      ) : null}

      {stepIndex === 2 ? (
        <>
          <OnboardingStepLead
            stepLabel="Step 3 of 3"
            title="Who will lead in assists?"
            description="Choose three playmakers in order — spot 1 is your top pick for assists."
          />
          <RankedPickSlots lines={assistSlotLines} emptyLineLabel="Select player" className="mb-4" />
        <SurfaceCard>
          <PlayerSelector
            players={filteredPlayers}
            selectedIds={topAssistIds}
            onToggle={(id) => toggleThreePick(id, topAssistIds, setTopAssistIds)}
            query={playerQuery}
            onQueryChange={setPlayerQuery}
            teamFilter={playerTeamFilter}
            onTeamFilterChange={setPlayerTeamFilter}
            positionFilter={playerPositionFilter}
            onPositionFilterChange={setPlayerPositionFilter}
            teamOptions={teamOptions}
            sort={playerSort}
            onSortChange={setPlayerSort}
            statLabel="Assists"
          />
        </SurfaceCard>
        </>
      ) : null}

      {errorText ? (
        <p className="mt-3 rounded-xl border border-[color:var(--line)] bg-[color:var(--surface-strong)] px-3 py-2 text-xs font-semibold text-[color:var(--sea-ink)]">
          {errorText}
        </p>
      ) : null}
      </div>

      <div className="app-onboarding-bottom-stack">
        <div className="grid grid-cols-3 gap-2 px-3 pt-3">
          <DemoButton
            type="button"
            className="bg-[color:var(--chip-bg)] text-[color:var(--sea-ink)]"
            onClick={() => {
              setErrorText('')
              setStepIndex((current) => Math.max(0, current - 1))
            }}
            disabled={stepIndex === 0}
          >
            Back
          </DemoButton>
          <DemoButton type="button" onClick={skipCurrentStep}>
            Skip
          </DemoButton>
          <DemoButton type="button" onClick={goToNextStep}>
            {isLastStep ? 'Complete setup' : 'Next'}
          </DemoButton>
        </div>
      </div>
    </main>
  )
}

function formatTeamPickLine(teamId: string) {
  const team = getTeamById(teamId)
  return team ? `${team.flag} ${team.name}` : teamId
}

function pickPlayerSlotLines(
  ids: string[],
  pool: Player[],
): [string | null, string | null, string | null] {
  return [
    ids[0] ? pool.find((p) => p.id === ids[0])?.name ?? ids[0] : null,
    ids[1] ? pool.find((p) => p.id === ids[1])?.name ?? ids[1] : null,
    ids[2] ? pool.find((p) => p.id === ids[2])?.name ?? ids[2] : null,
  ]
}

function OnboardingStepLead({
  stepLabel,
  title,
  description,
}: {
  stepLabel: string
  title: string
  description: string
}) {
  return (
    <div className="pt-1 pb-1">
      <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[color:var(--kicker)]">
        {stepLabel}
      </p>
      <h1 className="display-hero mt-2 text-[clamp(1.65rem,6.5vw,2.35rem)] leading-[0.95]">{title}</h1>
      <p className="mt-2 text-[13px] font-semibold leading-snug text-[color:var(--sea-ink-soft)]">
        {description}
      </p>
    </div>
  )
}

function RankedPickSlots({
  lines,
  emptyLineLabel,
  className = '',
  slotsLayout = 'list',
}: {
  lines: [string | null, string | null, string | null]
  emptyLineLabel: string
  className?: string
  slotsLayout?: 'grid' | 'list'
}) {
  const cells = ([1, 2, 3] as const).map((rank, i) => {
    const value = lines[i]
    return (
      <li
        key={rank}
        className={
          slotsLayout === 'grid'
            ? 'flex min-h-[100px] flex-col items-center justify-center gap-1.5 rounded-xl border border-[color:var(--line)] bg-[color:var(--chip-bg)] px-2 py-3 text-center'
            : 'flex min-h-[52px] items-center gap-3 rounded-xl border border-[color:var(--line)] bg-[color:var(--chip-bg)] px-3 py-2.5'
        }
      >
        <span
          className={
            slotsLayout === 'grid'
              ? 'display-title text-[1.35rem] leading-none text-[color:var(--accent-strong)]'
              : 'display-title flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[color:color-mix(in_oklab,var(--accent-strong)_22%,transparent)] text-xl leading-none text-[color:var(--accent-strong)]'
          }
        >
          {rank}
        </span>
        <p
          className={`min-w-0 font-bold leading-snug ${
            slotsLayout === 'grid'
              ? `line-clamp-3 text-[11px] ${value ? 'text-[color:var(--sea-ink)]' : 'text-[color:var(--sea-ink-soft)]'}`
              : `flex-1 text-sm ${value ? 'text-[color:var(--sea-ink)]' : 'text-[color:var(--sea-ink-soft)]'}`
          }`}
        >
          {value ?? emptyLineLabel}
        </p>
      </li>
    )
  })

  return (
    <div
      className={`rounded-2xl border border-[color:var(--glass-border)] bg-[color:color-mix(in_oklab,var(--surface-strong)_88%,transparent)] p-3 ${className}`}
    >
      <ol className={slotsLayout === 'grid' ? 'grid grid-cols-3 gap-2' : 'space-y-2'}>{cells}</ol>
    </div>
  )
}

function SearchInput({
  value,
  onChange,
  placeholder,
}: {
  value: string
  onChange: (next: string) => void
  placeholder: string
}) {
  return (
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="w-full rounded-xl border border-[color:var(--line)] bg-[color:var(--chip-bg)] px-3 py-2 text-sm font-semibold text-[color:var(--sea-ink)] outline-none focus:border-[color:var(--lagoon)]"
    />
  )
}

function FilterSelect({
  value,
  onChange,
  options,
}: {
  value: string
  onChange: (next: string) => void
  options: Array<{ value: string; label: string }>
}) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="rounded-xl border border-[color:var(--line)] bg-[color:var(--chip-bg)] px-2.5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[color:var(--sea-ink)]"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

function CountryPickCard({
  team,
  selected,
  pickOrder,
  disabled,
  onClick,
}: {
  team: Team
  selected: boolean
  pickOrder: number | null
  disabled: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`pressable relative flex min-h-[92px] flex-col items-center justify-center gap-1 rounded-xl border p-2 text-center transition ${
        selected
          ? 'border-[color:var(--accent-strong)] bg-[color:color-mix(in_oklab,var(--accent-strong)_14%,var(--chip-bg))] shadow-[0_0_0_1px_rgba(128,255,0,0.35)]'
          : disabled
            ? 'cursor-not-allowed border-[color:var(--line)] bg-[color:var(--chip-bg)] opacity-45'
            : 'border-[color:var(--line)] bg-[color:var(--chip-bg)] hover:border-[color:color-mix(in_oklab,var(--accent-strong)_45%,var(--line))]'
      }`}
    >
      {pickOrder != null ? (
        <span className="absolute right-1.5 top-1.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-[color:var(--accent-strong)] px-1 font-sans text-[11px] font-extrabold text-[color:var(--accent-strong-ink)]">
          {pickOrder}
        </span>
      ) : null}
      <span className="text-[1.85rem] leading-none" aria-hidden>
        {team.flag}
      </span>
      <span className="line-clamp-2 text-[10px] font-extrabold uppercase tracking-[0.04em] text-[color:var(--sea-ink)]">
        {team.name}
      </span>
      <span className="line-clamp-1 text-[9px] font-semibold text-[color:var(--sea-ink-soft)]">
        {team.region}
      </span>
    </button>
  )
}

function PlayerSelector({
  players,
  selectedIds,
  onToggle,
  query,
  onQueryChange,
  teamFilter,
  onTeamFilterChange,
  positionFilter,
  onPositionFilterChange,
  teamOptions,
  sort,
  onSortChange,
  statLabel,
}: {
  players: Player[]
  selectedIds: string[]
  onToggle: (id: string) => void
  query: string
  onQueryChange: (next: string) => void
  teamFilter: string
  onTeamFilterChange: (next: string) => void
  positionFilter: 'all' | Player['position']
  onPositionFilterChange: (next: 'all' | Player['position']) => void
  teamOptions: string[]
  sort: 'form' | 'alpha'
  onSortChange: (next: 'form' | 'alpha') => void
  statLabel: 'Goals' | 'Assists'
}) {
  return (
    <>
      <div className="mb-3">
        <SearchInput value={query} onChange={onQueryChange} placeholder="Search players..." />
      </div>
      <div className="mb-3 grid grid-cols-3 gap-2">
        <FilterSelect
          value={teamFilter}
          onChange={onTeamFilterChange}
          options={[
            { value: 'all', label: 'All Teams' },
            ...teamOptions.map((teamId) => ({
              value: teamId,
              label: getTeamById(teamId)?.name ?? teamId,
            })),
          ]}
        />
        <FilterSelect
          value={positionFilter}
          onChange={(value) => onPositionFilterChange(value as 'all' | Player['position'])}
          options={[
            { value: 'all', label: 'All Positions' },
            { value: 'Forward', label: 'Forward' },
            { value: 'Attacker', label: 'Attacker' },
            { value: 'Winger', label: 'Winger' },
            { value: 'Midfielder', label: 'Midfielder' },
          ]}
        />
        <FilterSelect
          value={sort}
          onChange={(value) => onSortChange(value as 'form' | 'alpha')}
          options={[
            { value: 'form', label: 'Sort: Form' },
            { value: 'alpha', label: 'Sort: A-Z' },
          ]}
        />
      </div>
      {selectedIds.length === 3 ? (
        <LockedHint text="Player picks locked. Deselect one to swap." />
      ) : null}
      <div className="list-stagger grid grid-cols-2 gap-2">
        {players.map((player) => {
          const selected = selectedIds.includes(player.id)
          const isLockedOut = selectedIds.length === 3 && !selected
          return (
            <button
              key={player.id}
              type="button"
              disabled={isLockedOut}
              onClick={() => onToggle(player.id)}
              className={`pressable rounded-xl border p-2.5 text-left transition ${
                selected
                  ? 'border-[color:var(--lagoon)] bg-[color:var(--surface-strong)]'
                  : isLockedOut
                    ? 'cursor-not-allowed border-[color:var(--line)] bg-[color:var(--chip-bg)] opacity-50'
                    : 'border-[color:var(--line)] bg-[color:var(--chip-bg)] hover:border-[color:var(--lagoon)]'
              }`}
            >
              <img
                src={player.avatarUrl}
                alt={player.name}
                className="mb-2 h-14 w-14 rounded-xl border border-[color:var(--line)] bg-white object-cover"
              />
              <p className="line-clamp-2 text-sm font-extrabold text-[color:var(--sea-ink)]">{player.name}</p>
              <p className="mt-0.5 text-[11px] font-semibold text-[color:var(--sea-ink-soft)]">
                {getTeamById(player.teamId)?.name}
              </p>
              <p className="text-[11px] text-[color:var(--kicker)]">
                {player.position} • {statLabel}: {player.stat}
              </p>
              {selected ? (
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[color:var(--kicker)]">
                  Picked
                </p>
              ) : null}
            </button>
          )
        })}
      </div>
      {players.length === 0 ? <p className="mt-2 text-sm text-[color:var(--sea-ink-soft)]">No players found.</p> : null}
    </>
  )
}

function LockedHint({ text }: { text: string }) {
  return (
    <p className="mb-3 rounded-xl border border-[color:var(--line)] bg-[color:var(--surface-strong)] px-2.5 py-2 text-xs font-semibold text-[color:var(--sea-ink-soft)]">
      {text}
    </p>
  )
}

function toggleThreePick(id: string, current: string[], setter: (next: string[]) => void) {
  if (current.includes(id)) {
    setter(current.filter((item) => item !== id))
    return
  }

  if (current.length >= 3) return

  setter([...current, id])
}
