import { APP_TIMEZONE_OFFSET_HOURS } from '@/shared/constants/app'

import { addSuffixBasedOnCount } from './text-utils'

export const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const timeToSinceText = (time: string | Date) => {
  const now = new Date()
  const past = typeof time === 'string' ? new Date(time) : time
  const diffMs = now.getTime() - past.getTime()
  const diffDays = Math.floor(diffMs / 86400_000)

  // Less than a month (30 days) - show in days
  if (diffDays < 30) {
    return `${diffDays} ${addSuffixBasedOnCount('day', diffDays)}`
  }

  // Less than a year (365 days) - show in months
  if (diffDays < 365) {
    const months = Math.floor(diffDays / 30)
    return `${months} ${addSuffixBasedOnCount('month', diffDays)}`
  }

  // More than a year - show in years
  const years = diffDays / 365
  if (years >= 1.5) {
    const roundedYears = Math.floor(years) + 0.5
    return `> ${roundedYears} years`
  } else {
    return '> 1 year'
  }
}

export const formatDateToShort = (date: string | Date) => {
  const d = typeof date === 'string' ? new Date(date) : date
  const month = MONTH_NAMES[d.getMonth()]
  const day = d.getDate()
  return `${month} ${day}`
}

export const secondsToHMS = (seconds: number) => {
  if (seconds <= 0) {
    return '00:00:00'
  }

  const hoursPart = Math.floor(seconds / (60 * 60))
  const minutesPart = Math.floor((seconds % (60 * 60)) / 60)
  const secondsPart = Math.floor(seconds % 60)

  const formatted = `${String(hoursPart).padStart(2, '0')}:${String(minutesPart).padStart(2, '0')}:${String(secondsPart).padStart(2, '0')}`
  return formatted
}

export const millisecondsToHMS = (milliseconds: number) => {
  const seconds = Math.floor(milliseconds / 1000)
  return secondsToHMS(seconds)
}

export const getHMSDeadline = (deadline: string | Date) => {
  const date = typeof deadline === 'string' ? new Date(deadline) : deadline
  const now = new Date()
  const diff = date.getTime() - now.getTime()
  return millisecondsToHMS(diff)
}

export const isSameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

export const formatDDMMYYYY = (d: Date) => {
  const day = d.getDate().toString().padStart(2, '0')
  const month = (d.getMonth() + 1).toString().padStart(2, '0')
  const year = d.getFullYear()
  return `${day}.${month}.${year}`
}

export const formatTimeFromHours = (hours: number) => {
  const h = Math.floor(hours)
  const m = Math.round((hours - h) * 60)
  if (h === 24 && m === 0) {
    return '24:00'
  }
  const mm = m.toString().padStart(2, '0')
  return `${h}:${mm}`
}

export const formatTimeToAmPm = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number)
  const amPm = hours >= 12 ? 'PM' : 'AM'
  const hours12 = hours % 12 || 12
  return `${hours12}:${minutes.toString().padStart(2, '0')} ${amPm}`
}

export const formatHoursToAmPm = (hours: number) => {
  return formatTimeToAmPm(formatTimeFromHours(hours))
}

/**
 * Converts date (day, month, year), time string (e.g. "2:30" or "14:30") and am flag
 * into RFC 3339 date-time (e.g. 2006-01-02T15:04:05.000Z).
 * Time: if 1–12 (e.g. "2:30"), treated as 12-hour and am is used; if 13–23 (e.g. "14:30"), treated as 24-hour.
 */
export function dateTimeAmToRfc3339(date: Date, time: string, am: boolean): string {
  const digits = time.replace(/\D/g, '')
  let hour: number
  let minute: number
  if (digits.length >= 4) {
    hour = parseInt(digits.slice(0, 2), 10)
    minute = parseInt(digits.slice(2, 4), 10)
  } else if (digits.length === 3) {
    hour = parseInt(digits.slice(0, 1), 10)
    minute = parseInt(digits.slice(1, 3), 10)
  } else {
    hour = digits.length >= 2 ? parseInt(digits.slice(0, 2), 10) : 0
    minute = 0
  }
  const hour24 = hour >= 0 && hour <= 12 ? (am ? (hour === 12 ? 0 : hour) : hour === 12 ? 12 : hour + 12) : hour

  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour24, minute, 0, 0)
  return d.toISOString()
}

/**
 * Parses RFC 3339 (or any parseable) date and returns date as dd.mm.yyyy and time as HH:MM AM/PM (in local/browser timezone).
 */
export function parseRfc3339(date: string | Date): { date: string; time: string } {
  const d = typeof date === 'string' ? new Date(date) : date
  const dateStr = formatDDMMYYYY(d)
  const hours24 = d.getHours()
  const minutes = d.getMinutes()
  const amPm = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = hours24 % 12 || 12
  const timeStr = `${String(hours12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${amPm}`
  return { date: dateStr, time: timeStr }
}

const MS_PER_HOUR = 60 * 60 * 1000

/**
 * Treats (date + time + am) as in app timezone (UTC+offsetHours), returns RFC 3339 UTC string.
 */
export function appTzToUtcRfc3339(date: Date, time: string, am: boolean, offsetHours: number = APP_TIMEZONE_OFFSET_HOURS): string {
  const digits = time.replace(/\D/g, '')
  let hour: number
  let minute: number
  if (digits.length >= 4) {
    hour = parseInt(digits.slice(0, 2), 10)
    minute = parseInt(digits.slice(2, 4), 10)
  } else if (digits.length === 3) {
    hour = parseInt(digits.slice(0, 1), 10)
    minute = parseInt(digits.slice(1, 3), 10)
  } else {
    hour = digits.length >= 2 ? parseInt(digits.slice(0, 2), 10) : 0
    minute = 0
  }
  const hour24 = hour >= 0 && hour <= 12 ? (am ? (hour === 12 ? 0 : hour) : hour === 12 ? 12 : hour + 12) : hour
  const y = date.getFullYear()
  const m = date.getMonth()
  const d = date.getDate()
  const utcMs = Date.UTC(y, m, d, hour24, minute, 0, 0) - offsetHours * MS_PER_HOUR
  return new Date(utcMs).toISOString()
}

/**
 * Formats date range and time range (hours 0–24) for preferable_datetime.
 * No timezone conversion: dates and times are sent as selected by the user.
 */
export function appTzPreferableToUtc(
  dateFrom: Date | null,
  dateTo: Date | null,
  timeFromHours: number,
  timeToHours: number,
): { date_from?: string; date_to?: string; time_from?: string; time_to?: string } {
  const dateStr = (date: Date) =>
    `${date.getDate().toString().padStart(2, '0')}.${(date.getMonth() + 1).toString().padStart(2, '0')}.${date.getFullYear()}`
  return {
    date_from: dateFrom ? dateStr(dateFrom) : undefined,
    date_to: dateTo ? dateStr(dateTo) : undefined,
    time_from: dateFrom ? formatTimeFromHours(timeFromHours) : undefined,
    time_to: dateTo ? formatTimeFromHours(timeToHours) : undefined,
  }
}

/**
 * Parses UTC RFC 3339 string and returns dd.mm.yyyy and HH:MM AM/PM in app timezone.
 */
export function parseUtcRfc3339ToAppTz(utcIso: string, offsetHours: number = APP_TIMEZONE_OFFSET_HOURS): { date: string; time: string } {
  const utc = new Date(utcIso)
  const appMs = utc.getTime() + offsetHours * MS_PER_HOUR
  const app = new Date(appMs)
  const dateStr = `${app.getUTCDate().toString().padStart(2, '0')}.${(app.getUTCMonth() + 1).toString().padStart(2, '0')}.${app.getUTCFullYear()}`
  const hours24 = app.getUTCHours()
  const minutes = app.getUTCMinutes()
  const amPm = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = hours24 % 12 || 12
  const timeStr = `${String(hours12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${amPm}`
  return { date: dateStr, time: timeStr }
}

/**
 * Parses UTC preferable_datetime (dd.mm.yyyy, HH:mm) and returns the same format in app timezone.
 */
export function parseUtcPreferableToAppTz(
  dateFrom?: string,
  dateTo?: string,
  timeFrom?: string,
  timeTo?: string,
  offsetHours: number = APP_TIMEZONE_OFFSET_HOURS,
): { date_from?: string; date_to?: string; time_from?: string; time_to?: string } {
  const parseUtcToApp = (dateStr: string, timeStr: string) => {
    const [d, M, y] = dateStr.split('.').map(Number)
    const [h, min] = timeStr.split(':').map(Number)
    const utcMs = Date.UTC(y, M - 1, d, h, min ?? 0, 0, 0)
    const appMs = utcMs + offsetHours * MS_PER_HOUR
    const app = new Date(appMs)
    const dd = app.getUTCDate().toString().padStart(2, '0')
    const mm = (app.getUTCMonth() + 1).toString().padStart(2, '0')
    const yyyy = app.getUTCFullYear()
    const hh = app.getUTCHours().toString().padStart(2, '0')
    const mmMin = app.getUTCMinutes().toString().padStart(2, '0')
    return { dateStr: `${dd}.${mm}.${yyyy}`, timeStr: `${hh}:${mmMin}` }
  }
  const from = dateFrom && timeFrom ? parseUtcToApp(dateFrom, timeFrom) : null
  const to = dateTo && timeTo ? parseUtcToApp(dateTo, timeTo) : null
  return {
    date_from: from?.dateStr,
    date_to: to?.dateStr,
    time_from: from?.timeStr,
    time_to: to?.timeStr,
  }
}
