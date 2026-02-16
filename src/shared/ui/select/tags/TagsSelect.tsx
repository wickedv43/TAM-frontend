import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { useEffect, useRef } from 'react'

import RadioCheckCircleActiveIcon from '@/shared/assets/icons/radio-check-circle-active.svg?react'
import RadioCheckCircleDisabledIcon from '@/shared/assets/icons/radio-check-circle-disabled.svg?react'
import RadioCheckCircleIcon from '@/shared/assets/icons/radio-check-circle.svg?react'
import SelectArrowActiveIcon from '@/shared/assets/icons/select-arrow-active.svg?react'
import SelectArrowIcon from '@/shared/assets/icons/select-arrow.svg?react'

import { Commentary, Label, type CommentaryProps, type LabelProps } from '../../components'

export type Tag = {
  id: string
  name: string
}

type TagsSelectProps = LabelProps &
  CommentaryProps & {
    value: string[]
    tags: Tag[]
    onChange: (value: string[]) => void
    placeholder?: string
    maxValues?: number
  }

export const TagsSelect: React.FC<TagsSelectProps> = ({ label, value, tags, onChange, commentary, placeholder, maxValues }) => {
  const closeRef = useRef<(() => void) | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleToggleTag = (tagId: string) => {
    if (value.includes(tagId)) {
      onChange(value.filter((id) => id !== tagId))
    } else {
      if (maxValues !== undefined && value.length >= maxValues) {
        return
      }
      onChange([...value, tagId])
    }
  }

  // Close on outside click/touch
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        if (closeRef.current) {
          closeRef.current()
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [])

  const selectedTags = tags.filter((tag) => value.includes(tag.id))
  const getSelectedTagsPreview = (tags: Tag[]) => {
    const MAX_TAGS_PREVIEW_LENGTH = 36
    const allTagsNames = tags.map((tag) => tag.name).join(', ')
    const truncatedTagsNames = allTagsNames.length > MAX_TAGS_PREVIEW_LENGTH ? allTagsNames.slice(0, MAX_TAGS_PREVIEW_LENGTH) + '...' : allTagsNames
    return truncatedTagsNames
  }
  const displayText = selectedTags.length > 0 ? getSelectedTagsPreview(selectedTags) : placeholder

  const isMaxValuesReached = maxValues !== undefined && selectedTags.length >= maxValues

  return (
    <div className="flex w-full flex-col gap-y-2">
      {/* Label */}
      <Label label={label} />

      <Disclosure>
        {({ open, close }) => {
          // Store close function in ref
          closeRef.current = close

          return (
            <div
              className="relative"
              ref={containerRef}
            >
              {/* Button */}
              <DisclosureButton className="relative w-full rounded-full bg-(--color-surface) p-3.75 text-left text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-primary) outline-none">
                <span className={selectedTags.length > 0 ? '' : 'text-(--color-text-secondary)/50'}>{displayText}</span>
                {/* Arrow icon */}
                <span className="pointer-events-none absolute inset-y-0 right-3.75 flex items-center">
                  {open ? <SelectArrowActiveIcon className="h-5 w-5" /> : <SelectArrowIcon className="h-5 w-5 text-(--color-text-secondary)/50" />}
                </span>
              </DisclosureButton>

              {/* Panel with checkboxes */}
              <DisclosurePanel className="absolute z-10 mt-2 max-h-60 w-full overflow-auto rounded-xl bg-(--color-surface) py-2 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)] transition duration-100 ease-in outline-none">
                {tags.map((tag, index) => {
                  const isSelected = value.includes(tag.id)

                  return (
                    <div key={tag.id}>
                      <label className="flex cursor-pointer items-center px-4 py-3 select-none hover:bg-(--color-text-secondary)/10">
                        <div className="flex items-center gap-3">
                          {/* Checkbox circle */}
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleToggleTag(tag.id)}
                            className="sr-only"
                          />
                          <div className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors`}>
                            {isSelected ? (
                              <RadioCheckCircleActiveIcon className="h-5 w-5" />
                            ) : isMaxValuesReached ? (
                              <RadioCheckCircleDisabledIcon className="h-5 w-5" />
                            ) : (
                              <RadioCheckCircleIcon className="h-5 w-5 text-(--color-text-secondary)/50" />
                            )}
                          </div>
                          {/* Tag name */}
                          <p className="text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-primary)">{tag.name}</p>
                        </div>
                      </label>
                      {index < tags.length - 1 && <div className="mx-4 border-b border-(--color-text-secondary)/10" />}
                    </div>
                  )
                })}
              </DisclosurePanel>
            </div>
          )
        }}
      </Disclosure>

      <Commentary commentary={commentary} />
    </div>
  )
}
