import { attach, createEvent, createStore, sample } from 'effector'
import { createAction } from 'effector-action'
import { spread } from 'patronum'

import { router, routes } from '@/shared/config/router'
import { MINIMUM_CHANNEL_TAGS_COUNT } from '@/shared/constants/channel_tags'
import { DEFAULT_LANGUAGE_CODE } from '@/shared/constants/telegram_languages'

import { channelsApi } from '@/shared/api/channels'
import { dealsApi } from '@/shared/api/deals'
import type { ChannelPrices, ChannelResponse, LanguageStat } from '@/shared/api/types'

import { timeToSinceText } from '@/shared/lib/@molecules/datetime-utils'
import { modelFactory } from '@/shared/lib/@molecules/factory'
import type { LazyModuleModelParams } from '@/shared/lib/@molecules/lazy-module'
import { addSuffixBasedOnCount, parsePriceKey } from '@/shared/lib/@molecules/text-utils'
import { Telegram } from '@/shared/lib/@organisms/telegram'
import { createToastOnError, toasts } from '@/shared/lib/@organisms/toasts'

export type ChannelData = {
  age?: string
  languages: LanguageStat[]
  members: {
    count: number
    dynamics?: {
      change: number
      change_p: number
      isGrowth: boolean
      days?: number
    }
  }
  reachRate: number
}

export const AVAILABLE_PRICE_KEYS: (keyof ChannelPrices)[] = ['post_1_24', 'post_2_48', 'post_3_72']
export const REQUIRED_CHANNEL_PRICE_KEYS: (keyof ChannelPrices)[] = ['post_1_24']
export const MIN_CHANNEL_DESCRIPTION_LENGTH = 0
export const MAX_CHANNEL_DESCRIPTION_LENGTH = 400

export const CHANNEL_STATES = {
  DEFAULT: 0,
  NEW_DEAL: 1,
  EDIT_CHANNEL: 2,
}

export const factory = modelFactory(({ route }: LazyModuleModelParams<{ id: string }>) => {
  sample({
    clock: Telegram.mainButtonClicked,
    filter: route.$isOpened,
    target: router.back,
  })

  const setState = createEvent<number>()

  const setNewChannelLanguageCode = createEvent<string>()
  const setNewChannelTags = createEvent<string[]>()
  const setNewChannelPriceList = createEvent<{ key: string; value: string }>()
  const setNewChannelDescription = createEvent<string>()
  const provideChannelDataClicked = createEvent()

  const setNewDealTargetType = createEvent<keyof ChannelPrices>()
  const offerDealClicked = createEvent()

  const getChannelFx = attach({ effect: channelsApi.getChannelFx })
  createToastOnError(getChannelFx)

  const provideChannelDataFx = attach({ effect: channelsApi.provideChannelDataFx })
  createToastOnError(provideChannelDataFx)

  const offerDealFx = attach({ effect: dealsApi.offerDealFx })
  createToastOnError(offerDealFx)

  const $isLoading = getChannelFx.pending
  const $isProvideChannelDataLoading = provideChannelDataFx.pending
  const $isOfferDealLoading = offerDealFx.pending

  const $state = createStore<number>(CHANNEL_STATES.DEFAULT)

  const $channel = createStore<ChannelResponse>({} as ChannelResponse)
  const $canEdit = createStore<boolean>(false)

  const $data = createStore<ChannelData>({} as ChannelData)

  const $newChannelLanguageCode = createStore<string>(DEFAULT_LANGUAGE_CODE)
  const $newChannelTags = createStore<string[]>([])
  const $newChannelPriceList = createStore<Partial<ChannelPrices>>({})
  const $newChannelDescription = createStore<string>('')

  const $newDealTargetType = createStore<keyof ChannelPrices | null>(null)

  sample({
    clock: setState,
    target: $state,
  })

  sample({
    clock: route.opened,
    fn: ({ params }) => ({ id: params.id }),
    target: [
      //
      $state.reinit,
      getChannelFx,
    ],
  })

  sample({
    clock: getChannelFx.doneData,
    target: spread({
      canEdit: $canEdit,
      channel: $channel,
    }),
  })

  sample({
    clock: $channel.updates,
    fn: (channel) => {
      const data = {} as ChannelData

      if (channel?.stats?.languages) {
        const MAX_LANGUAGES = 6

        const languages = channel.stats.languages.sort((a, b) => b.ratio - a.ratio)
        if (languages.length > MAX_LANGUAGES) {
          let othersRatio = 0
          let othersValue = 0
          for (let i = MAX_LANGUAGES; i++; i < languages.length) {
            othersRatio += languages[i].ratio
            othersValue += languages[i].total
          }
          languages.slice(0, MAX_LANGUAGES - 1).push({
            name: 'Others',
            ratio: othersRatio,
            total: othersValue,
          })
        }
        languages.forEach((s) => {
          s.ratio = Math.round(s.ratio * 100)
        })

        data.languages = languages
      }

      if (channel.first_post_date && channel.first_post_date.length > 0) {
        data.age = timeToSinceText(channel.first_post_date)
      }

      data.members = { count: channel.subscribers }

      if (channel.stats?.broadcast?.followers) {
        const change = channel.stats.broadcast.followers.current - channel.stats.broadcast.followers.previous
        const change_p = (change / channel.stats.broadcast.followers.previous) * 100
        data.members.dynamics = {
          change,
          change_p,
          isGrowth: channel.stats.broadcast.followers.current >= channel.stats.broadcast.followers.previous,
        }

        if (channel.stats?.broadcast?.period) {
          const minDate = new Date(channel.stats.broadcast.period.min_date)
          const maxDate = new Date(channel.stats.broadcast.period.max_date)
          const diffMs = maxDate.getTime() - minDate.getTime()
          data.members.dynamics.days = Math.round(diffMs / 86400_000)
        }
      }

      data.reachRate = (channel.median_post_views / channel.subscribers) * 100

      return data
    },
    target: $data,
  })

  sample({
    clock: setNewChannelLanguageCode,
    target: $newChannelLanguageCode,
  })

  sample({
    clock: setNewChannelTags,
    target: $newChannelTags,
  })

  sample({
    clock: setNewChannelPriceList,
    source: { newChannelPriceList: $newChannelPriceList },
    fn: ({ newChannelPriceList }, { key, value }) => ({ ...newChannelPriceList, [key]: value }),
    target: $newChannelPriceList,
  })

  sample({
    clock: setNewChannelDescription,
    target: $newChannelDescription,
  })

  createAction({
    clock: provideChannelDataClicked,
    source: {
      $channel,
      $newChannelLanguageCode,
      $newChannelTags,
      $newChannelPriceList,
      $newChannelDescription,
    },
    target: {
      provideChannelDataFx,
      toasts_error: toasts.error,
    },
    fn: (target, source) => {
      if (source.newChannelTags.length < MINIMUM_CHANNEL_TAGS_COUNT) {
        target.toasts_error(`At least ${MINIMUM_CHANNEL_TAGS_COUNT} ${addSuffixBasedOnCount('tag', MINIMUM_CHANNEL_TAGS_COUNT)} are required`)
        return
      }

      for (const key of REQUIRED_CHANNEL_PRICE_KEYS) {
        if (!source.newChannelPriceList[key]) {
          target.toasts_error(`Price for ${parsePriceKey(key)} is required`)
          return
        }
      }

      const priceList = {} as ChannelPrices

      for (const [key, value] of Object.entries(source.newChannelPriceList)) {
        try {
          priceList[key as keyof ChannelPrices] = Number(value)
        } catch (_) {
          target.toasts_error(`Invalid price for ${parsePriceKey(key)}`)
          return
        }
      }

      target.provideChannelDataFx({
        channel_id: source.channel.id,
        channel_description: source.newChannelDescription,
        tags: source.newChannelTags,
        language: source.newChannelLanguageCode,
        prices: priceList,
      })
    },
  })

  sample({
    clock: provideChannelDataFx.doneData,
    target: $channel,
  })

  sample({
    clock: setNewDealTargetType,
    target: $newDealTargetType,
  })

  sample({
    clock: offerDealClicked,
    source: {
      channel: $channel,
      targetType: $newDealTargetType,
    },
    fn: ({ channel, targetType }) => ({
      channel_id: channel.id,
      target_type: targetType!,
    }),
    target: offerDealFx,
  })

  sample({
    clock: offerDealFx.doneData,
    fn: (response) => ({ id: response.id }),
    target: routes.deals.page.open,
  })

  return {
    setState,
    $state,
    //
    $isLoading,
    $channel,
    $canEdit,
    $data,
    //
    //
    setNewChannelLanguageCode,
    setNewChannelTags,
    setNewChannelPriceList,
    setNewChannelDescription,
    provideChannelDataClicked,
    //
    $newChannelLanguageCode,
    $newChannelTags,
    $newChannelPriceList,
    $newChannelDescription,
    $isProvideChannelDataLoading,
    //
    //
    setNewDealTargetType,
    offerDealClicked,
    //
    $newDealTargetType,
    $isOfferDealLoading,
  }
})
