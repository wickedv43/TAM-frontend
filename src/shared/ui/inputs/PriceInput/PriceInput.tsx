import { CurrencyInput, type CurrencyInputProps } from '../CurrencyInput'

export type PriceInputProps = Omit<CurrencyInputProps, 'overrideClassName' | 'onChange'> & {
  priceKey: string
  name: string
  description: string
  onChange: (key: string, value: string) => void
}

export const PriceInput = ({ priceKey, name, description, onChange, ...props }: PriceInputProps) => {
  return (
    <div className="flex justify-between rounded-[25px] bg-(--color-surface) p-3.75">
      <div className="flex flex-col justify-between">
        <h3 className="text-sm text-(--color-text-primary)">{name}</h3>
        <p className="text-xs text-(--color-text-secondary)">{description}</p>
      </div>
      <div className="flex w-25 items-center">
        <CurrencyInput
          {...props}
          overrideClassName="min-w-0 flex-1 bg-transparent py-1.5 pr-1 pl-1.5 text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-primary) outline-none placeholder:text-(--color-text-secondary)/50"
          onChange={(e) => onChange(priceKey, e.target.value)}
        />
      </div>
    </div>
  )
}
