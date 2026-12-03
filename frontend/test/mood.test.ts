import { test } from 'node:test'
import assert from 'node:assert/strict'
import type { Checkin } from '../src/features/wellness/api/wellness.api'
import { averageMood, calendarWeeks, currentStreak, moodDistribution, moodFor } from '../src/features/wellness/utils/mood'

const TODAY = new Date(2026, 2, 12, 15, 0)

function checkin(daysAgo: number, moodScore: number): Checkin {
  const at = new Date(TODAY)
  at.setDate(at.getDate() - daysAgo)
  return { id: `${daysAgo}`, userId: 'u', moodScore, note: null, checkedInAt: at.toISOString() }
}

test('streak counts consecutive days including today', () => {
  assert.equal(currentStreak([checkin(0, 3), checkin(1, 4), checkin(2, 2), checkin(4, 5)], TODAY), 3)
})

test('streak still counts when today has no check-in yet', () => {
  assert.equal(currentStreak([checkin(1, 3), checkin(2, 4)], TODAY), 2)
})

test('streak is zero after a missed day', () => {
  assert.equal(currentStreak([checkin(2, 3)], TODAY), 0)
})

test('average and distribution', () => {
  const history = [checkin(0, 5), checkin(1, 4), checkin(2, 4)]
  assert.equal(averageMood(history), 4.3)
  assert.equal(averageMood([]), null)
  const four = moodDistribution(history).find((d) => d.mood.value === 4)
  assert.deepEqual([four?.count, four?.percent], [2, 67])
})

test('moodFor rounds to the nearest level', () => {
  assert.equal(moodFor(3.6)?.value, 4)
  assert.equal(moodFor(null), undefined)
})

test('calendar weeks start on Monday and end on the current week', () => {
  const weeks = calendarWeeks(4, TODAY)
  assert.equal(weeks.length, 4)
  assert.equal(weeks[0][0].getDay(), 1)
  assert.ok(weeks[3].some((d) => d.toDateString() === new Date(2026, 2, 12).toDateString()))
})
