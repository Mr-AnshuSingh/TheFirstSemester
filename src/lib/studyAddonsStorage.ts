'use client';

export interface StudyAddonsState {
  reviewedNotes: Record<string, boolean>; // key: "${subjectId}:${unitIndex}:${topicIndex}"
  recallStatus: Record<string, 'got_it' | 'review_again'>; // key: "${subjectId}:${unitIndex}:${topicIndex}:${qIdx}"
}

export const STUDY_ADDONS_KEY = 'semester1_study_addons_v1';

const EMPTY_ADDONS: StudyAddonsState = {
  reviewedNotes: {},
  recallStatus: {},
};

export function loadStudyAddons(): StudyAddonsState {
  if (typeof window === 'undefined') return EMPTY_ADDONS;
  try {
    const raw = window.localStorage.getItem(STUDY_ADDONS_KEY);
    if (!raw) return EMPTY_ADDONS;
    const parsed = JSON.parse(raw);
    return {
      reviewedNotes:
        parsed?.reviewedNotes && typeof parsed.reviewedNotes === 'object'
          ? parsed.reviewedNotes
          : {},
      recallStatus:
        parsed?.recallStatus && typeof parsed.recallStatus === 'object'
          ? parsed.recallStatus
          : {},
    };
  } catch {
    return EMPTY_ADDONS;
  }
}

export function saveStudyAddons(next: StudyAddonsState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STUDY_ADDONS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}
