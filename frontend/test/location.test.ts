import { test } from 'node:test'
import assert from 'node:assert/strict'
import { countryFromTimeZone } from '../src/features/crisis/lib/location'

test('maps exact time zones to countries', () => {
  assert.equal(countryFromTimeZone('Europe/London'), 'United Kingdom')
  assert.equal(countryFromTimeZone('Africa/Lagos'), 'Nigeria')
  assert.equal(countryFromTimeZone('Asia/Calcutta'), 'India')
})

test('groups multi-zone countries', () => {
  assert.equal(countryFromTimeZone('America/Vancouver'), 'Canada')
  assert.equal(countryFromTimeZone('America/Toronto'), 'Canada')
  assert.equal(countryFromTimeZone('America/Los_Angeles'), 'United States')
  assert.equal(countryFromTimeZone('Australia/Sydney'), 'Australia')
  assert.equal(countryFromTimeZone('America/Argentina/Buenos_Aires'), 'Argentina')
})

test('returns null for unknown or missing zones', () => {
  assert.equal(countryFromTimeZone('Antarctica/Troll'), null)
  assert.equal(countryFromTimeZone(''), null)
  assert.equal(countryFromTimeZone(undefined), null)
})
