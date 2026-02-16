import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonSecondaryProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  loading?: boolean
}

export const ButtonSecondary: React.FC<ButtonSecondaryProps> = ({ children, disabled = false, loading = false, ...props }) => {
  return (
    <button
      type="button"
      disabled={loading || disabled}
      className={`gap-1 rounded-full bg-(--color-primary) px-3 py-1.5 text-sm font-medium tracking-[-0.02em] text-(--color-surface) capitalize duration-100 active:bg-(--color-secondary) disabled:cursor-not-allowed disabled:bg-(--color-text-secondary)`}
      {...props}
    >
      {children}
    </button>
  )
}
