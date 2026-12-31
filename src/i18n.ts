// ─────────────────────────────────────────────
//  언어 설정 — 한국어(기본)는 /, 영어는 /en/ 아래에 만들어져요
// ─────────────────────────────────────────────

export const languages = { ko: 'KO', en: 'EN' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'ko';

// 화면 곳곳의 작은 고정 문구
export const ui = {
  ko: {
    empty: '해당하는 작업이 없어요.',
    image: '이미지',
    play: '영상 재생',
    switchTo: '언어 선택',
    mailTitle: '메일 보내기',
    mailGmail: 'Gmail로 보내기',
    mailApp: '메일 앱으로 보내기',
    mailCopy: '주소 복사',
    mailCopied: '복사했어요',
  },
  en: {
    empty: 'No projects match.',
    image: 'image',
    play: 'Play video',
    switchTo: 'Language',
    mailTitle: 'Send an email',
    mailGmail: 'Open Gmail',
    mailApp: 'Open mail app',
    mailCopy: 'Copy address',
    mailCopied: 'Copied',
  },
} satisfies Record<Lang, Record<string, string>>;

/** 현재 주소가 어떤 언어인지 */
export function getLang(url: URL): Lang {
  return /^\/en(\/|$)/.test(url.pathname) ? 'en' : 'ko';
}

/** 주소 앞의 /en 을 떼어낸 기본 주소 */
export function stripLang(pathname: string): string {
  return pathname.replace(/^\/en(?=\/|$)/, '') || '/';
}

/** 기본 주소를 해당 언어 주소로 ( '/about' → '/en/about' ) */
export function localize(path: string, lang: Lang): string {
  if (!path.startsWith('/')) return path; // mailto:, https:// 등은 그대로
  return lang === defaultLang ? path : `/${lang}${path}`;
}
