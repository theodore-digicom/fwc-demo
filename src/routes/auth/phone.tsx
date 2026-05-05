import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { PhoneInput } from '#/components/phone-input'
import { DemoButton } from '#/components/demo-ui'
import { SurfaceCard } from '#/components/mobile-shell'
import { isValidEthiopiaMobile, toE164Ethiopia } from '#/lib/phone-utils'
import { getSession, startPhoneLogin } from '#/lib/demo-store'

export const Route = createFileRoute('/auth/phone')({
  beforeLoad: () => {
    if (typeof window === 'undefined') return

    const session = getSession()
    if (session.isAuthenticated && session.onboardingComplete) {
      throw redirect({ to: '/home' })
    }
  },
  component: PhoneLoginPage,
})

function PhoneLoginPage() {
  const navigate = useNavigate()
  const [national, setNational] = useState('')
  const [error, setError] = useState('')

  function submit() {
    if (!isValidEthiopiaMobile(national)) {
      setError('Enter a valid 9-digit mobile number starting with 9 (e.g. 9XX XXX XXXX).')
      return
    }
    const e164 = toE164Ethiopia(national)
    if (!e164) {
      setError('Could not read this number. Check and try again.')
      return
    }
    setError('')
    startPhoneLogin(e164)
    navigate({ to: '/auth/otp' })
  }

  return (
    <main className="app-chrome-root">
      <div className="app-chrome-scroll app-viewport flex flex-col pb-10">
        <header className="app-auth-sticky-top">
          <p className="island-kicker">Daily Strike</p>
          <p className="mt-0.5 text-sm font-extrabold text-[color:var(--sea-ink)]">World Cup 26 · Sign in</p>
        </header>
        <div className="flex flex-1 flex-col justify-center">
          <SurfaceCard className="hero-surface rounded-3xl p-5">
            <h1 className="display-title text-[1.65rem] font-bold text-[color:var(--sea-ink)]">
              Sign in with phone
            </h1>
            <p className="mt-1.5 text-sm text-[color:var(--sea-ink-soft)]">
              We’ll text you a 6-digit code. Demo mode uses a fixed code on the next screen.
            </p>

            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[color:var(--sea-ink-soft)]">
                Mobile number
              </p>
              <PhoneInput
                value={national}
                onChange={(v) => {
                  setNational(v)
                  setError('')
                }}
                onEnter={submit}
                error={Boolean(error)}
              />
            </div>

            {error ? (
              <p className="mt-3 rounded-lg border border-red-500/30 bg-red-950/40 px-3 py-2 text-sm text-red-300">
                {error}
              </p>
            ) : null}

            <DemoButton type="button" onClick={submit} className="mt-5 w-full">
              Continue
            </DemoButton>
          </SurfaceCard>
        </div>
      </div>
    </main>
  )
}
