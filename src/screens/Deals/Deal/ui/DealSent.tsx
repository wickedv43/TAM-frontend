import { useUnit } from 'effector-react'

import { modelView } from '@/shared/lib/@molecules/factory'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { SectionHeading } from '@/shared/ui/headings/SectionHeading'

import { factory } from '../model'

export const DealSent = modelView(factory, ({ model }) => {
  const { deal } = useUnit({
    deal: model.$deal,
  })

  if (!deal) {
    return null
  }

  return (
    <div>
      {/* BODY */}
      <div className="mx-4 scroll-mt-5 scroll-pb-10 overflow-scroll pt-5 pb-25 text-(--color-text-primary)">
        <div className="mt-40">
          <SectionHeading
            imgSrc="/dizzy_telemoji.webp"
            heading="Deal Sent"
            description={
              <>
                Your request has been sent to the channel <br />
                Once they confirm, the deal will move forward
              </>
            }
          />
        </div>
      </div>

      {/* FOOTER */}
      <div className="fixed bottom-0 w-full px-4 pb-5">
        <ButtonPrimary
          style={{ width: '100%' }}
          onClick={() => model.dealSentToggler.close()}
        >
          All Right
        </ButtonPrimary>
      </div>
    </div>
  )
})
