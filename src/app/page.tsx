import type { Metadata } from 'next';
import SemesterOneWorkspace from '@/components/study/SemesterOneWorkspace';
import { CANONICAL_DOMAIN } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'The First Semester · LNJPIT Chapra B.Tech Sem I in 3D',
  description:
    'Interactive 3D & 2D notebook study platform for B.Tech Mathematics & Computing (Semester I) at LNJPIT Chapra (BEU). 8 subjects, 43 units, 291 topics, KaTeX derivations, quizzes, and AI unit tutor. Maintained by Mr-AnshuSingh.',
  alternates: {
    canonical: CANONICAL_DOMAIN,
  },
};

export default function HomePage() {
  return <SemesterOneWorkspace />;
}
