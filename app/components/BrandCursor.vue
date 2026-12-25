<script setup lang="ts">
const cursor = useTemplateRef('cursor')
const { $gsap } = useNuxtApp()
let media: ReturnType<typeof $gsap.matchMedia> | undefined

onMounted(() => {
  const el = cursor.value!
  media = $gsap.matchMedia()
  media.add(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    () => {
      const listeners = new AbortController()
      const options = { signal: listeners.signal, passive: true }
      const xTo = $gsap.quickTo(el, 'x', { duration: 0.32, ease: 'power3.out' })
      const yTo = $gsap.quickTo(el, 'y', { duration: 0.32, ease: 'power3.out' })
      let visible = false

      function hide() {
        visible = false
        el.classList.remove('visible', 'compact')
      }

      function update(event: PointerEvent) {
        if (event.pointerType !== 'mouse') return hide()
        const compact =
          event.target instanceof Element &&
          !!event.target.closest(
            'a, button, [role="button"], input, select, textarea, video',
          )
        el.classList.toggle('compact', compact)
        const x = event.clientX + (compact ? 10 : 17)
        const y = event.clientY + (compact ? 10 : 14)
        // Start at the pointer on entry, including after a tab switch.
        xTo(x, visible ? undefined : x)
        yTo(y, visible ? undefined : y)
        if (!visible) {
          visible = true
          el.classList.add('visible')
        }
      }

      window.addEventListener('pointermove', update, options)
      window.addEventListener('pointerover', update, options)
      document.documentElement.addEventListener('pointerleave', hide, options)
      window.addEventListener('blur', hide, options)
      document.addEventListener('visibilitychange', hide, options)
      return () => {
        listeners.abort()
        hide()
      }
    },
  )
})
onBeforeUnmount(() => media?.revert())
</script>

<template>
  <div ref="cursor" class="brand-cursor" aria-hidden="true">
    <svg viewBox="0 0 128 128">
      <defs>
        <path
          id="cursor-ring"
          d="M64 64m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0"
        />
      </defs>
      <text>
        <textPath href="#cursor-ring" textLength="326">
          ROVEL CAM • 35MM FILM CAMERA • MEMORY 400 •
        </textPath>
      </text>
    </svg>
    <span><img src="/images/cursor-logo.svg" alt="" /></span>
  </div>
</template>

<style scoped lang="scss">
.brand-cursor {
  position: fixed;
  inset: 0 auto auto 0;
  z-index: 1000;
  width: 0;
  height: 0;
  pointer-events: none;
  opacity: 0;
  transition: opacity 140ms;
  &.visible {
    opacity: 1;
  }
  &::before,
  svg,
  span {
    position: absolute;
    inset: 0 auto auto 0;
    translate: -50% -50%;
    transition:
      scale 300ms cubic-bezier(0.2, 0.8, 0.2, 1),
      opacity 180ms;
  }
  &::before,
  svg {
    width: 122px;
  }
  &::before {
    content: "";
    aspect-ratio: 1;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
  }
  svg {
    fill: #c0996b;
    font:
      10px 'Courier New',
      monospace;
    animation: orbit 16s linear infinite paused;
  }
  &.visible:not(.compact) svg {
    animation-play-state: running;
  }
  span {
    width: 48px;
    height: 48px;
    background: #50d3c7;
    border-radius: 50%;
    box-shadow: 0 2px 8px #20150618;
  }
  img {
    display: block;
    width: 100%;
    transition: opacity 180ms;
  }
  &.compact {
    &::before,
    svg {
      opacity: 0;
      scale: 0.35;
    }
    span {
      scale: 0.2;
      box-shadow: 0 0 0 4px #16363255;
    }
    img {
      opacity: 0;
    }
  }
}
@keyframes orbit {
  to {
    rotate: 1turn;
  }
}
@media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce) {
  .brand-cursor {
    display: none;
  }
}
</style>
