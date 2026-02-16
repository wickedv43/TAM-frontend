import { createRoutesView } from 'atomic-router-react'

import { ChannelsRoute } from './Channels'
import { DealsRoutes } from './Deals'
import { MarketplaceRoute } from './Marketplace'
import { WalletRoutes } from './Wallet'

export const Pages = createRoutesView({
  routes: [
    //
    MarketplaceRoute,

    ...ChannelsRoute,

    ...DealsRoutes,

    ...WalletRoutes,
  ],
})
