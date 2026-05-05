import { Link, useRouterState } from '@tanstack/react-router'
import { Crown, Home, Trophy, UserCircle2 } from 'lucide-react'
import { cn } from '#/lib/utils'

const navItems = [
  {
    to: '/home',
    label: 'Home',
    icon: Home,
    /** pathname (normalized) is “under” this tab */
    isActivePath: (path: string) => path === '/' || path === '/home' || path.startsWith('/home/'),
  },
  {
    to: '/predict',
    label: 'Predict',
    icon: Trophy,
    isActivePath: (path: string) =>
      path === '/predict' || path.startsWith('/predict/') || path.startsWith('/match'),
  },
  {
    to: '/leaderboard',
    label: 'Leaders',
    icon: Crown,
    isActivePath: (path: string) =>
      path === '/leaderboard' ||
      path.startsWith('/leaderboard/') ||
      path.startsWith('/winners'),
  },
  {
    to: '/profile',
    label: 'Profile',
    icon: UserCircle2,
    isActivePath: (path: string) => path === '/profile' || path.startsWith('/profile/'),
  },
] as const

function normalizePathname(pathname: string) {
  if (!pathname) return '/'
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

function getActiveNavTo(pathname: string) {
  const path = normalizePathname(pathname)
  for (const item of navItems) {
    if (item.isActivePath(path)) return item.to
  }
  return null
}

type AppBottomNavProps = {
  /** When true, nav is not position:fixed — use inside a parent fixed stack */
  embedded?: boolean
  className?: string
}

export function AppBottomNav({ embedded = false, className }: AppBottomNavProps) {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const activeTo = getActiveNavTo(pathname)

  return (
    <nav
      className={cn(
        embedded
          ? 'relative w-full rounded-none border-0 border-t border-[color:var(--glass-border)] bg-transparent px-2 pt-1.5 shadow-none backdrop-blur-0'
          : 'fixed bottom-0 left-0 right-0 z-40',
        !embedded && 'mx-auto w-full max-w-[var(--app-frame-max)]',
        !embedded &&
          'rounded-t-[1.35rem] border-x border-t border-[color:var(--glass-border)] bg-[color:var(--surface-strong)]/95 pt-2 shadow-[0_-16px_48px_rgba(0,0,0,0.5)] backdrop-blur-xl',
        className,
      )}
      style={
        embedded
          ? undefined
          : { paddingBottom: 'var(--safe-bottom)' }
      }
    >
      <ul className="grid grid-cols-4 gap-1.5">
        {navItems.map((item) => {
          const isActive = activeTo === item.to
          const Icon = item.icon

          return (
            <li key={item.to}>
              <Link
                to={item.to}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'pressable flex min-h-[52px] flex-col items-center justify-center rounded-xl px-2 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.08em] transition-all',
                  isActive
                    ? 'bg-[color:var(--tab-active)] !text-[color:var(--accent-strong-ink)] shadow-[0_8px_24px_rgba(128,255,0,0.22)] [&_svg]:text-[color:var(--accent-strong-ink)]'
                    : 'text-[color:var(--sea-ink-soft)] hover:bg-[color:var(--link-bg-hover)] [&_svg]:text-[color:var(--sea-ink-soft)]',
                )}
              >
                <Icon className="mb-0.5 h-4.5 w-4.5" strokeWidth={isActive ? 2.5 : 2} />
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
