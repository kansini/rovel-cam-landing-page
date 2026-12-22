export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  builder: 'vite',
  css: ['~/assets/scss/main.scss'],
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      title: 'Rovel Cam · 胶片相机',
      meta: [{ name: 'description', content: '从装卷、过片到暗房冲印，用 Rovel Cam 体验胶片摄影。' }],
    },
  },
})
