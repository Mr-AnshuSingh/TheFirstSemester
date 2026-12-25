import type { Metadata } from 'next';
import { FlashcardsHubClient } from '@/components/study/FlashcardsHubClient';
import { CANONICAL_DOMAIN } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'SM-2 Spaced Repetition Flashcards · The First Semester',
  description:
    'Review key B.Tech Semester I formulas, definitions, and theorems across 43 units using SuperMemo SM-2 spaced repetition.',
  alternates: {
    canonical: `${CANONICAL_DOMAIN}/flashcards`,
  },
  openGraph: {
    title: 'SM-2 Flashcards — The First Semester',
    description: 'Spaced repetition formula and definition deck across all 43 Semester I units.',
    url: `${CANONICAL_DOMAIN}/flashcards`,
  },
};

export default function FlashcardsPage() {
  return <FlashcardsHubClient />;
}
