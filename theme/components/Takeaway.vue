<!--
  One-line conclusion below a figure or list, lighter than a <Block>.
  <Takeaway v-click>Specialists only **propose**; the orchestrator commits.</Takeaway>
  type: info (default) | alert | example | warning | note
-->
<script setup lang="ts">
import type { BlockType } from '../types'

withDefaults(defineProps<{
  type?: BlockType
}>(), {
  type: 'info',
})
</script>

<template>
  <div class="tum-takeaway" :class="`tum-takeaway--${type}`">
    <slot />
  </div>
</template>
