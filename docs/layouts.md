# Layouts

Set a layout in the frontmatter of a slide: `layout: section`. Slides without a layout use `default`, the first slide uses `cover`.

| Layout | Use | Frontmatter |
|---|---|---|
| `cover` | title slide | see [Configuration](configuration.md#title-slide) |
| `default` | `# Title`, optional `## Subtitle`, content | |
| `section` | section divider, numbered automatically | `variant: blue`, `number: false`, `image`, `fit`, `position`, `fade` |
| `toc` | outline from all `section` slides | `highlight`, `columns`, `numbered`, `heading` |
| `two-cols` | header + two columns + optional bottom row | `cols`, `gap`, `align` |
| `two-cols-header` | alias of `two-cols` (Slidev compatibility) | |
| `three-cols` | header + three columns | `cols`, `gap`, `align` |
| `image` | title + figure scaled to fit + caption | `image`, `caption`, `fit`, `alt` |
| `image-left` | figure left, text right | `image`, `caption`, `width`, `fit`, `alt` |
| `image-right` | text left, figure right | `image`, `caption`, `width`, `fit`, `alt` |
| `image-full` | full-bleed photo, white logo | `image`, `caption`, `dim`, `position`, `logo` |
| `gallery` | grid of sub-figures | `images`, `cols`, `fit` |
| `diagram` | title + Mermaid / PlantUML / SVG scaled to fit + caption | `caption` |
| `fact` | one big number | |
| `statement` | one big sentence | |
| `quote` | quotation | `source` |
| `center` | anything, centred | |
| `references` | bibliography in small type | |
| `end` | "Questions?" + contact | `email`, `web`, `tower`, `ai: card \| compact \| false` |

Captions on `image`, `image-left`, `image-right` and `diagram` are numbered across the deck ("Figure 3: …") unless `themeConfig.figureNumbers` is `false`.

All layouts with a frame accept `header`, `footer`, `kicker` and `valign` (see [Frame options](#frame-options)).

## Frames

### `default`

```md
# Example frame

## A subtitle directly below the title

- item
- *emphasis* is TUM blue, like `\emph`
```

![Content frame](assets/screens/frame.png){ .slide }

A `## …` directly after the title is styled as a frame subtitle. Footnotes (`[^1]`) and [`<SourceLine>`](components.md#sourceline) are placed at the bottom of the frame.

### Frame options

```md
---
kicker: Evaluation   # small label above the frame title
valign: center       # centre the content below the title
---

# Ten times fewer messages

<Figure src="/images/evaluation.svg" height="220px" />

<Takeaway>The gap grows with the number of nodes.</Takeaway>

<SourceLine label>Simulation, 10 runs per size</SourceLine>
```

![Kicker, centred body and takeaway](assets/screens/takeaway.png){ .slide }

| Frontmatter | | |
|---|---|---|
| `kicker` | | small uppercase label above the frame title, e.g. the part of the talk. `false` hides the automatic one |
| `valign` | `top` | `center`: the content between the title (and subtitle) and the bottom of the slide is centred; footnotes and `<SourceLine>` stay at the bottom. Works on `default`, `two-cols` and `three-cols` (the column row is centred below the title) |
| `header` | `compact` | `compact` \| `full` \| `false` |
| `footer` | | `false` hides the footer |

The kicker follows the header: with `compact` it sits in the header row above the title, with `full` between the chair lines and the title, and without a header the title moves down to make room. `themeConfig.kicker: section` shows the title of the current section on every slide that has no `kicker:` of its own (not on `toc`, `cover`, `section` and `end` slides). `themeConfig.valign: center` centres every slide; set `valign: top` on the slides that should start at the top.

### `two-cols` and `three-cols`

```md
---
layout: two-cols
cols: 1fr 1.3fr      # any grid-template-columns value
---

# Title spanning both columns

::left::
Left column

::right::
Right column

::bottom::
Spans both columns
```

Without a `::left::` slot, the default slot becomes the left column (Slidev's built-in behaviour). `three-cols` uses `::left::`, `::middle::` and `::right::`.

## Sections and outline

### `section`

```md
---
layout: section
variant: blue        # light (default) | blue
---

# Images & Diagrams

Optional subtitle
```

![Section](assets/screens/section.png){ .slide }

With `image:` (or a `::right::` slot for anything else) the right half shows artwork and the number and title keep to the left half:

```md
---
layout: section
image: /images/topology.svg
fit: contain         # contain (default) | cover
position: center     # CSS object-position
fade: true           # soft edges, for photos and illustrations
---

# Basics
```

![Section with artwork](assets/screens/section-art.png){ .slide }

### `toc`

The outline lists all `section` slides. Use it once after the title slide, and with `highlight: current` before each section to show progress.

| Option | Default | |
|---|---|---|
| `heading` | "Outline" / "Gliederung" | or write a `# Heading` in the slide body |
| `highlight` | `none` | `current` or `next`: emphasise one section, grey out the rest |
| `columns` | `1` | |
| `numbered` | `false` | `01`, `02`, … instead of bullets |

## Figures

### `image`

```md
---
layout: image
image: /images/topology.svg
caption: A small network
fit: contain         # contain | cover
---

# Figures
```

### `image-left` / `image-right`

```md
---
layout: image-right
image: /images/measurement.svg
caption: Measurement setup
width: 42%           # width of the image column
---

# Image right

- Text on the left
```

![Image right](assets/screens/image-right.png){ .slide }

### `gallery`

```md
---
layout: gallery
images:
  - src: /images/setup.svg
    caption: (a) Setup
  - /images/evaluation.svg     # a plain path works too
cols: 3                        # default: number of images, at most 3
---

# Gallery
```

![Gallery](assets/screens/gallery.png){ .slide }

### `diagram`

````md
---
layout: diagram
caption: TCP three-way handshake
---

# Sequence diagram

```mermaid
sequenceDiagram
  A->>B: SYN
  B->>A: SYN-ACK
  A->>B: ACK
```
````

![Diagram](assets/screens/diagram.png){ .slide }

The diagram is scaled to fill the space between title and caption.

### `image-full`

```md
---
layout: image-full
image: /images/campus.jpg
caption: Photo: …
dim: true            # darken the photo so overlay text stays readable
position: center     # CSS background-position
---

# Optional overlay title
```

## One message

`fact`, `statement`, `center` and `quote` centre their content:

```md
---
layout: quote
source: Edsger W. Dijkstra
---

Simplicity is prerequisite for reliability.
```

## Closing

### `references`

```md
---
layout: references
---

# References

- [1] J. Postel and J. Reynolds, *File Transfer Protocol (FTP)*, RFC 959, 1985.
```

Use a bullet list with `[n]` labels for a hanging indent, or a numbered list.

!!! warning "`mdc: true` swallows square brackets"
    With Slidev's MDC syntax enabled (`mdc: true` in the headmatter), `[1]` becomes a `<span>`: reference labels lose their brackets and footnotes (`[^1]`) stop working. Leave `mdc` off, or write the labels as `\[1\]`.

### `end`

```md
---
layout: end
email: max.mustermann@example.org
web: www.tum.de
---
```

![End](assets/screens/end.png){ .slide }

The slide body replaces the default "Questions?" heading, which stays centred. With [`themeConfig.ai`](configuration.md#ai-disclosure) the AI disclosure card sits in the bottom-left corner, clear of the Uhrenturm; `ai: compact` on the slide turns it into one grey line along the bottom edge, `ai: false` hides it.

A `::bottom::` slot replaces the card with anything else:

```md
---
layout: end
---

::bottom::

Slides: example.org/talk
```
