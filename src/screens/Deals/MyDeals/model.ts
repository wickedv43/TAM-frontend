import { attach, createStore, sample } from 'effector'

import { dealsApi } from '@/shared/api/deals'
import type { DealWithChannelResponse } from '@/shared/api/types'

import { modelFactory } from '@/shared/lib/@molecules/factory'
import type { LazyModuleModelParams } from '@/shared/lib/@molecules/lazy-module'
import { createToastOnError } from '@/shared/lib/@organisms/toasts'

export const factory = modelFactory(({ route }: LazyModuleModelParams) => {
  const getDealsListFx = attach({ effect: dealsApi.getDealsListFx })
  createToastOnError(getDealsListFx)

  const $list = createStore<DealWithChannelResponse[]>([])

  sample({
    clock: route.opened,
    fn: () => ({
      page_options: {
        page: 1,
        take: 20,
        order: 'DESC',
      },
    }),
    target: getDealsListFx,
  })

  sample({
    clock: getDealsListFx.doneData,
    fn: (response) => response.data,
    target: $list,
  })

  return {
    $list,
  }
})
