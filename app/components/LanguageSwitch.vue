<script setup lang="ts">
const { locale } = useLanguage()
const pending = ref<typeof locale.value>()
const selected = computed(() => pending.value ?? locale.value)
let timer: ReturnType<typeof setTimeout> | undefined

function select(language: typeof locale.value) {
  if (language === selected.value) return
  clearTimeout(timer)
  if (
    language === locale.value ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    pending.value = undefined
    locale.value = language
    return
  }
  // Move the switch immediately, then swap the copy while it is out of focus.
  pending.value = language
  timer = setTimeout(() => {
    locale.value = language
    pending.value = undefined
  }, 120)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>
<template>
  <div
    class="languages"
    :data-locale="selected"
    :data-changing="pending"
    role="group"
    :aria-label="locale === 'zh' ? '语言' : 'Language'"
  >
    <button
      lang="zh-CN"
      aria-label="中文"
      :aria-pressed="selected === 'zh'"
      @click="select('zh')"
    >
      中
    </button>
    <button
      lang="en"
      aria-label="English"
      :aria-pressed="selected === 'en'"
      @click="select('en')"
    >
      Eng
    </button>
  </div>
</template>
