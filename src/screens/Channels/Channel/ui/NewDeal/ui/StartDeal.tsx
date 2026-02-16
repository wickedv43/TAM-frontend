import { useUnit } from 'effector-react'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { PriceList } from '@/shared/ui/components/PriceList'
import { ChannelHeader } from '@/shared/ui/headings/ChannelHeader'
import { SectionHeading } from '@/shared/ui/headings/SectionHeading'

import { factory } from '../../../model'

export const StartDeal = () => {
  const model = factory.useModel()
  const {
    //
    channel,
    newDealTargetType,
    isOfferDealLoading,
  } = useUnit({
    channel: model.$channel,
    newDealTargetType: model.$newDealTargetType,
    isOfferDealLoading: model.$isOfferDealLoading,
  })

  return (
    <div className="relative mx-auto flex h-screen flex-col bg-(--color-bg)">
      <ChannelHeader {...channel} />

      {/* BODY */}
      <div className="mx-4 scroll-mt-5 scroll-pb-10 overflow-scroll pt-5 pb-25 text-(--color-text-primary)">
        <SectionHeading
          imgSrc="/money_telemoji.webp"
          heading="Choose Price Option"
          description={
            <>
              You must select one type <br />
              of order you want to place
            </>
          }
        />

        <PriceList
          prices={channel.prices}
          onSelect={(priceKey) => model.setNewDealTargetType(priceKey)}
          selectedPriceKey={newDealTargetType ?? undefined}
        />
      </div>

      {newDealTargetType && (
        <div className="fixed bottom-0 w-full px-4 pb-5">
          <ButtonPrimary
            loading={isOfferDealLoading}
            onClick={() => model.offerDealClicked()}
            style={{ width: '100%' }}
          >
            Next{' '}
          </ButtonPrimary>
        </div>
      )}
    </div>
  )
}
