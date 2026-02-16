import { routes } from '@/shared/config/router'

import { createLazyModule } from '@/shared/lib/@molecules/lazy-module'

import { withSuspense } from '@/shared/ui/with-suspense'

const load = () => import('./ui')

const route = routes.channels.new

const { LazyComponent } = createLazyModule({
  route,
  load,
})

export const NewChannelRoute = {
  route,
  view: withSuspense(LazyComponent),
}
