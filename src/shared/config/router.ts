import { createHistoryRouter, createRoute, type UnmappedRouteObject } from 'atomic-router'

export const routes = {
  marketplace: createRoute(),
  welcome: createRoute(),
  channels: {
    new: createRoute(),
    my: createRoute(),
    full: createRoute<{ id: string }>(),
  },
  deals: {
    my: createRoute(),
    page: createRoute<{ id: string }>(),
  },
  wallet: {
    info: createRoute(),
    deposit: createRoute(),
    withdraw: createRoute(),
  },
  test: createRoute(),
}

export const mappedRoutes: UnmappedRouteObject<any>[] = [
  {
    route: routes.marketplace,
    path: '/',
  },
  {
    route: routes.welcome,
    path: '/welcome',
  },
  // DEALS
  {
    route: [routes.deals.my],
    path: '/deals/my',
  },
  {
    route: [routes.deals.page],
    path: '/deal/:id',
  },
  // CHANNELS
  {
    route: [routes.channels.my],
    path: '/channels/my',
  },
  {
    route: [routes.channels.new],
    path: '/channels/new',
  },
  {
    route: [routes.channels.full],
    path: '/channel/:id',
  },
  // WALLET
  {
    route: [routes.wallet.info],
    path: '/wallet',
  },
  {
    route: [routes.wallet.deposit],
    path: '/wallet/deposit',
  },
  {
    route: [routes.wallet.withdraw],
    path: '/wallet/withdraw',
  },
  // -
  {
    route: routes.test,
    path: '/test',
  },
]

export const router = createHistoryRouter({
  routes: mappedRoutes,
})
