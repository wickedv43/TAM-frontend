import { attach, createEvent, sample } from 'effector'

import { $$CustomerModel } from '@/entities/@atoms/customer'

import { router } from '@/shared/config/router'

import { customerApi } from '@/shared/api/customer'
import type { WithdrawRequest } from '@/shared/api/types'

import { modelFactory } from '@/shared/lib/@molecules/factory'
import type { LazyModuleModelParams } from '@/shared/lib/@molecules/lazy-module'
import { Telegram } from '@/shared/lib/@organisms/telegram'
import { createToastOnError, toasts } from '@/shared/lib/@organisms/toasts'

export const WITHDRAWAL_FEE = 0.01

export const factory = modelFactory(({ route }: LazyModuleModelParams) => {
  sample({
    clock: Telegram.mainButtonClicked,
    filter: route.$isOpened,
    target: router.back,
  })

  const withdraw = createEvent<WithdrawRequest>()

  const withdrawFx = attach({ effect: customerApi.withdrawFx })
  createToastOnError(withdrawFx)

  const $isWithdrawFxPending = withdrawFx.pending

  sample({
    clock: route.opened,
    fn: () => console.log('Withdraw route opened'),
  })

  sample({
    clock: withdraw,
    target: withdrawFx,
  })

  sample({
    clock: withdrawFx.done,
    target: [$$CustomerModel.load, toasts.success.prepend(() => 'Withdrawal requested successfully')],
  })

  return {
    withdraw,
    $isWithdrawFxPending,
  }
})
