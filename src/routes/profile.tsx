import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { DemoButton, Kicker, StatPill } from '#/components/demo-ui'
import { MobileShell, SurfaceCard } from '#/components/mobile-shell'
import { requireDemoAccess } from '#/lib/demo-guards'
import { getSession, signOut } from '#/lib/demo-store'

export const Route = createFileRoute('/profile')({
  beforeLoad: requireDemoAccess,
  component: ProfilePage,
})

function ProfilePage() {
  const navigate = useNavigate()
  const session = getSession()
  const competitionStats = [
    { label: 'Best weekly rank', value: '#8' },
    { label: 'Daily wins', value: '4' },
    { label: 'Top 10 finishes', value: '17' },
    { label: 'Reward value', value: '3,950 ETB' },
  ]

  return (
    <MobileShell title="Profile" subtitle="Manage your identity and competitive record">
      <SurfaceCard>
        <Kicker>Account</Kicker>
        <h2 className="mt-2 text-[1.1rem] font-black uppercase tracking-[0.03em] text-[color:var(--sea-ink)]">
          {session.phone}
        </h2>
        <p className="mt-1 text-sm text-[color:var(--sea-ink-soft)]">Toronto campaign pilot profile</p>
      </SurfaceCard>
      <SurfaceCard className="grid grid-cols-2 gap-2.5">
        <StatPill label="Points" value={`${session.points}`} />
        <StatPill label="Streak" value={`${session.streak}d`} />
      </SurfaceCard>
      <SurfaceCard>
        <Kicker>Competition profile</Kicker>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          {competitionStats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-[color:var(--line)] bg-white/85 p-2.5">
              <p className="text-[10px] font-black uppercase tracking-[0.08em] text-[color:var(--sea-ink-soft)]">
                {stat.label}
              </p>
              <p className="mt-1 text-sm font-black uppercase text-[color:var(--sea-ink)]">{stat.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs font-semibold text-[color:var(--sea-ink-soft)]">
          Competitive trust score uses verified picks, consistency, and fair-play checks.
        </p>
      </SurfaceCard>
      <SurfaceCard>
        <p className="text-sm font-semibold text-[color:var(--sea-ink-soft)]">
          Sign out resets this local demo session and returns to phone login.
        </p>
        <DemoButton
          className="mt-4 w-full"
          onClick={() => {
            signOut()
            navigate({ to: '/auth/phone' })
          }}
        >
          Sign out
        </DemoButton>
      </SurfaceCard>
    </MobileShell>
  )
}
