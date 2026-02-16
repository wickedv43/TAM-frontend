import { useUnit } from 'effector-react'

import { routes } from '@/shared/config/router'

import { modelView } from '@/shared/lib/@molecules/factory'

import { BaseChannelCard } from '@/shared/ui/cards/BaseChannelCard'
import { ScrollableCardsSection } from '@/shared/ui/wrappers/ScrollableCardsSection'

import { factory } from '../model'
import { NoDeals } from './NoDeals'

export const MyDeals = modelView(factory, ({ model }) => {
  const { list } = useUnit({
    list: model.$list,
  })

  if (list.length === 0) {
    return <NoDeals model={model} />
  }

  return (
    <div className="px-4">
      <ScrollableCardsSection>
        {list.map(({ deal, channel }) => (
          <BaseChannelCard
            {...channel}
            status={deal.status}
            views={channel.median_post_views}
            key={channel.id}
            onClick={() => routes.deals.page.open({ id: deal.id })}
          />
        ))}
      </ScrollableCardsSection>
    </div>
  )
})
