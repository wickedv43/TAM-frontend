export type DangerousButtonProps = {
  children: React.ReactNode
  onClick?: () => void
}

export const DangerousButton = ({ children, onClick }: DangerousButtonProps) => {
  return (
    <div className="mb-5 text-center">
      <button
        onClick={onClick}
        className="text-sm leading-4.25 tracking-[-0.02em] text-(--color-status-error) active:text-(--color-status-error)/50"
      >
        {children}
      </button>
    </div>
  )
}
