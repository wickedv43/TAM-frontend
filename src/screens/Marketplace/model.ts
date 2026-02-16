import { attach, createStore, sample } from 'effector'

import { channelsApi } from '@/shared/api/channels'
import type { ChannelResponseWithoutStats } from '@/shared/api/types'

import { modelFactory } from '@/shared/lib/@molecules/factory'
import type { LazyModuleModelParams } from '@/shared/lib/@molecules/lazy-module'

export const factory = modelFactory(({ route }: LazyModuleModelParams) => {
  const getChannelsListFx = attach({ effect: channelsApi.getChannelsListFx })

  const $channels = createStore<ChannelResponseWithoutStats[]>([])

  sample({
    clock: route.opened,
    fn: () => ({
      my_channels: false,
      page_options: {
        page: 1,
        take: 20,
        order: 'DESC',
      },
    }),
    target: getChannelsListFx,
  })

  sample({
    clock: getChannelsListFx.doneData,
    fn: (response) => response.data,
    target: $channels,
  })

  sample({
    clock: route.opened,
    fn: () => console.log('Marketplace route opened'),
  })

  return {
    $channels,
  }
})
