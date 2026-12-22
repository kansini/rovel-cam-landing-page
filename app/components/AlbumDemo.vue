<script setup lang="ts">
const { locale, t } = useLanguage()
const { $gsap } = useNuxtApp()
const video = useTemplateRef('video')
// Resting frames between the tissue turns, page turns and closing the cover.
const stops = [0, 44, 86, 109, 132, 155, 178].map((frame) => frame / 30)
const last = stops.length - 1
const step = ref(0)
const playing = ref(false)
const failed = ref(false)
const labels = computed(() =>
  locale.value === 'zh'
    ? {
        prev: '上一页',
        next: '下一页',
        play: '播放演示',
        pause: '暂停',
        replay: '重新翻看',
      }
    : {
        prev: 'Previous page',
        next: 'Next page',
        play: 'Play demo',
        pause: 'Pause',
        replay: 'Replay',
      },
)
const action = computed(() =>
  playing.value
    ? labels.value.pause
    : step.value === last
      ? labels.value.replay
      : labels.value.play,
)
let observer: IntersectionObserver
let turn: ReturnType<typeof $gsap.to> | undefined
let manual = false

let start: { x: number; y: number } | undefined

function cancelTurn() {
  turn?.kill()
  turn = undefined
}
function play() {
  video.value?.play().catch(() => {
    playing.value = false
  })
}
function toggle() {
  const el = video.value!
  manual = true
  cancelTurn()
  if (!el.paused) return el.pause()
  if (step.value === last) el.currentTime = 0
  play()
}
function track() {
  const el = video.value!
  if (el.paused) return
  step.value = stops.reduce((n, time, i) => (el.currentTime >= time ? i : n), 0)
}
function flip(direction: number) {
  const el = video.value!
  manual = true
  el.pause()
  cancelTurn()
  step.value = Math.min(last, Math.max(0, step.value + direction))
  const target = stops[step.value]
  if (
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    el.readyState < 1
  ) {
    el.currentTime = target
    return
  }
  turn = $gsap.to(el, { currentTime: target, duration: 0.65, ease: 'none' })
}
function release(event: PointerEvent) {
  if (!start) return
  const dx = event.clientX - start.x,
    dy = event.clientY - start.y
  start = undefined
  if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) flip(dx < 0 ? 1 : -1)
  else if (Math.hypot(dx, dy) < 10) {
    const box = video.value!.getBoundingClientRect()
    if (step.value === last && event.clientX > box.left + box.width / 2)
      toggle()
    else flip(event.clientX < box.left + box.width / 2 ? -1 : 1)
  }
}
onMounted(() => {
  const el = video.value!
  observer = new IntersectionObserver(
    ([entry]) => {
      const visible = entry.intersectionRatio >= 0.5
      if (!visible) el.pause()
      else if (
        !manual &&
        !el.ended &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches
      )
        play()
    },
    { threshold: 0.5 },
  )
  observer.observe(el)
})
onBeforeUnmount(() => {
  observer.disconnect()
  cancelTurn()
})
</script>

<template>
  <figure class="album-demo">
    <video
      ref="video"
      src="/media/album.mp4"
      poster="/media/album.webp"
      muted
      playsinline
      preload="metadata"
      :aria-label="t.album.alt"
      @play="playing = true"
      @pause="playing = false"
      @ended="step = last"
      @timeupdate="track"
      @error="failed = true"
      @pointerdown="start = { x: $event.clientX, y: $event.clientY }"
      @pointercancel="start = undefined"
      @pointerup="release"
      @pointerleave="start = undefined"
    />
    <figcaption v-if="!failed">
      <button
        :disabled="step === 0"
        :aria-label="labels.prev"
        @click="flip(-1)"
      >
        ←
      </button>
      <button class="play" @click="toggle">
        <svg
          viewBox="0 0 16 16"
          width="13"
          height="13"
          fill="currentColor"
          aria-hidden="true"
        >
          <path v-if="playing" d="M3 2h4v12H3zM9 2h4v12H9z" />
          <path v-else d="M3 1l11 7-11 7z" /></svg
        >{{ action }}
      </button>
      <button
        :disabled="step === last"
        :aria-label="labels.next"
        @click="flip(1)"
      >
        →
      </button>
    </figcaption>
  </figure>
</template>

<style scoped lang="scss">
video {
  display: block;
  width: 100%;
  aspect-ratio: 13/6;
  border-radius: inherit;
  touch-action: pan-y pinch-zoom;
  cursor: pointer;
  background: #121214;
}
figcaption {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
}
button {
  border: 0;
  color: var(--paper);
  background: none;
  font:
    18px Arial,
    sans-serif;
  min-width: 44px;
  height: 44px;
  cursor: pointer;
  &:hover {
    color: #efc18a;
  }
  &:disabled {
    opacity: 0.35;
    cursor: default;
  }
}
.play {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 124px;
  border: 1px solid #ffffff40;
  border-radius: 30px;
  font-size: 13px;
}
</style>
