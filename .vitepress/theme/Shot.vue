<script setup lang="ts">
// A screenshot of Surmai from public/screenshots. It follows the site's light or
// dark mode, for the ones that were taken in both. Sizes are in shots.json, so
// that the page does not jump while they load.
import { withBase } from 'vitepress'
import sizes from './shots.json'

const props = defineProps<{
  name: string
  alt: string
  caption?: string
  /** The widest it is shown, for dialogs and phones: "320px" */
  width?: string
  /** Taken in light mode only */
  single?: boolean
  /** Load it right away, for the one at the top of a page */
  eager?: boolean
}>()

const [w, h] = (sizes as Record<string, number[]>)[props.name]
const src = (suffix = '') => withBase(`/screenshots/${props.name}${suffix}.webp`)
const loading = props.eager ? 'eager' : 'lazy'
</script>

<template>
  <figure class="shot" :style="{ maxWidth: width }">
    <img :class="{ 'shot-light': !single }" :src="src()" :alt="alt" :width="w" :height="h" :loading="loading" />
    <img v-if="!single" class="shot-dark" :src="src('-dark')" :alt="alt" :width="w" :height="h" :loading="loading" />
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>
