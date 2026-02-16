import { useUnit } from 'effector-react'

import { DealStatus } from '@/shared/api/types'

import { modelView } from '@/shared/lib/@molecules/factory'

import { ChannelHeader } from '@/shared/ui/headings/ChannelHeader'

import { factory } from '../model'
import { DealDetails } from './DealDetails'
import { DealDraft } from './DealDraft'

export const Deal = modelView(factory, ({ model }) => {
  const { deal, channel } = useUnit({
    deal: model.$deal,
    channel: model.$channel,
  })

  return (
    <div className="relative mx-auto flex h-screen w-full flex-col bg-(--color-bg)">
      <ChannelHeader
        tg_name={channel?.tg_name || '...'}
        subscribers={channel?.subscribers || 0}
        tg_picture={channel?.tg_picture || '/ogre_mage_pfp_channel.png'}
      />

      {(() => {
        switch (deal?.status) {
          case DealStatus.DRAFT:
            return <DealDraft model={model} />
          default:
            return <DealDetails model={model} />
        }
      })()}
    </div>
  )
})
