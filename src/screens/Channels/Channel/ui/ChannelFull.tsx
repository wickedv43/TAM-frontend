import { ArcElement, BarElement, CategoryScale, Chart as ChartJS, Filler, Legend, LinearScale, LineElement, PointElement, Tooltip } from 'chart.js'
import { useUnit } from 'effector-react'
import { Bar, Line, Pie } from 'react-chartjs-2'

import EditIcon from '@/shared/assets/icons/edit.svg?react'

import { ChannelStatus, type LanguageStat } from '@/shared/api/types'

import { formatDateToShort } from '@/shared/lib/@molecules/datetime-utils'
import { modelView } from '@/shared/lib/@molecules/factory'
import { addSuffixBasedOnCount } from '@/shared/lib/@molecules/text-utils'
import { toasts } from '@/shared/lib/@organisms/toasts'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { Label } from '@/shared/ui/components'
import { DangerousButton } from '@/shared/ui/components/DangerousButton'
import { Description } from '@/shared/ui/components/Description'
import { PriceList } from '@/shared/ui/components/PriceList'
import { ChannelHeader } from '@/shared/ui/headings/ChannelHeader'

import { CHANNEL_STATES, factory } from '../model'
import { ChannelSetUp } from './ChannelSetUp'
import { ChannelWithoutStats } from './ChannelWithoutStats'

// Register Chart.js components once at module level
ChartJS.register(LineElement, BarElement, ArcElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend, Filler)
ChartJS.defaults.font.family = 'var(--font-sans)'
ChartJS.defaults.color = '#8E8E93'

const COLORS = ['#FF8D0D', '#38C65A', '#FF333E', '#007AFF', '#5AC8FB', '#7FD220', '#808080']

const LanguagesSection = ({ languages }: { languages?: LanguageStat[] }) => {
  if (!languages) {
    return null
  }

  if (languages.length === 0) {
    return null
  }

  const colors = COLORS.slice(0, languages.length)

  return (
    <div className="mt-7.5">
      <Label label="LANGUAGES" />

      <div className="mt-2 flex w-full flex-col rounded-xl bg-(--color-surface) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]">
        <ul className="flex flex-wrap gap-x-3 gap-y-1">
          {languages.map((language, i) => (
            <li
              key={language.name}
              className="flex items-center gap-1"
            >
              <span className="text-xs leading-3.75 text-(--color-text-secondary)">{language.name}</span>
              <span
                style={{ color: colors[i] }}
                className="text-xs"
              >
                {language.ratio > 1 ? language.ratio : '< 1'}%
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex h-50 w-full rotate-250 items-center justify-center">
          <Pie
            data={{
              datasets: [
                {
                  data: languages.map((s) => s.total),
                  backgroundColor: colors,
                  borderWidth: 0,
                },
              ],
            }}
            options={{
              plugins: {
                legend: {
                  display: false,
                },
                tooltip: {
                  enabled: false,
                },
              },
            }}
          />
        </div>
      </div>
    </div>
  )
}

const MembersSection = ({ growthData }: { growthData?: string }) => {
  let labels: string[] = []
  let data: number[] = []

  if (!growthData) {
    return null
  }

  try {
    const parsed = JSON.parse(growthData) as { columns?: any[][] }
    const columns = parsed.columns || []

    // Find x (timestamps) and y0 (values) columns
    const xColumn = columns.find((col: any[]) => col[0] === 'x')
    const yColumn = columns.find((col: any[]) => col[0] === 'y0')

    if (xColumn && yColumn) {
      // Skip first element (column name) and convert timestamps to dates
      const timestamps = xColumn.slice(1)
      const values = yColumn.slice(1)

      labels = timestamps.map((ts: number) => formatDateToShort(new Date(ts)))
      data = values
    }
  } catch (_) {
    return null
  }

  if (labels.length === 0) {
    return null
  }

  return (
    <div className="mt-7.5">
      <Label label="MEMBERS" />

      <div className="mt-2 flex w-full flex-col rounded-xl bg-(--color-surface) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]">
        <div className="mb-2 flex items-center gap-x-1">
          <p className="text-xs leading-3.75 text-(--color-text-secondary)"> Members total</p>{' '}
          <div className="h-2.5 w-2.5 rounded-full border border-(--color-primary) bg-(--color-primary)/50" />{' '}
        </div>
        <Line
          data={{
            labels,
            datasets: [
              {
                fill: true,
                data,
                borderColor: '#0187ff',
                backgroundColor: (context) => {
                  const ctx = context.chart.ctx
                  const gradient = ctx.createLinearGradient(0, 0, 0, context.chart.height)
                  gradient.addColorStop(0, 'rgba(1, 135, 255, 0.4)')
                  gradient.addColorStop(1, 'rgba(1, 135, 255, 0)')
                  return gradient
                },
                pointRadius: 0,
              },
            ],
          }}
          options={{
            responsive: true,
            maintainAspectRatio: true,
            plugins: { legend: { display: false } },

            scales: {
              x: {
                grid: {
                  color: 'transparent', // вертикальные линии
                  // ось
                },
                border: {
                  display: false,
                },
                ticks: {
                  color: '#80808050',
                },
              },
              y: {
                grid: {
                  color: '#80808010', // горизонтальные линии
                },
                border: {
                  display: false,
                },
                ticks: {
                  color: '#80808050',
                },
              },
            },
          }}
        />
      </div>
    </div>
  )
}

const ViewsBySourceSection = ({ sourceData }: { sourceData?: string }) => {
  // Parse source data
  let labels: string[] = []
  let datasets: Array<{
    label: string
    data: number[]
    backgroundColor: string
    borderRadius: number
    barThickness: number
  }> = []

  const originalColors = ['#0187FF', '#7FD220']

  if (!sourceData) {
    return null
  }

  try {
    const parsed = JSON.parse(sourceData) as {
      columns?: any[][]
      names?: Record<string, string>
    }
    const columns = parsed.columns || []
    const names = parsed.names || {}

    // Find x (timestamps) column
    const xColumn = columns.find((col: any[]) => col[0] === 'x')

    if (xColumn) {
      // Convert timestamps to dates
      const timestamps = xColumn.slice(1)
      labels = timestamps.map((ts: number) => formatDateToShort(new Date(ts)))

      // Process each y column
      const yColumns = columns.filter((col: any[]) => col[0].startsWith('y'))

      datasets = yColumns.map((col: any[], index: number) => {
        const key = col[0]
        const values = col.slice(1)

        return {
          label: names[key] || key,
          data: values,
          backgroundColor: originalColors[index % originalColors.length],
          borderRadius: 2,
          barThickness: 9,
        }
      })
    }
  } catch (_) {
    return null
  }

  if (labels.length === 0) {
    return null
  }

  return (
    <div className="mt-7.5">
      <Label label="VIEWS BY SOURCE" />

      <div className="mt-2 flex w-full flex-col rounded-xl bg-(--color-surface) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]">
        {/* Обновить Легенду по примеру с Languages */}
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {datasets.map((dataset) => (
            <div
              key={dataset.label}
              className="mb-2 flex items-center gap-x-1"
            >
              <p className="text-xs leading-3.75 text-(--color-text-secondary)"> {dataset.label}</p>{' '}
              <div
                style={{ borderColor: dataset.backgroundColor, backgroundColor: `${dataset.backgroundColor}80` }}
                className="h-2.5 w-2.5 rounded-full border"
              />{' '}
            </div>
          ))}
        </div>
        <Bar
          data={{
            labels,
            datasets,
          }}
          options={{
            responsive: true,
            plugins: {
              legend: { display: false },
              tooltip: {
                enabled: false,
              },
            },

            scales: {
              x: {
                stacked: true,
                grid: { display: false },
                border: { display: false },
              },
              y: {
                stacked: true,
                grid: { color: '#80808010' },
                border: { display: false },
                ticks: {
                  color: '#80808050',
                },
              },
            },
          }}
        />
      </div>
    </div>
  )
}

const ActivitySection = ({ topHoursData }: { topHoursData?: string }) => {
  let labels: string[] = []
  let datasets: Array<{
    label: string
    data: number[]
    backgroundColor: string
    borderRadius: number
    barThickness: number
  }> = []

  const originalColors = ['#007AFF', '#5AC8FB']

  if (!topHoursData) {
    return null
  }
  try {
    const parsed = JSON.parse(topHoursData) as {
      columns?: any[][]
      names?: Record<string, string>
    }
    const columns = parsed.columns || []
    const names = parsed.names || {}

    // Find x (hours) column
    const xColumn = columns.find((col: any[]) => col[0] === 'x')

    if (xColumn) {
      // Format hours as "0:00", "1:00", etc.
      const hours = xColumn.slice(1)
      labels = hours.map((h: number) => `${h}:00`)

      // Process each y column
      const yColumns = columns.filter((col: any[]) => col[0].startsWith('y'))

      datasets = yColumns.map((col: any[], index: number) => {
        const key = col[0]
        const values = col.slice(1)

        return {
          label: names[key] || key,
          data: values,
          backgroundColor: originalColors[index % originalColors.length],
          borderRadius: 2,
          barThickness: 4,
        }
      })
    }
  } catch (_) {
    return null
  }

  if (labels.length === 0) {
    return null
  }

  return (
    <div className="mt-7.5 mb-20">
      <Label label="ACTIVITY" />

      <div className="mt-2 flex w-full flex-col rounded-xl bg-(--color-surface) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]">
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {datasets.map((dataset) => (
            <div
              key={dataset.label}
              className="mb-2 flex items-center gap-x-1"
            >
              <p className="text-xs leading-3.75 text-(--color-text-secondary)"> {dataset.label}</p>{' '}
              <div
                style={{ borderColor: dataset.backgroundColor, backgroundColor: `${dataset.backgroundColor}80` }}
                className="h-2.5 w-2.5 rounded-full border"
              />{' '}
            </div>
          ))}
        </div>
        <Bar
          data={{
            labels,
            datasets,
          }}
          options={{
            responsive: true,
            plugins: {
              legend: { display: false },
              tooltip: {
                enabled: false,
              },
            },
            scales: {
              x: {
                stacked: false,
                grid: { display: false },
                border: { display: false },
              },
              y: {
                stacked: false,
                grid: { color: '#80808010' },
                border: { display: false },
              },
            },
          }}
        />
      </div>
    </div>
  )
}

export const ChannelFull = modelView(factory, ({ model }) => {
  const {
    //
    isLoading,
    channel,
    canEdit,
    data,
  } = useUnit({
    isLoading: model.$isLoading,
    channel: model.$channel,
    canEdit: model.$canEdit,
    data: model.$data,
  })

  if (isLoading) {
    return null
  }

  if (channel.status === ChannelStatus.UNACTIVATED) {
    return <ChannelWithoutStats />
  }

  if (channel.status === ChannelStatus.AWAITING_DATA) {
    return <ChannelSetUp model={model} />
  }

  return (
    <div className="relative mx-auto flex h-screen flex-col bg-(--color-bg)">
      {/* HEADER  */}
      <ChannelHeader {...channel} />

      {/* DESCRIPTION */}
      <div className="mx-4 scroll-mt-5 scroll-pb-10 overflow-scroll pt-5 pb-[25vh]">
        {channel.commentary && channel.commentary.length > 0 && (
          <Description
            label="CHANNEL DESCRIPTION"
            description={channel.commentary}
          />
        )}

        {/* PRICE LIST */}
        <PriceList prices={channel.prices} />

        {/* MAIN STATS */}
        {/* TODO: подвезти общий компонент Card под каждую секцию */}
        <div className="mt-7.5 flex w-full flex-col gap-y-3">
          <Label
            label="STATISTICS"
            id="price-per-post"
          />
          <div className="flex w-full flex-col rounded-xl bg-linear-to-t from-(--color-primary) to-(--color-secondary) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]">
            <h3 className="text-xs leading-3.75">Members</h3>
            <div className="mt-1 flex items-center justify-between">
              <h2 className="text-[20px] leading-6 font-semibold tracking-[-0.02em]"> {channel.subscribers} </h2>{' '}
              {data.members?.dynamics?.change && (
                <span className="text-xs leading-3.75">
                  {' '}
                  {data.members.dynamics.isGrowth ? '+' : '-'}
                  {data.members.dynamics.change} ({data.members.dynamics.isGrowth ? '+' : '-'}
                  {data.members.dynamics.change_p.toFixed(1)}%){' '}
                  {data.members.dynamics?.days && `in ${data.members.dynamics.days} ${addSuffixBasedOnCount('day', data.members.dynamics.days)}`}
                </span>
              )}
            </div>
          </div>

          <div className="flex w-full gap-x-3">
            <div className="flex w-full basis-1/2 flex-col rounded-xl bg-(--color-surface) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]">
              <h3 className="text-xs leading-3.75 text-(--color-text-primary)">Reach Rate</h3>
              <h2 className="mt-1 text-[20px] leading-6 font-semibold tracking-[-0.02em] text-(--color-text-secondary)">
                {data?.reachRate && data.reachRate.toFixed(1)}%
              </h2>
            </div>
            <div className="flex w-full basis-1/2 flex-col rounded-xl bg-(--color-surface) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]">
              <h3 className="text-xs leading-3.75 text-(--color-text-primary)">Notifications On</h3>
              <h2 className="mt-1 text-[20px] leading-6 font-semibold tracking-[-0.02em] text-(--color-text-secondary)">
                {(channel.notifications_on * 100).toFixed(1)}%
              </h2>
            </div>
          </div>
          <div className="flex w-full items-center justify-between rounded-xl bg-(--color-surface) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]">
            <h3 className="text-sm leading-4.25 font-semibold tracking-[-0.02em] text-(--color-text-secondary)">Channel Age</h3>
            <h2 className="text-[20px] leading-6 font-semibold tracking-[-0.02em] text-(--color-text-secondary)">{data.age}</h2>
          </div>

          <div className="flex w-full flex-col rounded-xl bg-linear-to-t from-(--color-primary) to-(--color-secondary) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]">
            <h3 className="text-xs leading-3.75">Avg. Post Views</h3>
            <div className="mt-1 flex items-center justify-between">
              <h2 className="text-[20px] leading-6 font-semibold tracking-[-0.02em]"> {channel.median_post_views} </h2>{' '}
              {channel.stats?.posts?.count && (
                <span className="text-xs leading-3.75">
                  For the last {channel.stats.posts.count} {addSuffixBasedOnCount('post', channel.stats.posts.count)}
                </span>
              )}
            </div>
          </div>
        </div>

        <MembersSection growthData={channel.stats?.graphs?.growth?.data} />

        <LanguagesSection languages={data.languages} />

        <ViewsBySourceSection sourceData={channel.stats?.graphs?.views_by_source?.data} />

        <ActivitySection topHoursData={channel.stats?.graphs?.top_hours?.data} />

        {canEdit && <DangerousButton onClick={() => toasts.warning('Disabled for MVP')}> Deactivate Channel </DangerousButton>}
      </div>

      {/* FOOTER */}
      <div className="fixed right-0 bottom-0 w-full border-t border-(--color-text-secondary)/10 bg-(--color-bg) px-4 pt-4 pb-5">
        {canEdit ? (
          <ButtonPrimary
            style={{ width: '100%', alignItems: 'center' }}
            onClick={() => toasts.warning('Disabled for MVP')}
          >
            {' '}
            <EditIcon className="mr-1" /> Edit{' '}
          </ButtonPrimary>
        ) : (
          <ButtonPrimary
            style={{ width: '100%' }}
            onClick={() => model.setState(CHANNEL_STATES.NEW_DEAL)}
          >
            {' '}
            Start Deal{' '}
          </ButtonPrimary>
        )}
      </div>
    </div>
  )
})
