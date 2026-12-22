<script setup lang="ts">
import { contactEmail } from '~/messages'
const { locale, t } = useLanguage()
const policy = {
  zh: {
    intro: '这份政策说明 Rovel Cam 应用和官网如何处理你的信息。',
    sections: [
      [
        '相机与取景器',
        '获得相机权限后，应用使用摄像头取景和拍摄。iOS 版的自动取景功能会通过前置摄像头判断脸部是否靠近，以打开取景器。检测在设备上完成，检测画面不会保存。你可以在系统设置中撤销相机权限，撤销后将无法取景和拍摄。',
      ],
      [
        '照片与胶卷',
        '应用在设备上处理和保存拍摄的照片及胶卷记录。导出时，iOS 版会请求向系统相册添加照片的权限，只写入你选择的成片。导出的副本由系统相册管理，需要在相册中单独删除。',
      ],
      [
        '会员资格',
        'iOS 版通过 Apple 的 StoreKit 验证 App Store 交易记录，根据最初获取应用时的版本和日期确认创始会员资格。',
      ],
      [
        '访问官网',
        '官网在浏览器本地保存你选择的语言。清除本站数据即可移除该偏好。访问网页时，托管服务商 Netlify 会接收加载页面所需的网络请求，包括 IP 地址和请求路径。',
      ],
    ],
    mail: '如果你有隐私问题或希望删除往来邮件，请联系下方邮箱。我们会使用你提供的邮箱地址和邮件内容处理请求。请勿附上无关的私人照片。',
  },
  en: {
    intro:
      'This policy explains how the Rovel Cam app and website handle your information.',
    sections: [
      [
        'Camera and viewfinder',
        'With your permission, the app uses the camera to frame and take photos. On iOS, the automatic viewfinder uses the front camera to detect when your face moves close to the device. Detection runs on your device and the detection frames are not saved. Revoking camera access in system settings disables framing and shooting.',
      ],
      [
        'Photos and film rolls',
        'The app processes and stores photos and film records on your device. When you export on iOS, the app requests permission to add photos to your library and saves only the developed images you select. Delete exported copies separately in your photo library.',
      ],
      [
        'Membership',
        'On iOS, Rovel Cam uses Apple’s StoreKit to verify the App Store transaction and check the original app version and acquisition date for founding membership.',
      ],
      [
        'Website visits',
        'The website stores your language choice in your browser. Clear the site’s data to remove this preference. Our hosting provider, Netlify, receives network requests to serve the website, including your IP address and the requested path.',
      ],
    ],
    mail: 'For privacy questions or to request deletion of correspondence, email us below. We use your email address and message to handle your request. Please leave out unrelated personal photos.',
  },
}
const copy = computed(() => policy[locale.value])
useHead(() => ({
  title: t.value.privacy + ' · Rovel Cam',
  htmlAttrs: { lang: locale.value === 'zh' ? 'zh-CN' : 'en' },
  meta: [{ name: 'description', content: copy.value.intro }],
}))
</script>

<template>
  <div>
    <header id="top">
      <NuxtLink class="brand" to="/"
        ><img src="/images/logo.webp" alt="" />Rovel Cam</NuxtLink
      >
      <LanguageSwitch />
    </header>
    <main>
      <NuxtLink class="back" to="/">← {{ t.home }}</NuxtLink>
      <h1>{{ t.privacy }}</h1>
      <p>{{ copy.intro }}</p>
      <article v-for="[heading, body] in copy.sections" :key="heading">
        <h2>{{ heading }}</h2>
        <p>{{ body }}</p>
      </article>
      <article>
        <h2>{{ t.contact }}</h2>
        <p>{{ copy.mail }}</p>
        <a :href="'mailto:' + contactEmail">{{ contactEmail }}</a>
      </article>
    </main>
    <SiteFooter />
  </div>
</template>
<style scoped>
main {
  width: min(88%, 720px);
  margin: clamp(36px, 6vw, 96px) auto 80px;
}
main a {
  color: var(--red);
  display: inline-block;
  padding-block: 12px;
}
h1 {
  font-size: clamp(36px, 7vw, 76px);
  letter-spacing: -0.05em;
  text-align: left;
  margin: 24px 0;
  white-space: normal;
  line-height: 1.14;
}
article {
  border-top: 1px solid #19191530;
  margin-top: 32px;
}
main article h2 {
  font-size: 23px;
  margin: 24px 0 12px;
  letter-spacing: -0.02em;
}
p {
  font-size: 16px;
  max-width: none;
  line-height: 1.85;
}
</style>
