import { createHandledRequest } from '../fetch'
import type {
  AddChannelRequest,
  ChannelResponse,
  ChannelResponseWithoutStats,
  GetChannelResponse,
  ListChannelsRequest,
  ListChannelsResponse,
  ProvideChannelDataRequest,
} from '../types'
import { createToPath } from '../utils'

const basePath = '/channels'
const toPath = createToPath(basePath)

export const getChannelFx = createHandledRequest<{ id: string }, GetChannelResponse>((params) => ({
  path: toPath(`/${params.id}`),
  method: 'GET',
}))

export const getChannelsListFx = createHandledRequest<ListChannelsRequest, ListChannelsResponse>((params) => ({
  path: toPath('/list-channels'),
  method: 'GET',
  query: params,
}))

export const addChannelFx = createHandledRequest<AddChannelRequest, ChannelResponseWithoutStats>((data) => ({
  path: toPath('/add-channel'),
  method: 'POST',
  data,
}))

export const provideChannelDataFx = createHandledRequest<ProvideChannelDataRequest, ChannelResponse>((data) => ({
  path: toPath('/provide-channel-data'),
  method: 'POST',
  data,
}))
