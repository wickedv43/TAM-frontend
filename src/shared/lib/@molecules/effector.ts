import { attach, createEffect, createEvent, createStore, type Effect, is, sample, type Store } from 'effector'

const sleepFx = createEffect(async (time: number) => await new Promise((resolve) => setTimeout(resolve, time)))

type ReturnEffectParams<P, E> = {
  params: P
  retries: number
  timeout: number | ((retryIndex: number, params: P, error: E) => number)
  filter: boolean | ((retryIndex: number, params: P, error: E) => boolean)
}

type RetryParams<A, B, C> = {
  effect: Effect<A, B, C>
  times: number | Store<number>
  timeout: number | Store<number> | ((retryIndex: number, params: A, error: C) => number)
  filter?: boolean | ((retryIndex: number, params: A, error: C) => boolean) | Store<boolean>
}

export const retry = <A, B, C>({ effect, times, timeout, filter }: RetryParams<A, B, C>): Effect<A, B, C> => {
  if (!is.effect(effect)) {
    throw new Error(`expect effect property in retry operator to be type of Effect, but passed ${typeof effect}`)
  }
  const copiedEffect = attach({ effect })
  const $retries = is.store(times) ? times : createStore(times)
  const $timeout = is.store(timeout) ? timeout : createStore(timeout)
  const $filter = filter ? (is.store(filter) ? filter : createStore(filter)) : createStore(false)

  const retryEffect = attach({
    source: { retries: $retries, timeout: $timeout, filter: $filter },
    mapParams: (params: A, { retries, timeout, filter }) => ({
      params,
      retries,
      timeout,
      filter,
    }),
    effect: createEffect<ReturnEffectParams<A, C>, B, C>(async ({ params, timeout, retries: initRetries }) => {
      let result: B
      let retries = initRetries

      while (retries > 0) {
        retries -= 1
        try {
          result = await copiedEffect(params)
          return result
        } catch (error) {
          if (retries === 0) throw error
          const retryIndex = initRetries - retries - 1
          const guard = typeof filter === 'function' ? filter(retryIndex, params, error as C) : filter
          if (guard) {
            const delayTime = typeof timeout === 'function' ? timeout(retryIndex, params, error as C) : timeout

            await sleepFx(delayTime)
          } else {
            throw error
          }
        }
      }
      throw new Error('Retries exhausted')
    }),
  })
  return retryEffect
}

/**
 * Creates an abortable effect that can be cancelled during execution.
 *
 * @example
 * ```typescript
 * const abortableEffectFx = _abortableEffect({
 *   handler: async (params: string, { onAbort }) => {
 *     return new Promise((resolve, reject) => {
 *       onAbort(() => {
 *         reject(new Error('Aborted'));
 *       });
 *
 *       setTimeout(() => {
 *         resolve('done');
 *       }, 2000);
 *     });
 *   },
 * });
 *
 * // Start the effect
 * abortableEffectFx('hello');
 *
 * // Abort after 1 second
 * setTimeout(() => {
 *   abortableEffectFx.abort();
 * }, 1000);
 *
 * // the effect will be aborted after 1 second
 * ```
 */

export function createAbortableEffect<HandlerParams extends object | void | unknown, HandlerReturn>({
  handler,
}: {
  handler: (
    params: HandlerParams,
    payload: {
      signal: AbortSignal
      onAbort: (cb: () => void) => void
    },
  ) => Promise<HandlerReturn>
}) {
  const abort = createEvent<void>()

  const abortControllerUpdated = createEvent<AbortController | null>()
  const onAbortCbUpdated = createEvent<(() => void) | null>()

  const $abortController = createStore<AbortController | null>(null)
  const $onAbort = createStore<(() => void) | null>(null)

  const handlerFx = createEffect(
    (params: {
      params: HandlerParams
      payload: {
        signal: AbortSignal
        onAbort: (cb: () => void) => void
      }
    }) => handler(params.params, params.payload),
  )

  const abortFx = attach({
    source: {
      onAbort: $onAbort,
      abortController: $abortController,
    },
    effect({ onAbort, abortController }) {
      if (abortController) {
        onAbort?.()
        abortController.abort()
      }
    },
  })

  const effectFx = attach({
    source: $abortController,
    async effect(prevAbortController, params: HandlerParams) {
      // Abort previous controller if exists
      if (prevAbortController) {
        await abortFx()
      }

      // Create fresh controller for each run
      const abortController = new AbortController()
      abortControllerUpdated(abortController)

      // made handler effect cause in effect it's allowed to call only effects or only async functions
      return await handlerFx({
        params,
        payload: {
          signal: abortController.signal,
          // save passed callback to call it when aborting
          onAbort: onAbortCbUpdated,
        },
      })
    },
  })

  sample({
    clock: abortControllerUpdated,
    target: $abortController,
  })

  sample({
    clock: onAbortCbUpdated,
    target: $onAbort,
  })

  sample({
    clock: abort,
    target: abortFx,
  })

  sample({
    clock: abortFx.finally,
    target: [$abortController.reinit, $onAbort.reinit],
  })

  return Object.assign(effectFx, { abort })
}