import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | The First Semester',
  description:
    'Privacy policy explaining how The First Semester handles Google Sign-In, local study storage, and optional cloud sync.',
  alternates: {
    canonical: 'https://the-first-semester.vercel.app/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-paper text-ink px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6 rounded-xl border-2 border-ink bg-paper2 p-6 sm:p-8 shadow-sketchy">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-4">
          <div>
            <h1 className="font-hand text-3xl sm:text-4xl font-bold text-ink">
              Privacy Policy
            </h1>
            <p className="text-xs font-mono text-dim mt-1">
              The First Semester · Effective January 2027
            </p>
          </div>
          <Link
            href="/"
            className="btn text-xs sm:text-sm font-bold px-3 py-1.5 border-[1.5px] border-ink rounded-lg bg-paper hover:bg-ink hover:text-paper transition-colors"
          >
            ← Back to Study Hub
          </Link>
        </div>

        <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink/90">
          <h2 className="font-hand text-2xl font-bold text-accentRed">
            1. Information We Collect
          </h2>
          <p>
            When you sign in with Google, <strong>The First Semester</strong> receives only your
            basic account profile (name, email address, and profile avatar) through Supabase
            Authentication to identify your account and optionally sync your study progress.
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink/90">
          <h2 className="font-hand text-2xl font-bold text-accentRed">
            2. Local Storage &amp; Offline Notes
          </h2>
          <p>
            Your topic progress, quiz results, recall checks, and personal margin notes are stored
            locally in your browser (localStorage / IndexedDB) so the app works offline and remains
            accessible even when you sign out.
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink/90">
          <h2 className="font-hand text-2xl font-bold text-accentRed">
            3. How We Use Your Data
          </h2>
          <p>
            Your Google account details are used strictly for authentication and saving your own
            study state. We do not sell, rent, or share personal information with advertisers or
            third-party data brokers.
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink/90">
          <h2 className="font-hand text-2xl font-bold text-accentRed">
            4. Data Deletion &amp; Contact
          </h2>
          <p>
            You may sign out at any time from the Account menu or clear local browser data directly
            in your browser settings. For account deletion or privacy questions, contact the site
            maintainer at{' '}
            <a
              href="mailto:anshusingh.lnjpit@gmail.com"
              className="text-accentTeal font-semibold underline"
            >
              anshusingh.lnjpit@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
