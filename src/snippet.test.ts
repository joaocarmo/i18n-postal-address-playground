import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { snippet } from './snippet.ts'

describe('snippet', () => {
  it('keeps set values and the chosen options only', () => {
    const code = snippet(
      { givenName: 'Ana', city: ' ', postalCode: '1100-053' },
      { country: 'PT', useTransforms: false },
    )
    assert.match(code, /"givenName": "Ana",\n {2}"postalCode": "1100-053"\n\}/)
    assert.doesNotMatch(code, /city/)
    assert.match(code, /setFormat\(\{"country":"PT","useTransforms":false\}\)/)
  })
})
