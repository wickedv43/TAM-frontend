export type ToastTexts = (typeof TOAST_TEXTS)[keyof typeof TOAST_TEXTS]

export const TOAST_TEXTS = {
  unexpectedError: 'Unexpected error',
} as const
