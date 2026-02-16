import { sample } from 'effector'

import { router } from '@/shared/config/router'

import { modelFactory } from '@/shared/lib/@molecules/factory'
import type { LazyModuleModelParams } from '@/shared/lib/@molecules/lazy-module'
import { Telegram } from '@/shared/lib/@organisms/telegram'

export const factory = modelFactory(({ route }: LazyModuleModelParams) => {
  sample({
    clock: Telegram.mainButtonClicked,
    filter: route.$isOpened,
    target: router.back,
  })

  sample({
    clock: route.opened,
    fn: () => console.log('Wallet Info route opened'),
  })

  return {}
})
