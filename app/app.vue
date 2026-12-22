<script setup lang="ts">
import {onMounted, watch} from "vue";
import {useLanguage} from './composables/useLanguage'

const {locale} = useLanguage()
onMounted(() => {
  try {
    if (localStorage.getItem('rovel-language') === 'en') locale.value = 'en'
  } catch {
    /* Keep Chinese as the default. */
  }
})
watch(locale, (value) => {
  try {
    localStorage.setItem('rovel-language', value)
  } catch {
    /* Storage may be disabled. */
  }
})
</script>

<template>
  <NuxtPage/>
  <BrandCursor/>
</template>
