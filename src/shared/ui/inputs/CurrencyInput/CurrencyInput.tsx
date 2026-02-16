import { AmountInput, type AmountInputProps } from '../AmountInput'

export type CurrencyInputProps = {
  currency?: 'TON'
} & AmountInputProps

export const CurrencyInput = ({ currency = 'TON', ...props }: CurrencyInputProps) => {
  return (
    <AmountInput {...props}>
      <span className="pr-3 text-sm leading-4.25 tracking-[-0.02em] whitespace-nowrap text-(--color-text-secondary)">{currency}</span>
    </AmountInput>
  )
}
