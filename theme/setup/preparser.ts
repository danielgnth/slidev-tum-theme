// Speaker-note timing, off unless the deck sets `themeConfig.timing` (see utils/timing.ts).
// The parser calls transformRawLines once at the start of every parse, also on hot reload.
import type { SlidevPreparserExtension } from '@slidev/types'
import { resolveLang } from '../utils/i18n'
import { createTimer, timingTotal } from '../utils/timing'

export default ({ headmatter }: { headmatter?: Record<string, any> }): SlidevPreparserExtension[] => {
  const themeConfig = headmatter?.themeConfig ?? {}
  if (!themeConfig.timing)
    return []
  const timer = createTimer(resolveLang(themeConfig.lang), timingTotal(themeConfig.timing))
  return [
    {
      name: 'slidev-theme-tum:timing',
      async transformRawLines() {
        timer.reset()
      },
      async transformNote(note, frontmatter) {
        return timer.stamp(note, frontmatter ?? {})
      },
    },
  ]
}
