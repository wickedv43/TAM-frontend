import { validateTonAddress } from '@/shared/lib/@molecules/ton-utils'

import { InputText, type InputTextProps } from '../inputText'

export type AddressInputProps = InputTextProps & {}

export const AddressInput = ({ ...props }: AddressInputProps) => {
  const safeValue = props.value || ''
  const isValueInvalid = props.value !== undefined && props.value !== '' && !validateTonAddress(props.value)

  return (
    <InputText
      {...props}
      value={safeValue}
      mode={isValueInvalid ? 'error' : 'default'}
      commentary={isValueInvalid ? 'Invalid TON address' : props.commentary}
    />
  )
}
