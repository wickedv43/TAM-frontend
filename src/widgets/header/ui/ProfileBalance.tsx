import { useUnit } from 'effector-react'

import { $$CustomerModel } from '@/entities/@atoms/customer'

import PlusCircleIcon from '@/shared/assets/icons/plus-circle.svg?react'
import { routes } from '@/shared/config/router'

export const ProfileBalance = () => {
  const { customerData } = useUnit({
    customerData: $$CustomerModel.$data,
  })

  return (
    <div
      className="flex items-center rounded-full border-(--color-surface) bg-(--color-surface)/80 py-0.5 pl-0.5 text-sm leading-4.25 font-medium tracking-[-0.02em] text-(--color-text-secondary)/50 duration-300 active:scale-[102%]"
      onClick={() => routes.wallet.info.open()}
    >
      <img
        className="h-6.25 w-6.25 rounded-full"
        src={customerData?.tg_picture ?? '/pfp_profile_test.png'}
        alt="pfp"
      />
      <span className="mr-1 ml-2">{customerData?.ton_balance.toFixed(2) ?? '0.00'} TON</span>
      <PlusCircleIcon className="mr-1.25 h-4.75 w-4.75 text-(--color-text-secondary) opacity-50" />
    </div>
  )
}
