// Per-slide options of TumFrame that combine frontmatter, themeConfig and the deck.
import type { TumThemeConfig, TumValign } from '../types'

/** Layouts with their own big title, where a kicker would compete with it */
export const NO_KICKER_LAYOUTS = ['cover', 'end', 'section']

/** Layouts that only show an explicit kicker, never the automatic section title */
export const NO_AUTO_KICKER_LAYOUTS = ['toc']

/**
 * Kicker above the frame title: the slide's own `kicker:`, else the current section
 * title when `themeConfig.kicker` is `section`. `kicker: false` turns it off.
 */
export function resolveKicker(
  own: unknown,
  theme: TumThemeConfig,
  section: string | undefined,
  layout = 'default',
): string | undefined {
  if (NO_KICKER_LAYOUTS.includes(layout) || own === false)
    return undefined
  if (typeof own === 'string' || typeof own === 'number')
    return String(own) || undefined
  if (theme.kicker === 'section' && !NO_AUTO_KICKER_LAYOUTS.includes(layout))
    return section || undefined
  return undefined
}

/** `valign:` of the slide, else of the theme; anything but `center` is `top` */
export function resolveValign(own: unknown, theme: TumThemeConfig): TumValign {
  return (own ?? theme.valign) === 'center'
    ? 'center'
    : 'top'
}
