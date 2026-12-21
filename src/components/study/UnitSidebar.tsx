'use client';

import React from 'react';
import { Subject } from '@/types/syllabus';

interface UnitSidebarProps {
  subject: Subject;
  activeUnitIndex: number;
  unitDoneCount: (uIdx: number) => number;
  onSelectUnit: (uIdx: number) => void;
  onSelectTopic?: (tIdx: number) => void;
}

export const UnitSidebar: React.FC<UnitSidebarProps> = ({
  subject,
  activeUnitIndex,
  unitDoneCount,
  onSelectUnit,
  onSelectTopic,
}) => {
  const hasLabUnit = (subject.id === 'beee' || subject.id === 'phy') && subject.units.length > 5;
  const isPracticalMode = hasLabUnit && activeUnitIndex === 5;
  const isPpsLab = subject.id === 'pps';

  const visibleUnits = hasLabUnit
    ? subject.units
        .map((u, uIdx) => ({ u, uIdx }))
        .filter(({ uIdx }) => (isPracticalMode ? uIdx === 5 : uIdx < 5))
    : subject.units.map((u, uIdx) => ({ u, uIdx }));

  const subtitleLabel = isPracticalMode
    ? `${subject.code} · Practical Lab Only`
    : isPpsLab
      ? `${subject.code} · ${subject.cr} credit · 17 Lab Exp`
      : hasLabUnit
        ? `${subject.code} · Units 1–5 Theory · ${subject.fac}`
        : `${subject.code} · ${subject.cr} credits · ${subject.fac}`;

  const labTopics = isPracticalMode ? subject.units[5]?.topics || [] : [];

  return (
    <aside id="units" aria-label="Units" className="border-r-2 border-ink overflow-y-auto p-3 bg-paper2">
      <h2 className="font-hand text-[26px] leading-tight mx-1 mb-0.5 hidden lg:block">
        {isPracticalMode ? `${subject.co} Practical Lab` : subject.name}
      </h2>
      <p className="meta text-sm text-dim mx-1 mb-3 hidden lg:block">{subtitleLabel}</p>

      {visibleUnits.map(({ u, uIdx }) => {
        const done = unitDoneCount(uIdx);
        const total = u.topics.length;
        return (
          <button
            key={uIdx}
            type="button"
            onClick={() => onSelectUnit(uIdx)}
            className={`un ${uIdx === activeUnitIndex ? 'on' : ''} min-w-0 w-full`}
          >
            <div className="a min-w-0">
              <i>{uIdx + 1}</i>
              <b className="min-w-0 break-words whitespace-normal">{u.t}</b>
            </div>
            <div className="b">
              <span>{u.h}</span>
              <span>
                {done}/{total}
              </span>
            </div>
            <div className="bar">
              <i style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
            </div>
          </button>
        );
      })}

      {/* Dedicated Experiment Index when viewing BEEE Practical or Physics Practical */}
      {isPracticalMode && labTopics.length > 0 && (
        <div className="mt-3 pt-3 border-t border-dashed border-ink/25 space-y-1.5">
          <div className="flex items-center justify-between px-1">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-dim">
              Experiments ({labTopics.length})
            </span>
            <button
              type="button"
              onClick={() => onSelectUnit(0)}
              className="text-xs font-bold text-accentTeal hover:underline"
            >
              Theory U1–5
            </button>
          </div>
          {labTopics.map((top, tIdx) => {
            const clean = top.replace(/^★\s*/, '');
            return (
              <button
                key={tIdx}
                type="button"
                onClick={() => onSelectTopic?.(tIdx)}
                className="w-full text-left px-2.5 py-1.5 rounded-lg border border-ink/25 bg-paper hover:bg-paper3 text-xs font-sans text-ink flex items-start gap-2 whitespace-normal transition-colors"
              >
                <span className="font-mono font-bold text-accentTeal shrink-0">
                  LE-{tIdx + 1}
                </span>
                <span className="min-w-0 leading-snug">{clean}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Subtle shortcut from BEEE / Physics theory units to Practical Lab */}
      {hasLabUnit && !isPracticalMode && (
        <div className="mt-3 pt-2.5 border-t border-dashed border-ink/25 hidden lg:block">
          <button
            type="button"
            onClick={() => onSelectUnit(5)}
            className="w-full text-left px-3 py-2 rounded-lg border border-accentTeal/50 bg-accentTeal/10 hover:bg-accentTeal/20 text-xs font-bold text-accentTeal flex items-center justify-between transition-colors"
          >
            <span>Open {subject.co} Practical Lab →</span>
            <span className="font-mono">
              {unitDoneCount(5)}/{subject.units[5]?.topics.length || 0}
            </span>
          </button>
        </div>
      )}
    </aside>
  );
};
