import { ArrowTopIcon } from '@/shared/assets/icons'

import { ButtonPrimary } from '../buttonPrimary'

export type WithdrawButtonProps = {
  onClick: () => void
}

export const WithdrawButton = (props: WithdrawButtonProps) => {
  return (
    <ButtonPrimary
      alternative
      style={{ width: '100%' }}
      {...props}
    >
      <ArrowTopIcon className="mt-px h-4 w-4 text-(--color-text-secondary)" />
      Withdraw
    </ButtonPrimary>
  )
}
