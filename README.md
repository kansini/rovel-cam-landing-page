# Rovel Cam

使用 Nuxt 4、Vite、Vue、Sass 和 GSAP 构建的落地页。开发环境使用 Node.js 24.15.0 或更新的 24.x 版本和 npm。

```sh
npm ci
npm run dev
```

- `npm run build` 构建生产版本
- `npm run preview` 本地预览生产版本
- `npm run generate` 生成静态站点到 `.output/public`

首页入口为 `app/pages/index.vue`，全局样式为 `app/assets/scss/main.scss`。
`app/plugins/gsap.client.ts` 在浏览器端注册 ScrollTrigger。通过 `useNuxtApp()` 获取 `$gsap` 和 `$ScrollTrigger`，在组件挂载后调用，卸载时清理动画。
