import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SUBJECTS } from '@/data/subjects';
import {
  CANONICAL_DOMAIN,
  getStudyUrl,
  getSubjectBySlug,
  getSubjectSlug,
} from '@/lib/routes';
import SemesterOneWorkspace from '@/components/study/SemesterOneWorkspace';

interface SubjectPageProps {
  params: Promise<{ subjectSlug: string }>;
}

export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ subjectSlug: getSubjectSlug(s.id) }));
}

export async function generateMetadata({ params }: SubjectPageProps): Promise<Metadata> {
  const { subjectSlug } = await params;
  const found = getSubjectBySlug(subjectSlug);
  if (!found) {
    return {
      title: 'Subject Not Found · The First Semester',
      robots: { index: false, follow: false },
    };
  }
  const { subject } = found;
  const canonical = `${CANONICAL_DOMAIN}${getStudyUrl(subject.id)}`;

  return {
    title: `${subject.name} (${subject.code}) · The First Semester`,
    description: `${subject.tag} Complete ${subject.units.length}-unit interactive 3D & 2D notes, derivations, quizzes, and worked problems for ${subject.name} (${subject.code}) at LNJPIT Chapra.`,
    alternates: { canonical },
    openGraph: {
      title: `${subject.name} (${subject.code}) — 3D Study Notebook`,
      description: subject.why.slice(0, 160),
      url: canonical,
    },
  };
}

export default async function SubjectStudyPage({ params }: SubjectPageProps) {
  const { subjectSlug } = await params;
  const found = getSubjectBySlug(subjectSlug);
  if (!found) {
    notFound();
  }

  return (
    <SemesterOneWorkspace
      initialSubjectIdx={found.index}
      initialUnitIdx={0}
      forceSkipLanding
      canonicalBreadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Study', href: '/study' },
        { label: `${found.subject.co} (${found.subject.code})` },
      ]}
    />
  );
}
