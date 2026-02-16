import { CHANNEL_TAGS_MAP } from '@/shared/constants/channel_tags'

export const NUMBER_ALLOWED_CHARACTERS = /^\d+([.,]\d*)?$/

export const validateStringNumber = (value: string) => {
  return NUMBER_ALLOWED_CHARACTERS.test(value)
}

export const getNumberFromString = (value: string) => {
  let cleanedValue = value.replace(/,/g, '.')

  if (cleanedValue.endsWith('.')) {
    cleanedValue = cleanedValue.slice(0, -1)
  }

  return Number(cleanedValue)
}

export const tryGetNumberFromString = (value: string) => {
  try {
    return getNumberFromString(value)
  } catch (_) {
    return undefined
  }
}

export const splitPriceKey = (priceKey: string) => {
  const [type, ...rest] = priceKey.split('_')

  const [topDuration, feedDuration] = rest.map(Number)

  return {
    type,
    top: topDuration,
    feed: feedDuration,
  }
}

export const parsePriceKey = (priceKey: string | { type: string; top: number; feed: number }) => {
  const parsedPriceKey = typeof priceKey === 'string' ? splitPriceKey(priceKey) : priceKey

  return `${parsedPriceKey.type} ${parsedPriceKey.top}/${parsedPriceKey.feed}`
}

export const addSuffixBasedOnCount = (word: string, count: number) => {
  return count > 1 ? `${word}s` : word
}

export const formatTags = (tagIds: string[]) => {
  return tagIds.length > 0 ? tagIds.map((tagId) => CHANNEL_TAGS_MAP[tagId]).join(' • ') : ''
}

export const formatLanguageCode = (languageCode: string) => {
  return languageCode[0].toUpperCase() + languageCode.slice(1)
}

export const toTextPreview = (text: string) => {
  return text.length > 100 ? text.slice(0, 100) + '...' : text
}

export const formatNumber = (number: number) => {
  const [intPart, decPart] = number.toString().split('.')
  const withSpaces = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return decPart !== undefined ? `${withSpaces}.${decPart}` : withSpaces
}
