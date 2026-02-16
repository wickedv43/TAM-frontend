/* eslint-disable react-refresh/only-export-components */
import { Suspense } from 'react'

import { PageLoadingScreen } from '@/shared/ui/PageLoadingScreen'

const WithSuspense = ({ children }: { children: React.ReactNode }) => {
  return <Suspense fallback={<PageLoadingScreen />}>{children}</Suspense>
}

export const withSuspense = (Component: React.FC) => {
  return () => (
    <WithSuspense>
      <Component />
    </WithSuspense>
  )
}
