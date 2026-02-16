import { createApi, createStore } from 'effector'

export const createToggler = (defaultValue = false) => {
  const $isOpen = createStore(defaultValue)

  const { open, close, toggle, set } = createApi($isOpen, {
    open: () => true,
    close: () => false,
    toggle: (state) => !state,
    set: (_, value: boolean) => value,
  })

  return {
    open,
    close,
    toggle,
    set,
    $isOpen,

    '@@unitShape': () => ({
      isOpen: $isOpen,
      open,
      close,
      toggle,
      set,
    }),
  }
}
