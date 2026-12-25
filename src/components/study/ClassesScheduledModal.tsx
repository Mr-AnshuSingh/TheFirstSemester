'use client';

import React from 'react';
import { ScheduleBoard } from './ScheduleBoard';
import { useModalA11y } from './useModalA11y';

interface ClassesScheduledModalProps {
  open: boolean;
  labGroup: 'G1' | 'G2';
  onChangeLabGroup: (g: 'G1' | 'G2') => void;
  onClose: () => void;
}

export const ClassesScheduledModal: React.FC<ClassesScheduledModalProps> = ({
  open,
  labGroup,
  onChangeLabGroup,
  onClose,
}) => {
  const modalRef = useModalA11y(open, onClose);

  if (!open) return null;

  return (
    <div id="modal" ref={modalRef} role="dialog" aria-modal="true" aria-label="Classes Scheduled" className="on">
      <div className="mw max-h-[92vh] flex flex-col" style={{ maxWidth: '1120px', width: '96%' }}>
        <div className="mh pb-3 border-b-2 border-ink">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-accentRed animate-ping shrink-0" />
              <h2 className="font-hand text-2xl sm:text-3xl font-bold text-ink leading-tight">
                Classes Scheduled &amp; University Calendar
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-dim mt-1 font-sans break-words">
              LNJPIT Chapra · Mathematics &amp; Computing (Room No: 14) · Revised Timetable (w.e.f. 29.10.2026, Session July–December 2026) · Official 2026 Holidays
            </p>
          </div>
          <button type="button" className="btn shrink-0" onClick={onClose} aria-label="Close modal">
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <ScheduleBoard isActive={open} labGroup={labGroup} onChangeLabGroup={onChangeLabGroup} />
        </div>
      </div>
    </div>
  );
};
