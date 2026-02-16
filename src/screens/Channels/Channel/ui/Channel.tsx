import { useUnit } from 'effector-react'

import { modelView } from '@/shared/lib/@molecules/factory'

import { CHANNEL_STATES, factory } from '../model'
import { ChannelFull } from './ChannelFull'
import { StartDeal } from './NewDeal'

export const Channel = modelView(factory, ({ model }) => {
  const { state } = useUnit({
    state: model.$state,
  })

  switch (state) {
    case CHANNEL_STATES.NEW_DEAL:
      return <StartDeal />
    default:
      return <ChannelFull model={model} />
  }
})
