<script setup lang="ts">
import { messages } from '~/messages'

const locale = ref<'zh' | 'en'>('zh')
const t = computed(() => messages[locale.value])
useHead(() => ({
  htmlAttrs: { lang: locale.value === 'en' ? 'en' : 'zh-CN' },
  title: t.value.title,
  meta: [{ name: 'description', content: t.value.description }],
}))

const finishes = [
  {
    id: 'silver',
    color: 'linear-gradient(135deg,#fff,#999)',
  },
  { id: 'black', color: '#222' },
  { id: 'cognac', color: '#97532e' },
  {
    id: 'red-black',
    color: 'linear-gradient(135deg,#c5180e 50%,#222 50%)',
  },
  { id: 'ruby', color: '#970c15' },
]
const selected = ref(0)
const landing = useTemplateRef('landing')
const { $gsap, $ScrollTrigger } = useNuxtApp()
let motion: ReturnType<typeof $gsap.matchMedia> | undefined

watch(locale, async (value) => {
  try {
    localStorage.setItem('rovel-language', value)
  } catch {
    /* Storage may be disabled. */
  }
  await nextTick()
  $ScrollTrigger.refresh()
})

onMounted(() => {
  try {
    if (localStorage.getItem('rovel-language') === 'en') locale.value = 'en'
  } catch {
    /* Keep Chinese as the default. */
  }
  const root = landing.value!
  motion = $gsap.matchMedia(root)
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const gsap = $gsap
    const spool = root.querySelector<HTMLElement>('.spool')!
    const slot = root.querySelector<HTMLElement>('.slot')!
    // Measure stationary anchors, never the moving film, on each refresh.
    const offset = (axis: 'x' | 'y') => {
      const a = spool.getBoundingClientRect(),
        b = slot.getBoundingClientRect()
      return axis === 'x'
        ? b.left - a.left + (b.width - a.width) / 2
        : b.top - a.top + (b.height - a.height) / 2
    }
    gsap.set([slot, '.thread'], { visibility: 'hidden' })
    gsap.from('.camera-body', {
      rotation: 5,
      y: 26,
      duration: 1,
      ease: 'power3.out',
    })
    // Separate scroll transforms from the one-time entrance on the inner body.
    gsap.to('.camera', {
      yPercent: () => (window.innerWidth <= 760 ? 21 : 35),
      rotation: -1,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.32,
        invalidateOnRefresh: true,
      },
    })
    gsap.to('h1', {
      yPercent: -28,
      opacity: 0.25,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })
    const loading = gsap.timeline({
      scrollTrigger: {
        trigger: '.spool',
        start: 'clamp(center 42%)',
        endTrigger: '.slot',
        end: 'center 49%',
        scrub: 0.25,
        invalidateOnRefresh: true,
      },
    })
    // In the stacked layout, carry the roll along the margin past the copy.
    const stacked = () => window.matchMedia('(max-width: 760px)').matches
    loading
      .to(
        '.film',
        {
          y: () => offset('y'),
          rotation: 0,
          duration: 1,
          ease: 'power1.inOut',
        },
        0,
      )
      .to(
        '.film',
        {
          x: () => (stacked() ? spool.offsetWidth * 0.38 : offset('x') * 0.32),
          scale: () => (stacked() ? 0.48 : 0.9),
          duration: 0.31,
          ease: 'power2.out',
        },
        0,
      )
      .to(
        '.film',
        {
          x: () => offset('x'),
          scale: () =>
            slot.getBoundingClientRect().width /
            spool.getBoundingClientRect().width,
          duration: 0.35,
          ease: 'power2.inOut',
        },
        0.65,
      )
      // Transfer the seated roll to the camera's coordinate system.
      .set('.film', { visibility: 'hidden' })
      .set([slot, '.thread'], { visibility: 'visible' })
      .fromTo(
        '.thread',
        { width: '8%', '--notch': '7.4cqw' },
        {
          width: '49.2%',
          duration: 0.38,
          ease: 'power1.inOut',
        },
      )
      .to('.thread', {
        width: '51.33%',
        '--notch': '0cqw',
        duration: 0.14,
        ease: 'power2.out',
      })
    gsap.fromTo(
      '.rear-door',
      {
        rotationY: 90,
        transformPerspective: 1200,
        visibility: 'hidden',
      },
      {
        rotationY: 0,
        visibility: 'visible',
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: '.stages',
          start: 'center 45%',
          end: () => {
            const height = root
              .querySelector('.stages')!
              .getBoundingClientRect().height
            const margin = Math.min(innerHeight * 0.32, height / 2 + 8)
            return 'center ' + Math.max(innerHeight * 0.22, margin) + 'px'
          },
          scrub: 0.22,
        },
      },
    )

    // Keep the shutter snap short even when scrolling very slowly.
    gsap
      .timeline({
        scrollTrigger: {
          trigger: '.finder',
          start: 'center 57%',
          toggleActions: 'play none none reset',
        },
      })
      .to('.shutter', { scaleY: 1, duration: 0.105, ease: 'power2.in' })
      .to(
        '.shutter',
        { scaleY: 0, duration: 0.16, ease: 'power2.out' },
        '+=0.06',
      )
      .to(
        '.counter span',
        { yPercent: -50, duration: 0.32, ease: 'steps(5)' },
        '+=0.14',
      )
    gsap.fromTo(
      '.tray',
      { filter: 'sepia(1) saturate(3) brightness(0.65)' },
      {
        filter: 'sepia(0) saturate(1) brightness(1)',
        scrollTrigger: {
          trigger: '.tray',
          start: 'top 95%',
          end: 'center 55%',
          scrub: 0.4,
        },
      },
    )
    gsap.from('.emulsion', {
      opacity: 1,
      scrollTrigger: {
        trigger: '.tray',
        start: 'center 82%',
        end: 'center 44%',
        scrub: 0.5,
      },
    })
    gsap.from('.page', {
      rotationY: -179,
      transformOrigin: 'left center',
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: '.book',
        start: 'top 92%',
        end: 'center 54%',
        scrub: 0.45,
      },
    })
    for (const copy of root.querySelectorAll('section h2')) {
      gsap.from(copy.parentElement!.children, {
        y: 22,
        opacity: 0,
        stagger: 0.08,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: { trigger: copy, start: 'top 96%', once: true },
      })
    }
  })
})
onBeforeUnmount(() => motion?.revert())
</script>

<template>
  <div ref="landing">
    <header id="top">
      <a class="brand" href="#top"
        ><img src="/images/logo.webp" alt="" />Rovel Cam</a
      >
      <nav>
        <a
          v-for="(id, i) in ['load', 'shoot', 'develop', 'album']"
          :key="id"
          :href="'#' + id"
          >{{ t.nav[i] }}</a
        >
      </nav>
      <div class="actions">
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
        <a class="action" href="#load">{{ t.action }} ↓</a>
      </div>
    </header>
    <main>
      <div class="hero">
        <h1>Rovel Cam</h1>
        <div class="camera">
          <div class="camera-body">
            <img
              v-for="(finish, i) in finishes"
              :key="finish.id"
              :src="'/images/' + finish.id + '.webp'"
              :alt="t.names[i]"
              :aria-hidden="i !== selected"
              :class="{ active: i === selected }"
              :fetchpriority="i === 0 ? 'high' : 'low'"
            />
          </div>
        </div>
        <div class="spool">
          <img class="film" src="/images/film.webp" alt="Memory 400" />
        </div>
        <div class="meta">
          <div>
            <div class="micro">35MM FILM CAMERA APP</div>
            <div class="slogan">
              {{ t.tag[0] }}<br />{{ t.tag[1] }}<i>{{ t.tag[2] }}</i>
            </div>
          </div>
          <a class="down" :aria-label="t.scroll" href="#load"
            >SCROLL<span>↓</span></a
          >
          <div class="pick">
            {{ t.finish }}　/　<span aria-live="polite">{{
              t.names[selected]
            }}</span>
            <div class="palette">
              <button
                v-for="(finish, i) in finishes"
                :key="finish.id"
                type="button"
                :aria-label="t.names[i]"
                :title="t.names[i]"
                :aria-pressed="selected === i"
                :style="{ background: finish.color }"
                @click="selected = i"
              ></button>
            </div>
          </div>
        </div>
      </div>
      <section class="row dark" id="load">
        <div>
          <div class="number">01　/　LOAD</div>
          <h2>{{ t.load.heading[0] }}<br />{{ t.load.heading[1] }}</h2>
          <p>
            {{ t.load.body }}
          </p>
        </div>
        <div class="stages">
          <img src="/images/loaded.webp" :alt="t.load.alt" />
          <FilmCartridge />
          <div class="rear-door" aria-hidden="true"></div>
        </div>
      </section>
      <section class="shoot" id="shoot">
        <figure class="finder">
          <img src="/images/finder.webp" :alt="t.shoot.alt" />
          <div class="shutter"></div>
          <div class="counter" aria-hidden="true">
            <span>01<br />02</span>
          </div>
        </figure>
        <div class="copy">
          <div class="number">02　/　SHOOT</div>
          <h2>{{ t.shoot.heading[0] }}<br />{{ t.shoot.heading[1] }}</h2>
          <p>
            {{ t.shoot.body }}
          </p>
        </div>
      </section>
      <section class="row" id="develop">
        <figure class="tray">
          <img src="/images/darkroom.webp" :alt="t.develop.alt" />
          <div class="emulsion"></div>
        </figure>
        <div>
          <div class="number">03　/　DEVELOP</div>
          <h2>{{ t.develop.heading[0] }}<br />{{ t.develop.heading[1] }}</h2>
          <p>
            {{ t.develop.body }}
          </p>
        </div>
      </section>
      <section class="row dark" id="album">
        <div>
          <div class="number">04　/　ALBUM</div>
          <h2>{{ t.album.heading[0] }}<br />{{ t.album.heading[1] }}</h2>
          <p>
            {{ t.album.body }}
          </p>
        </div>
        <figure class="book">
          <img src="/images/album.webp" :alt="t.album.alt" />
          <div class="page"></div>
        </figure>
      </section>
      <div class="end">
        <img src="/images/logo.webp" alt="Rovel Cam" />
        <h2>Rovel Cam</h2>
        <p>{{ t.tag.join('') }}</p>
      </div>
    </main>
    <footer>
      © ROVEL CAM <a href="#top">{{ t.top }} ↑</a>
    </footer>
  </div>
</template>
