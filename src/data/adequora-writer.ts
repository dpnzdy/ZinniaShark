// Public Store package versions checked on 2026-12-11.
const site = 'https://dpnzdy.github.io/ZinniaSharkNote/';
const iconRevision = '10412402';

export const writer = {
  name: 'ZinniaShark Note',
  previousName: 'Adequora Writer',
  renamePublished: true,
  firstReleaseDate: '2026-11-03',
  freeVersion: '1.1.7.0',
  proVersion: '1.0.8.0',
  store: 'https://apps.microsoft.com/detail/9NKD9SB9HXMM',
  proStore: 'https://apps.microsoft.com/detail/9PFRH9QLST85',
  androidStore: 'https://play.google.com/store/apps/details?id=com.zinniashark.note',
  windowsOffer: { blocks: 500, media: 15, trialDays: 30, price: 'USD $15.99' },
  email: 'dpnzdy@zinniashark.com',
  site,
  sample: `${site}docs/04_Adequora_Writer_글과_자료를_한_문서에.html`,
  screenshot: {
    src: '/images/zinniashark-note-windows-pro-2026-12-11.png',
    width: 1300,
    height: 900,
    alt: {
      ko: 'Windows용 ZinniaShark Note Pro 개발판에서 동영상 미리보기와 오디오 재생 버튼이 있는 문서를 연 화면',
      en: 'ZinniaShark Note Pro development build on Windows displaying a document with a video preview and audio playback controls',
    },
  },
  icon: `/images/adequora-writer-icon.webp?v=${iconRevision}`,
  favicon: `/images/zinniashark-note-favicon.png?v=${iconRevision}`,
} as const;

export function productPage(locale: 'en' | 'ko', page = 'index.html') {
  return new URL(`${locale}/${page}`, site).href;
}
