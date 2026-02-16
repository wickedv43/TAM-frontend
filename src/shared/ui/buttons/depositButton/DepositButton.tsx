import ArrowBottomIcon from '@/shared/assets/icons/arrow-bottom.svg?react'

import { ButtonPrimary } from '../buttonPrimary'

export type DepositButtonProps = {
  onClick: () => void
}

export const DepositButton = (props: DepositButtonProps) => {
  return (
    <ButtonPrimary
      style={{ width: '100%' }}
      {...props}
    >
      <ArrowBottomIcon className="mt-px h-4 w-4 text-(--color-surface)" />
      Deposit
    </ButtonPrimary>
  )
}
