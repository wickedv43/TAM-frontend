import type { ReactNode } from 'react'

type CardProps = {
  className?: string
  children: ReactNode
}

export const Card: React.FC<CardProps> = ({ className = '', children }) => {
  return <div className={`${className} rounded-xl bg-(--color-surface) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]`}>{children}</div>
}
