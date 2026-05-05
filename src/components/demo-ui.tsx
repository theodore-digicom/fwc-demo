import { cn } from '#/lib/utils'

export function Kicker({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return <p className={cn('island-kicker', className)}>{children}</p>
}

export function DemoButton({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        'pressable min-h-[46px] rounded-xl border border-[color:color-mix(in_oklab,var(--accent-strong)_70%,#000_30%)] bg-[color:var(--accent-strong)] px-4 py-2.5 text-sm font-extrabold uppercase tracking-[0.07em] text-[color:var(--accent-strong-ink)] shadow-[0_12px_32px_rgba(128,255,0,0.25)] transition hover:-translate-y-0.5 hover:brightness-110 active:brightness-90 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function StatPill({
  label,
  value,
  className,
}: {
  label: string
  value: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-xl border border-[color:var(--glass-border)] bg-[color:var(--chip-bg)] px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
        className,
      )}
    >
      <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[color:var(--sea-ink-soft)]">
        {label}
      </p>
      <p className="text-[1.12rem] font-black leading-tight text-[color:var(--sea-ink)]">{value}</p>
    </div>
  )
}
