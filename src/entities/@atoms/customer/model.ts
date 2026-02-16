import { attach, createEvent, createStore, sample } from 'effector'

import { customerApi } from '@/shared/api/customer'
import type { CustomerResponse } from '@/shared/api/types'

import { modelFactory } from '@/shared/lib/@molecules/factory'
import { Telegram } from '@/shared/lib/@organisms/telegram'

export const CustomerModel = modelFactory(() => {
  const load = createEvent()
  const loaded = createEvent()

  const getCustomerMeFx = attach({ effect: customerApi.getCustomerMeFx })

  const $initData = createStore<string>(Telegram.WebApp.initData)
  const $data = createStore<CustomerResponse | null>(null)

  sample({
    clock: load,
    target: getCustomerMeFx,
  })

  sample({
    clock: getCustomerMeFx.doneData,
    target: [$data, loaded],
  })

  // sample({
  //   clock: $data.updates,
  //   fn: (data) => console.log(data),
  // })

  return {
    load,
    loaded,
    //
    $initData,
    $data,
  }
})

export const $$CustomerModel = CustomerModel.createModel()
