import { useCallback, useRef, useState } from 'react'
import { cn } from '#/lib/utils'

const LENGTH = 6

type OtpInputProps = {
  value: string
  onChange: (otp: string) => void
  onComplete?: (otp: string) => void
  onEnter?: (otp: string) => void
  error?: boolean
  disabled?: boolean
  className?: string
}

/**
 * 6-digit OTP: one cell per digit, paste + iOS SMS autofill (fills first cell with full code).
 */
export function OtpInput({
  value,
  onChange,
  onComplete,
  onEnter,
  error,
  disabled,
  className,
}: OtpInputProps) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([])
  const [focusedIndex, setFocusedIndex] = useState(0)

  const applyFullCode = useCallback(
    (raw: string) => {
      const digits = raw.replace(/\D/g, '').slice(0, LENGTH)
      onChange(digits)
      if (digits.length === LENGTH) {
        onComplete?.(digits)
        inputsRef.current[LENGTH - 1]?.focus()
      } else if (digits.length > 0) {
        inputsRef.current[Math.min(digits.length, LENGTH - 1)]?.focus()
      }
    },
    [onChange, onComplete],
  )

  const setAt = useCallback(
    (index: number, digit: string) => {
      const d = digit.replace(/\D/g, '').slice(-1) || ''
      const chars = value.padEnd(LENGTH, ' ').split('').slice(0, LENGTH)
      if (index < 0 || index >= LENGTH) return
      chars[index] = d || ' '
      const next = chars.join('').replace(/\s/g, '')
      onChange(next)
      if (d && index < LENGTH - 1) {
        inputsRef.current[index + 1]?.focus()
      }
      if (next.length === LENGTH) {
        onComplete?.(next)
      }
    },
    [onChange, onComplete, value],
  )

  const slots = value.padEnd(LENGTH, ' ').slice(0, LENGTH).split('')

  return (
    <div className={cn('w-full', className)}>
      <div
        role="group"
        aria-label="One-time password, 6 digits"
        className="flex justify-center gap-2 sm:gap-2.5"
      >
        {slots.map((ch, index) => {
          const digit = ch.trim() ? ch : ''
          const isActive = focusedIndex === index

          return (
            <input
              key={`otp-slot-${index}`}
              ref={(el) => {
                inputsRef.current[index] = el
              }}
              type="text"
              inputMode="numeric"
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              maxLength={6}
              disabled={disabled}
              aria-invalid={error}
              aria-label={`Digit ${index + 1} of ${LENGTH}`}
              className={cn(
                'h-12 w-10 rounded-xl border bg-[color:var(--bg-base)] text-center text-xl font-bold tabular-nums text-[color:var(--sea-ink)] outline-none transition sm:h-14 sm:w-11 sm:text-2xl',
                error
                  ? 'border-red-500/55 ring-1 ring-red-500/25'
                  : isActive
                    ? 'border-[color:var(--accent-strong)] ring-2 ring-[color:var(--accent-strong)]/35'
                    : 'border-[color:var(--glass-border)]',
                disabled && 'opacity-50',
              )}
              value={digit}
              onFocus={(e) => {
                setFocusedIndex(index)
                e.target.select()
              }}
              onChange={(e) => {
                const v = e.target.value
                if (v.length > 1) {
                  applyFullCode(v)
                  return
                }
                setAt(index, v)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Backspace') {
                  e.preventDefault()
                  const chars = value.padEnd(LENGTH, ' ').split('').slice(0, LENGTH)
                  if (chars[index]?.trim()) {
                    chars[index] = ' '
                    onChange(chars.join('').replace(/\s/g, ''))
                  } else if (index > 0) {
                    chars[index - 1] = ' '
                    onChange(chars.join('').replace(/\s/g, ''))
                    inputsRef.current[index - 1]?.focus()
                  }
                  return
                }
                if (e.key === 'ArrowLeft' && index > 0) {
                  e.preventDefault()
                  inputsRef.current[index - 1]?.focus()
                }
                if (e.key === 'ArrowRight' && index < LENGTH - 1) {
                  e.preventDefault()
                  inputsRef.current[index + 1]?.focus()
                }
                if (e.key === 'Enter') {
                  e.preventDefault()
                  onEnter?.(value)
                }
              }}
              onPaste={(e) => {
                e.preventDefault()
                applyFullCode(e.clipboardData.getData('text'))
              }}
            />
          )
        })}
      </div>
    </div>
  )
}
