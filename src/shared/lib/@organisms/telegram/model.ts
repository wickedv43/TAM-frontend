import WebApp from '@twa-dev/sdk'
import type { WebApp as WebAppType } from '@twa-dev/types'
import { trackScreenOrientation } from '@withease/web-api'
import { attach, createEffect, createEvent, createStore, merge, sample, scopeBind } from 'effector'
import { condition, delay, spread } from 'patronum'

import { appStarted } from '@/shared/config/init'
import { IS_DEV, IS_TELEGRAM_LINKS_DISABLED, TEXT_BOT_USERNAME, USER_BOT_USERNAME, VITE_IS_LOCAL_DEV } from '@/shared/constants/app'

import { isUserAgentAndViewportMobile, pageVisibility } from '../../@molecules/dom-api'
import { modelFactory } from '../../@molecules/factory'
import { createHandledEffect } from '../../@molecules/handler'

declare global {
  interface Window {
    Telegram: {
      WebApp: WebAppType
    }
  }
}

export type VibrateStyle = 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'

export type InvoiceStatus = 'paid' | 'cancelled' | 'failed' | 'pending'

type InvoiceOptions = {
  url: string
  status: 'paid' | 'cancelled' | 'failed' | 'pending'
}

type OpenBotChatParams = {
  username?: string
  toProfile?: boolean
  startParam?: string
  text?: string
}

const DEFAULT_INSET_TOP_BUTTONS_BOTTOM = 86
const DEFAULT_INSET_TOP_BUTTONS_TOP = 40

const { $landscape } = trackScreenOrientation({
  setup: appStarted,
})

const isAndroidPlatform = WebApp.platform === 'android'
const isIOSPlatform = WebApp.platform === 'ios'
const isApplePlatform = WebApp.platform === 'macos' || isIOSPlatform

const isMobilePlatform = isAndroidPlatform || isIOSPlatform

const viewportChanged = createEvent<{
  height: number
  is_expanded: boolean
  is_state_stable: boolean
}>()

const setup = createEvent()

const mainButtonClicked = createEvent<unknown>()
const settingsButtonClicked = createEvent()

const $isTMA = createStore(false)

const $insetTopButtonsBottom = createStore<number>(VITE_IS_LOCAL_DEV ? DEFAULT_INSET_TOP_BUTTONS_BOTTOM : 0)
const $insetTopButtonsTop = createStore<number>(VITE_IS_LOCAL_DEV ? DEFAULT_INSET_TOP_BUTTONS_TOP : 0)

const $isTmaAndMobile = $isTMA.map((isTMA) => (isTMA && isMobilePlatform && isUserAgentAndViewportMobile()) || IS_DEV)

const readyFx = createEffect(() => WebApp.ready())

const checkIsTMAFx = createEffect(async () => {
  // const isInTMA = await isTMA('complete')

  // return isInTMA

  return true
})

const showBackButtonFx = createEffect(() => WebApp.BackButton.show())
const hideBackButtonFx = createEffect(() => WebApp.BackButton.hide())
const $isBackButtonVisible = createStore(false)
sample({
  clock: showBackButtonFx,
  fn: () => true,
  target: $isBackButtonVisible,
})
sample({
  clock: hideBackButtonFx,
  fn: () => false,
  target: $isBackButtonVisible,
})

const readInsets = () => {
  if (VITE_IS_LOCAL_DEV) {
    return {
      insetTopButtonsBottom: DEFAULT_INSET_TOP_BUTTONS_BOTTOM,
      insetTopButtonsTop: DEFAULT_INSET_TOP_BUTTONS_TOP,
    }
  }
  const safeTop = window?.Telegram?.WebApp?.safeAreaInset?.top ?? 0
  const contentSafeTop = window?.Telegram?.WebApp?.contentSafeAreaInset?.top ?? 0
  const insetTopButtonsBottom = contentSafeTop + safeTop
  const insetTopButtonsTop = safeTop
  return {
    insetTopButtonsBottom: insetTopButtonsBottom,
    insetTopButtonsTop: insetTopButtonsTop,
  }
}

const setupViewportFx = createEffect(() => {
  WebApp.onEvent(
    'viewportChanged',
    scopeBind(
      (e) => {
        viewportChanged({
          is_state_stable: e.isStateStable,
          height: WebApp.viewportHeight,
          is_expanded: WebApp.isExpanded,
        })
      },
      { safe: true },
    ),
  )

  return readInsets()
})

const openInvoiceFx = createEffect<{ url: string }, InvoiceOptions>(({ url }) => {
  return new Promise<InvoiceOptions>((resolve) => {
    WebApp.openInvoice(url, (status) => {
      resolve({ url, status })
    })
  })
})

const requestFullscreenFx = createEffect(() => {
  const FULLSCREEN_ALLOWED_PLATFORMS = ['ios', 'android']
  const withFullScreen = Number(WebApp.version) >= 8 && FULLSCREEN_ALLOWED_PLATFORMS.includes(WebApp.platform)

  if (withFullScreen) {
    WebApp.requestFullscreen()
  }
})

const setupTelegramBackButtonFx = createEffect(() => {
  WebApp.BackButton.onClick(
    scopeBind(() => mainButtonClicked(), {
      safe: true,
    }),
  )
})

const expandWebappFx = createEffect(() => WebApp.expand())

const disableVerticalSwipesFx = createEffect(() => {
  WebApp.disableVerticalSwipes()
})

const lockVerticalOrientationFx = attach({
  source: $landscape,
  effect(isLandscape) {
    if (!isLandscape) {
      WebApp.lockOrientation()
    }
  },
})

const unlockOrientationFx = createEffect(() => {
  WebApp.unlockOrientation()
})

const enableClosingConfirmationFx = createEffect(() => {
  WebApp.enableClosingConfirmation()
})

const setupSettingsFx = createEffect(() => {
  WebApp.SettingsButton.show()

  WebApp.SettingsButton.onClick(() => {
    settingsButtonClicked()
  })
})

const vibrateFx = createEffect(async (style: VibrateStyle) => {
  WebApp.HapticFeedback.impactOccurred(style)
})

const openTelegramChatFx = createEffect(({ username, text, startParam, toProfile }: OpenBotChatParams) => {
  if (IS_TELEGRAM_LINKS_DISABLED) {
    return
  }

  let url = username ? `https://t.me/${username}` : `https://t.me/${TEXT_BOT_USERNAME}`

  if (toProfile) {
    url += `?profile`
  } else if (startParam) {
    url += `?start=${startParam}`
  } else if (text) {
    url += `?text=${encodeURIComponent(text)}`
  }

  WebApp.openTelegramLink(url)
})

const openUserBotChatFx = createEffect(({ text }: { text?: string }) => openTelegramChatFx({ username: USER_BOT_USERNAME, text }))
const openBotChatFx = createEffect(({ startParam, text }: OpenBotChatParams) => openTelegramChatFx({ username: TEXT_BOT_USERNAME, startParam, text }))

const makeAudioHearableFx = createHandledEffect(() => {
  if ('audioSession' in navigator && typeof navigator.audioSession === 'object') {
    //this is important to make sound hearable https://bugs.webkit.org/show_bug.cgi?id=237322
    const audioSession = navigator.audioSession as Record<string, string>
    if (navigator.audioSession) {
      audioSession.type = 'playback'
    }
  }
})

sample({
  clock: delay({ source: viewportChanged, timeout: 50 }),
  filter: (e) => e.is_state_stable && e.is_expanded,
  fn: readInsets,
  target: spread({
    insetTopButtonsBottom: $insetTopButtonsBottom,
    insetTopButtonsTop: $insetTopButtonsTop,
  }),
})

sample({
  clock: setupViewportFx.doneData,
  target: spread({
    insetTopButtonsBottom: $insetTopButtonsBottom,
    insetTopButtonsTop: $insetTopButtonsTop,
  }),
})

sample({
  clock: setup,
  target: [
    readyFx,
    setupViewportFx,
    lockVerticalOrientationFx,
    setupTelegramBackButtonFx,
    disableVerticalSwipesFx,
    requestFullscreenFx,
    setupSettingsFx,
    enableClosingConfirmationFx,
    makeAudioHearableFx,
  ],
})

sample({
  clock: checkIsTMAFx.doneData,
  target: $isTMA,
})

condition({
  source: $landscape.updates,
  if: Boolean,
  then: unlockOrientationFx,
  else: lockVerticalOrientationFx,
})

sample({
  clock: pageVisibility.visible,
  target: createEffect(() => {
    if (!WebApp.isFullscreen) {
      requestFullscreenFx()
    }

    if (WebApp.isExpanded) {
      expandWebappFx()
    }
  }),
})

sample({
  clock: requestFullscreenFx.fail,
  fn: () => false,
  target: $isTMA,
})

export const StarsPaymentModel = modelFactory(() => {
  const start = createEvent<{ url: string }>()

  const buyFx = attach({ effect: openInvoiceFx })

  const $isLoading = buyFx.pending

  sample({
    clock: start,
    fn: ({ url }) => ({ url }),
    target: buyFx,
  })

  const success = sample({
    clock: buyFx.doneData,
    filter: ({ status }) => status === 'paid',
  })

  const invoiceFailed = sample({
    clock: buyFx.doneData,
    filter: ({ status }) => ['failed', 'cancelled'].includes(status),
  })

  const fail = merge([invoiceFailed, buyFx.fail])

  return {
    start,
    success,
    fail,
    $isLoading,
  }
})

const Telegram = {
  setup,
  WebApp: WebApp,

  checkIsTMAFx,
  $isTmaChecking: checkIsTMAFx.pending,

  requestFullscreenFx,

  $isBackButtonVisible,
  showBackButtonFx,
  hideBackButtonFx,

  openInvoiceFx,
  openTelegramChatFx,
  openBotChatFx,
  openUserBotChatFx,

  vibrateFx,

  mainButtonClicked,
  settingsButtonClicked,

  viewport: {
    $insetTopButtonsBottom,
    $insetTopButtonsTop,
  },
  $landscape,
  isMobilePlatform,

  $isTMA,
  $isTmaAndMobile,

  isApplePlatform,
}

export { Telegram }
