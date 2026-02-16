import { useState } from 'react'

export type ToggleOption = {
  key: string
  label: string
}

type ToggleProps = {
  option1: ToggleOption
  option2: ToggleOption
  value?: string
  onChange?: (value: string) => void
}

export const Toggle = ({ option1, option2, value, onChange }: ToggleProps) => {
  const [internalValue, setInternalValue] = useState(option1.key)

  const activeValue = value ?? internalValue
  const isFirstActive = activeValue === option1.key

  const handleToggle = () => {
    const nextValue = isFirstActive ? option2.key : option1.key

    setInternalValue(nextValue)
    onChange?.(nextValue)
  }

  return (
    <div
      onClick={handleToggle}
      className="relative flex w-full cursor-pointer items-center rounded-xl border border-(--color-text-secondary) py-4 duration-300"
    >
      <div
        className={`${isFirstActive === true ? 'text-(--color-surface)' : 'text-(--color-text-secondary)'} relative z-10 basis-1/2 text-center text-sm leading-4.25 font-medium tracking-[-0.02em] select-none`}
      >
        {option1.label}
      </div>
      <div
        className={`${isFirstActive === true ? 'text-(--color-text-secondary)' : 'text-(--color-surface)'} relative z-10 basis-1/2 text-center text-sm leading-4.25 font-medium tracking-[-0.02em] select-none`}
      >
        {option2.label}
      </div>
      {/* toggle background */}
      <div
        className={`${isFirstActive === true ? '-translate-px' : 'translate-x-[101%]'} absolute top-0 flex h-[102%] w-[50%] basis-1/2 rounded-[10px] bg-(--color-primary) duration-100 ease-in-out`}
      />
    </div>
  )
}

export default Toggle
