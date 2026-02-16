import { attach, createEffect, createEvent, createStore, sample } from 'effector'
import { spread } from 'patronum'
import qs from 'qs'

import { DEV_INIT_DATA, IS_DEV, IS_PROD } from '../constants/app'
import { VIEWPORT_HEIGHT, VIEWPORT_WIDTH } from '../lib/@molecules/dom-api'
import { createHandledEffect } from '../lib/@molecules/handler'
import { Telegram } from '../lib/@organisms/telegram'
import type { AuthRequest } from './types'

const BASE_PATH = 'api'
const VERSION = 'v1'

export const $token = createStore<string | null>(null)
export const $logId = createStore<string | null>(null)

export type FilesData = { files?: File[] }
export type ReqData = Record<string, any> & FilesData
export type BaseRequest = {
  url?: string
  basePath?: string
  version?: string
  path: string
  query?: Record<string, any>
  data?: ReqData
  method: string
  hasFiles?: boolean
  stream?: boolean
  isPublic?: boolean
  token?: string
  logId?: string | null
  mock?: ReqData
  queryStringify?: (query?: Record<string, unknown>) => string
}

export type ErrorRes = Error & { message: string; info: string; status: number }

export const getUrl = (url?: string) => {
  if (url) {
    return url
  }
  if (IS_PROD) {
    return import.meta.env.VITE_BACKEND_URL
  }

  const devBackend = import.meta.env.VITE_DEV_BACKEND_URL ?? ''
  // When page is not on localhost (e.g. opened via tunnel), use same-origin so Vite proxy handles /api → no CORS
  if (typeof window !== 'undefined') {
    try {
      const pageHost = window.location.hostname
      const isLocal = pageHost === 'localhost' || pageHost === '127.0.0.1'
      if (!isLocal && devBackend) return ''
    } catch {
      // ignore URL parse
    }
  }
  return devBackend
}

export type FetchSettings = RequestInit & { path?: string; data?: ReqData }

type FullResponse = {
  data: { [key: string]: unknown }
  headers: Headers
}

export const requestFx = createEffect<BaseRequest, unknown, ErrorRes>(
  async ({
    url,
    basePath = BASE_PATH,
    version = VERSION,
    path,
    query,
    data,
    method,
    stream = false,
    isPublic,
    token,
    logId,
    mock,
    queryStringify,
  }) => {
    if (mock) {
      return mock
    }
    const hasFiles = data ? 'files' in data : false
    const controller = new AbortController()

    const timeoutId = setTimeout(() => controller.abort(), 120000)

    let fetchSettings: FetchSettings = { method, signal: controller.signal, headers: {} }

    if (!isPublic) {
      // TODO: removed for staging
      // if (IS_PROD) {
      //   fetchSettings.credentials = 'include'
      //   fetchSettings = {
      //     ...fetchSettings,
      //     headers: {
      //       ...fetchSettings.headers,
      //       'Access-Control-Allow-Credentials': 'true',
      //       'Access-Control-Allow-Origin': getUrl(),
      //     },
      //   }
      // }

      const headers = fetchSettings.headers as Record<string, string>

      headers['x-aspect-ratio'] = `${VIEWPORT_WIDTH}:${VIEWPORT_HEIGHT}`

      if (token) {
        headers['Authorization'] = token
      }

      if (logId) {
        headers['x-auth-login-id'] = logId
      }

      fetchSettings = {
        ...fetchSettings,
        headers,
      }
    }

    if (data) {
      if (hasFiles) {
        const { files, ...fields } = data
        const formData = new FormData()
        if (fields) {
          for (const name in fields) {
            formData.append(name, fields[name] as string)
          }
        }
        if (files) {
          files.forEach((file: File) => {
            formData.append('files', file, file.name)
          })
          fetchSettings.body = formData
        }
      } else {
        // fetchSettings.body = JSON.stringify(data)
        fetchSettings.body = JSON.stringify(data)
      }
    }
    if (!hasFiles) {
      // @ts-expect-error wtf
      fetchSettings.headers['Content-Type'] = 'application/json'
    }

    const stringifiedQuery = queryStringify ? queryStringify(query) : queryToString(query)

    const fullUrl = `${getUrl(url)}/${basePath}/${version}${path}${stringifiedQuery}`

    const res = await fetch(fullUrl, fetchSettings)

    if (stream) {
      let chunks = ''

      const reader = res.body!.getReader()
      const { done, value } = await reader.read()

      if (done) {
        return chunks
      }

      chunks += new TextDecoder().decode(value)
    } else {
      const result = (await res.json()) as Record<string, unknown>

      clearTimeout(timeoutId)

      if (!res.ok) {
        throw { message: result?.error || '', status: res.status } as ErrorRes
      }

      return {
        headers: res.headers,
        data: result,
      }
    }
  },
)

export function queryToString(query: Record<string, Record<string, unknown> | unknown> | undefined): string {
  if (!query) return ''

  const params = qs.stringify(query, {
    addQueryPrefix: true, // eg. ?queryName=value
    arrayFormat: 'repeat', // eg. ids: [1, 2] => ids=1&ids=2
    allowDots: true, // eg. pageOptions: { page: 1, offset: 10 } => pageOptions.page=1&pageOptions.offset=10
    skipNulls: true,

    // Remove empty strings
    filter: (_, value) => {
      if (value === '') return
      return value
    },
  })

  return params
}

export const authFx = createHandledEffect<void, { headers: Headers }, ErrorRes>(async () => {
  let refId = ''
  const initData = IS_DEV ? DEV_INIT_DATA : Telegram.WebApp.initData

  const data: AuthRequest = {
    init_data: initData,
    ref_id: refId,
  }

  const tgStartParam = Telegram.WebApp.initDataUnsafe.start_param || ''
  const localDevStartParam = (import.meta.env.VITE_DEV_START_PARAM as string) || ''
  const startParam = IS_PROD ? tgStartParam : localDevStartParam

  if (typeof startParam === 'string' && startParam.length > 0) {
    const splitted = startParam.split('_')

    const refIdIndex = splitted.findIndex((v) => v.slice(0, 3) === 'ref')
    if (refIdIndex >= 0) {
      refId = splitted[refIdIndex].slice(3)
    }

    if (refId && refId.length) {
      data.ref_id = refId
    }
  }

  const response = (await requestFx({
    path: '/auth',
    method: 'POST',
    data,
  })) as FullResponse

  const headers = response.headers

  const result = response.data

  return { data: result, headers }
})

const parseAuthHeaders = createEvent<Headers>()

sample({
  clock: authFx.doneData,
  fn: ({ headers }) => ({
    token: headers.get('authorization'),
    headers,
  }),
  target: spread({
    token: $token,
    headers: parseAuthHeaders,
  }),
})

sample({
  clock: parseAuthHeaders,
  fn: (headers) => {
    const logId = headers.get('x-auth-login-id')

    return {
      logId,
    }
  },
  target: spread({
    logId: $logId,
  }),
})

const createRefreshableFx = <A extends BaseRequest, B, C extends ErrorRes>() => {
  const Fx = attach({
    effect: createEffect<A, B, C>(async (params: A) => {
      try {
        const response = (await requestFx(params)) as FullResponse
        const result = response.data as B
        return result
      } catch (err) {
        if ((err as C).status === 401) {
          const { headers } = await authFx()
          const token = headers.get('authorization')
          const updatedParams = { ...params, token }

          const response = (await requestFx(updatedParams)) as FullResponse
          const result = response.data as B
          return result
        } else {
          throw err as C
        }
      }
    }),
  })

  return Fx
}

const selfRefreshableFx = createRefreshableFx()

const backendRequestFx = attach({
  effect: selfRefreshableFx,
  source: { token: $token, logId: $logId },
  mapParams: (data: BaseRequest, { token, logId }) => ({ ...data, token: token ?? '', logId }),
})

export const createRequest = <A extends ReqData | void, B>(handler: (data: A) => BaseRequest) => {
  return createEffect<A, B, ErrorRes>(async (p) => {
    return (await backendRequestFx(handler(p))) as B
  })
}

export const createHandledRequest = <A extends ReqData | void, B>(handler: (data: A) => BaseRequest) => {
  return createHandledEffect<A, B, ErrorRes>(async (p) => {
    return (await backendRequestFx(handler(p))) as B
  })
}
