<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'

import Shot from './Shot.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <!-- Under the title of the home page -->
    <template #home-hero-after>
      <div class="home-shot">
        <Shot
          name="home"
          eager
          alt="The home page of Surmai: the next trip with what is booked, a twelve month overview, and lists of upcoming and past trips"
        />
      </div>
    </template>
  </Layout>
</template>
