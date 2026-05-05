import { useId } from 'react'
import { cn } from '#/lib/utils'
import { formatNationalForDisplay, sanitizeEthiopiaNational } from '#/lib/phone-utils'

type PhoneInputProps = {
  value: string
  onChange: (nationalDigits: string) => void
  onEnter?: () => void
  error?: boolean
  disabled?: boolean
  className?: string
}

/**
 * Ethiopia (+251) mobile: 9 digits, national format shown as 9X XXX XXXX.
 */
export function PhoneInput({
  value,
  onChange,
  onEnter,
  error,
  disabled,
  className,
}: PhoneInputProps) {
  const id = useId()
  const display = formatNationalForDisplay(value)

  return (
    <div className={cn('w-full', className)}>
      <label htmlFor={id} className="sr-only">
        Mobile number
      </label>
      <div
        className={cn(
          'flex min-h-[52px] w-full items-stretch overflow-hidden rounded-xl border bg-[color:var(--bg-base)] transition',
          error
            ? 'border-red-500/60 ring-1 ring-red-500/30'
            : 'border-[color:var(--glass-border)] focus-within:border-[color:var(--accent-strong)] focus-within:ring-2 focus-within:ring-[color:var(--accent-strong)]/35',
          disabled && 'pointer-events-none opacity-55',
        )}
      >
        <span
          className="flex shrink-0 items-center border-r border-[color:var(--glass-border)] bg-[color:var(--chip-bg)] px-3 text-sm font-bold tabular-nums text-[color:var(--sea-ink-soft)]"
          aria-hidden
        >
          +251
        </span>
        <input
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          autoCorrect="off"
          spellCheck={false}
          name="phone"
          enterKeyHint="next"
          disabled={disabled}
          placeholder="9XX XXX XXXX"
          className="min-h-[52px] min-w-0 flex-1 bg-transparent px-3 py-3 text-lg font-semibold tabular-nums tracking-wide text-[color:var(--sea-ink)] outline-none placeholder:text-[color:var(--sea-ink-soft)]/55 placeholder:font-normal"
          value={display}
          onChange={(e) => {
            const next = sanitizeEthiopiaNational(e.target.value)
            onChange(next)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onEnter?.()
          }}
        />
      </div>
      <p className="mt-1.5 text-[11px] font-medium text-[color:var(--sea-ink-soft)]">
        Enter your 9-digit mobile number (no leading 0).
      </p>
    </div>
  )
}
