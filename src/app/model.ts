import { attach, createEffect, sample } from 'effector'
import { createBrowserHistory } from 'history'
import { combineEvents, condition, once, or } from 'patronum'

import { $$CustomerModel } from '@/entities/@atoms/customer'

import { appStarted } from '@/shared/config/init'
import { router, routes } from '@/shared/config/router'

import { authFx } from '@/shared/api/fetch'

import { updateViewportHeightFx } from '@/shared/lib/@molecules/dom-api'
import { mainTicker } from '@/shared/lib/@molecules/ticker'
import { Telegram } from '@/shared/lib/@organisms/telegram'

const createHistoryFx = createEffect(() => createBrowserHistory())

const authUserFx = attach({ effect: authFx })

const appStartedAndUserLoaded = combineEvents({
  events: [appStarted],
  // events: [appStarted, authUserFx.done, $$CustomerModel.loaded],
})

sample({
  clock: appStarted,
  target: [
    //
    Telegram.setup,
    authUserFx,
    mainTicker.start,
  ],
})

sample({
  clock: authUserFx.done,
  target: $$CustomerModel.load,
})

sample({
  clock: once(appStartedAndUserLoaded),
  target: [
    // protecting routes. On someRoute.opened there always be auth token
    createHistoryFx,
    updateViewportHeightFx,
  ],
})

sample({
  clock: createHistoryFx.doneData,
  target: router.setHistory,
})

// routing

condition({
  source: or(routes.marketplace.$isOpened, routes.deals.my.$isOpened),
  if: Boolean,
  then: Telegram.hideBackButtonFx,
  else: Telegram.showBackButtonFx,
})

sample({
  clock: router.routeNotFound,
  target: routes.marketplace.open,
})
