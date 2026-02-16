import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonPrimaryProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean
  children: ReactNode
  alternative?: boolean
}

export const ButtonPrimary: React.FC<ButtonPrimaryProps> = ({
  children,
  type = 'button',
  disabled = false,
  alternative = false,
  loading = false,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={loading || disabled}
      className={
        alternative
          ? `flex justify-center gap-1 rounded-xl border-[0.5px] border-(--color-text-secondary)/50 bg-(--color-text-secondary)/10 px-8 py-4 text-base leading-4.75 font-medium tracking-[-0.04em] text-(--color-text-secondary) capitalize duration-100 active:opacity-70 disabled:cursor-not-allowed disabled:opacity-50`
          : `flex justify-center gap-1 rounded-xl bg-(--color-primary) px-8 py-4 text-base leading-4.75 font-medium tracking-[-0.04em] text-(--color-surface) capitalize duration-100 active:bg-(--color-secondary) disabled:cursor-not-allowed disabled:bg-(--color-text-secondary)`
      }
      {...props}
    >
      {children}
    </button>
  )
}
