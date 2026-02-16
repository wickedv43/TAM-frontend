import { createElement } from 'react'

import { createHeaderNavbarLayout } from '@/widgets/@layouts'

import { routes } from '@/shared/config/router'

import { createLazyModule } from '@/shared/lib/@molecules/lazy-module'

import { withSuspense } from '@/shared/ui/with-suspense'

import { BottomSection } from './ui/BottomSection'

const load = () => import('./ui')

const route = routes.marketplace

const { LazyComponent } = createLazyModule({
  route,
  load,
})

export const MarketplaceRoute = {
  route,
  view: withSuspense(LazyComponent),
  layout: createHeaderNavbarLayout({ bottomSection: createElement(BottomSection) }),
}
