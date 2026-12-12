# Components

The components can be used in any slide, inside Markdown.

## `<Block>`

Beamer-style blocks (`block`, `alertblock`, `exampleblock`).

```md
<Block title="Definition">
A *protocol* defines format and order of messages.
</Block>

<Block type="alert" title="Caution">…</Block>
<Block type="example" title="Example" outline>…</Block>
```

| Prop | Default | |
|---|---|---|
| `title` | | text of the title bar, or use the `#title` slot |
| `type` | `info` | `info` \| `alert` \| `example` \| `warning` \| `note` |
| `outline` | `false` | framed instead of filled |

![Blocks](assets/screens/blocks.png){ .slide }

Leave an empty line after the opening tag when the body is Markdown.

## `<Takeaway>`

A one-line conclusion below a figure or a list, lighter than a `<Block>`. Often revealed on a click:

```md
<Takeaway v-click>Specialists only **propose**; the orchestrator commits.</Takeaway>
<Takeaway type="example">All 22 gates opened.</Takeaway>
```

| Prop | Default | |
|---|---|---|
| `type` | `info` | same colours as `<Block>`: `info` \| `alert` \| `example` \| `warning` \| `note` |

## `<SourceLine>`

A small, muted line for the source or provenance of data on the slide. It is pinned to the bottom of the slide body, like footnotes:

```md
<SourceLine>Census snapshot 2026-10-25 · top 500 packages per registry</SourceLine>
<SourceLine label>RFC 959</SourceLine>           <!-- "Source: RFC 959" / "Quelle: RFC 959" -->
<SourceLine label="Data">…</SourceLine>
```

In `two-cols` and `three-cols`, put it in the `::bottom::` slot.

## `<AiDisclosure>`

Discloses the use of AI tools. Usually you configure it once in [`themeConfig.ai`](configuration.md#ai-disclosure) and the cover and end slides place it; the component shows that configuration on any slide, and its props override it.

```md
<AiDisclosure />                                   <!-- themeConfig.ai as a card -->
<AiDisclosure compact />                           <!-- the same as one grey sentence -->
<AiDisclosure :models="['GitHub Copilot']" :uses="['code']" />
<AiDisclosure :models="[{ name: 'ChatGPT', icon: '/logos/openai.svg' }]">
The figures were drawn with the help of
</AiDisclosure>
```

| Prop | Default | |
|---|---|---|
| `models` | `themeConfig.ai.models` | model names, or `{ name, icon }` |
| `uses` | `themeConfig.ai.uses` | what AI was used for, see [the list](configuration.md#ai-disclosure) |
| `text` | generated from `uses` | replaces the sentence; the default slot does too |
| `title` | "AI disclosure" / "KI-Hinweis" | label of the card |
| `note` | "Responsibility for all content lies with the authors." | last line of the card, `false` hides it |
| `author` | | names the authors in the note: "… lies with Max Mustermann." |
| `compact` | `false` | one small grey sentence instead of the card, with the models in parentheses |

![AI disclosure card](assets/screens/end.png){ .slide }

### Logos

The logo is picked from the model name:

| Logo | Names |
|---|---|
| `claude` | Claude, Anthropic |
| `gemini` | Gemini |
| `mistral` | Mistral, Mixtral, Codestral, Magistral, Le Chat |
| `meta` | Llama, Meta |
| `meta-ai` | Meta AI |
| `deepseek` | DeepSeek |
| `github-copilot` | GitHub Copilot |
| `perplexity` | Perplexity |
| `qwen` | Qwen |

Other models (ChatGPT and the GPT models, Microsoft Copilot, Grok, …) get a grey monogram, because [Simple Icons](https://simpleicons.org), where the logos come from, has no mark for them. To use an official logo, put it in `public/` and set `icon`: `{ name: ChatGPT, icon: /logos/openai.svg }`. `icon` also takes one of the names above, or `none` for no icon. The logos are trademarks of their owners (see [NOTICE](https://github.com/danielgnth/slidev-tum-theme/blob/main/theme/NOTICE.md)).

## `<Figure>`

An inline figure with an optional caption, usable in any layout.

```md
<Figure src="/images/setup.svg" caption="Inline figure" height="110px" />
```

| Prop | |
|---|---|
| `src` | image path, e.g. `/images/x.svg` |
| `caption` | caption text, or use the default slot |
| `n` | figure number; inline figures are not numbered automatically |
| `label` | replaces "Figure", e.g. `Table` |
| `width`, `height` | CSS sizes |
| `fit` | `contain` (default) or `cover` |
| `alt` | defaults to the caption |

## `<Caption>`

A caption on its own, e.g. below a table:

```md
<Caption label="Table" n="1">Results</Caption>
```

## `<Yes/>`, `<No/>`, `<Maybe/>`

Green check, red cross and orange circle, like `\yes`, `\no` and `\maybe` from the LaTeX template:

```md
| | Competitor | we |
|---|:-:|:-:|
| Feature A | <No/> | <Yes/> |
| Feature B | <Maybe/> | <Yes/> |
```

## `<TumLogo>`

```md
<TumLogo />                          <!-- TUM blue, 28px high -->
<TumLogo color="white" :height="40" />
```

`color` takes any CSS colour, `height` a number (px) or a CSS length.
