import assert from 'node:assert/strict'
import { test } from 'node:test'
import { regionName } from './region-name.ts'

test('regionName falls back to the code', () => {
  const names = new Intl.DisplayNames(['en'], { type: 'region' })
  assert.equal(regionName(names, 'PT'), 'Portugal')
  assert.equal(regionName(names, 'not-a-region'), 'not-a-region')
})
