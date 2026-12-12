<!--
  Discloses the use of AI tools. Without props it shows `themeConfig.ai`; props
  override it. `compact` renders one small grey sentence instead of the card.
  <AiDisclosure />
  <AiDisclosure :models="['Claude Opus 5.5', 'ChatGPT']" :uses="['visuals', 'editing']" />
  <AiDisclosure compact />
  uses: layout | visuals | code | editing | translation | text | research | analysis | content | any text
  Logos are picked from the model name; `icon` sets one, models without one get a monogram.
-->
<script setup lang="ts">
import type { AiModel } from '../types'
import { resolveAssetUrl } from '@slidev/client'
import { computed, useId } from 'vue'
import { useTum } from '../composables/useTum'
import { AI_ICONS, aiCompactSentence, resolveAiDisclosure } from '../utils/ai'

const props = withDefaults(defineProps<{
  models?: AiModel[]
  /** what AI was used for */
  uses?: string[]
  /** label above the text, default "AI disclosure" */
  title?: string
  /** replaces the generated sentence; the default slot does too */
  text?: string
  /** last line of the card, `false` to hide it */
  note?: string | false
  /** names the authors in the default note */
  author?: string
  /** one grey sentence instead of the card */
  compact?: boolean
}>(), {
  // a default keeps Vue from casting a missing `note` to false
  note: undefined,
})

const { lang, theme } = useTum()
const id = useId()

const content = computed(() => resolveAiDisclosure(lang.value, theme.value.ai, props))

const items = computed(() => content.value.models.map(m => ({
  ...m,
  logo: m.icon && AI_ICONS[m.icon],
})))
</script>

<template>
  <p v-if="compact" class="tum-ai tum-ai--compact">
    <slot>{{ aiCompactSentence(content) }}</slot>
  </p>
  <aside v-else class="tum-ai tum-ai--card" :aria-label="content.title">
    <div class="tum-ai__title">
      {{ content.title }}
    </div>
    <p class="tum-ai__text">
      <slot>{{ content.sentence }}</slot>
    </p>
    <ul v-if="items.length" class="tum-ai__models">
      <li v-for="(m, i) in items" :key="m.name" class="tum-ai__model">
        <img v-if="m.src" :src="resolveAssetUrl(m.src)" class="tum-ai__icon" alt="">
        <svg v-else-if="m.logo" class="tum-ai__icon" viewBox="0 0 24 24" aria-hidden="true">
          <defs v-if="Array.isArray(m.logo.fill)">
            <linearGradient :id="`${id}-${i}`" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop
                v-for="(c, j) in m.logo.fill"
                :key="c"
                :offset="`${(j / (m.logo.fill.length - 1)) * 100}%`"
                :stop-color="c"
              />
            </linearGradient>
          </defs>
          <path :fill="Array.isArray(m.logo.fill) ? `url(#${id}-${i})` : m.logo.fill" :d="m.logo.path" />
        </svg>
        <span v-else-if="m.monogram" class="tum-ai__icon tum-ai__monogram" aria-hidden="true">{{ m.monogram }}</span>
        <span>{{ m.name }}</span>
      </li>
    </ul>
    <p v-if="content.note" class="tum-ai__note">
      {{ content.note }}
    </p>
  </aside>
</template>
