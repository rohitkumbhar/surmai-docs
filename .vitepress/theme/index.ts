import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import ImageViewerP from '@miletorix/vitepress-image-viewer'
import '@miletorix/vitepress-image-viewer/style.css'

import Layout from './Layout.vue'
import Shot from './Shot.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp(ctx) {
    ctx.app.component('Shot', Shot)
    ImageViewerP(ctx.app)
  },
} satisfies Theme
