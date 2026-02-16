import { useUnit } from 'effector-react'

import SendTextIcon from '@/shared/assets/icons/send.svg?react'

import { modelView } from '@/shared/lib/@molecules/factory'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { Label } from '@/shared/ui/components'
import { Description } from '@/shared/ui/components/Description'
import { SectionHeading } from '@/shared/ui/headings/SectionHeading'

import { DEAL_STATES, factory } from '../model'

export const DealDataUploading = modelView(factory, ({ model }) => {
  const { isSendDealDataFxPending, deal } = useUnit({
    isSendDealDataFxPending: model.$isSendDealDataFxPending,
    deal: model.$deal,
  })

  if (!deal) {
    return null
  }

  const hasPostText = deal.target.post_data?.message_text && deal.target.post_data.message_text.length > 0
  const hasPostMedia = deal.target.post_data?.message_images && deal.target.post_data.message_images.length > 0
  const postDataUploaded = hasPostText || hasPostMedia

  return (
    <div>
      {/* BODY */}
      <div className="mx-4 scroll-mt-5 scroll-pb-10 overflow-scroll pt-5 pb-25 text-(--color-text-primary)">
        <SectionHeading
          imgSrc="/speech-balloon_1f4ac.webp"
          heading="Post Text"
          description={
            <>
              Upload the post text <br />
              you want the channel to publish
            </>
          }
        />

        {/* BUTTONS */}
        <div className="mt-7.5 flex flex-col space-y-2">
          <Label label="POSTING TEXT PREVIEW" />

          {postDataUploaded && (
            <Description
              maxLines={3}
              description={hasPostText ? deal.target.post_data!.message_text! : 'Only media was uploaded'}
            />
          )}
          <ButtonPrimary
            // alternative={postDataUploaded}
            style={{ alignItems: 'center' }}
            loading={isSendDealDataFxPending}
            onClick={() => model.sendDealDataClicked()}
          >
            <SendTextIcon className="mr-1" /> {postDataUploaded ? 'Send Another Text' : 'Send Posting Text'}
          </ButtonPrimary>

          <p className="px-4 text-[8px] leading-2.5 tracking-[-0.02em] text-(--color-text-secondary)">
            This text will be posted to the channel (via Bot).
          </p>
        </div>
        {/* @TODO: Disable for MVP */}
        {/* <div className="mt-7.5">
          <InputCommentary
            placeholder="Posting rules, best time to publish, restrictions, etc."
            label="COMMENT (OPTIONAL)"
            commentary="This will be visible to advertisers before they send a request."
            id="channel_description"
            name="channel_description"
          />
        </div> */}
      </div>

      {/* FOOTER */}
      {postDataUploaded && (
        <div className="fixed bottom-0 w-full px-4 pb-5">
          <ButtonPrimary
            style={{ width: '100%' }}
            onClick={() => model.setState(DEAL_STATES.SELECT_TIME)}
          >
            Next{' '}
          </ButtonPrimary>
        </div>
      )}
    </div>
  )
})
