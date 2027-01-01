import type { Metadata } from 'next';
import AdminPortalClient from '@/components/admin/AdminPortalClient';

export const metadata: Metadata = {
  title: 'Teacher Subject Admin · The First Semester',
  description: 'Subject-scoped AI content editor for LNJPIT Semester I faculty.',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
