import { createEffect, sample, type Effect } from 'effector'

/*
  @TODO: production feature
  To feature this, we need to add Sentry to the project
*/

const captureExceptionFx = createEffect((_: unknown) => {
  //.captureException(extension)
})

export const wrapFxToHandled = <T, K, E extends Error>(fx: Effect<T, K, E>) => {
  sample({
    clock: fx.fail,
    target: captureExceptionFx,
  })

  return fx
}

export const createHandledEffect = <T, K, E extends Error>(fn: (params: T) => K | Promise<K>): ReturnType<typeof createEffect<T, K, E>> => {
  const fx = createEffect<T, K, E>(fn)

  return wrapFxToHandled(fx)
}
