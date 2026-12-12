# Configuration

Everything is set in the headmatter, the frontmatter of the first slide.

## Title slide

These top-level keys fill the `cover` layout:

| Key | Example | Notes |
|---|---|---|
| `title` | `Something with Networking` | also used in the footer |
| `author` | `Max Mustermann` | also used in the footer and on the `end` slide |
| `subtitle` | `A Slidev template` | optional |
| `thesisType` | `intermediate` \| `final` | any other text is shown as is |
| `thesis` | `bachelor` \| `master` \| `idp` \| `gr` \| `seminar` | any other text is shown as is |
| `advisor` | `Erika Musterfrau, M.Sc.` | prefixed with "advised by" / "Betreuer:" |
| `supervisor` | `Prof. Dr. …` | shown below the advisor |
| `date` | `2026-07-02` | becomes "July 2nd, 2026" / "2. Juli 2026"; free text is kept; default: today |
| `venue` | `Garching b. München` | optional |
| `tower` | `true` | `false` hides the Uhrenturm |
| `ai` | `themeConfig.ai.cover` | `card` \| `compact` \| `false`: AI disclosure on the title slide (see [below](#ai-disclosure)) |
| `org` | `true` | `false` leaves out the chair / school / university lines below the author; the header at the top shows them either way |

`thesisType: intermediate` with `thesis: master` reads "Intermediate talk for the Master's Thesis by" in English and "Zwischenvortrag zur Master's Thesis von" in German.

## Theme options

Under `themeConfig`:

| Key | Default | Description |
|---|---|---|
| `lang` | `en` | `en` or `de`: labels such as "Figure"/"Abbildung", "Outline"/"Gliederung", "Questions?"/"Fragen?" |
| `header` | `compact` | `compact`: frame title next to the logo (TUM corporate design). `full`: chair / school / university above the title (tumbeamer) |
| `chair` | | first line of the organisation block |
| `department` | | used when there is no `chair` |
| `school` | School of Computation, Information and Technology | |
| `university` | Technical University of Munich | German: Technische Universität München |
| `shortTitle` | `title` | footer |
| `shortAuthor` | `author` | footer |
| `footer` | `true` | `false` hides the footer, a string replaces "author \| title \| date" |
| `footerDate` | `true` | `false` leaves the date out of the footer |
| `figureNumbers` | `true` | `false` turns off "Figure N:" numbering |
| `kicker` | | `section`: the title of the current section as a kicker above every frame title |
| `valign` | `top` | `center`: centre the content below the frame title on every slide (`default`, `two-cols`, `three-cols`) |
| `ai` | | AI disclosure on the cover and end slides (see [below](#ai-disclosure)) |
| `timing` | | `true` or the length of the talk in minutes: speaker-note timing (see [below](#speaker-note-timing)) |

## Per slide

Any slide can override the header and footer, and set a kicker and the vertical alignment:

```yaml
---
header: full # compact | full | false
footer: false
kicker: Evaluation # small label above the title; false hides the automatic one
valign: center # top | center
---
```

Section slides accept `hideInToc: true` to stay out of the outline, and `title:` to show a different name there.

## AI disclosure

Say which AI tools you used and what for, once for the whole deck:

```yaml
themeConfig:
  ai:
    models: [Claude Opus 5.5, ChatGPT]
    uses: [layout, visuals, editing]
    cover: compact # card | compact | false (default: false)
    end: card # card | compact | false (default: card)
```

The theme turns `uses` into a sentence in the deck language: "AI was used for slide layout, visualisations and language editing." / "KI wurde für Folienlayout, Visualisierungen und sprachliche Überarbeitung eingesetzt."

| `uses` | English | German |
|---|---|---|
| `layout` | slide layout | Folienlayout |
| `visuals` | visualisations | Visualisierungen |
| `code` | code | Code |
| `editing` | language editing | sprachliche Überarbeitung |
| `translation` | translation | Übersetzung |
| `text` | drafting text | Textentwürfe |
| `research` | research | Recherche |
| `analysis` | data analysis | Datenanalyse |
| `content` | creating content | Erstellung von Inhalten |

Anything else in the list is used as written (`uses: [code, transcribing interviews]`), and without `uses` the sentence is "AI was used in preparing this presentation." `text:` replaces the sentence entirely. The other keys are those of [`<AiDisclosure>`](components.md#aidisclosure): `title`, `note` (`false` hides it), `author`.

Where it appears:

| Mode | Cover | End slide |
|---|---|---|
| `card` | in place of the organisation lines below the author (the header shows them anyway), without the note | bottom-left corner, clear of the Uhrenturm |
| `compact` | one grey line along the bottom edge: "AI was used for slide layout (Claude Opus 5.5, ChatGPT)." | the same |
| `false` | nothing | nothing |

A slide can override its mode with `ai: card | compact | false` (on the cover: in the headmatter). A cover with a subtitle, thesis line, advisor and venue has room for a card with a few models; with a two-line title or many models, use `compact`. `<AiDisclosure />` shows the same disclosure on any other slide.

## Speaker-note timing

With `themeConfig.timing`, every slide with a `minutes:` budget gets a line at the top of its speaker notes with its own time and the running total, so the presenter view shows whether the talk is on schedule:

```md
---
themeConfig:
  timing: 20 # length of the talk; `true` leaves out the total
---

---
minutes: 1.5
---

# Related work

<!-- the notes start with: [⏱ 1.5 min · so far 3.5 of 20 min] -->
```

Hidden slides (`hide: true`) do not count. The line is in the deck language ("bis hier 3,5 von 20 min"). If your deck has its own `setup/preparser.ts` that stamps notes, leave `timing` off.

## Types

The options are typed in [`theme/types.ts`](https://github.com/danielgnth/slidev-tum-theme/blob/main/theme/types.ts) (`TumThemeConfig`), for editors and agents that read the package.
