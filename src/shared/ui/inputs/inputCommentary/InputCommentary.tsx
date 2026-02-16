import { useEffect, useRef } from 'react'

import { Commentary, type CommentaryProps } from '../../components/Commentary'
import { Label, type LabelProps } from '../../components/Label'

const MAX_LINES = 3
const LINE_HEIGHT = 17 // matches text-sm leading-4.25 (~17px)

type InputCommentaryProps = LabelProps &
  CommentaryProps & {
    placeholder?: string
    name?: string
    required?: boolean
    minLength?: number
    maxLength?: number
    value?: string
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  }

export const InputCommentary: React.FC<InputCommentaryProps> = ({
  label,
  placeholder,
  id,
  name,
  required,
  minLength,
  maxLength,
  commentary,
  value = '',
  onChange,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const lettersCount = value.length
  const isTyping = lettersCount > 0

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return

    el.style.height = 'auto'

    const maxHeight = MAX_LINES * LINE_HEIGHT
    const nextHeight = Math.min(el.scrollHeight, maxHeight)

    el.style.height = `${nextHeight}px`
    el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden'
  }, [value])

  return (
    <div className="flex w-full flex-col gap-y-2">
      <Label
        label={label}
        id={id}
      />

      <div className="relative flex w-full rounded-[25px] bg-(--color-surface) p-3.75 transition-all duration-200 ease-out">
        <textarea
          ref={textareaRef}
          id={id}
          name={name}
          rows={1}
          placeholder={placeholder}
          required={required}
          minLength={minLength}
          maxLength={maxLength}
          value={value}
          onChange={onChange}
          className={`${isTyping ? 'w-[80%]' : 'w-full'} resize-none bg-transparent text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-primary) transition-[height] duration-200 ease-out outline-none placeholder:text-(--color-text-secondary)/50`}
        />
        {isTyping && (
          <div className="absolute right-2.25 bottom-3">
            <p className="px-4 text-[14px] tracking-[-0.02em] text-(--color-text-secondary)">
              {lettersCount}/{maxLength}
            </p>
          </div>
        )}
      </div>

      <Commentary commentary={commentary} />
    </div>
  )
}
