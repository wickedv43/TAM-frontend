import { routes } from '@/shared/config/router'

import { modelView } from '@/shared/lib/@molecules/factory'

import { ButtonSecondary } from '@/shared/ui/buttons/buttonSecondary'
import { SectionHeading } from '@/shared/ui/headings'

import { factory } from '../model'

export const NoDeals = modelView(factory, () => {
  return (
    <div className="relative mx-auto h-screen w-full">
      <div className="mt-40 flex flex-col items-center justify-center">
        <SectionHeading
          imgSrc="/dotted-line-face_1fae5.webp"
          heading="No deals yet"
          description={
            <>
              Your deals will appear here <br />
              once you start collaborating with channels.
            </>
          }
        />
        <div className="mt-4">
          <ButtonSecondary onClick={() => routes.marketplace.open()}> Start a deal</ButtonSecondary>
        </div>
      </div>
    </div>
  )
})
