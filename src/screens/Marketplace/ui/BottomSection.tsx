import type { BottomSectionProps } from '@/widgets/@layouts/HeaderNavbarLayout'

import PlusCircleIcon from '@/shared/assets/icons/plus-circle.svg?react'
import { routes } from '@/shared/config/router'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'

export const BottomSection = ({ navbar }: BottomSectionProps) => {
  return (
    <div
      className={`relative ${navbar ? 'bottom-25' : ''} z-40 basis-10/10 border-t border-(--color-text-secondary)/10 bg-(--color-bg) pt-3 pr-4 pl-4`}
    >
      <div className="mx-auto flex gap-x-2">
        <ButtonPrimary
          type="button"
          onClick={() => routes.channels.my.open()}
          style={{ flex: '1' }}
        >
          My Channels
        </ButtonPrimary>
        <ButtonPrimary
          type="button"
          onClick={() => routes.channels.new.open()}
          style={{ width: '51px', height: '51px', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <PlusCircleIcon className="h-5 w-5 text-(--color-surface)" />
        </ButtonPrimary>
      </div>
    </div>
  )
}
