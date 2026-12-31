# 포트폴리오 사이트 사용 설명서

Astro로 만든 미니멀 디자인 포트폴리오예요. Astro도, 공개에 쓰는 GitHub Pages도 **무료**예요.

---

## 1. 내 컴퓨터에서 미리 보기

터미널에서 이 폴더로 이동한 다음:

```bash
npm install      # 처음 한 번만
npm run dev      # http://localhost:4321 에서 미리보기
```

파일을 저장하면 브라우저에 바로 반영돼요.

---

## 2. 자주 고치는 곳

| 고치고 싶은 것 | 파일 |
|---|---|
| 이름, 직함, 이메일, 상단 메뉴, Work 맨 위 큰 문구(한/영) | `src/site.config.ts` |
| 카테고리 이름·색깔 | `src/site.config.ts` 의 `categories` |
| About(이력) 페이지 | 한국어 `src/pages/about.md` · 영어 `src/pages/en/about.md` |
| "해당하는 작업이 없어요" 같은 작은 문구(한/영) | `src/i18n.ts` |
| 색, 서체, 여백 | `src/styles/global.css` 맨 위 `:root` |

---

## 3. 새 프로젝트 추가하기 ⭐

1. `src/content/projects/` 안에 **새 폴더**를 만들어요. 폴더 이름이 주소가 돼요.
   예) `src/content/projects/my-poster/` → `내사이트/projects/my-poster/`
   (영문 소문자, 숫자, `-`만 쓰는 게 안전해요)
2. 그 폴더에 이미지를 넣어요: `cover.jpg`(Work 목록 썸네일 전용, 상세 페이지에는 안 나와요) + `01.jpg`, `02.jpg` …
3. 같은 폴더에 `index.md`를 만들고 아래 내용을 복사해서 고쳐요:

```md
---
title: "프로젝트 제목"
summary: "링크 공유 미리보기에 쓰이는 한 줄 설명 (생략 가능)"
year: 2026              # 화면에는 안 보이고, 목록 순서에 쓰여요
type: Personal          # Personal 또는 Commercial (지금은 화면에 안 보임)
categories: [brand, graphic]   # site.config.ts 의 id 중에서
cover: ./cover.jpg
images: [./01.jpg, ./02.jpg, ./03.jpg]
roles: ["기획 100%", "디자인 100%"]   # 지금은 화면에 안 보임 (생략 가능)
tools: ["Adobe Illustrator", "Figma"]   # 지금은 화면에 안 보임 (생략 가능)
---

여기에 프로젝트 설명을 자유롭게 써요.

**문제** — 어떤 과제였는지

**과정** — 어떻게 풀었는지

**결과** — 무엇을 만들었는지
```

- 상세 페이지에는 **영상과 이미지만** 순서대로 나와요. `---` 아래에 쓴 설명 글은 지금 화면에 안 보여요 (비워 둬도 돼요).
- 목록은 **`order` 숫자가 큰 순서**로 나와요 (예: `order: 5`가 `order: 4`보다 앞). 숫자가 같거나 없으면 최신 연도가 먼저 나와요.
- 유튜브 영상이 있으면 `video: "https://youtu.be/..."`를 추가하세요. 상세 페이지 맨 위에 나와요. 첫 이미지 다음에 넣고 싶으면 `videoPosition: 2`도 추가하세요.
- 영상 파일을 직접 올리려면 `public/videos/`에 넣고 `videoFile: /videos/파일이름.mp4`를 추가하세요. 재생 버튼을 누르면 소리 없이 나와요. 멈춰 있을 때 보일 이미지는 `videoPoster`에 넣어요. 파일은 **100MB보다 작아야** GitHub에 올라가요.
- 아주 긴 이미지 한 장을 여러 개로 나눠 넣을 땐 `joinImages: true`를 추가하면 첫 장 뒤의 이미지들이 간격 없이 이어져요.
- 잠깐 숨기고 싶으면 `draft: true`를 추가하세요.
- 이미지는 자동으로 압축·리사이즈돼요. 원본을 그대로 넣어도 괜찮아요 (단, 한 장에 10MB 이하 권장).
- 잘못 쓰면(예: 없는 카테고리) 빌드할 때 어느 파일 어느 줄이 틀렸는지 알려줘요.

### 영어 버전 추가하기 (선택)

같은 폴더에 `index.en.md`를 만들면 영어 페이지(`/en/...`)에서 그 내용이 보여요.
**없으면 영어 페이지에도 한국어 내용이 그대로 나와요.** 그러니 한국어로 먼저 올리고, 영어는 나중에 채워도 돼요.
이미지·연도·카테고리는 한국어 파일 것을 같이 써서, 영어 파일에는 글만 적으면 돼요.

```md
---
title: "Project title in English"
summary: "One-line description (optional)"
tools: ["Adobe Illustrator"]    # 생략하면 한국어 그대로
---

Project description in English.
```


---

## 4. 인터넷에 공개하기 (GitHub Pages, 무료)

사이트 주소: https://diane-82.github.io

**고친 내용을 올리는 법 (GitHub Desktop)**

1. 왼쪽 아래 Summary에 무엇을 고쳤는지 짧게 적고 **Commit to main**을 눌러요.
2. 위쪽의 **Push origin**을 눌러요.
3. 몇 분 뒤 사이트에 자동으로 반영돼요. 진행 상황은 GitHub 저장소의 **Actions** 탭에서 볼 수 있어요.

**알아두기**

- 자동 공개 설정은 `.github/workflows/deploy.yml`에 있어요.
- 저장소가 공개(Public)라서 여기 넣는 파일은 누구나 볼 수 있어요. 개인정보가 든 파일은 넣지 마세요.
- GitHub 아이디나 주소가 바뀌면 `astro.config.mjs`의 `site`도 새 주소로 바꿔 주세요.

---

## 폴더 구조

```
src/
├─ site.config.ts          ← 이름·링크·카테고리·큰 문구
├─ i18n.ts                 ← 언어 설정과 작은 고정 문구
├─ content/projects/       ← 프로젝트 (폴더 하나 = 프로젝트 하나)
├─ pages/
│  ├─ index.astro          ← 한국어 Work (주소: /)
│  ├─ about.md             ← 한국어 About
│  ├─ projects/[id].astro  ← 한국어 상세 페이지
│  └─ en/                  ← 영어 버전 (주소: /en/...)
├─ components/pages/       ← Work·상세 페이지 디자인 (두 언어가 같이 써요)
├─ components/ProjectCard.astro
├─ layouts/                ← 공통 헤더·하단 띠
└─ styles/global.css       ← 색·서체
```
