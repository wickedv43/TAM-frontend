import { modelView } from '@/shared/lib/@molecules/factory'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { SectionHeading } from '@/shared/ui/headings/SectionHeading'

import { factory } from '../model'

export const DealAccepted = modelView(factory, ({ model }) => {
  return (
    <div>
      {/* BODY */}
      <div className="mx-4 scroll-mt-5 scroll-pb-10 overflow-scroll pt-5 pb-25 text-(--color-text-primary)">
        <div className="mt-40">
          <SectionHeading
            imgSrc="/talking_head.webp"
            heading="Deal Accepted"
            description={
              <>
                The deal was accepted <br />
                You can publish the post as is <br />
                or contact the advertiser to discuss it.
              </>
            }
          />
        </div>
      </div>

      {/* FOOTER */}
      <div className="fixed bottom-0 w-full px-4 pb-5">
        <ButtonPrimary
          style={{ width: '100%' }}
          onClick={() => model.dealAcceptedToggler.close()}
        >
          Go To The Deal
        </ButtonPrimary>
      </div>
    </div>
  )
})
