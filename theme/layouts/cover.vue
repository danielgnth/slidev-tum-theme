<!--
  Title slide in the TUM corporate design: chair / school / university and logo at
  the top, left-aligned title block, Uhrenturm on the right.
  Reads `title` and `author` from the headmatter plus these optional fields:
    subtitle:   "Pre-meeting"
    thesisType: intermediate | final
    thesis:     bachelor | master | idp | gr | seminar
    advisor:    "Jane Doe, M.Sc."
    supervisor: "Prof. Dr. …"
    date:       2026-07-02 → "July 2nd, 2026" (default: today), or any text
    venue:      "Garching b. München"
    tower:      false to hide the Uhrenturm
    ai:         card | compact | false: AI disclosure (default: themeConfig.ai.cover);
                compact is one grey line along the bottom edge, a card replaces
                the organisation lines below the author
    org:        false to leave out the chair / school / university lines at the
                bottom (the header above shows them as well)
  Any markdown in the slide body is rendered below the author.
-->
<script setup lang="ts">
import type { AiPlacement } from '../types'
import { computed } from 'vue'
import AiDisclosure from '../components/AiDisclosure.vue'
import TumFrame from '../components/TumFrame.vue'
import TumTower from '../components/TumTower.vue'
import { useTum } from '../composables/useTum'
import { aiPlacement } from '../utils/ai'
import { thesisLine as formatThesisLine } from '../utils/i18n'

const props = withDefaults(defineProps<{
  subtitle?: string
  thesisType?: string
  thesis?: string
  advisor?: string
  supervisor?: string
  date?: string | number | Date
  venue?: string
  tower?: boolean
  org?: boolean
  ai?: AiPlacement | true
}>(), {
  tower: true,
  org: true,
  // a default keeps Vue from casting a missing `ai` to false
  ai: undefined,
})

const { title, author, t, lang, org: orgLines, formatDate, frontmatter, theme } = useTum()

const slideTitle = computed(() => frontmatter.title ?? title.value)

const ai = computed(() => aiPlacement(props.ai, theme.value.ai, 'cover'))

const thesisLine = computed(() => formatThesisLine(lang.value, props.thesisType, props.thesis))
</script>

<template>
  <TumFrame layout-name="cover" no-footer force-header="full">
    <template #background>
      <TumTower v-if="tower" />
    </template>
    <div class="tum-cover">
      <!-- grows upwards: a subtitle moves the title up, not the rest down -->
      <div class="tum-cover__head">
        <h1 class="tum-cover__title">
          {{ slideTitle }}
        </h1>
        <p v-if="subtitle" class="tum-cover__subtitle">
          {{ subtitle }}
        </p>
        <p v-if="thesisLine" class="tum-cover__thesis">
          {{ thesisLine }}
        </p>
      </div>

      <!-- fixed distance from the bottom edge -->
      <div class="tum-cover__foot">
        <p class="tum-cover__author">
          {{ author }}
        </p>
        <p v-if="advisor" class="tum-cover__advisor">
          {{ t.advisedBy }} {{ advisor }}
        </p>
        <p v-if="supervisor" class="tum-cover__advisor">
          {{ supervisor }}
        </p>
        <div v-if="$slots.default" class="tum-cover__extra">
          <slot />
        </div>

        <!-- a card takes the place of the organisation lines, which the header repeats,
             and leaves out its note to fit -->
        <AiDisclosure v-if="ai === 'card'" class="tum-cover__ai" :note="false" />
        <div v-else-if="org" class="tum-cover__org">
          <p v-if="orgLines.chair || orgLines.department">
            {{ orgLines.chair || orgLines.department }}
          </p>
          <p>{{ orgLines.school }}</p>
          <p>{{ orgLines.university }}</p>
        </div>

        <p class="tum-cover__date" v-html="formatDate(date)" />
        <p v-if="venue" class="tum-cover__venue">
          {{ venue }}
        </p>
      </div>
    </div>
    <template v-if="ai === 'compact'" #edge>
      <AiDisclosure compact />
    </template>
  </TumFrame>
</template>
