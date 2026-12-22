<script setup lang="ts">
const { locale } = useLanguage()
const store = useRuntimeConfig().public.appStore.trim()
const href = /^\d+$/.test(store) ? 'https://apps.apple.com/app/id' + store : store
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    class="ios-download"
    :href="href || undefined"
    :disabled="!href"
    :aria-label="locale === 'zh' ? '在 App Store 下载 Rovel Cam' : 'Download Rovel Cam on the App Store'"
  >
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.54c.03 3.58 3.14 4.77 3.18 4.79-.03.08-.5 1.71-1.64 3.39-.99 1.45-2.02 2.89-3.64 2.92-1.59.03-2.11-.94-3.93-.94-1.81 0-2.4.91-3.9.97-1.56.06-2.75-1.56-3.75-3.01C1.33 17.7-.23 12.29 1.86 8.65 2.9 6.84 4.76 5.7 6.78 5.67c1.53-.03 2.98 1.03 3.92 1.03.93 0 2.69-1.28 4.53-1.09.77.03 2.94.31 4.33 2.35-.11.07-2.58 1.51-2.51 4.58ZM14.09 3.65C14.92 2.64 15.48 1.25 15.33 0c-1.2.05-2.65.8-3.51 1.81-.77.89-1.45 2.3-1.27 3.55 1.34.1 2.71-.68 3.54-1.71Z" transform="translate(1.4 0)" />
    </svg>
    <span>
      <small data-copy>{{ locale === 'zh' ? '下载' : 'Download on the' }}</small>
      App Store
    </span>
  </component>
</template>

<style scoped lang="scss">
.ios-download {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .3em;
  width: 7.35em;
  height: 2.48em;
  padding: 0;
  border: 0;
  border-radius: .48em;
  background: var(--ink);
  color: var(--canvas);
  opacity: 1;
  font: 600 26px/1.05 Arial, sans-serif;
  letter-spacing: -.04em;
  text-align: left;
  white-space: nowrap;
  svg { width: 1.36em; }
  small {
    display: block;
    font: 500 .49em/1.2 Arial, sans-serif;
    letter-spacing: 0;
  }
}
header .ios-download {
  font-size: 18px;
  @media (max-width: 760px) { font-size: 16px; }
}
.end .ios-download { margin-top: 38px; }
</style>
