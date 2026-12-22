<script setup lang="ts">
const finishes = [
  {
    id: 'silver',
    name: '经典银黑',
    color: 'linear-gradient(135deg,#fff,#999)',
  },
  { id: 'black', name: '曜石黑', color: '#222' },
  { id: 'cognac', name: '干邑棕', color: '#97532e' },
  {
    id: 'red-black',
    name: '烈焰红黑',
    color: 'linear-gradient(135deg,#c5180e 50%,#222 50%)',
  },
  { id: 'ruby', name: '宝石红', color: '#970c15' },
]
const selected = ref(0)
const landing = useTemplateRef('landing')
const { $gsap } = useNuxtApp()
let motion: ReturnType<typeof $gsap.matchMedia> | undefined

onMounted(() => {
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
    gsap.from('.camera', {
      rotation: -3,
      y: 26,
      duration: 1,
      ease: 'power3.out',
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
        <a href="#load">装卷</a><a href="#shoot">拍摄</a
        ><a href="#develop">暗房</a><a href="#album">相册</a>
      </nav>
      <a class="action" href="#load">探索相机　↓</a>
    </header>
    <main>
      <div class="hero">
        <h1>Rovel Cam</h1>
        <div class="camera">
          <img
            v-for="(finish, i) in finishes"
            :key="finish.id"
            :src="'/images/' + finish.id + '.webp'"
            :alt="finish.name + '机身'"
            :aria-hidden="i !== selected"
            :class="{ active: i === selected }"
            :fetchpriority="i === 0 ? 'high' : 'low'"
          />
        </div>
        <div class="spool">
          <img class="film" src="/images/film.webp" alt="Memory 400" />
        </div>
        <div class="meta">
          <div>
            <div class="micro">35MM FILM CAMERA APP</div>
            <div class="slogan">按下快门，<br />把答案交给时间<i>。</i></div>
          </div>
          <a class="down" href="#load">SCROLL<span>↓</span></a>
          <div class="pick">
            机身外观　/　<span aria-live="polite">{{
              finishes[selected].name
            }}</span>
            <div class="palette">
              <button
                v-for="(finish, i) in finishes"
                :key="finish.id"
                type="button"
                :aria-label="finish.name"
                :title="finish.name"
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
          <h2>从装一卷胶片<br />开始。</h2>
          <p>
            打开后盖，放入胶卷，拉出片头。合上后盖，这一卷的色彩和感光度就定下来了。
          </p>
        </div>
        <div class="stages">
          <img
            src="/images/loaded.webp"
            alt="胶卷装入片仓，片头固定在右侧收卷轴"
          />
          <FilmCartridge />
          <div class="rear-door" aria-hidden="true"></div>
        </div>
      </section>
      <section class="shoot" id="shoot">
        <figure class="finder">
          <img src="/images/finder.webp" alt="取景器里的湖边落日" />
          <div class="shutter"></div>
          <div class="counter" aria-hidden="true">
            <span>01<br />02</span>
          </div>
        </figure>
        <div class="copy">
          <div class="number">02　/　SHOOT</div>
          <h2>拍完这一张，<br />拨一下过片轮。</h2>
          <p>
            取景器里只有眼前的风景。快门响过，没有回放。等拍完整卷，再看那天的光是什么颜色。
          </p>
        </div>
      </section>
      <section class="row" id="develop">
        <figure class="tray">
          <img src="/images/darkroom.webp" alt="暗房冲印界面" />
          <div class="emulsion"></div>
        </figure>
        <div>
          <div class="number">03　/　DEVELOP</div>
          <h2>在暗房里，<br />等影像浮现。</h2>
          <p>
            倒卷，取出胶卷，送进暗房。看着计时器走过显影、停显、定影和水洗，直到整卷照片冲印完成。
          </p>
        </div>
      </section>
      <section class="row dark" id="album">
        <div>
          <div class="number">04　/　ALBUM</div>
          <h2>一卷胶片，<br />一本相册。</h2>
          <p>
            从第一张翻到最后一张。那片湖、那座栈桥，还有落日余晖，都留在同一本相册里。
          </p>
        </div>
        <figure class="book">
          <img src="/images/album.webp" alt="相册里相邻的两幅湖畔照片" />
          <div class="page"></div>
        </figure>
      </section>
      <div class="end">
        <img src="/images/logo.webp" alt="Rovel Cam" />
        <h2>Rovel Cam</h2>
        <p>按下快门，把答案交给时间。</p>
      </div>
    </main>
    <footer>© ROVEL CAM <a href="#top">回到顶部 ↑</a></footer>
  </div>
</template>
