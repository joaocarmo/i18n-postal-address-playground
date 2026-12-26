import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { parseTheme } from './theme.ts'

describe('parseTheme', () => {
  it('returns a known theme as it is', () => {
    assert.equal(parseTheme('light'), 'light')
    assert.equal(parseTheme('dark'), 'dark')
  })

  it('falls back to system for a missing or unknown value', () => {
    assert.equal(parseTheme(null), 'system')
    assert.equal(parseTheme('sepia'), 'system')
  })
})
