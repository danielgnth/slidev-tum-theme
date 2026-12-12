<!--
  Small source / provenance line, pinned to the bottom of the slide body.
  <SourceLine>Census snapshot 2026-10-25, top 500 packages per registry</SourceLine>
  <SourceLine label>…</SourceLine>            → "Source: …" in the deck language
  <SourceLine label="Data">…</SourceLine>     → "Data: …"
-->
<script setup lang="ts">
import { computed } from 'vue'
import { useTum } from '../composables/useTum'

const props = defineProps<{
  label?: boolean | string
}>()

const { t } = useTum()
const labelText = computed(() => props.label === true
  ? t.value.source
  : props.label || '')
</script>

<template>
  <div class="tum-source">
    <span v-if="labelText" class="tum-source__label">{{ labelText }}:</span>
    <slot />
  </div>
</template>
