<script setup lang="ts">
import { contactEmail } from '~/messages'
const { locale, t } = useLanguage()
const props = defineProps<{
  support: boolean
  copy: { intro: string; sections: string[][]; mail: string }
}>()
const title = computed(() => props.support ? t.value.support : t.value.privacy)
const label = computed(() => locale.value === 'zh' ? '帮助与反馈' : 'Help & feedback')
useHead(() => ({
  title: title.value + ' · ' + t.value.appName,
  htmlAttrs: { lang: locale.value === 'zh' ? 'zh-CN' : 'en' },
  meta: [{ name: 'description', content: props.copy.intro }],
}))
</script>

<template>
  <div id="top">
    <SiteHeader>
      <NuxtLink class="brand" to="/"
        ><img src="/images/logo.webp" alt="" />{{ t.appName }}</NuxtLink
      >
      <div class="actions">
        <LanguageSwitch />
        <ThemeSwitch />
      </div>
    </SiteHeader>
    <main data-copy>
      <NuxtLink class="back" to="/">← {{ t.home }}</NuxtLink>
      <div class="intro">
        <div>
          <div class="micro">ROVEL CAM　/　{{ label }}</div>
          <h1>{{ title }}</h1>
          <p>{{ copy.intro }}</p>
        </div>
        <img src="/images/film.webp" alt="" />
      </div>
      <nav class="tabs" :aria-label="label">
        <NuxtLink to="/privacy">{{ t.privacy }}</NuxtLink>
        <NuxtLink to="/support">{{ t.support }}</NuxtLink>
      </nav>
      <div class="reading" :key="String(support)">
        <aside>
          <strong>{{ locale === 'zh' ? '本页内容' : 'On this page' }}</strong>
          <a v-for="([heading], i) in copy.sections" :key="heading" :href="'#topic-' + i">
            <small>0{{ i + 1 }}</small>{{ heading }}
          </a>
          <a href="#contact"><small>0{{ copy.sections.length + 1 }}</small>{{ t.contact }}</a>
        </aside>
        <div class="topics">
          <article v-for="([heading, body], i) in copy.sections" :id="'topic-' + i" :key="heading">
            <h2>{{ heading }}</h2>
            <p>{{ body }}</p>
          </article>
          <article id="contact" :class="{ featured: support }">
            <h2>{{ t.contact }}</h2>
            <a :href="'mailto:' + contactEmail">{{ contactEmail }} ↗</a>
            <p>{{ copy.mail }}</p>
          </article>
        </div>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped lang="scss">
main {
  width: min(88%, 1120px);
  margin: clamp(24px, 4vw, 72px) auto 80px;
}
.back {
  display: inline-block;
  padding-block: 12px;
}
.intro {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  margin: clamp(32px, 5vw, 72px) 0;
  img {
    width: 17%;
    margin-right: 5%;
    transform: rotate(13deg);
    filter: drop-shadow(0 14px 12px #30190538);
  }
}
h1 {
  font-size: clamp(36px, 6vw, 72px);
  letter-spacing: -0.05em;
  text-align: left;
  margin: 16px 0;
  white-space: normal;
  line-height: 1.14;
}
.tabs {
  display: flex;
  gap: 32px;
  border-block: 1px solid var(--rule);
  a {
    background: none;
    border: 0;
    border-bottom: 2px solid transparent;
    color: inherit;
    font: inherit;
    padding: 20px 0;
    cursor: pointer;
    opacity: .66;
    &[aria-current='page'] {
      opacity: 1;
      border-color: var(--red);
    }
  }
}
.reading {
  display: grid;
  grid-template-columns: 23% 1fr;
  gap: 6%;
  margin-top: 44px;
}
aside {
  position: sticky;
  top: 116px;
  align-self: start;
  font-size: 14px;
  strong { display: block; margin-bottom: 14px; }
  a {
    display: flex;
    gap: 12px;
    line-height: 1.6;
    padding: 10px 0;
  }
  small { font: var(--mono); color: var(--red); }
}
.topics {
  display: flex;
  flex-direction: column;
  gap: 32px;
}
article {
  scroll-margin-top: 20px;
  & + article {
    border-top: 1px solid var(--rule);
    padding-top: 32px;
  }
  a {
    display: inline-block;
    color: var(--red);
    font-size: clamp(18px, 2vw, 24px);
    padding: 6px 0 18px;
    text-decoration: underline;
    text-underline-offset: 5px;
  }
}
.featured {
  order: -1;
  padding: clamp(20px, 3vw, 40px);
  border: 1px solid var(--rule);
  border-radius: 20px;
  background: color-mix(in srgb, var(--ink) 4%, transparent);
}
h2 {
  font-size: 23px;
  margin: 0 0 12px;
  letter-spacing: -0.02em;
}
p {
  font-size: 16px;
  max-width: none;
  line-height: 1.85;
}
a:hover, .tabs a:hover { color: var(--red); }
@media (max-width: 760px) {
  .reading { display: block; margin-top: 28px; }
  aside { display: none; }
  .intro {
    position: relative;
    img { position: absolute; top: 0; right: 0; width: 16%; margin: 0; }
    h1 { max-width: 80%; }
  }
  h2 { font-size: 20px; }
}
@media (prefers-reduced-motion: no-preference) {
  .reading { animation: reveal 240ms ease-out; }
  @keyframes reveal {
    from { opacity: 0; transform: translateY(6px); }
  }
}
</style>
