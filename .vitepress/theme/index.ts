
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import ImageViewerP from '@miletorix/vitepress-image-viewer'
import '@miletorix/vitepress-image-viewer/style.css'

import ImageGroup from './ImageGroup.vue'
import './custom.css'
export default {
    extends: DefaultTheme,
    enhanceApp(ctx) {
        ctx.app.component('ImageGroup', ImageGroup)
        ImageViewerP(ctx.app)
    }
}