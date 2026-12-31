import { getCollection, type CollectionEntry } from 'astro:content';
import { categories } from '../site.config';
import type { Lang } from '../i18n';

export type Project = {
  id: string;
  data: CollectionEntry<'projects'>['data'];
  /** 본문을 그릴 파일 (영어 번역이 있으면 영어 파일) */
  entry: CollectionEntry<'projects'> | CollectionEntry<'projectsEn'>;
  translated: boolean;
};

/** 언어에 맞는 프로젝트 목록. 영어 번역이 없는 프로젝트는 한국어 내용이 그대로 보여요. */
export async function getProjects(lang: Lang = 'ko'): Promise<Project[]> {
  const ko = await getCollection('projects', ({ data }) => !data.draft);
  const en = lang === 'en' ? await getCollection('projectsEn') : [];
  const enById = new Map(en.map((e) => [e.id, e]));

  return ko
    .map((p) => {
      const t = enById.get(p.id);
      const overrides = t
        ? Object.fromEntries(Object.entries(t.data).filter(([, v]) => v !== undefined))
        : {};
      return { id: p.id, data: { ...p.data, ...overrides }, entry: t ?? p, translated: !!t };
    })
    .sort((a, b) => b.data.order - a.data.order || b.data.year - a.data.year);
}

/** 상세 페이지 주소 목록 (projects/[id].astro 에서 써요) */
export async function projectPaths(lang: Lang) {
  const list = await getProjects(lang);
  return list.map((project) => ({
    params: { id: project.id },
    props: { project },
  }));
}

const SUP = ['¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];

export function categoryMeta(id: string) {
  const i = categories.findIndex((c) => c.id === id);
  const c = categories[i];
  return { ...c, sup: SUP[i] ?? '' };
}
