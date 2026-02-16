import ViewsIcon from '@/shared/assets/icons/eye-views.svg?react'
import LanguageIcon from '@/shared/assets/icons/hieroglyph-languages.svg?react'
import SubscribersIcon from '@/shared/assets/icons/user-subscribers.svg?react'

import type { ChannelPrices } from '@/shared/api/types'

import { formatLanguageCode, formatNumber, formatTags } from '@/shared/lib/@molecules/text-utils'

import { ButtonSecondary } from '@/shared/ui/buttons/buttonSecondary'

export type ChannelCardExampleProps = {
  subscribers: number
  views: number
  onClick?: () => void
  channelName: string
  tagIds: string[]
  languageCode?: string
  priceList?: Partial<ChannelPrices>
}

export const ChannelCardExample: React.FC<ChannelCardExampleProps> = ({
  onClick,
  channelName,
  tagIds,
  languageCode,
  priceList,
  subscribers,
  views,
}) => {
  const pricePerPost = priceList?.post_1_24

  return (
    <div className="relative flex w-full snap-center snap-always flex-col rounded-xl bg-(--color-surface) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]">
      {/* channel pic + name + tags */}
      <div className="flex items-center gap-x-1.5">
        <img
          className="h-8.5 w-8.5"
          src="/channel_test_Img.png"
          alt="channel_pfp"
        />

        <div className="flex flex-col gap-y-0.5">
          <h3 className="text-sm leading-4.25 font-semibold tracking-[-0.02em] text-(--color-text-primary)">{channelName}</h3>

          <div className="text-xs leading-3.75 text-(--color-text-secondary)">{formatTags(tagIds)}</div>
        </div>
      </div>

      {/* channel stats + language */}
      <div className="mt-3 flex gap-x-2">
        <div className="flex items-center gap-x-1 text-xs leading-3.75 text-(--color-text-secondary)">
          <SubscribersIcon className="-mt-px h-4 w-4" />
          <span>{formatNumber(subscribers)}</span>
        </div>
        <div className="flex items-center gap-x-1 text-xs leading-3.75 text-(--color-text-secondary)">
          <ViewsIcon className="h-4 w-4" />
          <span>{formatNumber(views)}</span>
        </div>
        <div className="flex items-center gap-x-1 text-xs leading-3.75 text-(--color-text-secondary)">
          <LanguageIcon className="mt-px h-4 w-4" />
          <span>{languageCode ? formatLanguageCode(languageCode) : '—'}</span>
        </div>
      </div>

      {/* price per post */}
      <div className="mt-3.5 text-xs leading-3.75 text-(--color-text-primary)">
        {pricePerPost ? (
          <>
            post 1/24 for {pricePerPost} <span className="text-(--color-primary)/70">TON</span>
          </>
        ) : (
          'Price not provided'
        )}
      </div>

      {/* CTA */}
      {onClick && (
        <div className="absolute right-3 bottom-3">
          <ButtonSecondary onClick={onClick}>Details</ButtonSecondary>
        </div>
      )}
    </div>
  )
}
