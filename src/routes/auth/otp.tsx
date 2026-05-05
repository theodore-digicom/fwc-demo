import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { useCallback, useState } from 'react'
import { OtpInput } from '#/components/otp-input'
import { DemoButton } from '#/components/demo-ui'
import { SurfaceCard } from '#/components/mobile-shell'
import { getDemoOtp, getSession, verifyOtp } from '#/lib/demo-store'

export const Route = createFileRoute('/auth/otp')({
  beforeLoad: () => {
    if (typeof window === 'undefined') return

    const session = getSession()
    if (!session.phone) throw redirect({ to: '/auth/phone' })
    if (session.isAuthenticated && session.onboardingComplete) {
      throw redirect({ to: '/home' })
    }
  },
  component: OtpPage,
})

function OtpPage() {
  const navigate = useNavigate()
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const phone = getSession().phone

  const tryVerify = useCallback(
    (code: string) => {
      const trimmed = code.replace(/\D/g, '').slice(0, 6)
      if (trimmed.length !== 6) {
        setError('Enter all 6 digits.')
        return
      }
      if (verifyOtp(trimmed)) {
        setError('')
        navigate({ to: '/onboarding' })
        return
      }
      setError('Invalid code. Use the demo code shown below.')
    },
    [navigate],
  )

  return (
    <main className="app-chrome-root">
      <div className="app-chrome-scroll app-viewport flex flex-col pb-10">
        <header className="app-auth-sticky-top">
          <p className="island-kicker">OTP verification</p>
          <p className="mt-0.5 text-sm font-extrabold text-[color:var(--sea-ink)]">Enter your code</p>
        </header>
        <div className="flex flex-1 flex-col justify-center">
          <SurfaceCard className="hero-surface rounded-3xl p-5">
            <h1 className="display-title text-[1.65rem] font-bold text-[color:var(--sea-ink)]">
              Enter code
            </h1>
            <p className="mt-1.5 text-sm text-[color:var(--sea-ink-soft)]">
              Code sent to{' '}
              <span className="font-semibold tabular-nums text-[color:var(--sea-ink)]">{phone}</span>.
              Demo code:{' '}
              <span className="font-mono font-bold text-[color:var(--accent-strong)]">{getDemoOtp()}</span>
            </p>

            <div className="mt-6">
              <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wider text-[color:var(--sea-ink-soft)]">
                6-digit code
              </p>
              <OtpInput
                value={otp}
                onChange={(v) => {
                  setOtp(v.replace(/\D/g, '').slice(0, 6))
                  setError('')
                }}
                onComplete={(v) => tryVerify(v)}
                onEnter={(v) => tryVerify(v)}
                error={Boolean(error)}
              />
            </div>

            {error ? (
              <p className="mt-4 rounded-lg border border-red-500/30 bg-red-950/40 px-3 py-2 text-center text-sm text-red-300">
                {error}
              </p>
            ) : null}

            <DemoButton
              type="button"
              onClick={() => tryVerify(otp)}
              className="mt-5 w-full"
              disabled={otp.length !== 6}
              aria-disabled={otp.length !== 6}
            >
              Verify and continue
            </DemoButton>
          </SurfaceCard>
        </div>
      </div>
    </main>
  )
}
