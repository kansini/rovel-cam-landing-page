<script setup lang="ts">
const progress = ref(0)

function updateGlass() {
  progress.value = Math.min(1, Math.max(0, window.scrollY / 160))
}

onMounted(() => {
  if (CSS.supports('animation-timeline: scroll(root)')) return
  updateGlass()
  window.addEventListener('scroll', updateGlass, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', updateGlass))
</script>

<template>
  <header :style="{ '--glass': progress }">
    <slot />
  </header>
</template>
