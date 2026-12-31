import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './site.config';

const categoryIds = categories.map((c) => c.id) as [string, ...string[]];

// 폴더 이름을 프로젝트 id(주소)로 써요. 예) jinjja-k/index.md → jinjja-k
const folderId = ({ entry }: { entry: string }) => entry.split('/')[0];

// 한국어 프로젝트 파일(index.md) 맨 위 정보의 형식이에요.
// 빠진 항목이나 잘못된 값이 있으면 빌드할 때 어디가 틀렸는지 알려줘요.
const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects', generateId: folderId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().optional(), // 링크 공유 미리보기에 쓰이는 한 줄 설명
      year: z.number(),
      type: z.enum(['Personal', 'Commercial']),
      categories: z.array(z.enum(categoryIds)).min(1),
      cover: image(),
      images: z.array(image()).default([]),
      video: z.string().url().optional(), // 유튜브 주소를 넣으면 상세 페이지에 영상이 나와요
      videoFile: z.string().startsWith('/').optional(), // 유튜브 대신 직접 올린 영상 (public 폴더 기준 주소, 소리 없이 재생)
      videoPoster: z.string().startsWith('/').optional(), // 직접 올린 영상이 멈춰 있을 때 보이는 이미지
      joinImages: z.boolean().default(false), // true면 첫 장을 뺀 나머지 이미지를 간격 없이 이어 붙여요
      videoPosition: z.number().int().min(1).default(1), // 영상 순서: 1 = 맨 위, 2 = 첫 이미지 다음
      roles: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
      order: z.number().default(0), // 큰 숫자가 앞에 와요. 같으면 최신 연도가 먼저예요
      draft: z.boolean().default(false), // true면 사이트에 안 보여요
    }),
});

// 영어 번역 파일(index.en.md) — 있는 것만 영어로 바뀌고, 나머지(이미지·연도 등)는 한국어 파일 것을 그대로 써요.
const projectsEn = defineCollection({
  loader: glob({ pattern: '*/index.en.md', base: './src/content/projects', generateId: folderId }),
  schema: z.object({
    title: z.string(),
    summary: z.string().optional(),
    roles: z.array(z.string()).optional(),
    tools: z.array(z.string()).optional(),
  }),
});

export const collections = { projects, projectsEn };
