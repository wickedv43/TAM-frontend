import { createEvent, sample } from 'effector'

import { toasts } from '@/shared/lib/@organisms/toasts'

export const throwTestToast = createEvent()

sample({
  clock: throwTestToast,
  fn: () => 'test toast text',
  target: toasts.error,
  // target: toasts.info,
  // target: toasts.success,
  // target: toasts.warning,
})
