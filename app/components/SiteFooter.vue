<script setup lang="ts">
import { contactEmail } from '~/messages'
const { t } = useLanguage()
</script>

<template>
  <footer>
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
      {{ t.contact }} <u>{{ contactEmail }}</u>
    </a>
    <NuxtLink to="/privacy">{{ t.privacy }}</NuxtLink>
    <a href="#top">{{ t.top }} ↑</a>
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
  u {
    text-underline-offset: 4px;
  }
}
@media (max-width: 800px) {
  footer {
    gap: 12px;
    a {
      font-size: 13px;
    }
  }
  .contact {
    order: -1;
    margin: 0 calc(50% - 135px);
    width: 270px;
    justify-content: center;
  }
}
@media (max-width: 420px) {
  footer span {
    order: 1;
    width: 100%;
    text-align: center;
  }
}
</style>
