<script setup lang="ts">
const source = '/images/darkroom.mp4'
const { t } = useLanguage()
const demo = useTemplateRef('demo')
const started = ref(false)
// Each shot gets its own scroll distance (vh), even for short actions.
const cues = [
  { time: 0, vh: 66 },    // Load
  { time: 1.35, vh: 66 }, // Tank
  { time: 3.5, vh: 48 },  // Negatives
  { time: 4.5, vh: 54 },  // Exposure
  { time: 5.5, vh: 90 },  // Developer
  { time: 9, vh: 48 },    // Bleach-fix
  { time: 10.5, vh: 66 }, // Rinse
  { time: 13, vh: 102 },   // Dry
]
const travel = cues.reduce((total, cue) => total + cue.vh, 0)
const stage = ref(0)
const progress = useTemplateRef('progress')

function updateStage() {
  const video = demo.value!
  let distance = 0
  for (const [index, cue] of cues.entries()) {
    const end = cues[index + 1]?.time ?? video.duration
    if (video.currentTime < end || index === cues.length - 1) {
      stage.value = index
      distance += cue.vh * (video.currentTime - cue.time) / (end - cue.time)
      break
    }
    distance += cue.vh
  }
  if (progress.value && video.duration) {
    progress.value.style.transform = `scaleX(${distance / travel})`
  }
}

const scrolling = ref(true)
const { $gsap } = useNuxtApp()
let motion: ReturnType<typeof $gsap.matchMedia> | undefined

onMounted(() => {
  const video = demo.value!
  const section = video.closest('section')!
  motion = $gsap.matchMedia()
  motion.add('(prefers-reduced-motion: reduce)', () => {
    scrolling.value = false
  })
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    video.pause()
    started.value = false
    scrolling.value = true
    const playhead = { time: 0 }

    // Keep only the latest scroll position while the decoder is busy.
    function seek() {
      if (video.seeking || !Number.isFinite(video.duration)) return
      const target = Math.max(0.02, Math.min(playhead.time, video.duration - 0.02))
      if (Math.abs(video.currentTime - target) > 0.01) video.currentTime = target
    }

    video.addEventListener('loadedmetadata', seek)
    video.addEventListener('seeked', seek)
    // Stream on range-capable hosts. Otherwise seek within a local blob.
    const controller = new AbortController()
    let url: string | undefined
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry?.isIntersecting) return
      observer.disconnect()
      try {
        const response = await fetch(source, {
          headers: { Range: 'bytes=0-0' },
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('Video unavailable')
        if (response.status !== 206) {
          const blob = await response.blob()
          if (controller.signal.aborted) return
          url = URL.createObjectURL(blob)
          video.src = url
        }
        video.preload = 'auto'
      } catch {
        if (controller.signal.aborted) return
        tween.scrollTrigger?.kill()
        scrolling.value = false
      }
    }, { rootMargin: '180% 0px' })
    observer.observe(section)

    const tween = $gsap.timeline({
      defaults: { ease: 'none' },
      onUpdate: seek,
      scrollTrigger: {
        trigger: section,
        pin: true,
        start: () => 'top ' + document.querySelector('header')!.offsetHeight + 'px',
        end: () => '+=' + Math.round(Math.max(innerHeight, 600) * travel / 100),
        scrub: 0.45,
        anticipatePin: 1,
        onRefresh: seek,
      },
    })

    for (const [index, cue] of cues.entries()) {
      tween.to(playhead, {
        time: cues[index + 1]?.time ?? 17.46,
        duration: cue.vh,
      })
    }

    return () => {
      observer.disconnect()
      video.removeEventListener('loadedmetadata', seek)
      video.removeEventListener('seeked', seek)
      scrolling.value = false
      controller.abort()
      video.src = source
      video.preload = 'none'
      if (url) URL.revokeObjectURL(url)
    }
  })
})

onBeforeUnmount(() => motion?.revert())

function play() {
  const video = demo.value!
  started.value = true
  video.play().then(() => video.focus({ preventScroll: true })).catch(() => {
    started.value = false
  })
}
</script>

<template>
  <section class="darkroom" :class="{ manual: !scrolling, drying: stage === cues.length - 1 }">
    <figure>
      <video
        ref="demo"
        :src="source"
        poster="/images/darkroom.webp"
        :aria-label="t.develop.alt"
        :controls="started"
        preload="none"
        playsinline
        muted
        @seeked="updateStage"
        @timeupdate="updateStage"
        @ended="started = false"
      />
      <button v-if="!scrolling && !started" type="button" @click="play">
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path fill="currentColor" d="M2 1v10l9-5z" />
        </svg>
        {{ t.develop.play }}
      </button>
    </figure>
    <div class="intro">
      <div class="number">03　/　DEVELOP</div>
      <h2 data-copy>{{ t.develop.heading[0] }}<br />{{ t.develop.heading[1] }}</h2>
      <p data-copy>{{ t.develop.body }}</p>
    </div>
    <div v-if="scrolling" class="status" aria-hidden="true">
      <span>0{{ stage + 1 }}</span>
      <span class="label">{{ t.develop.stages[stage] }}</span>
      <div class="track"><i ref="progress" /></div>
      08
    </div>
  </section>
</template>

<style scoped lang="scss">
.darkroom {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  align-items: center;
  height: calc(100svh - 86px);
  padding: 0 var(--edge);
  background: #100302;
  color: #fff3df;
  --glow: #ff8965;
}

figure {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  background: radial-gradient(ellipse at 70% 60%, #680b05, transparent 75%);
}

video {
  position: absolute;
  width: 100%;
  height: min(140%, 68vw);
  top: 50%;
  transform: translateY(-50%);
  object-fit: cover;
  object-position: 29% center;
  transition: object-position .45s ease-in-out;
  mask-image: linear-gradient(transparent 14%, black 25% 74%, transparent 86%);
}

.drying video { object-position: 63% center; }

figure::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #100302fa, #100302d9 22%, transparent 58%),
              linear-gradient(transparent 73%, #100302e6);
  pointer-events: none;
}

.number { color: var(--glow); }
h2 { font-size: clamp(32px, 3.7vw, 80px); margin: 1.5vw 0; }
p { max-width: 21em; width: 28vw; font-size: clamp(13px, 1.13vw, 21px); line-height: 1.85; opacity: .9; }

.status {
  position: absolute;
  inset: auto var(--edge) 6%;
  display: flex;
  align-items: center;
  gap: 14px;
  font: var(--mono);
  letter-spacing: .08em;
  span:first-child { color: var(--glow); }
  .label { min-width: 4.4em; }
  &:lang(en) .label { min-width: 14ch; }
}

.track {
  flex: 1;
  height: 2px;
  background: #fff3df42;
  i {
    display: block;
    height: 100%;
    background: var(--glow);
    transform-origin: left;
    transform: scaleX(0);
  }
}

@media (max-aspect-ratio: 6/5), (max-width: 760px) and (orientation: portrait) {
  .darkroom { align-items: start; padding: 7svh 7vw 0; }
  figure { top: 37%; }
  @media (max-height: 680px) {
    .darkroom { padding-top: 4svh; }
    figure { top: 46%; }
    p { font-size: 13px; line-height: 1.5; }
  }
  video { height: min(138%, 130vw); object-position: 47% center; }
  figure::after { background: linear-gradient(#100302, transparent 34% 72%, #100302); }
  h2 { font-size: clamp(32px, 7vw, 58px); margin: 2svh 0; }
  p { width: auto; max-width: 35em; font-size: clamp(14px, 2vw, 18px); line-height: 1.65; }
  .status { inset: auto 7vw 4%; gap: 10px; }
}

@media (max-width: 760px) {
  .darkroom { height: calc(100svh - 74px); }
}

@media (max-height: 540px) and (orientation: landscape) {
  h2 { font-size: 5svh; margin: 2svh 0; }
  p { width: 36vw; font-size: 12px; line-height: 1.45; }
  .status { bottom: 3%; }
}

.manual {
  height: auto;
  min-height: 0;
  padding-block: 7vw;
  gap: 5vw;
  figure { position: relative; inset: auto; width: 57%; aspect-ratio: 2560/1178; z-index: auto; order: 1; }
  figure::after { display: none; }
  video { height: 100%; mask-image: none; transition: none; }
  @media (max-width: 760px), (max-aspect-ratio: 6/5) {
    flex-direction: column;
    align-items: start;
    figure, p { width: 100%; }
  }
}

button {
  position: absolute;
  left: 50%;
  top: 65%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  padding: 0 18px;
  min-height: 40px;
  border: 1px solid #f5f2ea70;
  border-radius: 24px;
  background: #160605cf;
  color: var(--paper);
  font: inherit;
  font-size: clamp(12px, 1vw, 15px);
  cursor: pointer;

  &:hover, &:focus-visible {
    background: var(--paper);
    color: #191915;
  }
}
</style>
