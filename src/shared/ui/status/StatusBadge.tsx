import clsx from 'clsx'

import { DealStatus } from '@/shared/api/types'

type StatusBadgeProps = {
  status: DealStatus
  className?: string
}

const STATUS_MAP: Record<DealStatus, { color: string; name: string }> = {
  [DealStatus.DRAFT]: { color: '#808080', name: 'Draft' },
  [DealStatus.PENDING]: { color: '#C26A00', name: 'Pending' },
  [DealStatus.DISCUSSION]: { color: '#1C6ED5', name: 'Discussion' },
  [DealStatus.IN_PROGRESS]: { color: '#0A84FF', name: 'In Progress' },
  [DealStatus.AWAITING_APPROVAL]: { color: '#B58100', name: 'Awaiting Approval' },
  [DealStatus.AWAITING_APPROVAL_TIME]: { color: '#B58100', name: 'Awaiting Approval Time' },
  [DealStatus.AWAITING_PUBLICATION]: { color: '#2E8B57', name: 'Awaiting Publication' },
  [DealStatus.PUBLISHED]: { color: '#1F7A4D', name: 'Published' },
  [DealStatus.CANCELED]: { color: '#8E8E93', name: 'Canceled' },
  [DealStatus.EXPIRED]: { color: '#6E6E73', name: 'Expired' },
  [DealStatus.TERMS_VIOLATED]: { color: '#D92D20', name: 'Violated' },
  [DealStatus.COMPLETED]: { color: '#1E8E3E', name: 'Completed' },
  // @TODO: ? Remove these statuses from the API ?
  [DealStatus.ERR_PUBLISH]: { color: '#000000', name: 'Publish Error' },
  [DealStatus.ERR_BAD_TARGET]: { color: '#000000', name: 'Bad Target Error' },
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const { color, name } = STATUS_MAP[status]

  return (
    <div
      className={clsx('w-fit rounded-md p-0.5 text-xs leading-3.75 tracking-[-0.05em] uppercase', className)}
      style={{
        color,
        backgroundColor: `${color}2A`, // ~10% opacity in hex
      }}
    >
      {name}
    </div>
  )
}
