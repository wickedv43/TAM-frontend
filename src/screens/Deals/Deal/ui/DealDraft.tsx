import { useUnit } from 'effector-react'

import { modelView } from '@/shared/lib/@molecules/factory'
import { toasts } from '@/shared/lib/@organisms/toasts'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { SectionHeading } from '@/shared/ui/headings'

import { DEAL_STATES, factory } from '../model'
import { DealBriefUploading } from './DealBriefUploading'
import { DealDataUploading } from './DealDataUploading'
import { DealTimeSelection } from './DealTimeSelection'

export const DealDraft = modelView(factory, ({ model }) => {
  const { state } = useUnit({
    state: model.$state,
  })

  switch (state) {
    case DEAL_STATES.DRAFT:
      return (
        <div>
          {/* BODY */}
          <div className="scroll-mt-5 scroll-pb-10 overflow-scroll pt-5 pb-25 text-(--color-text-primary)">
            <SectionHeading
              imgSrc="/speech-balloon_1f4ac.webp"
              heading="Post Content"
              description={
                <>
                  Do you already have text to post <br />
                  or would you like to send <br />a brief for creative production?
                </>
              }
            />

            {/* BUTTONS */}
            <div className="mt-7.5 flex w-full flex-col px-4">
              <div className="flex w-full flex-col">
                <ButtonPrimary
                  style={{ width: '100%' }}
                  // disabled
                  // onClick={() => model.setState(DEAL_STATES.SEND_BRIEF)}
                  onClick={() => toasts.warning('Disabled for MVP')}
                >
                  I Want To Send A Brief
                </ButtonPrimary>
                <p className="mt-2 px-4 text-[8px] leading-2.5 tracking-[-0.02em] text-(--color-text-secondary)">
                  The channel will create the post based on your brief.
                </p>
              </div>
              <div className="mt-7.5 flex w-full flex-col">
                <ButtonPrimary
                  style={{ width: '100%' }}
                  onClick={() => model.setState(DEAL_STATES.SEND_DATA)}
                >
                  I Have A Post Text
                </ButtonPrimary>
                <p className="mt-2 px-4 text-[8px] leading-2.5 tracking-[-0.02em] text-(--color-text-secondary)">
                  The channel will publish your text as is.
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    case DEAL_STATES.SEND_BRIEF:
      return <DealBriefUploading model={model} />
    case DEAL_STATES.SEND_DATA:
      return <DealDataUploading model={model} />
    case DEAL_STATES.SELECT_TIME:
      return <DealTimeSelection model={model} />
  }
})
