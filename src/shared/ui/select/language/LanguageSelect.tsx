import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'

import SelectArrowActiveIcon from '@/shared/assets/icons/select-arrow-active.svg?react'
import SelectArrowIcon from '@/shared/assets/icons/select-arrow.svg?react'
import CheckIcon from '@/shared/assets/icons/select-check.svg?react'
import { TELEGRAM_LANGUAGES, type Language } from '@/shared/constants/telegram_languages'

import { Commentary, Label, type CommentaryProps, type LabelProps } from '../../components'

type LanguageSelectProps = LabelProps &
  CommentaryProps & {
    value: string
    languages: Language[]
    onChange: (value: string) => void
  }

export const LanguageSelect: React.FC<LanguageSelectProps> = ({ label, value, languages, onChange, commentary }) => {
  const selectedLanguage = languages.find((lang) => lang.code === value)

  return (
    <div className="flex w-full flex-col gap-y-2">
      <Label label={label} />

      <Listbox
        value={value}
        onChange={onChange}
      >
        {({ open }) => (
          <div className="relative">
            {/* Button */}
            <ListboxButton className="relative w-full rounded-full bg-(--color-surface) p-3.75 text-left text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-primary) outline-none">
              <span className={selectedLanguage ? '' : 'text-(--color-text-secondary)/50'}>
                {selectedLanguage ? selectedLanguage.name : 'Select Language'}
              </span>
              {/* Arrow icon */}
              <span className="pointer-events-none absolute inset-y-0 right-3.75 flex items-center">
                {open ? <SelectArrowActiveIcon className="h-5 w-5" /> : <SelectArrowIcon className="h-5 w-5 text-(--color-text-secondary)/50" />}
              </span>
            </ListboxButton>

            {/* Options */}
            <ListboxOptions className="absolute z-10 mt-2 max-h-60 w-full overflow-auto rounded-xl bg-(--color-surface) py-2 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)] transition duration-100 ease-in outline-none data-[closed]:opacity-0">
              {TELEGRAM_LANGUAGES.map((lang, index) => (
                <div key={lang.code}>
                  <ListboxOption
                    value={lang.code}
                    className="relative cursor-pointer px-4 py-3 select-none data-focus:bg-(--color-text-secondary)/10"
                  >
                    {({ selected }) => (
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <p className="text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-primary)">{lang.name}</p>
                          <p className="mt-0.5 text-xs leading-3.75 text-(--color-text-secondary)">{lang.nativeName}</p>
                        </div>
                        {selected && <CheckIcon className="h-5 w-5 text-(--color-primary)" />}
                      </div>
                    )}
                  </ListboxOption>
                  {index < TELEGRAM_LANGUAGES.length - 1 && <div className="mx-4 border-b border-(--color-text-primary)/10" />}
                </div>
              ))}
            </ListboxOptions>
          </div>
        )}
      </Listbox>

      <Commentary commentary={commentary} />
    </div>
  )
}
