import type { Metadata } from 'next';
import PrimeAdminClient from '@/components/admin/PrimeAdminClient';

export const metadata: Metadata = {
  title: 'Prime Admin Console · The First Semester',
  description: 'Manage 8 subject teacher admins, review AI diffs, approve or roll back content changes.',
  robots: { index: false, follow: false },
};

export default function PrimeAdminPage() {
  return <PrimeAdminClient />;
}
