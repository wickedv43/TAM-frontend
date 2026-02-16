import { createEffect, createEvent, createStore, sample, type Effect } from 'effector'
import { toast, type ToastOptions, type ToastPosition } from 'react-toastify'

import { type ToastTexts } from '@/shared/constants/toast-texts'

import type { ErrorRes } from '@/shared/api/fetch'

import { ToastAlert, type ToastType } from './ToastAlert'

interface CustomToastOptions extends Omit<ToastOptions, 'type' | 'position'> {
  type: ToastType
  position?: ToastPosition | 'right-center'
}

export interface ToastItem {
  message: string
  options: CustomToastOptions
}

type ToastMessage = ToastTexts | (string & {})

const CHUNK_SIZE = 3

const toastSuccess = createEvent<ToastMessage>()
const toastError = createEvent<ToastMessage>()
const toastWarning = createEvent<ToastMessage>()
const toastInfo = createEvent<ToastMessage>()
const toastDefault = createEvent<ToastMessage>()

const toastAdded = createEvent<ToastItem>()
const toastProcessed = createEvent()
const clearAll = createEvent()

const $toastQueue = createStore<ToastItem[][]>([])

const $queueNotEmpty = $toastQueue.map((queue) => queue.length > 0)

const showToastFx = createEffect<ToastItem[], void>((chunk) => {
  chunk.forEach(({ message, options }) => {
    const content = (
      <ToastAlert
        variant={options.type}
        message={message}
        className="mr-4 flex items-end"
      />
    )

    const position = options.position === 'right-center' ? 'top-right' : options.position

    toast(content, {
      hideProgressBar: true,
      closeButton: false,
      autoClose: 3000,
      draggable: true,
      draggablePercent: 100,
      icon: false,
      ...options,
      type: options.type,
      position,
    })
  })
})

const clearAllToastsFx = createEffect(() => {
  toast.dismiss()
  toast.clearWaitingQueue()
})

$toastQueue
  .on(toastAdded, (queue, toastItem) => {
    const lastChunk = queue[queue.length - 1]
    if (!lastChunk || lastChunk.length >= CHUNK_SIZE) {
      return [...queue, [toastItem]]
    }
    return [...queue.slice(0, -1), [...lastChunk, toastItem]]
  })
  .on(toastProcessed, (queue) => queue.slice(1))

sample({
  clock: toastAdded,
  filter: $queueNotEmpty,
  source: $toastQueue,
  fn: (queue) => queue[0],
  target: showToastFx,
})

sample({
  clock: showToastFx.done,
  target: toastProcessed,
})

sample({
  clock: toastSuccess,
  fn: (message) => ({ message, options: { type: 'success' as const } }),
  target: toastAdded,
})

sample({
  clock: toastError,
  fn: (message) => ({ message, options: { type: 'error' as const } }),
  target: toastAdded,
})

sample({
  clock: toastWarning,
  fn: (message) => ({ message, options: { type: 'warning' as const } }),
  target: toastAdded,
})

sample({
  clock: toastInfo,
  fn: (message) => ({ message, options: { type: 'info' as const } }),
  target: toastAdded,
})

sample({
  clock: toastDefault,
  fn: (message) => ({ message, options: { type: 'default' as const } }),
  target: toastAdded,
})

sample({
  clock: clearAll,
  target: [clearAllToastsFx, $toastQueue.reinit],
})

sample({
  clock: toastAdded,
  fn: (data) => {
    console.log('TOAST ADDED', { data })
  },
})

export const toasts = {
  success: toastSuccess,
  error: toastError,
  warning: toastWarning,
  info: toastInfo,
  default: toastDefault,
  toastAdded,
  clearAll,
  cleared: clearAllToastsFx.done,
}

export const createToastOnError = <A, B>(fx: Effect<A, B, ErrorRes>) => {
  return sample({
    clock: fx.fail,
    fn: (response) => response.error.message,
    target: toasts.error,
  })
}
