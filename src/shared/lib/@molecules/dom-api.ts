import { trackPageVisibility } from '@withease/web-api'
import { createEffect } from 'effector'

import { appStarted } from '../../config/init'

export const VIEWPORT_WIDTH = window.innerWidth
export let VIEWPORT_HEIGHT = getViewportHeight()

export const updateViewportHeightFx = createEffect(() => {
  VIEWPORT_HEIGHT = getViewportHeight()
})

export function isUserAgentMobile() {
  const userAgent = navigator.userAgent.toLowerCase()
  const isMobileUserAgent = /android|iphone|mobile|ipod|blackberry|iemobile|opera mini/i.test(userAgent)

  const isTouchable = 'ontouchstart' in window || navigator.maxTouchPoints > 0

  return isMobileUserAgent || isTouchable
}

export function isUserAgentAndViewportMobile() {
  const isMobileUserAgent = isUserAgentMobile()

  const fallbackCheck = VIEWPORT_WIDTH <= 1024 && VIEWPORT_HEIGHT > VIEWPORT_WIDTH
  const isMobileViewport = window.matchMedia('(max-width: 1024px)').matches

  return isMobileUserAgent && (isMobileViewport || fallbackCheck)
}

export function isIPhoneUserAgent() {
  return navigator.userAgent.toLowerCase().includes('iphone')
}

export const createKeyframe = (name: string, keyframes: string) => {
  const style = document.createElement('style')
  style.textContent = `@keyframes ${name} { ${keyframes} }`
  document.head.appendChild(style)
  return name
}

export const pageVisibility = trackPageVisibility({
  setup: appStarted,
})

export function getViewportHeight() {
  // body has height: 100svh
  const bodyHeight = document.body.clientHeight

  return bodyHeight || window.visualViewport?.height || window.innerHeight
}