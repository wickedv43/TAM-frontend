import clsx from 'clsx'
import { useUnit } from 'effector-react'
import { forwardRef, useState } from 'react'
import DatePicker from 'react-datepicker'

import { formatDDMMYYYY } from '@/shared/lib/@molecules/datetime-utils'
import { modelView } from '@/shared/lib/@molecules/factory'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { Commentary, Label } from '@/shared/ui/components'
import { SectionHeading } from '@/shared/ui/headings/SectionHeading'
import { InputText } from '@/shared/ui/inputs/inputText'
import { Toggle } from '@/shared/ui/toggle'

import { factory } from '../model'

const TIME_PLACEHOLDER = 'e.g. 6:30'

const DealProposeDateInput = forwardRef<HTMLDivElement, { value?: string; placeholder?: string; onClick?: () => void }>(
  ({ value, placeholder, onClick }, ref) => (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick?.()}
      className="mx-auto w-screen cursor-pointer rounded-[100px]"
    >
      <InputText
        value={value}
        placeholder={placeholder}
        readOnly
        wrapperClassName="w-full px-4 "
      />
    </div>
  ),
)
DealProposeDateInput.displayName = 'DealProposeDateInput'

export const DealProposeTime = modelView(factory, ({ model }) => {
  const {
    //
    isDealMessageFxPending,
    isProposeDealTimeFxPending,
  } = useUnit({
    isDealMessageFxPending: model.$isDealMessageFxPending,
    isProposeDealTimeFxPending: model.$isProposeDealTimeFxPending,
  })

  const getMinDate = () => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
  }

  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [timeValue, setTimeValue] = useState('')
  const [amPm, setAmPm] = useState<'AM' | 'PM'>('AM')
  const minDate = getMinDate()

  const handleProposeTime = () => {
    if (!selectedDate) {
      return
    }

    model.proposeDealTimeClicked({
      date: selectedDate,
      time: timeValue,
      am: amPm === 'AM',
    })
  }

  return (
    <div>
      {/* BODY */}
      <div className="mx-4 scroll-mt-5 scroll-pb-10 overflow-scroll pt-5 pb-25 text-(--color-text-primary)">
        <div className="mt-6 mb-7.5">
          <SectionHeading
            imgSrc="/talking_head.webp"
            heading="Propose Time"
            description={
              <>
                Select the time you want to offer the advertiser for posting. <br />
                Before doing so, you need to contact them to determine a time that suits both parties.
              </>
            }
          />
        </div>

        {/* Date Selection */}
        <Label label="DATE" />
        <div className="deal-propose-time-calendar mt-2 mb-2 flex w-full justify-center">
          <div className="">
            <DatePicker
              placeholderText="Select Date"
              selected={selectedDate}
              onChange={(date: Date | null) => setSelectedDate(date ?? null)}
              minDate={minDate}
              showMonthDropdown
              showYearDropdown
              dropdownMode="select"
              calendarClassName={clsx('deal-calendar')}
              popperClassName="deal-calendar-popper"
              useWeekdaysShort
              dateFormat="dd.MM.yyyy"
              customInput={
                <DealProposeDateInput
                  value={selectedDate ? formatDDMMYYYY(selectedDate) : ''}
                  placeholder={formatDDMMYYYY(minDate)}
                />
              }
            />
          </div>
        </div>
        <Commentary commentary="Date on which you propose to publish the post" />

        {/* Time Selection */}
        <div className="mt-7.5 flex flex-col">
          <Label label="TIME" />
          <div className="deal-propose-time-input mx-auto mt-2 mb-2 flex w-full max-w-sm flex-row items-stretch gap-2">
            <div className="min-w-0 flex-1">
              <InputText
                value={timeValue}
                onChange={(e) => setTimeValue(e.target.value)}
                placeholder={TIME_PLACEHOLDER}
                wrapperClassName="!gap-0"
              />
            </div>
            <div className="w-24 shrink-0">
              <Toggle
                option1={{ key: 'AM', label: 'AM' }}
                option2={{ key: 'PM', label: 'PM' }}
                value={amPm}
                onChange={(v) => setAmPm(v as 'AM' | 'PM')}
              />
            </div>
          </div>
          <Commentary commentary="Exact time (e.g. 6:30 PM)" />
        </div>
      </div>

      {/* FOOTER */}

      <div className="fixed bottom-0 flex w-full flex-col gap-4 px-4 pb-5">
        <ButtonPrimary
          alternative
          loading={isDealMessageFxPending}
          style={{ width: '100%' }}
          onClick={() => model.sendMessageClicked()}
        >
          Write message to Channel{' '}
        </ButtonPrimary>
        <ButtonPrimary
          loading={isProposeDealTimeFxPending}
          style={{ width: '100%' }}
          onClick={handleProposeTime}
        >
          Propose Time & Post
        </ButtonPrimary>
      </div>
    </div>
  )
})
