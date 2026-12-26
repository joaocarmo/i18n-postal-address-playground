import assert from 'node:assert/strict'
import { test } from 'node:test'
import { toSearch } from './url-state.ts'

test('toSearch round-trips values and drops empty ones', () => {
  const entries: [string, string][] = [
    ['countryAlpha2', 'JP'],
    ['prefecture', '東京都'],
    ['companyName', 'A & B + Co'],
    ['city', '  '],
    ['givenName', ''],
  ]
  const params = new URLSearchParams(toSearch(entries))
  assert.deepEqual([...params], entries.slice(0, 3))
})
