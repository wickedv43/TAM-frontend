import { useUnit } from 'effector-react'

import PlusCircleIcon from '@/shared/assets/icons/plus-circle.svg?react'
import { routes } from '@/shared/config/router'

import { modelView } from '@/shared/lib/@molecules/factory'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { ChannelCard } from '@/shared/ui/cards/ChannelCard'
import { SectionHeading } from '@/shared/ui/headings/SectionHeading'

import { factory } from '../model'

const AddChannelButton = () => {
  return (
    <ButtonPrimary
      style={{ width: '100%' }}
      onClick={() => routes.channels.new.open()}
    >
      {' '}
      <PlusCircleIcon className="-mt-px h-5 w-5 text-(--color-surface)" />
      Add Channel
    </ButtonPrimary>
  )
}

export const MyChannels = modelView(factory, ({ model }) => {
  const { channels } = useUnit({
    channels: model.$channels,
  })

  return (
    <div className="relative mx-auto h-screen w-full px-4">
      {channels.length === 0 ? (
        <div className="absolute inset-0 mb-40 grid place-items-center">
          <SectionHeading
            imgSrc="/dotted-line-face_1fae5.webp"
            heading="You have no channels added"
            description="Add Channels to start earning"
          />
          <div className="fixed right-0 bottom-5 w-full px-4">
            <AddChannelButton />
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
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
          {/* BOOKMARK BOTTOM SECTION */}
          <div className="fixed right-0 bottom-0 w-full bg-(--color-bg) px-4 pt-3 pb-5">
            <AddChannelButton />
          </div>
        </div>
      )}
    </div>
  )
})
