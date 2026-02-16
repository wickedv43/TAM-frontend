import { createHandledRequest } from '../fetch'
import type {
  ApproveAndProposeTimeRequest,
  DealMessageRequest,
  DealRequest,
  DealResponse,
  DealWithChannelResponse,
  ListDealsRequest,
  ListDealsWithChannelResponse,
  MakeDealRequest,
  OfferDealRequest,
  SendDealDataRequest,
} from '../types'
import { createToPath } from '../utils'

const basePath = '/deals'
const toPath = createToPath(basePath)

export const getDealsListFx = createHandledRequest<ListDealsRequest, ListDealsWithChannelResponse>((params) => ({
  path: toPath('/list'),
  method: 'GET',
  query: params,
}))

export const getDealFx = createHandledRequest<{ id: string }, DealWithChannelResponse>((params) => ({
  path: toPath(`/${params.id}`),
  method: 'GET',
}))

export const offerDealFx = createHandledRequest<OfferDealRequest, DealResponse>((data) => ({
  path: toPath('/offer-deal'),
  method: 'POST',
  data,
}))

export const sendDealDataFx = createHandledRequest<SendDealDataRequest, void>((data) => ({
  path: toPath('/send-deal-data'),
  method: 'POST',
  data,
}))

export const makeDealFx = createHandledRequest<MakeDealRequest, void>((data) => ({
  path: toPath('/make-deal'),
  method: 'POST',
  data,
}))

export const dealMessageFx = createHandledRequest<DealMessageRequest, void>((data) => ({
  path: toPath('/deal-message'),
  method: 'POST',
  data,
}))

export const cancelDealFx = createHandledRequest<DealRequest, void>((data) => ({
  path: toPath('/cancel-deal'),
  method: 'POST',
  data,
}))

export const acceptDealFx = createHandledRequest<DealRequest, void>((data) => ({
  path: toPath('/accept-deal'),
  method: 'POST',
  data,
}))

export const getDealDataFx = createHandledRequest<DealRequest, void>((data) => ({
  path: toPath('/get-deal-data'),
  method: 'POST',
  data,
}))

export const approveAndProposeTimeFx = createHandledRequest<ApproveAndProposeTimeRequest, void>((data) => ({
  path: toPath('/approve-and-propose-time'),
  method: 'POST',
  data,
}))

export const approveDealDataFx = createHandledRequest<DealRequest, void>((data) => ({
  path: toPath('/approve-deal-data'),
  method: 'POST',
  data,
}))

export const declineDealTimeFx = createHandledRequest<DealRequest, void>((data) => ({
  path: toPath('/decline-deal'),
  method: 'POST',
  data,
}))
