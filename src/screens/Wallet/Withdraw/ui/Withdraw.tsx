import { useUnit } from 'effector-react'
import { useState } from 'react'

import { $$CustomerModel } from '@/entities/@atoms/customer'

import { modelView } from '@/shared/lib/@molecules/factory'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { AddressInput } from '@/shared/ui/inputs/AddressInput'
import { CurrencyInput } from '@/shared/ui/inputs/CurrencyInput'

import { factory, WITHDRAWAL_FEE } from '../model'

export const Withdraw = modelView(factory, ({ model }) => {
  const {
    //
    // customerData,
    isWithdrawFxPending,
  } = useUnit({
    customerData: $$CustomerModel.$data,
    isWithdrawFxPending: model.$isWithdrawFxPending,
  })

  const [withdrawalAddress, setWithdrawalAddress] = useState<string>('')
  const [withdrawalAmount, setWithdrawalAmount] = useState<string>('')
  // const balance = customerData?.ton_balance ?? 0

  return (
    <div className="mx-auto h-screen w-full px-4">
      <div className="mt-4 flex w-full flex-col rounded-xl bg-(--color-surface) p-3">
        <h2 className="text-center text-base leading-4.75 font-medium tracking-[-0.02em] text-(--color-text-primary)">Withdraw</h2>
        <p className="mt-1 mb-14 text-center text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-primary)">
          To withdraw share us <br />
          your TON address below
        </p>
        {/* <h1 className="text-(--color-primary)">Available to withdraw: {balance} TON</h1> */}
        <div className="flex flex-col gap-y-7.5">
          <AddressInput
            wrapperClassName="border border-(--color-text-secondary)/25 rounded-full"
            label="WITHDRAWAL ADDRESS "
            placeholder="Enter your address to withdraw TON"
            commentary="This is the address we'll send the funds to"
            value={withdrawalAddress}
            onChange={(e) => setWithdrawalAddress(e.target.value)}
          />

          <CurrencyInput
            label="TON AMOUNT"
            placeholder="Enter amount"
            commentary={`Withdrawal fee is ${WITHDRAWAL_FEE} TON`}
            value={withdrawalAmount}
            onChange={(e) => setWithdrawalAmount(e.target.value)}
          />

          <ButtonPrimary
            alternative
            loading={isWithdrawFxPending}
            onClick={() => model.withdraw({ amount: Number(withdrawalAmount), to_address: withdrawalAddress })}
            disabled={isWithdrawFxPending}
          >
            Withdraw
          </ButtonPrimary>
        </div>
      </div>
    </div>
  )
})
