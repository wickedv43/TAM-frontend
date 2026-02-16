import { modelView } from '@/shared/lib/@molecules/factory'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { SectionHeading } from '@/shared/ui/headings/SectionHeading'

import { factory } from '../model'

export const DealPublicationAwaiting = modelView(factory, ({ model }) => {
  return (
    <div>
      {/* BODY */}
      <div className="mx-4 scroll-mt-5 scroll-pb-10 overflow-scroll pt-5 pb-25 text-(--color-text-primary)">
        <div className="mt-40">
          <SectionHeading
            imgSrc="/dizzy_telemoji.webp"
            heading="Deal Publication Awaiting"
            description={
              <>
                The deal is awaiting publication <br />
              </>
            }
          />
        </div>
      </div>

      {/* FOOTER */}
      <div className="fixed bottom-0 w-full px-4 pb-5">
        <ButtonPrimary
          style={{ width: '100%' }}
          onClick={() => model.dealPublicationAwaitingToggler.close()}
        >
          Ok
        </ButtonPrimary>
      </div>
    </div>
  )
})
