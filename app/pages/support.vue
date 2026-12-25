<script setup lang="ts">
const { locale } = useLanguage()
const support = {
  zh: {
    intro: '使用 Rovel Cam 时遇到问题？可以先查看下面的操作说明，或直接给我们发邮件。',
    sections: [
      [
        '装好胶卷后，为什么按不下快门？',
        '沿导轨向右拉出片头，固定后合上后盖。拨动机身右下方的过片杆，看到「已上弦」就可以拍摄了。每拍完一张，都要再次过片。',
      ],
      [
        '为什么拍完后看不到照片？',
        '拍完整卷后，倒卷并取出胶卷。进入暗房，按提示亲手冲印，或点「自动冲洗」。等照片全部挂好后，点「收入相册」并确认，就能在相册柜里找到这一卷。',
      ],
      [
        '照片无法保存到 iPhone 相册怎么办？',
        '请在 iPhone 的「设置」中找到 Rovel Cam，检查是否允许应用向照片图库添加照片。开启权限后，回到应用重新导出。',
      ],
    ],
    mail: '请告诉我们你的设备型号、iOS 版本、Rovel Cam 版本和遇到问题时的操作步骤。如附截图，请先遮住个人信息。',
  },
  en: {
    intro: 'Need help with Rovel Cam? Check the answers below or email us directly.',
    sections: [
      [
        'Why won’t the shutter fire after I load a roll?',
        'Pull the film leader to the right along the guide. Once it is secured, close the back and wind the lever at the lower right until the shutter is ready. Advance the film again after every shot.',
      ],
      [
        'Where can I see the photos I just took?',
        'Finish the roll, rewind it and remove it from the camera. In the darkroom, follow the prompts or tap “Auto process”. Once all the prints are hanging, tap “Add to Albums” and confirm. You’ll find the roll on your album shelf.',
      ],
      [
        'Why can’t I export photos to my iPhone?',
        'Find Rovel Cam in Settings on your iPhone and check that it has permission to add photos to your library. Then return to the app and try exporting again.',
      ],
    ],
    mail: 'Please include your device model, iOS version, Rovel Cam version and the steps that led to the issue. Hide any personal information in screenshots before sending them.',
  },
}
</script>

<template>
  <InfoPage support :copy="support[locale]" />
</template>
