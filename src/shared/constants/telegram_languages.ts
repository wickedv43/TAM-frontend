import telegramLanguages from './telegram-languages.json'

export type Language = {
  code: string
  name: string
  nativeName: string
}

export const TELEGRAM_LANGUAGES: Language[] = telegramLanguages
export const DEFAULT_LANGUAGE_CODE = 'en' as const
