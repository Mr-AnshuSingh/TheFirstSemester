import type { Metadata } from 'next';
import { EndsemHubClient } from '@/components/study/EndsemHubClient';
import { CANONICAL_DOMAIN } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'End-Semester Exam Hub (Units 1–5) · The First Semester',
  description:
    'Complete 8-subject, 43-unit End-Semester exam preparation hub with frequent questions, common mistakes, key formulas, and worked examples.',
  alternates: {
    canonical: `${CANONICAL_DOMAIN}/endsem`,
  },
  openGraph: {
    title: 'End-Semester Exam Hub — The First Semester',
    description: 'Full Units 1–5 preparation across all 8 subjects for B.Tech Semester I.',
    url: `${CANONICAL_DOMAIN}/endsem`,
  },
};

export default function EndsemPage() {
  return <EndsemHubClient />;
}
