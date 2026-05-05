import { Bell } from 'lucide-react'
import { AppBottomNav } from '#/components/app-bottom-nav'
import { cn } from '#/lib/utils'

type MobileShellProps = {
  title: string
  subtitle?: string
  /** Optional app-bar line (e.g. Good evening) */
  appBarLine?: string
  /** Short name next to avatar */
  appBarName?: string
  /** Horizontal filter chips (e.g. Hub, Predict, News) */
  filterChips?: Array<{ id: string; label: string; active?: boolean }>
  children: React.ReactNode
}

function shellGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export function MobileShell({
  title,
  subtitle,
  appBarLine = shellGreeting(),
  appBarName = 'Fan',
  filterChips,
  children,
}: MobileShellProps) {
  return (
    <main className="app-chrome-root tab-animate">
      <div className="app-chrome-scroll app-chrome-scroll--with-tabs app-viewport">
        <header className="app-sticky-top hero-surface island-shell rise-in relative mb-3 overflow-hidden rounded-[1.4rem] p-3.5">
          <img
            src="/toronto-pulse.svg"
            alt=""
            className="pointer-events-none absolute -right-8 -top-14 h-40 w-40 opacity-55"
          />
          <div className="app-top-bar relative z-10">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="app-avatar shrink-0" aria-hidden />
              <div className="min-w-0">
                <p className="truncate text-[11px] font-bold uppercase tracking-[0.12em] text-[color:var(--sea-ink-soft)]">
                  {appBarLine}
                </p>
                <p className="truncate text-sm font-extrabold text-[color:var(--ink-display)]">
                  {appBarName}
                </p>
              </div>
            </div>
            <button
              type="button"
              className="pressable flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[color:var(--glass-border)] bg-[color:var(--chip-bg)] text-[color:var(--sea-ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              aria-label="Alerts"
            >
              <Bell className="h-[18px] w-[18px]" strokeWidth={2.25} />
            </button>
          </div>
          <div className="relative z-10 flex items-center justify-between gap-2">
            <p className="island-kicker">Daily Strike · Toronto 26</p>
            <span className="hud-chip !border-[color:var(--accent-strong)]/35 !bg-[color:color-mix(in_oklab,var(--accent-strong)_18%,transparent)] !text-[color:var(--accent-strong)]">
              Live hub
            </span>
          </div>
          <h1 className="display-hero relative z-10 mt-1 max-w-[18ch]">{title}</h1>
          {subtitle ? (
            <p className="relative z-10 mt-1 max-w-[32ch] text-[13px] font-semibold leading-snug text-[color:var(--sea-ink-soft)]">
              {subtitle}
            </p>
          ) : null}
          {filterChips && filterChips.length > 0 ? (
            <div className="chip-rail relative z-10 mt-3 gap-2">
              {filterChips.map((chip) => (
                <span
                  key={chip.id}
                  className={cn('chip-rail-pill', chip.active && 'is-active')}
                >
                  {chip.label}
                </span>
              ))}
            </div>
          ) : null}
        </header>

        <section className="space-y-3 [animation-delay:120ms] rise-in">{children}</section>
      </div>

      <AppBottomNav />
    </main>
  )
}

export function SurfaceCard({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <article
      className={cn(
        'feature-card rise-in rounded-2xl border border-[color:var(--line)] p-3.5 backdrop-blur',
        className,
      )}
    >
      {children}
    </article>
  )
}
