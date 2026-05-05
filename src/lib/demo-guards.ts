import { redirect } from '@tanstack/react-router'
import { getSession } from './demo-store'

export function requireDemoAccess() {
  if (typeof window === 'undefined') return

  const session = getSession()
  if (!session.isAuthenticated) {
    throw redirect({ to: '/auth/phone' })
  }

  if (!session.onboardingComplete) {
    throw redirect({ to: '/onboarding' })
  }
}
