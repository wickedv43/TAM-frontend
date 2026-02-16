import { HeaderNavbarLayout } from '@/widgets/@layouts'

import { routes } from '@/shared/config/router'

import { createLazyModule } from '@/shared/lib/@molecules/lazy-module'

import { withSuspense } from '@/shared/ui/with-suspense'

const load = () => import('./ui')

const route = routes.deals.my

const { LazyComponent } = createLazyModule({
  route,
  load,
})

export const MyDealsRoute = {
  route,
  view: withSuspense(LazyComponent),
  layout: HeaderNavbarLayout,
}
