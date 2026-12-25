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

  const activeUnit = subject.units[activeUnitIndex] || subject.units[0];
  const activeTopics = activeUnit?.topics || [];
  const labTopics = isPracticalMode ? subject.units[5]?.topics || [] : [];
  const labTotal = hasLabUnit ? subject.units[5]?.topics.length || 0 : 0;
  const labDone = hasLabUnit ? unitDoneCount(5) : 0;
  const topicList = isPracticalMode ? labTopics : activeTopics;

  return (
    <nav
      id="units"
      aria-label="Units"
      className="w-full border-b-2 border-ink bg-paper2/85 flex flex-col"
    >
      {/* Row 1: Subject Meta + Theory/Practical Switch + Horizontal Unit Strip */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none px-3 py-1.5">
        <div className="shrink-0 flex items-center gap-1.5 pr-1 border-r border-ink/20">
          <span className="font-hand text-lg font-bold text-ink leading-none whitespace-nowrap">
            {isPracticalMode ? `${subject.co} Lab` : subject.co}
          </span>
          <span className="font-mono text-[11px] font-semibold text-dim whitespace-nowrap">
            {isPpsLab ? `${subject.code} · 17 Lab Exp` : subject.code}
          </span>
        </div>

        {hasLabUnit && (
          <div
            role="group"
            aria-label="Unit track sections"
            className="flex items-center gap-1 shrink-0 pr-1.5 border-r border-ink/20"
            data-no-snow
          >
            <button
              type="button"
              onClick={() => onSelectUnit(0)}
              aria-pressed={!isPracticalMode}
              className={`px-2 py-1 rounded-md border text-xs font-bold whitespace-nowrap transition-colors ${
                !isPracticalMode
                  ? 'border-ink bg-ink text-paper'
                  : 'border-ink/35 bg-paper hover:bg-paper3 text-ink'
              }`}
            >
              Theory (U1–5)
            </button>
            <button
              type="button"
              onClick={() => onSelectUnit(5)}
              aria-pressed={isPracticalMode}
              className={`px-2 py-1 rounded-md border text-xs font-bold whitespace-nowrap transition-colors ${
                isPracticalMode
                  ? 'border-accentTeal bg-accentTeal text-paper'
                  : 'border-accentTeal/45 bg-accentTeal/10 hover:bg-accentTeal/20 text-accentTeal'
              }`}
            >
              Practical ({labDone}/{labTotal})
            </button>
          </div>
        )}

        <div className="flex items-center gap-1.5 min-w-0">
          {visibleUnits.map(({ u, uIdx }) => {
            const done = unitDoneCount(uIdx);
            const total = u.topics.length;
            const isOn = uIdx === activeUnitIndex;
            return (
              <button
                key={uIdx}
                type="button"
                onClick={() => onSelectUnit(uIdx)}
                className={`un ${isOn ? 'on' : ''} shrink-0`}
              >
                <div className="a">
                  <i>{uIdx + 1}</i>
                  <b>{u.t}</b>
                </div>
                <div className="b">
                  <span>{u.h}</span>
                  <span>
                    {done}/{total}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 2: Quick Topic / Lab Experiment Jump Strip */}
      {topicList.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none px-3 py-1 border-t border-dashed border-ink/20 bg-paper/60">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-dim shrink-0">
            {isPracticalMode || isPpsLab
              ? `Experiments (${topicList.length}):`
              : `Topics (${topicList.length}):`}
          </span>
          {isPracticalMode && (
            <button
              type="button"
              onClick={() => onSelectUnit(0)}
              className="shrink-0 px-2 py-0.5 rounded border border-accentTeal/50 bg-accentTeal/10 hover:bg-accentTeal/20 text-xs font-bold text-accentTeal"
            >
              Theory U1–5
            </button>
          )}
          {topicList.map((top, tIdx) => {
            const clean = top.replace(/^★\s*/, '');
            const prefix = isPracticalMode || isPpsLab ? `LE-${tIdx + 1}` : `T-${tIdx + 1}`;
            return (
              <button
                key={tIdx}
                type="button"
                onClick={() => onSelectTopic?.(tIdx)}
                title={clean}
                className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded border border-ink/25 bg-paper hover:bg-paper3 text-xs font-sans text-ink transition-colors max-w-[200px]"
              >
                <span
                  className={`font-mono font-bold shrink-0 ${
                    isPracticalMode || isPpsLab ? 'text-accentTeal' : 'text-accentRed'
                  }`}
                >
                  {prefix}
                </span>
                <span className="truncate">{clean}</span>
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
};
