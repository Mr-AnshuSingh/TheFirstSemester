import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | The First Semester',
  description:
    'Privacy policy for The First Semester describing how account sign-in and study progress data are handled.',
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
            basic account profile (name, email address, and profile picture) to identify your
            account and keep your study progress synced across devices.
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink/90">
          <h2 className="font-hand text-2xl font-bold text-accentRed">
            2. Study Progress &amp; Offline Storage
          </h2>
          <p>
            Your topic progress, quiz scores, recall checks, and personal notes are saved on your
            device so the app continues working offline and remains available even after signing
            out.
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink/90">
          <h2 className="font-hand text-2xl font-bold text-accentRed">
            3. How Information Is Used
          </h2>
          <p>
            Account details are used solely to sign you in and maintain your own study workspace.
            We do not sell, rent, or share personal information with advertisers or third-party
            data brokers.
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink/90">
          <h2 className="font-hand text-2xl font-bold text-accentRed">
            4. Your Control &amp; Data Removal
          </h2>
          <p>
            You may sign out at any time from the account menu or clear saved study data directly
            from the in-app backup controls or your browser settings. You can also revoke sign-in
            access at any time through your Google Account security settings.
          </p>
        </section>
      </div>
    </main>
  );
}
