import { createHandledRequest } from '../fetch'
import type { CustomerResponse, WithdrawRequest, WithdrawResponse } from '../types'
import { createToPath } from '../utils'

const basePath = '/customers'
const toPath = createToPath(basePath)

export const getCustomerMeFx = createHandledRequest<void, CustomerResponse>(() => ({
  path: toPath('/me'),
  method: 'GET',
}))

export const withdrawFx = createHandledRequest<WithdrawRequest, WithdrawResponse>((data) => ({
  path: toPath('/withdraw'),
  method: 'POST',
  data,
}))
