// Speaker-note timing (themeConfig.timing, used by setup/preparser.ts):
// "[⏱ 1.5 min · so far 6 of 20 min]" above the notes of every slide with `minutes:`.
import type { TumLang } from '../types'
import { labels } from './i18n'

function minutes(value: number, lang: TumLang) {
  return value.toLocaleString(lang, { maximumFractionDigits: 2 })
}

export function timingStamp(slide: number, elapsed: number, lang: TumLang, total?: number) {
  const t = labels[lang]
  const sofar = total
    ? `${minutes(elapsed, lang)} ${t.of} ${minutes(total, lang)}`
    : minutes(elapsed, lang)
  return `[⏱ ${minutes(slide, lang)} min · ${t.elapsed} ${sofar} min]`
}

/** The talk length from `themeConfig.timing`, undefined when timing is off or open-ended */
export function timingTotal(timing: unknown) {
  const total = Number(timing)
  return typeof timing !== 'boolean' && total > 0
    ? total
    : undefined
}

/**
 * Keeps the running total over one parse of the deck. Slides without `minutes:`
 * are left alone, hidden slides do not count.
 */
export function createTimer(lang: TumLang, total?: number) {
  let elapsed = 0
  return {
    reset() {
      elapsed = 0
    },
    stamp(note: string | undefined, frontmatter: Record<string, unknown>) {
      if (frontmatter.hide || frontmatter.disabled || frontmatter.minutes == null)
        return note
      const slide = Number(frontmatter.minutes)
      if (!Number.isFinite(slide))
        return note
      elapsed += slide
      const stamp = timingStamp(slide, elapsed, lang, total)
      return note?.trim()
        ? `${stamp}\n\n${note}`
        : stamp
    },
  }
}
