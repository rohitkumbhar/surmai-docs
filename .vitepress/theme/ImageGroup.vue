<script setup lang="ts">
// Replaces @miletorix/vitepress-image-group, which was removed from npm.
// Takes the same attributes as the old component; `type` is accepted and ignored.
defineProps<{
  sources: string[]
  width?: string
  caption?: string
  type?: string
}>()
</script>

<template>
  <figure class="image-group">
    <div class="image-group-images">
      <img v-for="source in sources" :key="source" :src="source" :style="{ width }" alt="" loading="lazy" />
    </div>
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.image-group {
  margin: 16px 0;
}

.image-group-images {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-start;
}

.image-group-images img {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  cursor: zoom-in;
}

figcaption {
  margin-top: 8px;
  font-size: 14px;
  color: var(--vp-c-text-2);
  text-align: center;
}
</style>
