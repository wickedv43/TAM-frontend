import clsx from 'clsx'
import { useUnit } from 'effector-react'
import { forwardRef, useState } from 'react'
import DatePicker from 'react-datepicker'
import RangeSlider from 'react-range-slider-input'

import { formatDDMMYYYY, formatHoursToAmPm, isSameDay } from '@/shared/lib/@molecules/datetime-utils'
import { modelView } from '@/shared/lib/@molecules/factory'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { Label } from '@/shared/ui/components'
import { SectionHeading } from '@/shared/ui/headings/SectionHeading'
import { InputText } from '@/shared/ui/inputs/inputText'

import { factory } from '../model'

const DealDateRangeInput = forwardRef<
  HTMLDivElement,
  {
    startDate: Date | null
    endDate: Date | null
    minDate: Date
    onClick?: () => void
  }
>(({ startDate, endDate, minDate, onClick }, ref) => {
  const minEnd = new Date(minDate)
  minEnd.setDate(minEnd.getDate() + 3)

  const leftValue = startDate ? formatDDMMYYYY(startDate) : ''
  const rightValue = endDate ? formatDDMMYYYY(endDate) : startDate ? formatDDMMYYYY(startDate) : ''

  const leftPlaceholder = formatDDMMYYYY(minDate)
  const rightPlaceholder = formatDDMMYYYY(minEnd)

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick?.()}
      className="deal-date-range-input mx-auto flex w-full max-w-sm cursor-pointer flex-row items-center justify-center gap-2"
    >
      <div className="min-w-0 flex-1">
        <InputText
          value={leftValue}
          placeholder={leftPlaceholder}
          readOnly
          wrapperClassName="!gap-0"
        />
      </div>
      <span className="shrink-0 text-[var(--color-text-secondary)]">–</span>
      <div className="min-w-0 flex-1">
        <InputText
          value={rightValue}
          placeholder={rightPlaceholder}
          readOnly
          wrapperClassName="!gap-0"
        />
      </div>
    </div>
  )
})

DealDateRangeInput.displayName = 'DealDateRangeInput'

export const DealTimeSelection = modelView(factory, ({ model }) => {
  const { isMakeDealFxPending } = useUnit({
    isMakeDealFxPending: model.$isMakeDealFxPending,
  })

  const getMinDate = () => {
    const d = new Date()
    d.setDate(d.getDate() + 1)
    d.setHours(0, 0, 0, 0)
    return d
  }

  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null])
  const [startDate, endDate] = dateRange
  const minDate = getMinDate()
  const isDateDefault = startDate === null && endDate === null

  const [timeRange, setTimeRange] = useState<[number, number]>([0, 24])
  const isTimeDefault = timeRange[0] === 0 && timeRange[1] === 24

  const idDefault = isDateDefault && isTimeDefault

  return (
    <div>
      {/* BODY */}
      <div className="mx-4 scroll-mt-5 scroll-pb-10 overflow-scroll pt-5 pb-25 text-(--color-text-primary)">
        <SectionHeading
          imgSrc="/speech-balloon_1f4ac.webp"
          heading="Date & Time"
          description={
            <>
              Upload the post text <br />
              you want the channel to publish
            </>
          }
        />

        {/* Publication Date */}
        <div className="relative z-10 mt-7.5 flex flex-col">
          <Label label="PREFERABLE PUBLICATION DATE" />
          <div className="deal-time-selection-calendar mt-2 flex justify-center">
            <DatePicker
              selectsRange
              startDate={startDate}
              endDate={endDate}
              onChange={(dates) => setDateRange(dates ?? [null, null])}
              minDate={minDate}
              showMonthDropdown
              showYearDropdown
              dropdownMode="select"
              calendarClassName={clsx('deal-calendar', startDate && !endDate && 'deal-calendar--range-incomplete')}
              popperClassName="deal-calendar-popper"
              dayClassName={(date) => (startDate && !endDate && isSameDay(date, startDate) ? 'deal-calendar__day--range-start' : '')}
              useWeekdaysShort
              dateFormat="dd.MM.yyyy"
              // rangeSeparator=" – "
              customInput={
                <DealDateRangeInput
                  startDate={startDate}
                  endDate={endDate}
                  minDate={minDate}
                />
              }
            />
          </div>
          <p className="mt-2 px-4 text-[8px] leading-2.5 tracking-[-0.02em] text-(--color-text-secondary)">
            Desired dates on which you would like to publish the post
          </p>
        </div>

        {/* Publication Time */}
        <div className="mt-7.5 flex flex-col">
          <Label label="PREFERABLE PUBLICATION TIME" />
          <div className="deal-time-range mx-auto mt-2 flex w-full max-w-sm flex-col gap-3">
            <div className="deal-date-range-input flex flex-row items-center justify-center gap-2">
              <div className="min-w-0 flex-1">
                <InputText
                  value={isTimeDefault ? '' : formatHoursToAmPm(timeRange[0])}
                  placeholder="00:00 AM"
                  readOnly
                  wrapperClassName="!gap-0"
                />
              </div>
              {/* <span className="shrink-0 text-[var(--color-text-secondary)]">–</span> */}
              <div className="min-w-0 flex-1">
                <InputText
                  value={isTimeDefault ? '' : formatHoursToAmPm(timeRange[1])}
                  placeholder="12:00 PM"
                  readOnly
                  wrapperClassName="!gap-0"
                />
              </div>
            </div>
            <RangeSlider
              className="deal-time-range-slider"
              min={0}
              max={24}
              step={0.5}
              value={timeRange}
              onInput={setTimeRange}
            />
          </div>
          <p className="mt-2 px-4 text-[8px] leading-2.5 tracking-[-0.02em] text-(--color-text-secondary)">
            The desired time range in which you would like to publish the post
          </p>
        </div>
      </div>

      {/* FOOTER */}
      {/* @TODO: Выбор даты или skip */}
      <div className="fixed right-0 bottom-0 w-full px-4 pb-5">
        <ButtonPrimary
          loading={isMakeDealFxPending}
          style={{ width: '100%' }}
          onClick={() => model.makeDealClicked({ timeRange, dateRange })}
        >
          {idDefault ? 'Skip' : 'Next'}
        </ButtonPrimary>
      </div>
    </div>
  )
})
