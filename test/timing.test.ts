import { describe, expect, it } from 'vitest'
import preparser from '../theme/setup/preparser'
import { createTimer, timingStamp, timingTotal } from '../theme/utils/timing'

describe('timingStamp', () => {
  it('formats minutes in the deck language', () => {
    expect(timingStamp(1.5, 6, 'en', 20)).toBe('[⏱ 1.5 min · so far 6 of 20 min]')
    expect(timingStamp(0.75, 3.25, 'de')).toBe('[⏱ 0,75 min · bis hier 3,25 min]')
  })
})

describe('timingTotal', () => {
  it('is the talk length when timing is a number', () => {
    expect(timingTotal(20)).toBe(20)
    expect(timingTotal(true)).toBeUndefined()
    expect(timingTotal(0)).toBeUndefined()
    expect(timingTotal('x')).toBeUndefined()
  })
})

describe('createTimer', () => {
  it('stamps slides with minutes and sums them up', () => {
    const timer = createTimer('en', 10)
    expect(timer.stamp('Intro', { minutes: 1 })).toBe('[⏱ 1 min · so far 1 of 10 min]\n\nIntro')
    expect(timer.stamp('No budget', {})).toBe('No budget')
    expect(timer.stamp(undefined, { minutes: 2, hide: true })).toBeUndefined()
    expect(timer.stamp(undefined, { minutes: '2.5' })).toBe('[⏱ 2.5 min · so far 3.5 of 10 min]')
    timer.reset()
    expect(timer.stamp('', { minutes: 0.5 })).toBe('[⏱ 0.5 min · so far 0.5 of 10 min]')
  })
})

describe('preparser', () => {
  it('is off unless themeConfig.timing is set', () => {
    expect(preparser({ headmatter: {} })).toEqual([])
    expect(preparser({
      headmatter: {
        themeConfig: { timing: false },
      },
    })).toEqual([])
  })

  it('restarts the total on every parse', async () => {
    const [ext] = preparser({
      headmatter: {
        themeConfig: { timing: 15, lang: 'de' },
      },
    })
    await ext.transformRawLines?.([])
    expect(await ext.transformNote?.('A', { minutes: 2 })).toBe('[⏱ 2 min · bis hier 2 von 15 min]\n\nA')
    await ext.transformRawLines?.([])
    expect(await ext.transformNote?.(undefined, { minutes: 2 })).toBe('[⏱ 2 min · bis hier 2 von 15 min]')
  })
})
