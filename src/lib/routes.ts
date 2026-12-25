import { SUBJECTS } from '@/data/subjects';
import { Subject } from '@/types/syllabus';

export const CANONICAL_DOMAIN = 'https://the-first-semester.vercel.app';

export const SUBJECT_SLUG_BY_ID: Record<string, string> = {
  math: 'engineering-mathematics-i',
  phy: 'engineering-physics',
  ai: 'introduction-to-ai',
  cfet: 'computer-fundamentals-emerging-technologies',
  uhv: 'universal-human-values',
  eic: 'essence-of-indian-constitution',
  beee: 'basics-of-electrical-electronics-engineering',
  pps: 'programming-for-problem-solving-lab',
};

export const SUBJECT_ID_BY_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(SUBJECT_SLUG_BY_ID).map(([id, slug]) => [slug, id])
);

export function getSubjectSlug(subjectId: string): string {
  return SUBJECT_SLUG_BY_ID[subjectId] || subjectId;
}

export function getSubjectBySlug(slug: string): { subject: Subject; index: number } | null {
  const mappedId = SUBJECT_ID_BY_SLUG[slug] || slug;
  const index = SUBJECTS.findIndex((s) => s.id === mappedId);
  if (index === -1) return null;
  return { subject: SUBJECTS[index], index };
}

export function getUnitSlug(unitIndex: number): string {
  return `unit-${unitIndex + 1}`;
}

export function parseUnitSlug(unitSlug: string, totalUnits: number): number | null {
  const match = /^unit-(\d+)$/i.exec(unitSlug.trim());
  if (!match) return null;
  const num = Number.parseInt(match[1], 10);
  if (!Number.isFinite(num) || num < 1 || num > totalUnits) return null;
  return num - 1;
}

export function stripTopicStar(topicTitle: string): string {
  return topicTitle.replace(/^★\s*/, '').trim();
}

function slugifyRaw(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/['’`]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const unitSlugCache = new Map<string, string[]>();

export function getUnitTopicSlugs(subjectId: string, unitIndex: number): string[] {
  const cacheKey = `${subjectId}:${unitIndex}`;
  const cached = unitSlugCache.get(cacheKey);
  if (cached) return cached;

  const subject = SUBJECTS.find((s) => s.id === subjectId);
  const unit = subject?.units?.[unitIndex];
  if (!unit) return [];

  const used = new Map<string, number>();
  const slugs = unit.topics.map((rawTopic, idx) => {
    const clean = stripTopicStar(rawTopic);
    const base = slugifyRaw(clean) || `topic-${idx + 1}`;
    const count = used.get(base) || 0;
    used.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  });

  unitSlugCache.set(cacheKey, slugs);
  return slugs;
}

export function getTopicSlug(subjectId: string, unitIndex: number, topicIndex: number): string {
  const slugs = getUnitTopicSlugs(subjectId, unitIndex);
  return slugs[topicIndex] || `topic-${topicIndex + 1}`;
}

export function resolveTopicSlug(subjectId: string, unitIndex: number, topicSlug: string): number {
  const slugs = getUnitTopicSlugs(subjectId, unitIndex);
  const normalized = topicSlug.trim().toLowerCase();
  return slugs.findIndex((s) => s === normalized);
}

export function getStudyUrl(subjectId?: string, unitIndex?: number, topicIndex?: number): string {
  if (!subjectId) return '/study';
  const subjectSlug = getSubjectSlug(subjectId);
  if (unitIndex === undefined) return `/study/${subjectSlug}`;
  const unitSlug = getUnitSlug(unitIndex);
  if (topicIndex === undefined) return `/study/${subjectSlug}/${unitSlug}`;
  const topicSlug = getTopicSlug(subjectId, unitIndex, topicIndex);
  return `/study/${subjectSlug}/${unitSlug}/${topicSlug}`;
}

export function getAllCanonicalStudyPaths(): string[] {
  const paths: string[] = ['/study'];
  for (const subject of SUBJECTS) {
    const subjectSlug = getSubjectSlug(subject.id);
    paths.push(`/study/${subjectSlug}`);
    for (let ui = 0; ui < subject.units.length; ui++) {
      const unitSlug = getUnitSlug(ui);
      paths.push(`/study/${subjectSlug}/${unitSlug}`);
      const topicSlugs = getUnitTopicSlugs(subject.id, ui);
      for (const tSlug of topicSlugs) {
        paths.push(`/study/${subjectSlug}/${unitSlug}/${tSlug}`);
      }
    }
  }
  return paths;
}
