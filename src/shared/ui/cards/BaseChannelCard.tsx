import ViewsIcon from '@/shared/assets/icons/eye-views.svg?react'
import LanguageIcon from '@/shared/assets/icons/hieroglyph-languages.svg?react'
import SubscribersIcon from '@/shared/assets/icons/user-subscribers.svg?react'

import type { ChannelPrices, DealStatus } from '@/shared/api/types'

import { formatLanguageCode, formatTags, parsePriceKey, splitPriceKey } from '@/shared/lib/@molecules/text-utils'

import { ButtonSecondary } from '@/shared/ui/buttons/buttonSecondary'

import { StatusBadge } from '../status'

export type BaseChannelCardProps = {
  status?: DealStatus
  priceKey?: keyof ChannelPrices
  subscribers: number
  views: number
  tg_name: string
  tags: string[]
  main_language: string
  prices: ChannelPrices
  onClick?: () => void
}

export const BaseChannelCard: React.FC<BaseChannelCardProps> = ({
  status,
  priceKey = 'post_1_24',
  subscribers,
  views,
  tg_name,
  tags,
  main_language,
  prices,
  onClick,
}) => {
  const pricePerPost = prices[priceKey]

  if (!pricePerPost) {
    return null
  }

  const { type, top, feed } = splitPriceKey(priceKey)

  return (
    <div
      onClick={onClick}
      className="relative flex w-full cursor-pointer snap-center snap-always flex-col rounded-xl bg-(--color-surface) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)] duration-300 active:scale-[102%]"
    >
      {/* channel pic + name + tags */}
      <div className="flex items-center gap-x-1.5">
        <img
          className="h-8.5 w-8.5"
          src="/channel_test_Img.png"
          alt="channel_pfp"
        />

        <div className="flex flex-col gap-y-0.5">
          <h3 className="text-sm leading-4.25 font-semibold tracking-[-0.02em] text-(--color-text-primary)">{tg_name}</h3>

          <div className="text-xs leading-3.75 text-(--color-text-secondary)">{formatTags(tags)}</div>
        </div>
      </div>

      {/* channel stats + language */}
      <div className="mt-3 flex gap-x-2">
        <div className="flex items-center gap-x-1 text-xs leading-3.75 text-(--color-text-secondary)">
          <SubscribersIcon className="-mt-px h-4 w-4" />
          <span>{subscribers}</span>
        </div>
        <div className="flex items-center gap-x-1 text-xs leading-3.75 text-(--color-text-secondary)">
          <ViewsIcon className="h-4 w-4" />
          <span>{views}</span>
        </div>
        <div className="flex items-center gap-x-1 text-xs leading-3.75 text-(--color-text-secondary)">
          {' '}
          <LanguageIcon className="mt-px h-4 w-4" /> {formatLanguageCode(main_language)}
        </div>
      </div>

      {/* price per post */}
      <div className="mt-3.5 text-xs leading-3.75 text-(--color-text-primary)">{parsePriceKey({ type, top, feed })}</div>

      {/* CTA */}
      <div className="absolute right-3 bottom-3">
        <ButtonSecondary onClick={onClick}>{status !== undefined ? 'Deal Details' : 'Details'}</ButtonSecondary>
      </div>

      {status !== undefined && (
        <StatusBadge
          className="absolute right-3"
          status={status}
        />
      )}
    </div>
  )
}
