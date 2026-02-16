export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'default'

export type ToastAlertProps = {
  variant: ToastType
  message: React.ReactNode
  className?: string
}

const variantStyles = {
  success: 'text-[#2E7D32]',
  error: 'text-[#C62828]',
  warning: 'text-[#ED6C02]',
  info: 'text-[#229ED9]',
  default: 'text-[#2B2B2B]',
}
// const borderColor = {
//   success: 'border-[#3FA34D]',
//   error: 'border-[#E53935]',
//   warning: 'border-[#FF9800]',
//   info: 'border-[#3AB0E6]',
//   default: 'border-[#3A3A3A]',
// }

export const ToastAlert = ({ variant, message }: ToastAlertProps) => {
  return (
    <>
      {/* <div className={className}> */}
      {/* <div className={`relative flex rounded-2xl rounded-br-sm border p-1.5 ${variantStyles[variant]} ${borderColor[variant]}`}> */}
      <span className={` ${variantStyles[variant]} text-xs tracking-[0.02em] whitespace-nowrap capitalize`}>{message}</span>
      {/* </div> */}
      {/* </div> */}
    </>
  )
}
