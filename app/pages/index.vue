<script setup lang="ts">
const { locale, t } = useLanguage()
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
const navIds = ['top', 'load', 'shoot', 'develop', 'album', 'download']
const activeSection = ref('top')
const selected = ref(1)
const landing = useTemplateRef('landing')
const { $gsap, $ScrollTrigger } = useNuxtApp()
let motion: ReturnType<typeof $gsap.matchMedia> | undefined

watch(locale, async () => {
  await nextTick()
  $ScrollTrigger.refresh()
})

onMounted(() => {
  const root = landing.value!
  motion = $gsap.matchMedia(root)
  motion.add('(min-width: 761px)', () => {
    const sections = navIds.slice(1).map(id => root.querySelector('#' + id)!)
    const nav = root.querySelector('header nav')!
    const links = Array.from(nav.querySelectorAll('a'))
    const dot = nav.querySelector<HTMLElement>('.nav-dot')!
    let starts: number[] = []
    let centers: number[] = []

    function updateSection(force = false) {
      const y = window.scrollY
      const next = starts.findIndex(start => start > y)
      const index = next < 0 ? sections.length : next
      if (!force && activeSection.value === navIds[index]) return
      activeSection.value = navIds[index]!
      dot.style.transform = `translate3d(${centers[index]}px, 0, 0)`
    }

    function measure() {
      const offset = window.scrollY - window.innerHeight * 0.4
      starts = sections.map(section => section.getBoundingClientRect().top + offset)
      // On tall screens the download section may never reach the 40% line.
      const bottom = document.documentElement.scrollHeight - window.innerHeight
      starts[starts.length - 1] = Math.min(starts[starts.length - 1]!, bottom - 2)
      centers = links.map(link => link.offsetLeft + link.offsetWidth / 2)
      updateSection(true)
    }

    const onScroll = () => updateSection()
    const observer = new ResizeObserver(measure)
    observer.observe(nav)
    observer.observe(root)
    measure()
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', onScroll)
      activeSection.value = 'top'
    }
  })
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
    const stacked = () => window.matchMedia('(max-width: 760px)').matches
    // Browsers without native view timelines share one scroll clock.
    if (!CSS.supports('animation-range: exit-crossing 0% exit-crossing 100%')) {
      gsap.timeline({
        defaults: { duration: 1, ease: 'none' },
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
        .to('.camera', { yPercent: () => stacked() ? 21 : 35, rotation: -1 }, 0)
        .to('.hero h1', { yPercent: -54, opacity: 0.25 }, 0)
        .to('.micro, .slogan', {
          y: (i: number) => stacked() ? innerWidth * (0.03 + i * 0.01) : -72 + i * 14,
          duration: 0.72,
        }, 0)
    }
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
    // Measure the stationary container so moving text never shifts its own trigger.
    for (const heading of root.querySelectorAll<HTMLElement>('section h2')) {
      const block = heading.parentElement!
      // Keep the outer lines inside the section padding and the finder crop.
      const travel = (i: number) => {
        if (stacked()) return [40, 31, 20][i]!
        const distance = Math.min(96, innerWidth * 0.065)
        if (block.classList.contains('copy')) {
          const room = (block.firstElementChild as HTMLElement).offsetTop
          return Math.max(0, Math.min(distance, room - 6)) * (1 - i * 0.12)
        }
        return distance * (1 - i * 0.15)
      }
      gsap.fromTo(block.children, { y: travel }, {
        y: (i: number) => -travel(i),
        ease: 'sine.inOut',
        scrollTrigger: {
          trigger: block,
          start: 'center 95%',
          end: 'center 5%',
          scrub: 0.2,
          invalidateOnRefresh: true,
        },
      })
      gsap.from(block.children, {
        opacity: 0,
        stagger: 0.08,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: { trigger: block, start: 'top 96%', once: true },
      })
    }
    gsap.from('.end h2, .end p', {
      y: (i: number) => (i ? 46 : 60) * (stacked() ? 0.6 : 1),
      ease: 'none',
      scrollTrigger: {
        trigger: '.end',
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: 0.2,
        invalidateOnRefresh: true,
      },
    })
  })
})
onBeforeUnmount(() => motion?.revert())
</script>

<template>
  <div id="top" ref="landing">
    <SiteHeader>
      <a class="brand" href="#top"
        ><img src="/images/logo.webp" alt="" />{{ t.appName }}</a
      >
      <nav data-copy>
        <a
          v-for="(id, i) in navIds"
          :key="id"
          :aria-current="activeSection === id ? 'location' : undefined"
          :href="'#' + id"
          >{{ t.nav[i] }}</a
        >
        <span class="nav-dot" aria-hidden="true"></span>
      </nav>
      <div class="actions">
        <LanguageSwitch />
        <ThemeSwitch />
      </div>
    </SiteHeader>
    <main>
      <div class="hero">
        <h1>Rovel Cam</h1>
        <div class="camera">
          <div class="camera-body">
            <CameraFinish
              v-for="(finish, i) in finishes"
              :key="finish.id"
              :finish="finish.id"
              :label="t.names[i]"
              :active="i === selected"
            />
          </div>
        </div>
        <div class="spool">
          <img class="film" src="/images/film.webp" alt="Memory 400" />
        </div>
        <div class="meta">
          <div>
            <div class="micro">35MM FILM CAMERA APP</div>
            <div class="slogan" data-copy>
              {{ t.tag[0] }}<br />{{ t.tag[1] }}<i>{{ t.tag[2] }}</i>
            </div>
          </div>
          <a class="down" :aria-label="t.scroll" href="#load"
            >SCROLL<span>↓</span></a
          >
          <div class="pick">
            <div data-copy>
              {{ t.finish }}　/　<span aria-live="polite">{{
                t.names[selected]
              }}</span>
            </div>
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
        <a class="action mobile-explore" href="#load">
          <span data-copy>{{ t.action }}</span> ↓
        </a>
      </div>
      <section class="row dark" id="load">
        <div>
          <div class="number">01　/　LOAD</div>
          <h2 data-copy>
            {{ t.load.heading[0] }}<br />{{ t.load.heading[1] }}
          </h2>
          <p data-copy>
            {{ t.load.body }}
          </p>
        </div>
        <div class="stages">
          <img src="/images/chamber.webp" :alt="t.load.alt" />
          <FilmCartridge />
          <div class="rear-door" aria-hidden="true"></div>
        </div>
      </section>
      <section class="shoot" id="shoot">
        <figure class="finder">
          <img src="/images/viewfinder.webp" :alt="t.shoot.alt" />
          <div class="finder-scene" aria-hidden="true">
            <img src="/images/rainy-coast.webp" alt="" />
            <svg viewBox="0 0 400 400" width="100%" height="100%" fill="none"
              stroke="#fff9e9" stroke-width="1.6">
              <path opacity=".5" d="M40 70V40H70 M330 40H360V70 M360 330V360H330 M70 360H40V330" />
              <g opacity=".8">
                <circle cx="200" cy="200" r="48" />
                <path d="M169 200H231" />
              </g>
            </svg>
          </div>
          <div class="shutter"></div>
          <div class="counter" aria-hidden="true">
            <span>01<br />02</span>
          </div>
        </figure>
        <div class="copy">
          <div class="number">02　/　SHOOT</div>
          <h2 data-copy>
            {{ t.shoot.heading[0] }}<br />{{ t.shoot.heading[1] }}
          </h2>
          <p data-copy>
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
          <h2 data-copy>
            {{ t.develop.heading[0] }}<br />{{ t.develop.heading[1] }}
          </h2>
          <p data-copy>
            {{ t.develop.body }}
          </p>
        </div>
      </section>
      <section class="row dark" id="album">
        <div>
          <div class="number">04　/　ALBUM</div>
          <h2 data-copy>
            {{ t.album.heading[0] }}<br />{{ t.album.heading[1] }}
          </h2>
          <p data-copy>
            {{ t.album.body }}
          </p>
        </div>
        <AlbumDemo />
      </section>
      <div id="download" class="end">
        <img src="/images/logo.webp" alt="Rovel Cam" />
        <h2>Rovel Cam</h2>
        <p data-copy>{{ t.tag.join('') }}</p>
        <IosDownload />
      </div>
    </main>
    <SiteFooter />
  </div>
</template>
