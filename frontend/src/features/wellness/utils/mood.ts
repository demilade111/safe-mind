import type { Checkin } from '../api/wellness.api'

export type MoodLevel = {
  value: number
  emoji: string
  label: string
  cell: string
  bar: string
}

export const MOODS: MoodLevel[] = [
  { value: 1, emoji: '😞', label: 'Very low', cell: 'bg-stone-300', bar: 'bg-stone-400' },
  { value: 2, emoji: '😕', label: 'Low', cell: 'bg-stone-200', bar: 'bg-stone-300' },
  { value: 3, emoji: '😐', label: 'Okay', cell: 'bg-accent-light', bar: 'bg-accent' },
  { value: 4, emoji: '🙂', label: 'Good', cell: 'bg-primary-light', bar: 'bg-primary-muted' },
  { value: 5, emoji: '😄', label: 'Great', cell: 'bg-primary/80', bar: 'bg-primary' },
]

export function moodFor(score: number | null | undefined): MoodLevel | undefined {
  if (!score) return undefined
  return MOODS.find((m) => m.value === Math.round(score))
}

export function dayKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function checkinsByDay(history: Checkin[]): Map<string, Checkin> {
  const map = new Map<string, Checkin>()
  for (const checkin of history) {
    const key = dayKey(new Date(checkin.checkedInAt))
    if (!map.has(key)) map.set(key, checkin)
  }
  return map
}

export function hasCheckedInToday(history: Checkin[]): Checkin | undefined {
  return checkinsByDay(history).get(dayKey(new Date()))
}

export function currentStreak(history: Checkin[], today = new Date()): number {
  const days = checkinsByDay(history)
  const cursor = new Date(today)
  cursor.setHours(0, 0, 0, 0)
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1)

  let streak = 0
  while (days.has(dayKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function withinDays(history: Checkin[], days: number, today = new Date()): Checkin[] {
  const start = new Date(today)
  start.setHours(0, 0, 0, 0)
  start.setDate(start.getDate() - (days - 1))
  return history.filter((c) => new Date(c.checkedInAt) >= start)
}

export function averageMood(history: Checkin[]): number | null {
  if (history.length === 0) return null
  const total = history.reduce((sum, c) => sum + c.moodScore, 0)
  return Number((total / history.length).toFixed(1))
}

export function moodDistribution(history: Checkin[]) {
  return MOODS.map((mood) => {
    const count = history.filter((c) => c.moodScore === mood.value).length
    return { mood, count, percent: history.length ? Math.round((count / history.length) * 100) : 0 }
  })
}

export function calendarWeeks(weeks: number, today = new Date()): Date[][] {
  const end = new Date(today)
  end.setHours(0, 0, 0, 0)
  const mondayOffset = (end.getDay() + 6) % 7
  const start = new Date(end)
  start.setDate(end.getDate() - mondayOffset - (weeks - 1) * 7)

  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const date = new Date(start)
      date.setDate(start.getDate() + w * 7 + d)
      return date
    })
  )
}
