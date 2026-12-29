import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SUBJECTS } from '@/data/subjects';
import { getTopicContent } from '@/data/topicContent';
import {
  CANONICAL_DOMAIN,
  getStudyUrl,
  getSubjectBySlug,
  getSubjectSlug,
  getUnitSlug,
  getUnitTopicSlugs,
  parseUnitSlug,
  resolveTopicSlug,
  stripTopicStar,
} from '@/lib/routes';
import SemesterOneWorkspace from '@/components/study/SemesterOneWorkspace';

interface TopicPageProps {
  params: Promise<{ subjectSlug: string; unitSlug: string; topicSlug: string }>;
}

export function generateStaticParams() {
  const params: Array<{ subjectSlug: string; unitSlug: string; topicSlug: string }> = [];
  for (const subject of SUBJECTS) {
    const subjectSlug = getSubjectSlug(subject.id);
    for (let ui = 0; ui < subject.units.length; ui++) {
      const unitSlug = getUnitSlug(ui);
      const topicSlugs = getUnitTopicSlugs(subject.id, ui);
      for (const topicSlug of topicSlugs) {
        params.push({ subjectSlug, unitSlug, topicSlug });
      }
    }
  }
  return params;
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const { subjectSlug, unitSlug, topicSlug } = await params;
  const found = getSubjectBySlug(subjectSlug);
  if (!found) {
    return { title: 'Topic Not Found · The First Semester', robots: { index: false, follow: false } };
  }
  const unitIdx = parseUnitSlug(unitSlug, found.subject.units.length);
  if (unitIdx === null) {
    return { title: 'Topic Not Found · The First Semester', robots: { index: false, follow: false } };
  }
  const topicIdx = resolveTopicSlug(found.subject.id, unitIdx, topicSlug);
  if (topicIdx === -1) {
    return { title: 'Topic Not Found · The First Semester', robots: { index: false, follow: false } };
  }

  const unit = found.subject.units[unitIdx];
  const topicTitle = stripTopicStar(unit.topics[topicIdx]);
  const tc = getTopicContent(found.subject.id, unitIdx, topicIdx);
  const canonical = `${CANONICAL_DOMAIN}${getStudyUrl(found.subject.id, unitIdx, topicIdx)}`;
  const unitLabel =
    (found.subject.id === 'beee' || found.subject.id === 'phy') && unitIdx === 5
      ? 'Practical Lab'
      : found.subject.id === 'pps'
      ? `Lab Set ${unitIdx + 1}`
      : `Unit ${unitIdx + 1}`;

  return {
    title: `${topicTitle} — ${found.subject.co} ${unitLabel}`,
    description: (tc?.definition || unit.s).slice(0, 160),
    alternates: { canonical },
    openGraph: {
      title: `${topicTitle} · ${found.subject.name}`,
      description: (tc?.definition || unit.s).slice(0, 160),
      url: canonical,
    },
  };
}

export default async function TopicStudyPage({ params }: TopicPageProps) {
  const { subjectSlug, unitSlug, topicSlug } = await params;
  const found = getSubjectBySlug(subjectSlug);
  if (!found) {
    notFound();
  }
  const unitIdx = parseUnitSlug(unitSlug, found.subject.units.length);
  if (unitIdx === null) {
    notFound();
  }
  const topicIdx = resolveTopicSlug(found.subject.id, unitIdx, topicSlug);
  if (topicIdx === -1) {
    notFound();
  }

  const unit = found.subject.units[unitIdx];
  const topicTitle = stripTopicStar(unit.topics[topicIdx]);
  const unitLabel =
    (found.subject.id === 'beee' || found.subject.id === 'phy') && unitIdx === 5
      ? 'Practical Lab'
      : found.subject.id === 'pps'
      ? `Lab Set ${unitIdx + 1}`
      : `Unit ${unitIdx + 1}`;

  return (
    <SemesterOneWorkspace
      initialSubjectIdx={found.index}
      initialUnitIdx={unitIdx}
      initialTopicIdx={topicIdx}
      forceSkipLanding
      canonicalBreadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Study', href: '/study' },
        { label: found.subject.co, href: getStudyUrl(found.subject.id) },
        { label: unitLabel, href: getStudyUrl(found.subject.id, unitIdx) },
        { label: topicTitle },
      ]}
    />
  );
}
