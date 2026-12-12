import { describe, expect, it } from 'vitest'
import { resolveKicker, resolveValign } from '../theme/utils/frame'

describe('resolveKicker', () => {
  it('shows the slide\'s own kicker', () => {
    expect(resolveKicker('Results', {}, 'Basics')).toBe('Results')
    expect(resolveKicker(2026, {}, undefined)).toBe('2026')
  })

  it('is empty without kicker or automatic mode', () => {
    expect(resolveKicker(undefined, {}, 'Basics')).toBeUndefined()
    expect(resolveKicker('', {}, 'Basics')).toBeUndefined()
  })

  it('uses the section title in automatic mode', () => {
    const theme = { kicker: 'section' as const }
    expect(resolveKicker(undefined, theme, 'Basics')).toBe('Basics')
    expect(resolveKicker('Own', theme, 'Basics')).toBe('Own')
    expect(resolveKicker(false, theme, 'Basics')).toBeUndefined()
    expect(resolveKicker(undefined, theme, undefined)).toBeUndefined()
  })

  it('never shows on cover, end and section, and not automatically on toc', () => {
    const theme = { kicker: 'section' as const }
    for (const layout of ['cover', 'end', 'section'])
      expect(resolveKicker('Own', theme, 'Basics', layout), layout).toBeUndefined()
    expect(resolveKicker(undefined, theme, 'Basics', 'toc')).toBeUndefined()
    expect(resolveKicker('Own', theme, 'Basics', 'toc')).toBe('Own')
    expect(resolveKicker(undefined, theme, 'Basics', 'two-cols')).toBe('Basics')
  })
})

describe('resolveValign', () => {
  it('prefers the slide over the theme', () => {
    expect(resolveValign(undefined, {})).toBe('top')
    expect(resolveValign(undefined, { valign: 'center' })).toBe('center')
    expect(resolveValign('top', { valign: 'center' })).toBe('top')
    expect(resolveValign('center', {})).toBe('center')
    expect(resolveValign('middle', {})).toBe('top')
  })
})
