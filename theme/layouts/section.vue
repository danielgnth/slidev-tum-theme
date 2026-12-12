<!--
  Section divider. The first heading is the section title, further text is a subtitle.
    number: false     hide the automatic section number
    variant: blue     blue background with white text
    image: /images/x.png   artwork on the right half (or a ::right:: slot)
    fit: contain | cover   position: center   fade: true (soft edges)   alt: …
-->
<script setup lang="ts">
import type { ImageFit } from '../types'
import { resolveAssetUrl } from '@slidev/client'
import { computed, useSlots } from 'vue'
import TumFrame from '../components/TumFrame.vue'
import { useTum } from '../composables/useTum'

const props = withDefaults(defineProps<{
  number?: boolean | number | string
  variant?: 'light' | 'blue'
  image?: string
  fit?: ImageFit
  position?: string
  fade?: boolean
  alt?: string
}>(), {
  number: true,
  variant: 'light',
  fit: 'contain',
  position: 'center',
})

const { sectionNumber } = useTum()
const slots = useSlots()

const hasArt = computed(() => Boolean(props.image || slots.right))
</script>

<template>
  <TumFrame
    layout-name="section"
    :inverted="variant === 'blue'"
    :class="[`tum-section--${variant}`, { 'tum-section--art': hasArt }]"
  >
    <div class="tum-section">
      <div v-if="number !== false" class="tum-section__number">
        {{ typeof number === 'boolean' ? String(sectionNumber).padStart(2, '0') : number }}
      </div>
      <div class="tum-section__content">
        <slot />
      </div>
    </div>
    <div v-if="hasArt" class="tum-section__art" :class="{ 'tum-section__art--fade': fade }">
      <slot name="right">
        <img :src="resolveAssetUrl(image!)" :alt="alt ?? ''" :style="{ objectFit: fit, objectPosition: position }">
      </slot>
    </div>
  </TumFrame>
</template>
