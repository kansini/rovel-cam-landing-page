<script setup lang="ts">
const { locale } = useLanguage()
const { $gsap } = useNuxtApp()
const iris = useTemplateRef('iris')
const dark = ref(false)
const label = computed(() => locale.value === 'zh'
  ? dark.value ? '切换到浅色模式' : '切换到深色模式'
  : dark.value ? 'Switch to light mode' : 'Switch to dark mode')
let shutter: ReturnType<typeof $gsap.timeline> | undefined

onMounted(() => {
  dark.value = document.documentElement.dataset.theme === 'dark'
})
onBeforeUnmount(() => shutter?.kill())

function toggle() {
  if (shutter?.isActive()) return
  const apply = () => {
    dark.value = !dark.value
    const theme = dark.value ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('rovel-theme', theme)
    } catch {
      // Storage can be disabled.
    }
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()

  const ring = iris.value!
  const blades = ring.querySelectorAll('i')
  // Each blade travels along a vertex of the hexagon (tan 30°).
  const open = { x: '-46.2vmax', y: '-80vmax' }
  shutter = $gsap.timeline()
    .set(ring, { visibility: 'visible', rotation: -18 })
    .fromTo(blades, open, { x: '0vmax', y: '0vmax', duration: 0.26, ease: 'power2.inOut' })
    .call(apply)
    .to(blades, { ...open, duration: 0.38, ease: 'power2.inOut' }, '+=0.045')
    .to(ring, { rotation: 22, duration: 0.685, ease: 'sine.inOut' }, 0)
    .set(ring, { visibility: 'hidden' })
}
</script>

<template>
  <button type="button" class="theme-switch" :aria-label="label" :title="label" @click="toggle">
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
      stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path class="moon" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
      <g class="sun">
        <circle cx="12" cy="12" r="4.6" />
        <path v-for="n in 8" :key="n" :transform="'rotate(' + n * 45 + ' 12 12)'" d="M12 2v2" />
      </g>
    </svg>
  </button>
  <Teleport to="body">
    <div class="theme-shutter" aria-hidden="true">
      <div ref="iris" class="iris">
        <div v-for="n in 6" :key="n" :style="{ transform: 'rotate(' + n * 60 + 'deg)' }"><i /></div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped lang="scss">
.theme-switch {
  display: grid;
  place-items: center;
  width: 40px;
  aspect-ratio: 1;
  padding: 0;
  border-radius: 50%;
  border: 1px solid var(--rule);
  background: transparent;
  color: inherit;
  cursor: pointer;
  &:is(:hover, :focus-visible) {
    border-color: currentColor;
    color: var(--red);
  }
  .sun { display: none; }
  :root[data-theme='dark'] & {
    .moon { display: none; }
    .sun { display: block; }
  }
  @media (prefers-reduced-motion: no-preference) {
    svg { transition: transform 320ms ease; }
    &:hover svg { transform: rotate(-25deg); }
  }
}
.theme-shutter {
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 1100;
}
.iris {
  visibility: hidden;
  position: absolute;
  top: 50%;
  left: 50%;
  div { position: absolute; }
  i {
    position: absolute;
    bottom: -1px;
    left: -1px;
    width: 200vmax;
    height: 100vmax;
    clip-path: polygon(0 100%, 28.8675% 0, 100% 0, 100% 100%);
    background: linear-gradient(0deg, #896348, #332e29 1px, #191816 3%, #101010 24%, #292723);
  }
}
</style>
