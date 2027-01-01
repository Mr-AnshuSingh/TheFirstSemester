'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Subject } from '@/types/syllabus';
import { PPS_EXPERIMENTS } from '@/data/ppsExperiments';
import { useModalA11y } from './useModalA11y';

interface SearchItem {
  id: string;
  type: 'action' | 'subject' | 'unit' | 'topic' | 'pps';
  title: string;
  subtitle: string;
  badge: string;
  onSelect: () => void;
}

interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  subjects: Subject[];
  onSelectSubjectUnit: (si: number, ui: number) => void;
  onOpenMockTest: () => void;
  onOpenFlashcards: () => void;
  onOpenPlan: () => void;
  onOpenNotes: () => void;
  onOpenFormulaSheet: () => void;
  onOpenBackup?: () => void;
  onOpenClasses?: () => void;
  onOpenTutor?: () => void;
}

const CMD_RECENT_STORAGE_KEY = 'thefirstsemester.cmd_recent_ids.v1';

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  open,
  onClose,
  subjects,
  onSelectSubjectUnit,
  onOpenMockTest,
  onOpenFlashcards,
  onOpenPlan,
  onOpenNotes,
  onOpenFormulaSheet,
  onOpenBackup,
  onOpenClasses,
  onOpenTutor,
}) => {
  const modalRef = useModalA11y(open, onClose);
  const [query, setQuery] = useState<string>('');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  // Load recent searched + recently studied IDs and focus input on open
  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      try {
        const collected: string[] = [];
        const rawRecent = window.localStorage.getItem(CMD_RECENT_STORAGE_KEY);
        if (rawRecent) {
          const parsed = JSON.parse(rawRecent);
          if (Array.isArray(parsed)) {
            for (const id of parsed) {
              if (typeof id === 'string' && !collected.includes(id)) collected.push(id);
            }
          }
        }
        const rawStudy = window.localStorage.getItem('thefirstsemester.study_state.v1');
        if (rawStudy) {
          const st = JSON.parse(rawStudy) as { done?: Record<string, boolean> };
          if (st?.done && typeof st.done === 'object') {
            const doneKeys = Object.keys(st.done).filter((k) => st.done?.[k]);
            for (let i = doneKeys.length - 1; i >= 0 && collected.length < 8; i--) {
              const parts = doneKeys[i].split(':');
              if (parts.length === 3) {
                const topId = `top-${parts[0]}-${parts[1]}-${parts[2]}`;
                if (!collected.includes(topId)) collected.push(topId);
              }
            }
          }
        }
        setRecentIds(collected.slice(0, 6));
      } catch {
        setRecentIds([]);
      }
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const recordRecentSelection = (item: SearchItem) => {
    if (item.type === 'action') return;
    try {
      const next = [item.id, ...recentIds.filter((id) => id !== item.id)].slice(0, 6);
      setRecentIds(next);
      window.localStorage.setItem(CMD_RECENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  // Construct full searchable index
  const allItems: SearchItem[] = useMemo(() => {
    const list: SearchItem[] = [];

    // Quick Actions
    list.push({
      id: 'act-midsem',
      type: 'action',
      title: '⚡ M&C Mid-Sem Hub (Nov 25–27, 2026 Examination)',
      subtitle: 'Official LNJPIT Chapra revised routine, Units 1–3 Master Notes, CBT MCQs, & 2026 BEU Solved Papers',
      badge: 'Mid-Sem',
      onSelect: () => {
        onClose();
        window.location.href = '/midsem';
      },
    });

    if (onOpenClasses) {
      list.push({
        id: 'act-classes',
        type: 'action',
        title: 'Open Classes Scheduled & University Holiday Calendar',
        subtitle: 'Room 14 weekly class schedule, live running class, and 2027 holidays',
        badge: 'Schedule',
        onSelect: () => {
          onClose();
          onOpenClasses();
        },
      });
    }
    if (onOpenTutor) {
      list.push({
        id: 'act-tutor',
        type: 'action',
        title: 'Open AI Doubt Solver & Tutor (Camera & Voice)',
        subtitle: 'Snap a problem photo, solve numericals & derivations step-by-step',
        badge: 'AI Tutor',
        onSelect: () => {
          onClose();
          onOpenTutor();
        },
      });
    }
    list.push({
      id: 'act-mock',
      type: 'action',
      title: 'Take 20-Question Mock Test',
      subtitle: 'Timed full-semester practice examination',
      badge: 'Action',
      onSelect: () => {
        onClose();
        onOpenMockTest();
      },
    });
    list.push({
      id: 'act-flashcards',
      type: 'action',
      title: 'Review Spaced Repetition Flashcards',
      subtitle: 'SuperMemo SM-2 interval memory drilling',
      badge: 'Action',
      onSelect: () => {
        onClose();
        onOpenFlashcards();
      },
    });
    list.push({
      id: 'act-formulas',
      type: 'action',
      title: 'View Formula Sheet & Reference Cards',
      subtitle: 'Aggregated mathematical and engineering formulas',
      badge: 'Action',
      onSelect: () => {
        onClose();
        onOpenFormulaSheet();
      },
    });
    list.push({
      id: 'act-plan',
      type: 'action',
      title: 'Open Exam Plan & Daily Planner',
      subtitle: 'Syllabus coverage tracker and timetable planner',
      badge: 'Action',
      onSelect: () => {
        onClose();
        onOpenPlan();
      },
    });
    list.push({
      id: 'act-notes',
      type: 'action',
      title: 'Open Comprehensive Revision Notes',
      subtitle: 'Combined print-ready notes across all subjects',
      badge: 'Action',
      onSelect: () => {
        onClose();
        onOpenNotes();
      },
    });
    if (onOpenBackup) {
      list.push({
        id: 'act-backup',
        type: 'action',
        title: 'Backup & Restore Study Progress (JSON)',
        subtitle: 'Export/import progress, diagnostics & offline persistence',
        badge: 'Action',
        onSelect: () => {
          onClose();
          onOpenBackup();
        },
      });
    }

    // Subjects & Units
    subjects.forEach((s, sIdx) => {
      list.push({
        id: `sub-${s.id}`,
        type: 'subject',
        title: `${s.co} · ${s.name}`,
        subtitle: `Code: ${s.code} · ${s.cr} Credits · ${s.units.length} Units`,
        badge: 'Subject',
        onSelect: () => {
          onClose();
          onSelectSubjectUnit(sIdx, 0);
        },
      });

      s.units.forEach((u, uIdx) => {
        const isLabUnit = (s.id === 'beee' || s.id === 'phy') && uIdx === 5;
        const unitShort = isLabUnit ? 'Lab' : s.id === 'pps' ? `Set ${uIdx + 1}` : `U${uIdx + 1}`;
        const unitLong = isLabUnit
          ? 'Practical Lab'
          : s.id === 'pps'
          ? `Lab Set ${uIdx + 1}`
          : `Unit ${uIdx + 1}`;
        list.push({
          id: `unit-${s.id}-${uIdx}`,
          type: 'unit',
          title: `${s.co} ${unitShort}: ${u.t}`,
          subtitle: `${u.h} · ${u.topics.length} syllabus topics`,
          badge: isLabUnit || s.id === 'pps' ? 'Lab' : 'Unit',
          onSelect: () => {
            onClose();
            onSelectSubjectUnit(sIdx, uIdx);
          },
        });

        // Topics
        u.topics.forEach((top, tIdx) => {
          const star = top.startsWith('★');
          const cleanTop = star ? top.slice(1).trim() : top;
          list.push({
            id: `top-${s.id}-${uIdx}-${tIdx}`,
            type: 'topic',
            title: cleanTop,
            subtitle: `${s.co} · ${unitLong}: ${u.t} ${star ? '(High Yield ★)' : ''}`,
            badge: star ? 'Topic ★' : 'Topic',
            onSelect: () => {
              onClose();
              onSelectSubjectUnit(sIdx, uIdx);
            },
          });
        });
      });
    });

    // PPS Experiments
    PPS_EXPERIMENTS.forEach((exp) => {
      list.push({
        id: `pps-${exp.id}`,
        type: 'pps',
        title: `PPS ${exp.codeNum}: ${exp.title}`,
        subtitle: `${exp.language} Code & Live Execution · Lab Set ${exp.unitIndex + 1}`,
        badge: 'PPS Lab',
        onSelect: () => {
          const ppsIdx = subjects.findIndex((s) => s.id === 'pps');
          if (ppsIdx >= 0) {
            onClose();
            onSelectSubjectUnit(ppsIdx, exp.unitIndex);
          }
        },
      });
    });

    return list;
  }, [
    subjects,
    onClose,
    onSelectSubjectUnit,
    onOpenMockTest,
    onOpenFlashcards,
    onOpenFormulaSheet,
    onOpenPlan,
    onOpenNotes,
    onOpenBackup,
    onOpenClasses,
    onOpenTutor,
  ]);

  // Filter items matching query (showing Recently Studied / Searched first when query is empty)
  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      const byId = new Map(allItems.map((it) => [it.id, it]));
      const recentItems: SearchItem[] = recentIds
        .map((id) => byId.get(id))
        .filter((it): it is SearchItem => Boolean(it))
        .map((it) => ({
          ...it,
          badge: 'Recent',
        }));
      const recentSet = new Set(recentItems.map((it) => it.id));
      const baseItems = allItems.filter((it) => !recentSet.has(it.id)).slice(0, 15);
      return [...recentItems, ...baseItems];
    }
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.badge.toLowerCase().includes(q)
      )
      .slice(0, 30);
  }, [allItems, query, recentIds]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((idx) => (idx < filteredItems.length - 1 ? idx + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((idx) => (idx > 0 ? idx - 1 : filteredItems.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        recordRecentSelection(filteredItems[selectedIndex]);
        filteredItems[selectedIndex].onSelect();
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  if (!open) return null;

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center pt-16 md:pt-24 p-3"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-paper border-2 border-ink rounded-lg shadow-2xl overflow-hidden font-sans text-ink flex flex-col max-h-[75vh]"
      >
        {/* Search input bar */}
        <div className="p-3 border-b-2 border-ink flex items-center gap-2 bg-gold/10">
          <svg className="w-5 h-5 text-dim shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search subjects, units, 291 topics, code, actions... (↑↓ to navigate, Enter to select)"
            className="w-full bg-transparent outline-hidden text-sm md:text-base font-sans font-medium placeholder:text-dim/60 text-ink"
          />
          <kbd className="hidden sm:inline-block font-mono text-xs font-semibold uppercase px-1.5 py-0.5 rounded border border-ink/40 bg-paper text-dim">
            ESC
          </kbd>
        </div>

        {/* Results list */}
        <div ref={listRef} className="flex-1 overflow-y-auto p-2 divide-y divide-dashed divide-ink/10">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    recordRecentSelection(item);
                    item.onSelect();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`p-2.5 rounded cursor-pointer transition-colors flex items-center justify-between gap-3 ${
                    isSelected ? 'bg-ink text-paper' : 'hover:bg-gold/15 text-ink'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-sans text-sm md:text-base font-semibold truncate">
                      {item.title}
                    </div>
                    <div className={`text-xs md:text-sm truncate ${isSelected ? 'text-paper/80' : 'text-dim'}`}>
                      {item.subtitle}
                    </div>
                  </div>
                  <span
                    className={`text-xs font-mono uppercase px-2 py-0.5 rounded border shrink-0 ${
                      isSelected
                        ? 'border-paper text-paper bg-paper/20'
                        : item.badge.includes('★')
                        ? 'border-accentRed text-accentRed bg-accentRed/10 font-bold'
                        : 'border-ink/30 text-dim bg-paper'
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
              );
            })
          ) : (
            <div className="text-center py-8 font-sans text-sm text-dim">
              No matching topics, units or experiments found for &quot;{query}&quot;
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-2.5 border-t border-ink/20 bg-gold/5 flex items-center justify-between text-xs text-dim font-mono">
          <span>Tip: Press Ctrl+K anywhere to reopen</span>
          <span>{filteredItems.length} results</span>
        </div>
      </div>
    </div>
  );
};
