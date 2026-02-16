import { validateStringNumber } from '@/shared/lib/@molecules/text-utils'

import { InputText, type InputTextProps } from '../inputText'

export type AmountInputProps = InputTextProps & {}

export const AmountInput = ({ overrideClassName, children, ...props }: AmountInputProps) => {
  const safeValue = props.value || ''
  const isValueInvalid = props.value !== undefined && props.value !== '' && !validateStringNumber(props.value)

  return (
    <InputText
      {...props}
      value={safeValue}
      mode={isValueInvalid ? 'error' : 'default'}
      wrapperClassName="w-full rounded-full bg-(--color-surface) shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]"
      overrideClassName={
        overrideClassName ??
        'w-full bg-transparent p-3.75 text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-primary) outline-none placeholder:text-(--color-text-secondary)/50'
      }
    >
      {children}
    </InputText>
  )
}
