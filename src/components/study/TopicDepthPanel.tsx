'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { DiagramRef, TopicDepth } from '@/types/syllabus';
import { KatexText, SafeMarkdownText } from '@/components/study/KatexRenderer';
import { getSubjectSectionProfile, extractTopicKeywords } from '@/lib/subjectFormats';

/**
 * Injects arrowhead marker definitions and an accessible aria-label into inline SVG strings.
 */
export function prepareThemedSvg(rawSvg: string, fallbackTitle: string): string {
  let svg = rawSvg;
  if (!svg.includes('id="ar"') && !svg.includes("id='ar'")) {
    svg = svg.replace(
      /<svg\b([^>]*)>/i,
      `<svg $1><defs><marker id="ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" style="fill:var(--ink);stroke:none"/></marker></defs>`
    );
  }
  return svg.includes('aria-label')
    ? svg
    : svg.replace('<svg ', `<svg aria-label="${fallbackTitle.replace(/"/g, '&quot;')} diagram" `);
}

export const TopicDepthExplain: React.FC<{
  depth?: TopicDepth;
  subjectId?: string;
  cleanTitle?: string;
}> = ({ depth, subjectId, cleanTitle }) => {
  const keywords = cleanTitle ? extractTopicKeywords(cleanTitle) : [];
  if (!depth && keywords.length === 0) return null;
  const profile = getSubjectSectionProfile(subjectId || 'beee');

  return (
    <div className="space-y-3 pt-2 border-t border-dashed border-ink/20 text-base">
      {/* Keyword Component Breakdown for Multi-Term Syllabus Headings */}
      {keywords.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5" aria-label="Key concept parts">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-dim mr-1">
            Key Parts:
          </span>
          {keywords.map((kw, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-full text-xs font-sans font-semibold bg-paper2 border border-ink/25 text-ink/90"
            >
              {kw}
            </span>
          ))}
        </div>
      )}

      {depth && (
        <>
          {/* Intuition & Everyday Picture (16 px) */}
          <div className="p-3 rounded-lg bg-paper2/70 border border-ink/25 space-y-1">
            <span className="font-mono font-bold uppercase tracking-wider text-xs text-accentTeal block">
              {subjectId ? profile.explainMechanismHeading : 'INTUITION & ANALOGY'}
            </span>
            <SafeMarkdownText
              content={depth.intuition}
              className="text-base [&_p]:text-base [&_li]:text-base leading-relaxed text-ink/90"
            />
          </div>

          {/* Key Relations & Boundary Conditions */}
          {depth.keyResults && depth.keyResults.length > 0 && (
            <div className="p-3 rounded-lg bg-paper2/50 border border-ink/20 space-y-1.5 overflow-x-auto max-w-full">
              <span className="font-mono font-bold uppercase tracking-wider text-xs text-dim block">
                {subjectId ? profile.keyResultsHeading : 'CORE RELATIONS, CONDITIONS & UNITS'}
              </span>
              <div className="space-y-1.5">
                {depth.keyResults.map((kr, idx) => (
                  <div key={idx} className="text-sm sm:text-base text-ink/90 leading-relaxed break-words">
                    <span className="font-medium text-ink">
                      <KatexText htmlOrText={kr.formula} />
                    </span>
                    {(kr.condition || kr.units) && (
                      <span className="text-xs sm:text-sm text-dim ml-2">
                        {'('}
                        {kr.condition ? <KatexText htmlOrText={kr.condition} /> : null}
                        {kr.condition && kr.units ? ' · ' : ''}
                        {kr.units ? <KatexText htmlOrText={kr.units} /> : null}
                        {')'}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Worked Example Inside Explain (Expanded by default for immediate clarity) */}
          {depth.workedExample && (
            <details open className="group rounded-lg border border-ink/30 bg-gold/10 p-3 text-base">
              <summary className="cursor-pointer font-hand text-lg font-bold text-ink flex items-center gap-1.5 select-none list-none">
                <ChevronRight className="w-4 h-4 shrink-0 transition-transform group-open:rotate-90" />
                <span>Worked walkthrough: <KatexText htmlOrText={depth.workedExample.title} /></span>
              </summary>
              <div className="mt-2.5 space-y-2 text-sm sm:text-base text-ink/90">
                <div>
                  <strong className="text-ink">Given:</strong>{' '}
                  {depth.workedExample.given.map((g, idx) => (
                    <span key={idx}>
                      {idx > 0 ? '; ' : ''}
                      <KatexText htmlOrText={g} />
                    </span>
                  ))}
                </div>
                <ol className="space-y-1.5 leading-relaxed list-none pl-0">
                  {depth.workedExample.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="shrink-0 mt-0.5 px-1.5 py-0.5 rounded bg-paper border border-ink/25 font-mono text-[11px] font-bold text-accentTeal">
                        {idx + 1}
                      </span>
                      <span className="min-w-0">
                        <KatexText htmlOrText={step.replace(/^\d+\.\s*/, '')} />
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="p-2 rounded border border-ink/30 bg-paper font-medium">
                  <strong className="text-accentTeal mr-1.5">Result:</strong>
                  <KatexText htmlOrText={depth.workedExample.answer} />
                </div>
              </div>
            </details>
          )}

          {/* Collapsible Check Yourself in Explain */}
          {depth.checkYourself && depth.checkYourself.length > 0 && (
            <details className="group rounded-lg border border-ink/30 bg-paper p-3 text-base">
              <summary className="cursor-pointer font-hand text-lg font-bold text-ink flex items-center gap-1.5 select-none list-none">
                <ChevronRight className="w-4 h-4 shrink-0 transition-transform group-open:rotate-90" />
                <span>Check yourself</span>
              </summary>
              <div className="mt-2.5 space-y-2.5 text-base">
                {depth.checkYourself.map((item, idx) => (
                  <div key={idx} className="p-2.5 rounded border border-ink/20 bg-paper2/50 space-y-1">
                    <p className="font-medium text-ink text-base leading-relaxed">
                      <span className="font-mono font-bold text-accentRed mr-1.5">Q{idx + 1}.</span>
                      <KatexText htmlOrText={item.q} />
                    </p>
                    <p className="text-base text-ink/85 leading-relaxed">
                      <span className="font-mono font-bold text-accentTeal mr-1.5">Ans:</span>
                      <KatexText htmlOrText={item.a} />
                    </p>
                  </div>
                ))}
              </div>
            </details>
          )}

          {/* Optional Beyond-Syllabus Extension (strictly separate from core 291 count) */}
          {depth.beyondSyllabus && (
            <div className="p-3 rounded-lg bg-gold/10 border border-dashed border-ink/40 space-y-1 text-base">
              <span className="inline-block px-2 py-0.5 rounded bg-ink text-paper font-mono text-xs font-bold uppercase tracking-wide">
                Beyond syllabus
              </span>
              <p className="font-hand text-lg font-bold text-ink mt-1"><KatexText htmlOrText={depth.beyondSyllabus.label} /></p>
              <SafeMarkdownText
                content={depth.beyondSyllabus.summary}
                className="text-base [&_p]:text-base [&_li]:text-base leading-relaxed text-ink/90"
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

interface TopicDepthNotesProps {
  depth?: TopicDepth;
  extraDiagrams?: DiagramRef[];
  cleanTitle: string;
  subjectId?: string;
  onZoomDiagram?: (modal: { svg: string; title: string; caption: string }) => void;
  isReviewed?: boolean;
  onToggleReviewed?: () => void;
  forceExpand?: boolean;
}

export const TopicDepthNotes: React.FC<TopicDepthNotesProps> = ({
  depth,
  cleanTitle,
  subjectId,
  isReviewed = false,
  onToggleReviewed,
  forceExpand = false,
}) => {
  void cleanTitle;
  if (!depth) return null;
  const profile = getSubjectSectionProfile(subjectId || 'beee');

  return (
    <div className="space-y-3.5 pt-3 border-t border-dashed border-ink/30 text-base">
      {depth && (
        <>
          {/* Precise Depth Definition (Clean Study Notebook Scope without duplicating Explain) */}
          <div className="p-3 rounded-lg bg-paper2/60 border border-ink/25 space-y-1">
            <span className="font-mono font-bold uppercase tracking-wider text-xs text-accentTeal block">
              {profile.precisionHeading}
            </span>
            <p className="text-base leading-relaxed text-ink/90">
              <KatexText htmlOrText={depth.definition} />
            </p>
          </div>

          {/* Boxed Key Results with Conditions & Units */}
          {depth.keyResults.length > 0 && (
            <div className="space-y-2">
              <span className="font-mono font-bold uppercase tracking-wider text-xs text-dim block">
                {profile.keyResultsHeading}
              </span>
              <div className="space-y-2">
                {depth.keyResults.map((kr, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 bg-gold/10 border-[1.5px] border-ink rounded text-base overflow-x-auto max-w-full space-y-1"
                  >
                    <div className="text-base text-ink font-normal leading-relaxed">
                      <KatexText htmlOrText={kr.formula} />
                    </div>
                    {(kr.condition || kr.units) && (
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-base text-ink/80">
                        {kr.condition && (
                          <span>
                            <strong className="font-semibold">Condition:</strong>{' '}
                            <KatexText htmlOrText={kr.condition} />
                          </span>
                        )}
                        {kr.units && (
                          <span>
                            <strong className="font-semibold">Units:</strong>{' '}
                            <KatexText htmlOrText={kr.units} />
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Standard Problem Patterns */}
          {depth.standardProblemTypes.length > 0 && (
            <div className="space-y-1.5">
              <span className="font-mono font-bold uppercase tracking-wider text-xs text-dim block">
                {profile.patternsHeading}
              </span>
              <ul className="space-y-1.5 list-none pl-1 text-base text-ink/90">
                {depth.standardProblemTypes.map((pt, idx) => (
                  <li key={idx} className="leading-relaxed text-base">
                    <strong className="text-ink"><KatexText htmlOrText={pt.pattern} />:</strong>{' '}
                    <KatexText htmlOrText={pt.method} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Collapsible 1: Derivation */}
          {depth.derivation && depth.derivation.length > 0 && (
            <details open={forceExpand || undefined} className="group rounded-lg border-[1.5px] border-ink/40 bg-paper2/50 p-3 text-base">
              <summary className="cursor-pointer font-hand text-lg font-bold text-ink flex items-center gap-1.5 select-none list-none">
                <ChevronRight className="w-4 h-4 shrink-0 transition-transform group-open:rotate-90" />
                <span>{profile.derivationHeading}</span>
              </summary>
              <ol className="solution-panel mt-2.5 space-y-1.5 text-base text-ink/90 list-none pl-0">
                {depth.derivation.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed text-base">
                    <span className="shrink-0 mt-0.5 px-1.5 py-0.5 rounded bg-paper border border-ink/25 font-mono text-[11px] font-bold text-accentTeal">
                      Step {idx + 1}
                    </span>
                    <span className="min-w-0">
                      <KatexText htmlOrText={step.replace(/^\d+\.\s*/, '')} />
                    </span>
                  </li>
                ))}
              </ol>
            </details>
          )}

          {/* Collapsible 2: Worked Example */}
          {depth.workedExample && (
            <details open={forceExpand || undefined} className="group rounded-lg border-[1.5px] border-ink/40 bg-gold/10 p-3 text-base">
              <summary className="cursor-pointer font-hand text-lg font-bold text-ink flex flex-wrap items-center justify-between gap-2 select-none list-none">
                <span className="inline-flex items-center gap-1.5">
                  <ChevronRight className="w-4 h-4 shrink-0 transition-transform group-open:rotate-90" />
                  <span>Worked example: <KatexText htmlOrText={depth.workedExample.title} /></span>
                </span>
                {onToggleReviewed && (
                  <label
                    onClick={(e) => e.stopPropagation()}
                    className="no-print inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-ink/80 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={isReviewed}
                      onChange={onToggleReviewed}
                      className="w-3.5 h-3.5 accent-accentTeal cursor-pointer"
                    />
                    <span className={isReviewed ? 'text-accentTeal font-bold' : ''}>
                      {isReviewed ? 'Reviewed' : 'Mark Reviewed'}
                    </span>
                  </label>
                )}
              </summary>
              <div className="solution-panel mt-2.5 space-y-2 text-base text-ink/90">
                <div>
                  <strong className="text-ink">Given:</strong>{' '}
                  {depth.workedExample.given.map((g, idx) => (
                    <span key={idx}>
                      {idx > 0 ? '; ' : ''}
                      <KatexText htmlOrText={g} />
                    </span>
                  ))}
                </div>
                <ol className="list-decimal list-inside space-y-1.5 text-base">
                  {depth.workedExample.steps.map((st, idx) => (
                    <li key={idx} className="leading-relaxed text-base">
                      <KatexText htmlOrText={st} />
                    </li>
                  ))}
                </ol>
                <div className="p-2.5 rounded border-[1.5px] border-ink bg-paper text-base font-medium overflow-x-auto max-w-full">
                  <strong className="text-accentTeal mr-1.5">Final Answer:</strong>
                  <KatexText htmlOrText={depth.workedExample.answer} />
                </div>
              </div>
            </details>
          )}

          {/* Confusion Pairs / Watch Out (Non-exam framing inside Notes) */}
          {depth.commonMistakes.length > 0 && (
            <details open={forceExpand || undefined} className="group rounded-lg border-[1.5px] border-accentRed/50 bg-accentRed/5 p-3 text-base">
              <summary className="cursor-pointer font-hand text-lg font-bold text-accentRed flex items-center gap-1.5 select-none list-none">
                <ChevronRight className="w-4 h-4 shrink-0 transition-transform group-open:rotate-90" />
                <span>{profile.trapsHeading}</span>
              </summary>
              <div className="solution-panel mt-2.5 space-y-2 text-base">
                {depth.commonMistakes.map((cm, idx) => (
                  <div key={idx} className="p-2 rounded border border-accentRed/30 bg-paper text-base space-y-1">
                    <p className="text-accentRed text-base leading-relaxed">
                      <strong>Avoid:</strong> <KatexText htmlOrText={cm.slip} />
                    </p>
                    <p className="text-ink/90 text-base leading-relaxed">
                      <strong>Instead:</strong> <KatexText htmlOrText={cm.correction} />
                    </p>
                  </div>
                ))}
              </div>
            </details>
          )}

          {/* Optional Beyond Syllabus Note */}
          {depth.beyondSyllabus && (
            <div className="p-3 rounded-lg bg-gold/10 border border-dashed border-ink/40 space-y-1 text-base">
              <span className="inline-block px-2 py-0.5 rounded bg-ink text-paper font-mono text-xs font-bold uppercase tracking-wide">
                Beyond syllabus
              </span>
              <p className="font-hand text-lg font-bold text-ink mt-1"><KatexText htmlOrText={depth.beyondSyllabus.label} /></p>
              <SafeMarkdownText
                content={depth.beyondSyllabus.summary}
                className="text-base [&_p]:text-base [&_li]:text-base leading-relaxed text-ink/90"
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

/**
 * Exam-tab-only answer skeleton & trap breakdown (kept separate from Notes).
 */
export const TopicDepthExam: React.FC<{ depth?: TopicDepth; topicTitle: string }> = ({
  depth,
  topicTitle,
}) => {
  if (!depth || depth.examAnswerSkeleton.length === 0) return null;

  return (
    <div className="p-3.5 rounded-xl border border-ink/25 bg-paper space-y-2 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-hand text-xl font-bold text-ink">{topicTitle}</h4>
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-accentTeal">
          4–5M / 14M Answer Skeleton
        </span>
      </div>
      <ol className="list-decimal list-inside space-y-1 text-ink/90">
        {depth.examAnswerSkeleton.map((line, idx) => (
          <li key={idx} className="leading-relaxed">
            <KatexText htmlOrText={line} />
          </li>
        ))}
      </ol>
    </div>
  );
};
