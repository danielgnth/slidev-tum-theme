<!--
  Shared chrome of all content layouts: header, body area and footer.
  Frontmatter on any slide:
    header: compact | full | false   (overrides themeConfig.header)
    footer: false                    (hide footer on this slide)
    kicker: Results                  small label above the frame title, false to hide
    valign: center | top             (overrides themeConfig.valign)
  Slot #edge: one line along the bottom edge, where the footer is (cover and end
  use it for the compact AI disclosure).
-->
<script setup lang="ts">
import { computed } from 'vue'
import { useTum } from '../composables/useTum'
import { resolveKicker, resolveValign } from '../utils/frame'
import TumFooter from './TumFooter.vue'
import TumHeader from './TumHeader.vue'

const props = defineProps<{
  layoutName?: string
  inverted?: boolean
  noFooter?: boolean
  /** force a header mode, e.g. the cover always shows the full header */
  forceHeader?: 'full' | 'compact' | 'none'
}>()

const { theme, frontmatter, sectionTitle } = useTum()

const headerMode = computed(() => {
  if (props.forceHeader)
    return props.forceHeader
  const h = frontmatter.header ?? theme.value.header ?? 'compact'
  return h === false || h === 'none'
    ? 'none'
    : h === 'full'
      ? 'full'
      : 'compact'
})

const showFooter = computed(() =>
  !props.noFooter && frontmatter.footer !== false && theme.value.footer !== false,
)

const kicker = computed(() => resolveKicker(frontmatter.kicker, theme.value, sectionTitle.value, props.layoutName))
const valign = computed(() => resolveValign(frontmatter.valign, theme.value))
</script>

<template>
  <div
    class="slidev-layout tum-frame"
    :class="[
      layoutName && `tum-layout-${layoutName}`,
      `tum-frame--header-${headerMode}`,
      `tum-frame--valign-${valign}`,
      { 'tum-frame--inverted': inverted, 'tum-frame--no-footer': !showFooter, 'tum-frame--kicker': kicker },
    ]"
  >
    <slot name="background" />
    <TumHeader v-if="headerMode !== 'none'" :mode="headerMode" :inverted="inverted" />
    <div v-if="kicker" class="tum-kicker">
      {{ kicker }}
    </div>
    <div class="tum-body">
      <slot />
    </div>
    <TumFooter v-if="showFooter" :inverted="inverted" />
    <div v-if="$slots.edge" class="tum-edge">
      <slot name="edge" />
    </div>
  </div>
</template>
