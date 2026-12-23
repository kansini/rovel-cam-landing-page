<script setup lang="ts">
import { contactEmail } from '~/messages'
const { locale, t } = useLanguage()
const apps = [
  { zh: '探画', en: 'Art Detective', href: 'https://art-detective.netlify.app/' },
  { zh: '银盐', en: 'Silver Salt', href: 'https://silver-salt.netlify.app/' },
  { zh: '怪运会', en: 'Oddletics', href: 'https://oddletics.cn/' },
  { zh: '雾镜', en: 'Foggy Mirror', href: 'https://foggy-mirror.netlify.app/' },
  { zh: '珠记', en: 'iAbacus', href: 'https://iabacus.netlify.app/' },
]
</script>

<template>
  <footer data-copy>
    <span>© ROVEL CAM</span>
    <a class="contact" :href="'mailto:' + contactEmail">
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" rx="4" />
        <path d="m3 6 7.2 5.6a3 3 0 0 0 3.6 0L21 6" />
      </svg>
      {{ t.contact }} <span>{{ contactEmail }}</span>
    </a>
    <NuxtLink to="/privacy">{{ t.privacy }}</NuxtLink>
    <NuxtLink to="/support">{{ t.support }}</NuxtLink>
    <a href="#top">{{ t.top }} ↑</a>
    <div class="more-apps" role="navigation" aria-labelledby="more-apps-title">
      <span id="more-apps-title">{{ locale === 'zh' ? '更多 App' : 'More Apps' }}</span>
      <a
        v-for="app in apps"
        :key="app.href"
        :href="app.href"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ app[locale] }}
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 13 13 3M4 3h9v9" stroke="currentColor" stroke-width="1.4" />
        </svg>
      </a>
    </div>
  </footer>
</template>

<style scoped lang="scss">
footer {
  gap: clamp(18px, 3vw, 54px);
  flex-wrap: wrap;
  a {
    font:
      14px/1.5 Arial,
      sans-serif;
    padding-block: 10px;
  }
}
.contact {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid currentColor;
  border-radius: 99px;
  padding-inline: 16px;
  &:is(:hover, :focus-visible) {
    background-color: #ab0603;
    border-color: #ab0603;
    color: #fff;
  }
  @media (prefers-reduced-motion: no-preference) {
    transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease;
  }
}
.more-apps {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 clamp(20px, 3vw, 48px);
  width: 100%;
  padding-block: 14px;
  border-block: 1px solid var(--rule);

  span {
    opacity: 0.7;
  }
  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    font-weight: 600;
    white-space: nowrap;
    font-size: 12px;
  }
  svg {
    opacity: 0.75;
  }
  @media (prefers-reduced-motion: no-preference) {
    svg { transition: transform 180ms ease; }
    a:is(:hover, :focus-visible) svg { transform: translate(2px, -2px); }
  }
}
@media (max-width: 880px) {
  footer {
    gap: 12px;
    a {
      font-size: 13px;
    }
  }
  .more-apps {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(125px, 1fr));
    column-gap: 12px;
    span { grid-column: 1 / -1; }
  }
  .contact {
    order: -1;
    margin: 0 calc(50% - 135px);
    width: 270px;
    justify-content: center;
  }
}
@media (max-width: 480px) {
  footer > span {
    order: 1;
    width: 100%;
    text-align: center;
  }
}
</style>
