<script setup lang="ts">
const { locale } = useLanguage()
</script>
<template>
  <div
    class="languages"
    :data-locale="locale"
    role="group"
    :aria-label="locale === 'zh' ? '语言' : 'Language'"
  >
    <button
      lang="zh-CN"
      aria-label="中文"
      :aria-pressed="locale === 'zh'"
      @click="locale = 'zh'"
    >
      中
    </button>
    <button
      lang="en"
      aria-label="English"
      :aria-pressed="locale === 'en'"
      @click="locale = 'en'"
    >
      Eng
    </button>
  </div>
</template>
