import { useUnit } from 'effector-react'

import { DealStatus } from '@/shared/api/types'

import { formatTimeToAmPm, parseUtcPreferableToAppTz, parseUtcRfc3339ToAppTz } from '@/shared/lib/@molecules/datetime-utils'
import { modelView } from '@/shared/lib/@molecules/factory'
import { parsePriceKey, toTextPreview } from '@/shared/lib/@molecules/text-utils'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { ButtonSecondary } from '@/shared/ui/buttons/buttonSecondary'
import { Card } from '@/shared/ui/cards/Card'
import { Label } from '@/shared/ui/components'
import { DangerousButton } from '@/shared/ui/components/DangerousButton'
import { StatusBadge } from '@/shared/ui/status'

import { DEAL_SIDE, factory } from '../model'
import { DealAccepted } from './DealAccepted'
import { DealCanceled } from './DealCanceled'
import { DealProposeTime } from './DealProposeTime'
import { DealPublicationAwaiting } from './DealPublicationAwaiting'
import { DealSent } from './DealSent'
import { DealTimeProposed } from './DealTimeProposed'

export const DealDetails = modelView(factory, ({ model }) => {
  const {
    //
    deal,
    dealSide,
    isDealSentOpen,
    isDealCancelledOpen,
    isDealAcceptedOpen,
    isDealProposeTimeOpen,
    isDealTimeProposedOpen,
    isDealPublicationAwaitingOpen,
    dealExpiresAfter,
    isDealMessageFxPending,
    isAcceptDealFxPending,
    isCancelDealFxPending,
    isGetDealDataFxPending,
    isApproveDealDataFxPending,
  } = useUnit({
    deal: model.$deal,
    dealSide: model.$dealSide,
    isDealSentOpen: model.dealSentToggler.$isOpen,
    isDealCancelledOpen: model.dealCanceledToggler.$isOpen,
    isDealAcceptedOpen: model.dealAcceptedToggler.$isOpen,
    isDealProposeTimeOpen: model.dealProposeTimeToggler.$isOpen,
    isDealTimeProposedOpen: model.dealTimeProposedToggler.$isOpen,
    isDealPublicationAwaitingOpen: model.dealPublicationAwaitingToggler.$isOpen,
    dealExpiresAfter: model.$dealExpiresAfter,
    isDealMessageFxPending: model.$isDealMessageFxPending,
    isAcceptDealFxPending: model.$isAcceptDealFxPending,
    isCancelDealFxPending: model.$isCancelDealFxPending,
    isGetDealDataFxPending: model.$isGetDealDataFxPending,
    isApproveDealDataFxPending: model.$isApproveDealDataFxPending,
  })

  if (!deal) {
    return null
  }

  if (isDealSentOpen) {
    return <DealSent model={model} />
  }

  if (isDealCancelledOpen) {
    return <DealCanceled model={model} />
  }

  if (isDealAcceptedOpen) {
    return <DealAccepted model={model} />
  }

  if (isDealProposeTimeOpen) {
    return <DealProposeTime model={model} />
  }

  if (isDealTimeProposedOpen) {
    return <DealTimeProposed model={model} />
  }

  if (isDealPublicationAwaitingOpen) {
    return <DealPublicationAwaiting model={model} />
  }

  const pref = deal.target.preferable_datetime
  const prefAppTz = parseUtcPreferableToAppTz(pref?.date_from, pref?.date_to, pref?.time_from, pref?.time_to)
  const timeFrom = prefAppTz.time_from ?? '00:00'
  const timeTo = prefAppTz.time_to ?? '24:00'
  const isAnyTime = timeFrom === '00:00' && timeTo === '24:00'
  const isOneTime = timeFrom === timeTo

  let hasPublicationTime = false
  let publicationDate = ''
  let publicationTime = ''

  if (deal.publication_time && deal.publication_time.length > 0) {
    hasPublicationTime = true
    const parsed = parseUtcRfc3339ToAppTz(deal.publication_time)
    publicationDate = parsed.date
    publicationTime = parsed.time
  }

  return (
    <div>
      {/* BODY */}
      <div className="mx-4 scroll-mt-5 scroll-pb-10 overflow-scroll pt-5 pb-25">
        <Label label="DEAL DETAILS" />

        <div className="flex flex-col gap-y-3">
          {/* status and deadline */}
          <div className="mt-2 flex w-full gap-x-3">
            <Card className="flex basis-1/2 flex-col gap-y-1 text-(--color-text-primary)">
              <h2 className="text-xs">Status</h2>
              {/* <div className="w-fit rounded-md bg-[#FFE3B3] p-0.5 text-xs leading-3.75 tracking-[-0.05em] text-[#C26A00]">PENDING</div> */}
              <StatusBadge status={deal.status} />
            </Card>
            {![
              //
              DealStatus.CANCELED,
              DealStatus.EXPIRED,
              DealStatus.TERMS_VIOLATED,
              DealStatus.COMPLETED,
              DealStatus.PUBLISHED,
              DealStatus.AWAITING_PUBLICATION,
            ].includes(deal.status) &&
              dealExpiresAfter && (
                <Card className="flex basis-1/2 flex-col gap-y-2 text-(--color-text-primary)">
                  <h2 className="text-xs">Cancellation after</h2>
                  <div className="text-xs leading-3.75 text-(--color-text-secondary)">{dealExpiresAfter}</div>
                </Card>
              )}
          </div>

          {/* Post text and brief text */}
          <Card className="flex flex-col">
            <div className="flex flex-col gap-y-4 border-b border-(--color-text-secondary)/10 pb-2">
              <div className="flex flex-col">
                <h2 className="text-base leading-4.75 font-medium tracking-[-0.02em] text-(--color-text-primary)">Post Text Preview</h2>
                {deal.target.post_data?.message_text && (
                  <p className="mt-1 max-w-65.25 text-sm tracking-[-0.02em] text-(--color-text-secondary)">
                    {toTextPreview(deal.target.post_data.message_text)}
                  </p>
                )}
              </div>
              {/* <div className="flex flex-col">
                <h2 className="text-base leading-4.75 font-medium tracking-[-0.02em] text-(--color-text-primary)">Brief</h2>
                <p className="mt-1 max-w-65.25 text-sm tracking-[-0.02em] text-(--color-text-secondary)">
                  Advertise our new items and gear Best time to publish is 3 - 5 PM. Also please consider that all...
                </p>
              </div> */}
            </div>
            <div className="mt-3 flex justify-end">
              <ButtonSecondary
                loading={isGetDealDataFxPending}
                onClick={() => model.getDealDataClicked()}
              >
                {' '}
                View Full{' '}
              </ButtonSecondary>
            </div>
          </Card>

          {/* preferable publication time */}
          <Card className="flex flex-col gap-y-1">
            <h2 className="text-xs text-(--color-text-primary)">
              {hasPublicationTime
                ? deal.status === DealStatus.AWAITING_PUBLICATION
                  ? 'Scheduled Publication Time'
                  : deal.status === DealStatus.PUBLISHED
                    ? 'Publication Time'
                    : 'Proposed Publication Time'
                : 'Preferable Publication Time'}
            </h2>
            <div className="text-(--color-text-secondary)">
              <span className="text-[20px] leading-6 font-semibold tracking-[-0.02em]">
                {' '}
                {hasPublicationTime ? (
                  publicationDate
                ) : (
                  <>
                    {prefAppTz.date_from ?? 'ASAP'}
                    {prefAppTz.date_to ? ` - ${prefAppTz.date_to}` : ''}
                  </>
                )}
              </span>
              <span className="text-xs leading-3.75 tracking-[-0.02em]">
                {' at '}
                {hasPublicationTime ? (
                  publicationTime
                ) : (
                  <>
                    {isAnyTime ? 'Any time' : isOneTime ? formatTimeToAmPm(timeFrom) : `${formatTimeToAmPm(timeFrom)} - ${formatTimeToAmPm(timeTo)}`}
                  </>
                )}
              </span>
            </div>
          </Card>

          {/* posting type and price  */}
          <div className="flex w-full gap-x-3">
            <Card className="flex basis-1/2 flex-col gap-y-1">
              <h2 className="text-xs text-(--color-text-primary)">Deal Type</h2>
              <div className="text-(--color-text-secondary)">
                <span className="text-[20px] leading-6 font-semibold tracking-[-0.02em]">{parsePriceKey(deal.target_type)}</span>{' '}
              </div>
            </Card>
            <Card className="flex basis-1/2 flex-col gap-y-1">
              <h2 className="text-xs text-(--color-text-primary)">Price</h2>
              <div className="text-(--color-text-secondary)">
                <span className="text-[20px] leading-6 font-semibold tracking-[-0.02em]">{deal.ton_price}</span>{' '}
                <span className="text-sm leading-4.25 tracking-[-0.02em] text-(--color-primary)/50"> TON</span>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="fixed bottom-0 w-full border-t border-(--color-text-secondary)/10 bg-(--color-bg) px-4 pt-4 pb-5">
        {deal.status === DealStatus.PENDING &&
          (() => {
            switch (dealSide) {
              case DEAL_SIDE.ADVERTISER:
                return (
                  <div className="flex flex-col space-y-5">
                    <p className="animate-pulse text-center text-sm text-(--color-text-secondary)">Waiting for channel to accept deal</p>
                    <DangerousButton onClick={() => model.cancelDealClicked()}> Cancel Deal </DangerousButton>
                  </div>
                )
              case DEAL_SIDE.CHANNEL_MANAGER:
                return (
                  <div className="flex gap-3">
                    <ButtonPrimary
                      loading={isAcceptDealFxPending}
                      style={{ width: '100%' }}
                      onClick={() => model.acceptDealClicked()}
                    >
                      Accept Deal{' '}
                    </ButtonPrimary>
                    <ButtonPrimary
                      loading={isCancelDealFxPending}
                      alternative
                      style={{ width: '100%' }}
                      onClick={() => model.cancelDealClicked()}
                    >
                      Reject Deal{' '}
                    </ButtonPrimary>
                  </div>
                )
              default:
                return null
            }
          })()}

        {deal.status === DealStatus.IN_PROGRESS && (
          <ButtonPrimary
            style={{ width: '100%', marginBottom: '8px' }}
            onClick={() => model.dealProposeTimeToggler.open()}
          >
            Accept Post & Send{' '}
          </ButtonPrimary>
        )}

        {deal.status === DealStatus.AWAITING_APPROVAL_TIME &&
          (() => {
            switch (dealSide) {
              case DEAL_SIDE.ADVERTISER:
                return (
                  <div className="mb-2 flex flex-col gap-2">
                    <ButtonPrimary
                      loading={isApproveDealDataFxPending}
                      style={{ width: '100%' }}
                      onClick={() => model.approveDealDataClicked()}
                    >
                      Accept Time & Schedule Post{' '}
                    </ButtonPrimary>
                    <ButtonPrimary
                      // loading={isCancelDealFxPending}
                      alternative
                      style={{ width: '100%' }}
                      // TODO: add decline time proposal action
                      // onClick={() => model.cancelDealClicked()}
                    >
                      Decline Time Proposal{' '}
                    </ButtonPrimary>
                  </div>
                )
              case DEAL_SIDE.CHANNEL_MANAGER:
                return (
                  <p className="animate-pulse text-center text-sm text-(--color-text-secondary)">Waiting for advertiser to accept time proposal</p>
                )
              default:
                return null
            }
          })()}

        {deal.status === DealStatus.AWAITING_PUBLICATION && (
          <p className="animate-pulse text-center text-sm text-(--color-text-secondary)">Post will be published at the scheduled time</p>
        )}

        {deal.status === DealStatus.PUBLISHED && (
          <p className="text-sm text-(--color-text-secondary)">
            Post was published. <br />
            Now the post should be in the feed at the scheduled time. <br />
            Funds will be transferred if all conditions are met
          </p>
        )}

        {[
          //
          DealStatus.DISCUSSION,
          DealStatus.IN_PROGRESS,
          DealStatus.AWAITING_APPROVAL,
          DealStatus.AWAITING_APPROVAL_TIME,
          DealStatus.AWAITING_PUBLICATION,
          DealStatus.PUBLISHED,
        ].includes(deal.status) && (
          <>
            <DangerousButton onClick={() => model.cancelDealClicked()}> Cancel Deal </DangerousButton>
            <ButtonPrimary
              alternative
              loading={isDealMessageFxPending}
              style={{ width: '100%' }}
              onClick={() => model.sendMessageClicked()}
            >
              Write message to Channel{' '}
            </ButtonPrimary>
          </>
        )}
      </div>
    </div>
  )
})
