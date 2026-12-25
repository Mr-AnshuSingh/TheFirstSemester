import type { Metadata } from 'next';
import { PracticeHubClient } from '@/components/study/PracticeHubClient';
import { CANONICAL_DOMAIN } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Practice Quizzes & Mock Tests · The First Semester',
  description:
    'Solve all 86 unit-wise MCQs with instant explanations or take a 20-question timed comprehensive mock test spanning all 8 B.Tech Semester I subjects.',
  alternates: {
    canonical: `${CANONICAL_DOMAIN}/practice`,
  },
  openGraph: {
    title: 'Practice & Mock Tests — The First Semester',
    description: '86 unit-wise MCQs + 20-question timed mock test for B.Tech Semester I.',
    url: `${CANONICAL_DOMAIN}/practice`,
  },
};

export default function PracticePage() {
  return <PracticeHubClient />;
}
