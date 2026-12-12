<!--
  Closing slide, same composition as the cover. Body defaults to "Questions?".
  ---
  layout: end
  email: jane.doe@example.org
  web: www.cs.cit.tum.de
  tower: true
  ai: compact                     # card | compact | false, default: themeConfig.ai.end
  ---
  ::bottom::                      # replaces the AI disclosure card in the bottom-left corner
-->
<script setup lang="ts">
import type { AiPlacement } from '../types'
import { computed } from 'vue'
import AiDisclosure from '../components/AiDisclosure.vue'
import TumFrame from '../components/TumFrame.vue'
import TumTower from '../components/TumTower.vue'
import { useTum } from '../composables/useTum'
import { aiPlacement } from '../utils/ai'

const props = withDefaults(defineProps<{
  email?: string
  web?: string
  tower?: boolean
  ai?: AiPlacement | true
}>(), {
  tower: true,
  // a default keeps Vue from casting a missing `ai` to false
  ai: undefined,
})

const { t, author, theme } = useTum()

const ai = computed(() => aiPlacement(props.ai, theme.value.ai, 'end'))
</script>

<template>
  <TumFrame layout-name="end" no-footer force-header="full">
    <template #background>
      <TumTower v-if="tower" />
    </template>
    <div class="tum-cover tum-end">
      <div class="tum-end__main">
        <slot>
          <h1>{{ t.questions }}</h1>
        </slot>
        <div v-if="email || web" class="tum-end__contact">
          <p class="tum-cover__author">
            {{ author }}
          </p>
          <p v-if="email">
            {{ email }}
          </p>
          <p v-if="web">
            {{ web }}
          </p>
        </div>
      </div>
      <div v-if="$slots.bottom || ai === 'card'" class="tum-end__bottom">
        <slot name="bottom">
          <AiDisclosure />
        </slot>
      </div>
    </div>
    <template v-if="ai === 'compact'" #edge>
      <AiDisclosure compact />
    </template>
  </TumFrame>
</template>
