import { useUnit } from 'effector-react'

import SwitchVerticalIcon from '@/shared/assets/icons/switch_vertical.svg?react'
import { routes } from '@/shared/config/router'

import { modelView } from '@/shared/lib/@molecules/factory'

import { Filter } from '@/shared/ui/filter'
import { ScrollableCardsSection } from '@/shared/ui/wrappers/ScrollableCardsSection'

import { ChannelCard } from '../../../shared/ui/cards/ChannelCard'
import { factory } from '../model'

export const Channels = modelView(factory, ({ model }) => {
  const { channels } = useUnit({
    channels: model.$channels,
  })

  return (
    <div className="h-full w-full">
      <div className="flex w-full justify-start gap-x-2 py-3">
        <Filter
          name="Sort"
          icon={<SwitchVerticalIcon className="h-4 w-4" />}
        />
        <Filter />
      </div>
      {/* channels cards list */}
      <ScrollableCardsSection>
        {channels.map((channel) => (
          <ChannelCard
            subscribers={channel.subscribers}
            views={channel.median_post_views}
            tg_name={channel.tg_name}
            tags={channel.tags}
            main_language={channel.main_language}
            prices={channel.prices}
            onClick={() => routes.channels.full.open({ id: channel.id })}
            key={channel.id}
          />
        ))}
      </ScrollableCardsSection>
    </div>
  )
})
