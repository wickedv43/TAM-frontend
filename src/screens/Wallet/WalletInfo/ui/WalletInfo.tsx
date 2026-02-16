import { useUnit } from 'effector-react'

import { $$CustomerModel } from '@/entities/@atoms/customer'

import { routes } from '@/shared/config/router'

import { ButtonSecondary } from '@/shared/ui/buttons/buttonSecondary'
import { DepositButton } from '@/shared/ui/buttons/depositButton'
import { WithdrawButton } from '@/shared/ui/buttons/withdrawButton'
import { SectionHeading } from '@/shared/ui/headings'

export const WalletInfo = () => {
  const { customerData } = useUnit({
    customerData: $$CustomerModel.$data,
  })

  return (
    <div className="relative mx-auto h-screen w-full">
      <div className="mt-4 flex flex-col px-4">
        <div className="flex w-full flex-col rounded-xl bg-(--color-surface) p-3">
          <p className="text-xs leading-3.75 text-(--color-text-secondary) uppercase">AVAILABLE BALANCE</p>
          <div className="mt-2 flex gap-x-1">
            {' '}
            <span className="text-[28px] font-medium tracking-[-0.02em] text-(--color-text-primary)">{customerData?.ton_balance ?? 0} </span>{' '}
            <span className="text-[28px] font-medium tracking-[-0.02em] text-(--color-text-secondary)/50"> TON </span>
          </div>

          <div className="mt-4 flex gap-x-2">
            <DepositButton onClick={() => routes.wallet.deposit.open()} />

            {customerData?.ton_balance && customerData.ton_balance > 0 ? <WithdrawButton onClick={() => routes.wallet.withdraw.open()} /> : ''}
          </div>
        </div>

        {customerData?.ton_balance_locked && customerData.ton_balance_locked > 0 ? (
          <div className="relative mt-7.5 flex w-full flex-col rounded-xl bg-(--color-surface) p-3">
            <p className="text-xs leading-3.75 text-(--color-text-secondary) uppercase">RESERVED BALANCE</p>
            <div className="mt-2 flex gap-x-1">
              {' '}
              <span className="text-[28px] font-medium tracking-[-0.02em] text-(--color-text-secondary)">
                {customerData?.ton_balance_locked ?? 0}{' '}
              </span>{' '}
              <span className="text-[28px] font-medium tracking-[-0.02em] text-(--color-text-secondary)/50"> TON </span>
            </div>

            <p className="mt-2 text-[8px] leading-2.5 tracking-[-0.02em] text-(--color-text-secondary)">
              This amount is used in your current deals.{' '}
            </p>
            <div className="absolute right-3 bottom-3">
              <ButtonSecondary> My Deals </ButtonSecondary>
            </div>
          </div>
        ) : (
          <div className="abslute flex translate-y-[150%] flex-col items-center justify-center gap-y-2 text-center">
            <SectionHeading
              heading="Start Advertising and Earning"
              imgSrc="/glass.webp"
            />
            <ButtonSecondary onClick={() => routes.marketplace.open()}>See Channel Offers</ButtonSecondary>
          </div>
        )}

        {/* FOOTER */}
        <div className="absolute right-0 bottom-0 w-full px-4 pt-4 pb-5">
          <DepositButton onClick={() => routes.wallet.deposit.open()} />
        </div>
      </div>
    </div>
  )
}
