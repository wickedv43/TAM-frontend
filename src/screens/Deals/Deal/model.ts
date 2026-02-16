import { attach, createEvent, createStore, sample } from 'effector'
import { createAction } from 'effector-action'
import { or, spread } from 'patronum'

import { $$CustomerModel } from '@/entities/@atoms/customer'

import { router } from '@/shared/config/router'

import { channelsApi } from '@/shared/api/channels'
import { dealsApi } from '@/shared/api/deals'
import { type ChannelResponseWithoutStats, type DealResponse } from '@/shared/api/types'

import { createToggler } from '@/shared/lib/@molecules/create-toggler'
import {
  appTzPreferableToUtc,
  appTzToUtcRfc3339,
  getHMSDeadline,
} from '@/shared/lib/@molecules/datetime-utils'
import { modelFactory } from '@/shared/lib/@molecules/factory'
import type { LazyModuleModelParams } from '@/shared/lib/@molecules/lazy-module'
import { createTicker, mainTicker } from '@/shared/lib/@molecules/ticker'
import { Telegram } from '@/shared/lib/@organisms/telegram'
import { createToastOnError, toasts } from '@/shared/lib/@organisms/toasts'

export const DEAL_STATES = {
  DRAFT: 0,
  SEND_DATA: 1,
  SEND_BRIEF: 2,
  SELECT_TIME: 3,
}

export const DEAL_SIDE = {
  NONE: 0,
  ADVERTISER: 1,
  CHANNEL_MANAGER: 2,
}

export const factory = modelFactory(({ route }: LazyModuleModelParams<{ id: string }>) => {
  sample({
    clock: Telegram.mainButtonClicked,
    filter: route.$isOpened,
    target: router.back,
  })

  const setState = createEvent<number>()
  const sendDealDataClicked = createEvent()
  const makeDealClicked = createEvent<{ timeRange: [number, number]; dateRange: [Date | null, Date | null] }>()
  const sendMessageClicked = createEvent()
  const cancelDealClicked = createEvent()
  const acceptDealClicked = createEvent()
  const getDealDataClicked = createEvent()
  const proposeDealTimeClicked = createEvent<{ date: Date; time: string; am: boolean }>()
  const approveDealDataClicked = createEvent()
  const declineDealTimeClicked = createEvent()

  const getDealFx = attach({ effect: dealsApi.getDealFx })
  createToastOnError(getDealFx)
  const getDealAfterSentFx = attach({ effect: dealsApi.getDealFx })
  createToastOnError(getDealAfterSentFx)

  const getChannelFx = attach({ effect: channelsApi.getChannelFx })
  createToastOnError(getChannelFx)

  const sendDealDataFx = attach({ effect: dealsApi.sendDealDataFx })
  createToastOnError(sendDealDataFx)

  const makeDealFx = attach({ effect: dealsApi.makeDealFx })
  createToastOnError(makeDealFx)

  const dealMessageFx = attach({ effect: dealsApi.dealMessageFx })
  createToastOnError(dealMessageFx)

  const acceptDealFx = attach({ effect: dealsApi.acceptDealFx })
  createToastOnError(acceptDealFx)

  const cancelDealFx = attach({ effect: dealsApi.cancelDealFx })
  createToastOnError(cancelDealFx)

  const getDealDataFx = attach({ effect: dealsApi.getDealDataFx })
  createToastOnError(getDealDataFx)

  const approveAndProposeTimeFx = attach({ effect: dealsApi.approveAndProposeTimeFx })
  createToastOnError(approveAndProposeTimeFx)

  const approveDealDataFx = attach({ effect: dealsApi.approveDealDataFx })
  createToastOnError(approveDealDataFx)

  const declineDealTimeFx = attach({ effect: dealsApi.declineDealTimeFx })
  createToastOnError(declineDealTimeFx)

  const $isGetDealFxPending = getDealFx.pending
  const $isSendDealDataFxPending = sendDealDataFx.pending
  const $isMakeDealFxPending = or(makeDealFx.pending, getDealAfterSentFx.pending)
  const $isDealMessageFxPending = dealMessageFx.pending
  const $isAcceptDealFxPending = acceptDealFx.pending
  const $isCancelDealFxPending = cancelDealFx.pending
  const $isGetDealDataFxPending = getDealDataFx.pending
  const $isApproveDealDataFxPending = approveDealDataFx.pending
  const $isProposeDealTimeFxPending = approveAndProposeTimeFx.pending

  const $deal = createStore<DealResponse | null>(null)
  const $channel = createStore<ChannelResponseWithoutStats | null>(null)
  const $state = createStore<number>(DEAL_STATES.DRAFT)

  const dealSentToggler = createToggler(false)
  const dealCanceledToggler = createToggler(false)
  const dealAcceptedToggler = createToggler(false)
  const dealProposeTimeToggler = createToggler(false)
  const dealTimeProposedToggler = createToggler(false)
  const dealPublicationAwaitingToggler = createToggler(false)

  const sentDataTicker = createTicker({ tickInterval: 3000 })

  const $dealExpiresAfter = createStore<string | null>(null)

  const $dealSide = createStore<number>(DEAL_SIDE.NONE)

  sample({
    clock: setState,
    target: $state,
  })

  createAction({
    clock: $state.updates,
    target: {
      stop: sentDataTicker.stop,
      start: sentDataTicker.start,
    },
    fn: (target, state) => {
      if ([DEAL_STATES.SEND_DATA, DEAL_STATES.SEND_BRIEF].includes(state)) {
        target.start()
      } else {
        target.stop()
      }
    },
  })

  sample({
    clock: sentDataTicker.tick,
    source: $deal,
    fn: (deal) => ({ id: deal!.id }),
    target: getDealFx,
  })

  sample({
    clock: route.opened,
    fn: ({ params }) => ({ id: params.id }),
    target: [
      //
      $state.reinit,
      dealSentToggler.close,
      dealCanceledToggler.close,
      dealAcceptedToggler.close,
      dealProposeTimeToggler.close,
      dealTimeProposedToggler.close,
      dealPublicationAwaitingToggler.close,
      getDealFx,
    ],
  })

  sample({
    clock: getDealFx.doneData,
    target: spread({
      deal: $deal,
      channel: $channel,
    }),
  })

  sample({
    clock: getChannelFx.doneData,
    fn: (response) => response.channel,
    target: $channel,
  })

  sample({
    clock: sendDealDataClicked,
    source: $deal,
    fn: (deal) => ({ deal_id: deal!.id }),
    target: sendDealDataFx,
  })

  sample({
    clock: sendDealDataFx.done,
    fn: () => ({}),
    target: Telegram.openBotChatFx,
  })

  sample({
    clock: makeDealClicked,
    source: $deal,
    fn: (deal, { timeRange, dateRange }) => {
      const preferableDatetime = appTzPreferableToUtc(
        dateRange[0],
        dateRange[1],
        timeRange[0],
        timeRange[1],
      )
      return {
        deal_id: deal!.id,
        preferable_datetime: preferableDatetime,
      }
    },
    target: makeDealFx,
  })

  sample({
    clock: makeDealFx.doneData,
    source: $deal,
    fn: (deal) => ({ id: deal!.id }),
    target: getDealAfterSentFx,
  })

  sample({
    clock: getDealAfterSentFx.doneData,
    fn: (response) => response.deal,
    target: [$deal, dealSentToggler.open],
  })

  sample({
    clock: acceptDealClicked,
    source: $deal,
    fn: (deal) => ({ deal_id: deal!.id }),
    target: acceptDealFx,
  })

  sample({
    clock: cancelDealClicked,
    source: $deal,
    fn: (deal) => ({ deal_id: deal!.id }),
    target: cancelDealFx,
  })

  sample({
    clock: cancelDealFx.done,
    source: $deal,
    fn: (deal) => ({ id: deal!.id }),
    target: [getDealFx, dealCanceledToggler.open],
  })

  sample({
    clock: acceptDealFx.done,
    source: $deal,
    fn: (deal) => ({ id: deal!.id }),
    target: [getDealFx, dealAcceptedToggler.open],
  })

  createAction({
    clock: $deal.updates,
    source: {
      customer: $$CustomerModel.$data,
    },
    target: {
      $dealExpiresAfter,
      $dealSide,
    },
    fn: (target, source, deal) => {
      if (!deal) {
        return
      }

      if (deal?.expires_at && deal.expires_at.length > 0) {
        target.$dealExpiresAfter(getHMSDeadline(deal.expires_at))
      }

      if (source.customer) {
        if (source.customer.id === deal.advertiser_customer_id) {
          target.$dealSide(DEAL_SIDE.ADVERTISER)
        } else if (source.customer.id === deal.channel_manager_id) {
          target.$dealSide(DEAL_SIDE.CHANNEL_MANAGER)
        } else {
          target.$dealSide(DEAL_SIDE.NONE)
        }
      }
    },
  })

  createAction({
    clock: sample({
      clock: mainTicker.tick,
      filter: route.$isOpened,
    }),
    source: { $deal },
    target: { $dealExpiresAfter },
    fn: (target, source) => {
      if (!source.deal) {
        return
      }

      target.$dealExpiresAfter(getHMSDeadline(source.deal.expires_at))
    },
  })

  sample({
    clock: sendMessageClicked,
    source: $deal,
    fn: (deal) => ({ deal_id: deal!.id }),
    target: dealMessageFx,
  })

  sample({
    clock: dealMessageFx.done,
    fn: () => ({}),
    target: Telegram.openBotChatFx,
  })

  sample({
    clock: getDealDataClicked,
    source: $deal,
    fn: (deal) => ({ deal_id: deal!.id }),
    target: getDealDataFx,
  })

  sample({
    clock: getDealDataFx.done,
    fn: () => ({}),
    target: Telegram.openBotChatFx,
  })

  createAction({
    clock: proposeDealTimeClicked,
    source: { $deal },
    target: { approveAndProposeTimeFx, toasts_error: toasts.error },
    fn: (target, source, { date, time, am }) => {
      if (!source.deal) {
        return
      }

      try {
        const publicationTime = appTzToUtcRfc3339(date, time, am)
        target.approveAndProposeTimeFx({ deal_id: source.deal.id, publication_time: publicationTime })
      } catch (error) {
        target.toasts_error((error as Error).message)
      }
    },
  })

  sample({
    clock: approveAndProposeTimeFx.done,
    source: $deal,
    fn: (deal) => ({ id: deal!.id }),
    target: [getDealFx, dealProposeTimeToggler.close, dealTimeProposedToggler.open],
  })

  sample({
    clock: approveDealDataClicked,
    source: $deal,
    fn: (deal) => ({ deal_id: deal!.id }),
    target: approveDealDataFx,
  })

  sample({
    clock: approveDealDataFx.done,
    source: $deal,
    fn: (deal) => ({ id: deal!.id }),
    target: [getDealFx, dealPublicationAwaitingToggler.open],
  })

  sample({
    clock: declineDealTimeClicked,
    source: $deal,
    fn: (deal) => ({ deal_id: deal!.id }),
    target: declineDealTimeFx,
  })

  sample({
    clock: declineDealTimeFx.done,
    source: $deal,
    fn: (deal) => ({ id: deal!.id }),
    // @TODO: add toggler and screen for declined deal time
    target: [getDealFx],
  })

  return {
    setState,
    $state,
    //
    $deal,
    $channel,
    $dealExpiresAfter,
    $dealSide,
    //
    sendDealDataClicked,
    makeDealClicked,
    getDealDataClicked,
    //
    $isGetDealFxPending,
    $isSendDealDataFxPending,
    $isMakeDealFxPending,
    $isGetDealDataFxPending,
    //
    dealSentToggler,
    dealCanceledToggler,
    dealAcceptedToggler,
    dealProposeTimeToggler,
    dealTimeProposedToggler,
    dealPublicationAwaitingToggler,
    //
    sendMessageClicked,
    cancelDealClicked,
    acceptDealClicked,
    proposeDealTimeClicked,
    approveDealDataClicked,
    //
    $isDealMessageFxPending,
    $isCancelDealFxPending,
    $isAcceptDealFxPending,
    $isApproveDealDataFxPending,
    $isProposeDealTimeFxPending,
  }
})
