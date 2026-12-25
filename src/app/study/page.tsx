import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, FlaskConical, GraduationCap, Layers, Sparkles } from 'lucide-react';
import { SUBJECTS } from '@/data/subjects';
import { CANONICAL_DOMAIN, getStudyUrl, getSubjectSlug, stripTopicStar } from '@/lib/routes';
import { BrandLogo } from '@/components/theme/BrandLogo';
import { WinterDirectButton } from '@/components/theme/WinterDirectButton';

export const metadata: Metadata = {
  title: 'Study Directory — All 8 Subjects & 43 Units · The First Semester',
  description:
    'Browse all 8 B.Tech Semester I subjects, 43 units, and 291 syllabus topics for Mathematics & Computing at LNJPIT Chapra with direct 3D & 2D notebook links.',
  alternates: {
    canonical: `${CANONICAL_DOMAIN}/study`,
  },
  openGraph: {
    title: 'Study Directory — The First Semester',
    description: 'Browse all 8 B.Tech Semester I subjects, 43 units, and 291 topics in 3D & 2D.',
    url: `${CANONICAL_DOMAIN}/study`,
  },
};

export default function StudyDirectoryPage() {
  const theorySubjects = SUBJECTS.filter((s) => s.id !== 'pps');
  const practicalSubject = SUBJECTS.find((s) => s.id === 'pps');

  return (
    <div className="min-h-screen bg-paper text-ink pb-14">
      <header className="border-b-2 border-ink bg-paper2/90 px-4 sm:px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 rounded-lg border-2 border-ink bg-paper text-ink text-sm font-bold shadow-sketch hover:bg-paper3 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>3D Home</span>
            </Link>
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandLogo size={36} priority className="w-9 h-9 shrink-0" />
              <div>
                <h1 className="font-hand text-2xl sm:text-3xl font-bold leading-none text-ink">
                  Study Directory
                </h1>
                <p className="text-xs sm:text-sm text-dim font-sans">
                  8 Subjects · 43 Units · 291 Topics · B.Tech Semester I
                </p>
              </div>
            </div>
          </div>

          <nav aria-label="Quick portals" className="flex flex-wrap items-center gap-2">
            <Link
              href="/midsem"
              className="min-h-[44px] px-3 py-1.5 rounded-lg border border-ink/50 bg-paper text-sm font-semibold hover:bg-paper3 inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-accentRed" aria-hidden="true" />
              <span>Mid-Sem</span>
            </Link>
            <Link
              href="/endsem"
              className="min-h-[44px] px-3 py-1.5 rounded-lg border border-ink/50 bg-paper text-sm font-semibold hover:bg-paper3 inline-flex items-center gap-1.5"
            >
              <GraduationCap className="w-4 h-4 text-accentTeal" aria-hidden="true" />
              <span>End-Sem</span>
            </Link>
            <Link
              href="/practice"
              className="min-h-[44px] px-3 py-1.5 rounded-lg border border-ink/50 bg-paper text-sm font-semibold hover:bg-paper3 inline-flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4 text-accentBlue" aria-hidden="true" />
              <span>Practice</span>
            </Link>
            <Link
              href="/flashcards"
              className="min-h-[44px] px-3 py-1.5 rounded-lg border border-ink/50 bg-paper text-sm font-semibold hover:bg-paper3 inline-flex items-center gap-1.5"
            >
              <Layers className="w-4 h-4 text-accentGold" aria-hidden="true" />
              <span>Flashcards</span>
            </Link>
            <Link
              href="/schedule"
              className="min-h-[44px] px-3 py-1.5 rounded-lg border border-ink/50 bg-paper text-sm font-semibold hover:bg-paper3 inline-flex items-center gap-1.5"
            >
              <Calendar className="w-4 h-4 text-accentRed" aria-hidden="true" />
              <span>Schedule</span>
            </Link>
            <WinterDirectButton compact />
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-8">
        <section aria-labelledby="dir-theory-heading" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/20 pb-2">
            <h2 id="dir-theory-heading" className="font-hand text-3xl font-bold text-ink">
              Theory &amp; Integrated Subjects
            </h2>
            <span className="text-sm font-sans text-dim">
              Click any subject or unit to open its canonical 3D &amp; 2D notebook
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {theorySubjects.map((sub) => {
              const subjectUrl = getStudyUrl(sub.id);
              const slug = getSubjectSlug(sub.id);
              return (
                <article
                  key={sub.id}
                  data-testid={`study-card-${sub.id}`}
                  className="rounded-xl border-2 border-ink bg-paper2 p-4 sm:p-5 shadow-sketchy flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-mono font-bold uppercase tracking-wider text-accentRed">
                          {sub.code} · {sub.cr} Credits
                        </div>
                        <h3 className="font-hand text-2xl sm:text-[26px] font-bold text-ink leading-tight">
                          <Link href={subjectUrl} className="hover:underline underline-offset-4">
                            {sub.name}
                          </Link>
                        </h3>
                      </div>
                      <Link
                        href={subjectUrl}
                        className="min-h-[44px] px-3 py-2 rounded-lg border-2 border-ink bg-ink text-paper text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shrink-0 hover:opacity-90"
                      >
                        <span>Open</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                    <p className="text-sm text-dim font-sans">
                      Faculty: <strong className="text-ink">{sub.fac}</strong> · {sub.sub}
                    </p>
                    <p className="text-sm text-ink/90 font-sans leading-relaxed">{sub.tag}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-dim">
                      Units ({sub.units.length})
                    </div>
                    <ul className="space-y-1.5">
                      {sub.units.map((u, uIdx) => (
                        <li key={`${slug}-u-${uIdx}`}>
                          <Link
                            href={getStudyUrl(sub.id, uIdx)}
                            className="group flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-ink/25 bg-paper hover:border-ink hover:bg-paper3 transition-colors text-sm"
                          >
                            <span className="font-medium text-ink min-w-0 truncate">
                              Unit {uIdx + 1}: {u.t}
                            </span>
                            <span className="text-xs font-mono text-dim group-hover:text-ink shrink-0">
                              {u.topics.length} topics ({u.h}) →
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {practicalSubject && (
          <section aria-labelledby="dir-practical-heading" className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/20 pb-2">
              <h2 id="dir-practical-heading" className="font-hand text-3xl font-bold text-ink inline-flex items-center gap-2">
                <FlaskConical className="w-6 h-6 text-accentTeal" aria-hidden="true" />
                <span>Practical Lab Track</span>
              </h2>
              <Link
                href={getStudyUrl(practicalSubject.id)}
                className="text-sm font-bold text-accentTeal hover:underline"
              >
                Open Full PPS Lab →
              </Link>
            </div>

            <div className="rounded-xl border-2 border-ink bg-paper2 p-4 sm:p-5 shadow-sketchy space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono font-bold text-accentTeal uppercase">
                    {practicalSubject.code} · {practicalSubject.cr} Credits
                  </span>
                  <h3 className="font-hand text-2xl font-bold text-ink">{practicalSubject.name}</h3>
                  <p className="text-sm text-dim">
                    Faculty: <strong className="text-ink">{practicalSubject.fac}</strong> · {practicalSubject.sub}
                  </p>
                </div>
                <Link
                  href={getStudyUrl(practicalSubject.id)}
                  className="min-h-[44px] px-4 py-2 rounded-lg border-2 border-ink bg-ink text-paper text-sm font-bold inline-flex items-center gap-1.5"
                >
                  <span>Open PPS Experiments</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {practicalSubject.units.map((u, uIdx) => (
                  <Link
                    key={`pps-u-${uIdx}`}
                    href={getStudyUrl(practicalSubject.id, uIdx)}
                    className="p-3 rounded-lg border border-ink/25 bg-paper hover:border-ink hover:bg-paper3 transition-colors"
                  >
                    <div className="text-xs font-mono font-bold text-accentTeal">
                      Unit {uIdx + 1} · {u.h}
                    </div>
                    <div className="font-semibold text-sm text-ink mt-0.5">{u.t}</div>
                    <div className="text-xs text-dim mt-1 truncate">
                      {stripTopicStar(u.topics[0] || '')}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
