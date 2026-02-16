import { chainRoute, type RouteInstance, type RouteParams, type RouteParamsAndQuery } from 'atomic-router'
import { createEffect, createEvent, createStore, sample } from 'effector'
import { condition, not } from 'patronum'
import { createElement, lazy, memo, type ComponentProps, type ComponentType } from 'react'

export type LazyModuleProps<Model, Props extends object = object> = Props & { model: Model }

export type LazyModuleModelParams<
  Params extends RouteParams = Record<string, unknown>,
  StaticDeps extends Record<string, unknown> = Record<string, unknown>,
> = StaticDeps & {
  route: RouteInstance<Params>
}

export const createLazyModule = <
  Params extends RouteParams,
  Model,
  Page extends ComponentType<{ model: Model }>,
  StaticDeps extends Record<string, unknown>,
>({
  route,
  load,
  staticDeps = {} as StaticDeps,
}: {
  route: RouteInstance<Params>
  staticDeps?: StaticDeps
  load: () => Promise<{
    createModel: (params: { route: RouteInstance<Params> } & StaticDeps) => Model | Promise<Model>
    component: Page
  }>
}) => {
  const opened = createEvent<RouteParamsAndQuery<Params>>()
  const loaded = createEvent()

  const moduleLoadedRoute = chainRoute({
    route,
    beforeOpen: opened,
    openOn: loaded,
  })

  let model: Promise<Model> | undefined

  const loadFx = createEffect(async () => {
    const { component, createModel } = await load()

    if (!model) {
      model = Promise.resolve(createModel({ route: moduleLoadedRoute, ...staticDeps }))
    }

    return {
      component,
      model: await model,
    }
  })

  const $isLoaded = createStore(false).on(loaded, () => true)

  condition({
    source: opened,
    if: $isLoaded,
    then: loaded,
    else: loadFx,
  })

  sample({
    clock: loadFx.doneData,
    filter: not($isLoaded),
    target: loaded,
  })

  const LazyComponent = lazy(() =>
    loadFx().then(({ model, component }) => {
      const Component = memo((props: Omit<ComponentProps<Page>, 'model'>) => {
        return createElement(component, { model, ...props })
      })

      Component.displayName = `Lazy${Component.displayName ?? 'Page'}`

      return { default: Component }
    }),
  )

  return {
    LazyComponent,
    moduleLoadedRoute,
  }
}
