import { attach, createEvent, createStore, sample } from 'effector'

import { router, routes } from '@/shared/config/router'

import { channelsApi } from '@/shared/api/channels'

import { modelFactory } from '@/shared/lib/@molecules/factory'
import type { LazyModuleModelParams } from '@/shared/lib/@molecules/lazy-module'
import { Telegram } from '@/shared/lib/@organisms/telegram'
import { createToastOnError } from '@/shared/lib/@organisms/toasts'

export const factory = modelFactory(({ route }: LazyModuleModelParams) => {
  sample({
    clock: Telegram.mainButtonClicked,
    filter: route.$isOpened,
    target: router.back,
  })

  const addChannelClicked = createEvent()
  const setNewChannelUsername = createEvent<string>()

  const addChannelFx = attach({ effect: channelsApi.addChannelFx })
  createToastOnError(addChannelFx)

  const $isAddChannelLoading = addChannelFx.pending

  const $newChannelUsername = createStore<string>('')

  sample({
    clock: route.opened,
    fn: () => console.log('NewChannel route opened'),
  })

  sample({
    clock: setNewChannelUsername,
    target: $newChannelUsername,
  })

  sample({
    clock: addChannelClicked,
    source: {
      channel_username: $newChannelUsername,
    },
    target: addChannelFx,
  })

  sample({
    clock: addChannelFx.doneData,
    fn: (channel) => ({ id: channel.id }),
    target: routes.channels.full.open,
  })

  return {
    setNewChannelUsername,
    addChannelClicked,

    //
    $isAddChannelLoading,
    $newChannelUsername,
  }
})
