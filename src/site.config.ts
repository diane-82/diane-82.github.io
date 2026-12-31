// ─────────────────────────────────────────────
//  사이트 기본 정보 — 여기만 고치면 전체에 반영돼요
// ─────────────────────────────────────────────

export const site = {
  name: 'Dayoung', // 브라우저 탭 제목과 공유 미리보기에 쓰여요
  role: 'AI Visual Designer',
  email: 'dayoung.kr82@gmail.com',
  location: 'Seoul, Korea',

  // 링크로 공유할 때 보이는 설명 (언어별)
  description: {
    ko: 'AI로 디자인 문제를 푸는 비주얼 디자이너 다영의 포트폴리오',
    en: 'Portfolio of Dayoung, a visual designer exploring AI to solve design problems.',
  },

  // Work(홈) 맨 위 큰 문구 (언어별). 한 줄씩 적고, *별표*로 감싼 단어는 라임색으로 강조돼요.
  intro: {
    ko: [
      '디자이너 이다영입니다.',
      '*과정*을 중심에 두고 디자인하며,',
      '*AI*로 새로운 가능성을 탐색합니다.',
    ],
    en: [
      'Hi, I’m Dayoung.',
      'I put *Process* at the heart of design,',
      'and explore new possibilities with *AI*.',
    ],
  },

  // 오른쪽 위 메뉴. url은 한국어 기준으로 적으면 영어 페이지에서는 자동으로 /en 이 붙어요.
  links: [
    { label: 'About', url: '/about' },
    { label: 'Work', url: '/' },
    { label: 'Contact', url: 'mailto:dayoung.kr82@gmail.com' },
  ],
};

// 카테고리 — id는 프로젝트 파일의 categories에 쓰는 이름, color는 태그 색이에요.
// 순서대로 ¹ ² ³ 번호가 붙어요.
export const categories = [
  { id: 'ai', label: 'AI', color: '#5fd9e0' },
  { id: 'brand', label: 'Brand', color: '#ff6b5e' },
  { id: 'graphic', label: 'Graphic', color: '#7ed97e' },
  { id: 'uiux', label: 'UI/UX', color: '#6b9bff' },
  { id: 'editorial', label: 'Editorial', color: '#ffc94d' },
  { id: 'motion', label: 'Motion', color: '#b28cff' },
] as const;

export type CategoryId = (typeof categories)[number]['id'];
