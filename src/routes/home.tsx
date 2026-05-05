import { Link, createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useState } from 'react'
import { DemoButton, Kicker, StatPill } from '#/components/demo-ui'
import { MobileShell, SurfaceCard } from '#/components/mobile-shell'
import { addTriviaWin, attemptDailyTrivia, getSession } from '#/lib/demo-store'
import { requireDemoAccess } from '#/lib/demo-guards'
import { dailyTrivia, getTeamById, matches, newsFeed } from '#/lib/mock-data'

export const Route = createFileRoute('/home')({
  beforeLoad: requireDemoAccess,
  component: HomePage,
})

function timeGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function HomePage() {
  const [session, setSession] = useState(() => getSession())
  const [nowMs, setNowMs] = useState(() => Date.now())
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [hasSubmittedAttempt, setHasSubmittedAttempt] = useState(false)
  const [claimFeedback, setClaimFeedback] = useState<string | null>(null)

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const feedQuery = useQuery({
    queryKey: ['home-feed'],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 250))
      return { matches, newsFeed }
    },
  })

  const cycleEndMs = useMemo(() => {
    const nextAvailableAt = session.dailyChallenge.nextAvailableAt
    if (!nextAvailableAt) return 0
    return new Date(nextAvailableAt).getTime()
  }, [session.dailyChallenge.nextAvailableAt])

  const msLeft = Math.max(0, cycleEndMs - nowMs)
  const isLocked = msLeft > 0
  const currentCycleStartMs = useMemo(() => {
    if (!session.dailyChallenge.nextAvailableAt) return 0
    const nextUnlockMs = new Date(session.dailyChallenge.nextAvailableAt).getTime()
    return isLocked ? nextUnlockMs - 24 * 60 * 60 * 1000 : nextUnlockMs
  }, [isLocked, session.dailyChallenge.nextAvailableAt])
  const lastAttemptMs = session.dailyChallenge.lastAttemptAt
    ? new Date(session.dailyChallenge.lastAttemptAt).getTime()
    : 0
  const hasAttemptThisCycle = !isLocked && lastAttemptMs >= currentCycleStartMs && lastAttemptMs > 0
  const canAttempt = !isLocked && !hasAttemptThisCycle
  const canClaim = !isLocked && hasAttemptThisCycle

  const countdownLabel = useMemo(() => {
    if (!isLocked) return 'Ready now'
    const totalSeconds = Math.floor(msLeft / 1000)
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`
  }, [isLocked, msLeft])

  const streakTarget = session.streak >= 7 ? 7 : Math.max(3, session.streak + 1)
  const streakProgress = Math.min(100, Math.round((session.streak / streakTarget) * 100))
  const statusChip = isLocked ? 'In progress' : canClaim ? 'Ready to claim' : 'Live now'
  const challengeHint = isLocked
    ? 'You already claimed today. Keep the chain warm for tomorrow.'
    : canClaim
      ? 'Attempt submitted. Claim your reward to extend the streak.'
      : 'Answer once per cycle, then lock in your reward.'

  function handleAttempt() {
    if (!selectedOption) return
    const result = attemptDailyTrivia()
    const next = getSession()
    setSession(next)
    if (result.ok) {
      setHasSubmittedAttempt(true)
      setClaimFeedback('Attempt saved. Nice read - now claim your reward.')
    } else {
      setClaimFeedback('This cycle is locked. Come back when the timer resets.')
    }
  }

  function handleClaim() {
    const result = addTriviaWin(5)
    const next = getSession()
    setSession(next)
    setHasSubmittedAttempt(false)
    setSelectedOption(null)
    setClaimFeedback(
      result.ok
        ? `+${result.points} points secured. Streak is now ${next.streak} days.`
        : result.reason === 'attempt-required'
          ? 'Submit your answer attempt first to unlock claim.'
          : 'Already claimed this cycle. Come back when the timer resets.',
    )
  }

  const matchList = feedQuery.data?.matches ?? matches
  const featured =
    matchList.find((m) => m.status === 'live') ??
    matchList.find((m) => m.status === 'upcoming') ??
    matchList[0]

  const homeName = session.phone ? `Fan · ${session.phone.slice(-4)}` : 'Fan'

  return (
    <MobileShell
      title="Feel the cup"
      subtitle="Fixtures, momentum, and rewards in one flow."
      appBarLine={timeGreeting()}
      appBarName={homeName}
      filterChips={[
        { id: 'hub', label: 'Hub', active: true },
        { id: 'fixtures', label: 'Fixtures' },
        { id: 'news', label: 'News' },
        { id: 'rewards', label: 'Rewards' },
      ]}
    >
      {featured ? (
        <Link
          to="/match/$matchId"
          params={{ matchId: featured.id }}
          className="featured-match pressable block text-left no-underline"
        >
          <div className="featured-match-inner">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {featured.status === 'live' ? (
                  <>
                    <span className="live-dot" aria-hidden />
                    <span className="meta-label text-[color:var(--sport-red-soft)]">Live</span>
                  </>
                ) : (
                  <span className="meta-label">Featured fixture</span>
                )}
              </div>
              <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white/90">
                {featured.status === 'live'
                  ? 'In play'
                  : new Date(featured.kickoff).toLocaleString([], {
                      weekday: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-1 flex-col items-center gap-1 text-center">
                <span className="team-flag">{getTeamById(featured.homeTeamId)?.flag}</span>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-white/85">
                  {getTeamById(featured.homeTeamId)?.name}
                </p>
                <p className="meta-label">Home</p>
              </div>
              <div className="score-block px-1">
                {featured.status === 'completed' && featured.score
                  ? `${featured.score.home} : ${featured.score.away}`
                  : 'VS'}
              </div>
              <div className="flex flex-1 flex-col items-center gap-1 text-center">
                <span className="team-flag">{getTeamById(featured.awayTeamId)?.flag}</span>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-white/85">
                  {getTeamById(featured.awayTeamId)?.name}
                </p>
                <p className="meta-label">Away</p>
              </div>
            </div>
            <p className="mt-3 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">
              Tap to open · make your call
            </p>
          </div>
        </Link>
      ) : null}

      <SurfaceCard>
        <Kicker>Your momentum</Kicker>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          <StatPill label="Points" value={`${session.points}`} />
          <StatPill label="Streak" value={`${session.streak}d`} />
        </div>
      </SurfaceCard>

      <SurfaceCard>
        <div className="mb-2 flex items-center justify-between gap-2">
          <h2 className="section-title text-[1.15rem]">Daily sprint</h2>
          <span className="hud-chip">{statusChip}</span>
        </div>
        <p className="text-sm font-semibold text-[color:var(--sea-ink)]">{dailyTrivia.question}</p>
        <p className="mt-2 text-xs text-[color:var(--sea-ink-soft)]">{challengeHint}</p>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <StatPill label="Cycle timer" value={countdownLabel} className="col-span-2" />
          <StatPill label="Reward" value="+5 pts" />
        </div>

        <div className="mt-3 hud-row">
          {dailyTrivia.options.map((option) => {
            const isSelected = selectedOption === option
            return (
              <button
                key={option}
                type="button"
                className={`hud-list-item pressable w-full text-left ${
                  isSelected ? 'border-[color:var(--lagoon)] bg-[color:var(--link-bg-hover)]' : ''
                }`}
                onClick={() => setSelectedOption(option)}
                disabled={!canAttempt}
              >
                <p className="text-xs font-bold text-[color:var(--sea-ink)]">{option}</p>
              </button>
            )
          })}
        </div>

        <div className="mt-2 rounded-xl border border-[color:var(--line)] bg-[color:var(--chip-bg)] p-2.5">
          <div className="mb-1.5 flex items-center justify-between">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[color:var(--sea-ink-soft)]">
              Streak momentum
            </p>
            <p className="text-[11px] font-bold text-[color:var(--sea-ink-soft)]">
              {session.streak}/{streakTarget} days
            </p>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[color:var(--line)]/60">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,#4fb8b2_0%,#b7f951_100%)] transition-[width] duration-700 ease-out"
              style={{ width: `${streakProgress}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-[color:var(--sea-ink-soft)]">
            {canClaim
              ? 'Claim now to extend your streak and keep your premium reward lane active.'
              : `Next run unlocks at ${new Date(cycleEndMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`}
          </p>
        </div>

        <DemoButton
          type="button"
          onClick={handleAttempt}
          className="mt-3 w-full"
          disabled={!canAttempt || !selectedOption}
          aria-disabled={!canAttempt || !selectedOption}
        >
          {canAttempt
            ? selectedOption
              ? 'Submit attempt'
              : 'Select an answer to attempt'
            : hasSubmittedAttempt || hasAttemptThisCycle
              ? 'Attempt submitted'
              : `Locked · ${countdownLabel}`}
        </DemoButton>

        <DemoButton
          type="button"
          onClick={handleClaim}
          className="mt-2 w-full"
          disabled={!canClaim}
          aria-disabled={!canClaim}
        >
          {canClaim ? 'Claim today reward (+5 pts)' : isLocked ? `Claimed for today · ${countdownLabel}` : 'Submit attempt first'}
        </DemoButton>
        {claimFeedback ? (
          <p className="mt-2 text-xs font-semibold text-[color:var(--palm)] animate-in fade-in duration-300">
            {claimFeedback}
          </p>
        ) : null}
      </SurfaceCard>

      <SurfaceCard>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="section-title text-[1.15rem]">Up next</h2>
          <Link to="/predict" className="hud-chip no-underline">
            All fixtures
          </Link>
        </div>
        {feedQuery.isLoading ? (
          <p className="text-sm text-[color:var(--sea-ink-soft)]">Loading match feed...</p>
        ) : (
          <div className="list-stagger hud-row">
            {feedQuery.data?.matches.slice(0, 3).map((match) => (
              <Link
                key={match.id}
                to="/match/$matchId"
                params={{ matchId: match.id }}
                className="hud-list-item pressable block"
              >
                <p className="text-sm font-extrabold uppercase tracking-[0.03em] text-[color:var(--sea-ink)]">
                  {getTeamById(match.homeTeamId)?.name} vs {getTeamById(match.awayTeamId)?.name}
                </p>
                <p className="text-xs text-[color:var(--sea-ink-soft)]">
                  {new Date(match.kickoff).toLocaleString()} • {match.status}
                </p>
              </Link>
            ))}
          </div>
        )}
      </SurfaceCard>

      <div>
        <h2 className="section-title mb-2 px-0.5">Pulse</h2>
        {feedQuery.isLoading ? (
          <p className="px-0.5 text-sm text-[color:var(--sea-ink-soft)]">Loading news...</p>
        ) : (
          <div className="news-carousel list-stagger">
            {feedQuery.data?.newsFeed.map((item) => (
              <article key={item.id} className="news-card">
                <p className="text-sm font-extrabold leading-snug text-[color:var(--ink-display)]">
                  {item.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[color:var(--sea-ink-soft)]">
                  {item.summary}
                </p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-[color:var(--sea-ink-soft)]/75">
                  {item.timestamp}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </MobileShell>
  )
}
