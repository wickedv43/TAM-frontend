import React from 'react'

import { Commentary, type CommentaryProps } from '../../components/Commentary'
import { Label, type LabelProps } from '../../components/Label'

export type InputTextProps = LabelProps &
  CommentaryProps & {
    children?: React.ReactNode
    overrideClassName?: string
    wrapperClassName?: string
    placeholder?: string

    name?: string
    required?: boolean
    minLength?: number
    maxLength?: number
    size?: number

    icon?: React.ReactNode
    suffixText?: string

    value?: string
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
    readOnly?: boolean
    mode?: 'default' | 'error'
  }

export const InputText: React.FC<InputTextProps> = ({
  children,
  label,
  placeholder,
  id,
  name,
  required,
  minLength,
  maxLength,
  size,
  icon,
  suffixText,
  commentary,
  value,
  onChange,
  readOnly,
  overrideClassName,
  wrapperClassName,
  mode = 'default',
}) => {
  const defaultClassName =
    'w-full rounded-full bg-(--color-surface)  p-3.75 text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-primary) outline-none placeholder:text-(--color-text-secondary)/50'

  const baseClassName = overrideClassName ?? defaultClassName

  const finalWrapperClassName = `${wrapperClassName} relative flex items-center ${mode === 'error' ? 'ring-1 ring-(--color-status-error)/30' : ''}`

  const finalInputClassName = !wrapperClassName && mode === 'error' ? `${baseClassName} ring-1 ring-(--color-status-error)/30` : baseClassName

  return (
    <div className="flex w-full flex-col gap-y-2">
      {' '}
      <Label
        label={label}
        id={id}
      />
      <div className={finalWrapperClassName}>
        <input
          className={finalInputClassName}
          type="text"
          id={id}
          name={name}
          placeholder={placeholder}
          required={required}
          minLength={minLength}
          maxLength={maxLength}
          size={size}
          value={value}
          onChange={onChange}
          readOnly={readOnly}
        />

        {/* Suffix text */}
        {suffixText && <p className="absolute right-3.75 text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-secondary)/50">{suffixText}</p>}

        {/* Icon */}
        {icon && <div className="absolute right-3.75">{icon}</div>}

        {children}
      </div>
      <Commentary commentary={commentary} />
    </div>
  )
}
