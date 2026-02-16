import React from 'react'

import { toasts } from '@/shared/lib/@organisms/toasts'

interface FilterProps {
  name?: string
  icon?: React.ReactNode
  iconSrc?: string
  altText?: string
}

const Filter: React.FC<FilterProps> = ({ name = 'Filters', icon, iconSrc = './filter_icon.svg', altText = 'filter_icon' }) => {
  return (
    <div
      onClick={() => toasts.warning('Disabled for MVP')}
      className="flex items-center gap-1 rounded-md border border-(--color-primary)/50 bg-(--color-surface)/50 px-3 py-1.5 text-sm leading-4.25 font-medium tracking-[-0.02em] text-(--color-primary)/50 duration-300 select-none active:bg-(--color-surface)"
    >
      {icon ? (
        <span className="flex h-4 w-4 items-center justify-center">{icon}</span>
      ) : (
        <img
          className="h-4 w-4"
          src={iconSrc}
          alt={altText}
        />
      )}

      {name}
    </div>
  )
}

export default Filter
