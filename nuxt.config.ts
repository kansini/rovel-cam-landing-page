export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  builder: 'vite',
  // Set NUXT_PUBLIC_APP_STORE to the numeric App ID or the full store URL.
  runtimeConfig: { public: { appStore: '6850622315' } },
  css: ['~/assets/scss/main.scss'],
  app: {
    head: {
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '16x16 32x32 48x48' },
        { rel: 'icon', href: '/images/cursor-logo.svg', type: 'image/svg+xml', sizes: 'any' },
      ],
      // Resolve the palette before the first paint, including on static pages.
      script: [{
        innerHTML: `(() => {
          let theme
          try { theme = localStorage.getItem('rovel-theme') } catch {}
          document.documentElement.dataset.theme = theme === 'dark' || theme === 'light'
            ? theme : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
        })()`,
      }],
      htmlAttrs: { lang: 'zh-CN' },
      title: 'Rovel Cam · 胶片相机',
      meta: [{ name: 'description', content: '从装卷、过片到暗房冲印，用 Rovel Cam 体验胶片摄影。' }],
    },
  },
})
