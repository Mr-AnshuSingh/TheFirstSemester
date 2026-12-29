import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SUBJECTS } from '@/data/subjects';
import {
  CANONICAL_DOMAIN,
  getStudyUrl,
  getSubjectBySlug,
  getSubjectSlug,
  getUnitSlug,
  parseUnitSlug,
} from '@/lib/routes';
import SemesterOneWorkspace from '@/components/study/SemesterOneWorkspace';

interface UnitPageProps {
  params: Promise<{ subjectSlug: string; unitSlug: string }>;
}

export function generateStaticParams() {
  const params: Array<{ subjectSlug: string; unitSlug: string }> = [];
  for (const subject of SUBJECTS) {
    const subjectSlug = getSubjectSlug(subject.id);
    for (let ui = 0; ui < subject.units.length; ui++) {
      params.push({ subjectSlug, unitSlug: getUnitSlug(ui) });
    }
  }
  return params;
}

export async function generateMetadata({ params }: UnitPageProps): Promise<Metadata> {
  const { subjectSlug, unitSlug } = await params;
  const found = getSubjectBySlug(subjectSlug);
  if (!found) {
    return { title: 'Unit Not Found · The First Semester', robots: { index: false, follow: false } };
  }
  const unitIdx = parseUnitSlug(unitSlug, found.subject.units.length);
  if (unitIdx === null) {
    return { title: 'Unit Not Found · The First Semester', robots: { index: false, follow: false } };
  }

  const unit = found.subject.units[unitIdx];
  const canonical = `${CANONICAL_DOMAIN}${getStudyUrl(found.subject.id, unitIdx)}`;
  const unitLabel =
    (found.subject.id === 'beee' || found.subject.id === 'phy') && unitIdx === 5
      ? 'Practical Lab'
      : found.subject.id === 'pps'
      ? `Lab Set ${unitIdx + 1}`
      : `Unit ${unitIdx + 1}`;

  return {
    title: `${unitLabel}: ${unit.t} — ${found.subject.co} (${found.subject.code})`,
    description: unit.s.slice(0, 160),
    alternates: { canonical },
    openGraph: {
      title: `${found.subject.co} ${unitLabel}: ${unit.t}`,
      description: unit.s.slice(0, 160),
      url: canonical,
    },
  };
}

export default async function UnitStudyPage({ params }: UnitPageProps) {
  const { subjectSlug, unitSlug } = await params;
  const found = getSubjectBySlug(subjectSlug);
  if (!found) {
    notFound();
  }
  const unitIdx = parseUnitSlug(unitSlug, found.subject.units.length);
  if (unitIdx === null) {
    notFound();
  }

  const unit = found.subject.units[unitIdx];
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
      forceSkipLanding
      canonicalBreadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Study', href: '/study' },
        { label: found.subject.co, href: getStudyUrl(found.subject.id) },
        { label: `${unitLabel}: ${unit.t}` },
      ]}
    />
  );
}
