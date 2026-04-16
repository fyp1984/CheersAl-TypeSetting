import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('aboutDialog source', () => {
  it('contains CheersAI branding', () => {
    const file = readFileSync(resolve(__dirname, './AboutDialog.vue'), 'utf-8')
    expect(file).toContain('CheersAI-TS')
    expect(file).toContain('/CheersAI-Logo.png')
  })
})
