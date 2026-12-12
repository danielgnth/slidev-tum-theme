/** Language of all generated labels ("Figure", "Outline", "advised by", …) */
export type TumLang = 'en' | 'de'

/**
 * `compact`: frame title next to the logo (TUM corporate design)
 *  `full`: chair / school / university above the title (tumbeamer)
 */
export type TumHeaderMode = 'full' | 'compact'

/** Vertical placement of the content below the frame title (`default`, `two-cols`, `three-cols`) */
export type TumValign = 'top' | 'center'

/** `themeConfig` in the headmatter of a deck */
export interface TumThemeConfig {
  /** `en` or `de`, switches all generated labels */
  lang?: TumLang
  header?: TumHeaderMode
  /** `false` hides the footer, a string replaces "author | short title | date" */
  footer?: boolean | string
  /** Show the date in the footer (default: true) */
  footerDate?: boolean
  /** Number figures automatically ("Figure 3: …") */
  figureNumbers?: boolean
  /** `section`: show the current section title as the kicker above every frame title */
  kicker?: 'section' | false
  /** `center` centres the body below the title; per slide with `valign:` (default: top) */
  valign?: TumValign
  /**
   * Prefix the speaker notes with each slide's `minutes:` and the running total.
   * A number is the length of the talk ("3.5 of 20 min").
   */
  timing?: boolean | number
  /** AI disclosure: models, what AI was used for, and where it appears */
  ai?: TumAiConfig
  shortTitle?: string
  shortAuthor?: string
  chair?: string
  school?: string
  department?: string
  university?: string
}

export type BlockType = 'info' | 'alert' | 'example' | 'warning' | 'note'

/**
 * A model in <AiDisclosure>: a name, or a name with an icon. `icon` is a built-in
 * logo (`claude`, `gemini`, `mistral`, …), an image path, or `none`; without it the
 * logo is picked from the name, and models without a logo get a monogram.
 */
export type AiModel = string | { name: string, icon?: string }

/** What AI was used for; any other text is listed as written */
export type AiUse = 'layout' | 'visuals' | 'code' | 'editing' | 'translation' | 'text' | 'research' | 'analysis' | 'content'

/** How the disclosure appears on the cover or end slide */
export type AiPlacement = 'card' | 'compact' | false

/** Content of <AiDisclosure>, from `themeConfig.ai` or the component's props */
export interface AiDisclosureContent {
  models?: AiModel[]
  uses?: (AiUse | (string & {}))[]
  /** label of the card, default "AI disclosure" */
  title?: string
  /** replaces the generated sentence ("AI was used for …") */
  text?: string
  /** last line of the card, `false` hides it */
  note?: string | false
  /** names the authors in the default note */
  author?: string
}

/** `themeConfig.ai` */
export interface TumAiConfig extends AiDisclosureContent {
  /** default: false */
  cover?: AiPlacement
  /** default: card */
  end?: AiPlacement
}

export type ImageFit = 'contain' | 'cover'

/** An entry of `images:` in the gallery layout */
export type GalleryImage = string | { src: string, caption?: string, alt?: string }
