import type { Marathon } from '../types/marathon'

const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

const monthFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  timeZone: 'UTC',
})

export function sortMarathonsByDate(marathons: Marathon[]) {
  return [...marathons].sort((first, second) => first.date.localeCompare(second.date))
}

export function formatDisplayDate(value: string) {
  if (!isoDatePattern.test(value)) {
    return value
  }

  return dateFormatter.format(new Date(`${value}T00:00:00.000Z`))
}

export function getMonthBadge(value: string) {
  if (!isoDatePattern.test(value)) {
    return 'TBC'
  }

  return monthFormatter.format(new Date(`${value}T00:00:00.000Z`))
}
