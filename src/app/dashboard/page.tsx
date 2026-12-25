import type { Metadata } from 'next';
import { DashboardClient } from '@/components/study/DashboardClient';

export const metadata: Metadata = {
  title: 'Personal Study Dashboard · The First Semester',
  description: 'Personal progress analytics, lab group settings, and JSON/cloud study backup.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardPage() {
  return <DashboardClient />;
}
