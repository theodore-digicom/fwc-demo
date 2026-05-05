import { createFileRoute, redirect } from '@tanstack/react-router'
import { getSession } from '#/lib/demo-store'

export const Route = createFileRoute('/')({
  beforeLoad: () => {
    if (typeof window === 'undefined') return

    const session = getSession()

    if (!session.isAuthenticated) {
      throw redirect({ to: '/auth/phone' })
    }

    if (!session.onboardingComplete) {
      throw redirect({ to: '/onboarding' })
    }

    throw redirect({ to: '/home' })
  },
  component: () => null,
})
