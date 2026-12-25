import { SceneStep } from '@/types/syllabus';

const STOP_WORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'from',
  'into',
  'using',
  'based',
  'basic',
  'basics',
  'introduction',
  'theorem',
  'laws',
  'law',
  'method',
  'system',
  'systems',
  'concept',
  'properties',
  'experiment',
  'experiments',
  'elements',
  'element',
  'circuit',
  'circuits',
  'form',
  'forms',
  'linear',
  'live',
  'parameter',
  'lab',
]);

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/^★\s*/, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

function scoreTopicStepPair(topicTitle: string, step: SceneStep): number {
  const topicTokens = tokenize(topicTitle);
  if (topicTokens.length === 0) return 0;

  const titleText = step.t.toLowerCase();
  const titleTokens = new Set(tokenize(titleText));
  const bodyText = `${step.t} ${step.d}`.toLowerCase();
  const bodyTokens = new Set(tokenize(bodyText));

  let score = 0;
  for (const tok of topicTokens) {
    if (titleTokens.has(tok)) {
      score += 5;
    } else if (bodyTokens.has(tok)) {
      score += 2;
    } else if (tok.length >= 5) {
      // Allow prefix-stem match only at word start for substantive stems (avoids "no" matching "normal")
      const startsTitleWord = Array.from(titleTokens).some(
        (wt) => wt.length >= 4 && (wt.startsWith(tok) || tok.startsWith(wt))
      );
      if (startsTitleWord) score += 3.5;
    }
  }
  return score;
}

/**
 * Strictly maps distinct 3D scene steps (SC[unit].steps) 1-to-1 to their
 * single best-matching unit topic. Topics without a genuine matching 3D diagram
 * receive `null` (displayed honestly as coming soon / 2D sketch only).
 */
export function assignStepsToTopics(
  topics: string[],
  steps: SceneStep[]
): (number | null)[] {
  const result: (number | null)[] = topics.map(() => null);
  if (!topics.length || !steps.length) return result;

  type Candidate = { tIdx: number; sIdx: number; score: number };
  const candidates: Candidate[] = [];

  for (let tIdx = 0; tIdx < topics.length; tIdx++) {
    for (let sIdx = 0; sIdx < steps.length; sIdx++) {
      const score = scoreTopicStepPair(topics[tIdx], steps[sIdx]);
      if (score >= 5) {
        candidates.push({ tIdx, sIdx, score });
      }
    }
  }

  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.sIdx !== b.sIdx) return a.sIdx - b.sIdx;
    return a.tIdx - b.tIdx;
  });

  const usedTopics = new Set<number>();
  const usedSteps = new Set<number>();

  for (const c of candidates) {
    if (!usedTopics.has(c.tIdx) && !usedSteps.has(c.sIdx)) {
      result[c.tIdx] = c.sIdx;
      usedTopics.add(c.tIdx);
      usedSteps.add(c.sIdx);
    }
  }

  // Guarantee at least one topic hosts the unit's 3D model when no topic clears score >= 4
  if (usedTopics.size === 0) {
    let bestT = 0;
    let bestS = 0;
    let bestScore = -1;
    for (let tIdx = 0; tIdx < topics.length; tIdx++) {
      for (let sIdx = 0; sIdx < steps.length; sIdx++) {
        const sc = scoreTopicStepPair(topics[tIdx], steps[sIdx]);
        if (sc > bestScore) {
          bestScore = sc;
          bestT = tIdx;
          bestS = sIdx;
        }
      }
    }
    result[bestT] = bestS;
  }

  return result;
}

/**
 * Compatibility helper returning the matched step index for a single topic, or 0.
 */
export function matchTopicToStepIndex(
  topicTitle: string,
  topicIdx: number,
  totalTopics: number,
  steps: SceneStep[]
): number {
  if (!steps || steps.length <= 1) return 0;
  let bestIdx = -1;
  let bestScore = 0;
  steps.forEach((step, idx) => {
    const score = scoreTopicStepPair(topicTitle, step);
    if (score > bestScore) {
      bestScore = score;
      bestIdx = idx;
    }
  });
  if (bestIdx !== -1 && bestScore > 0) return bestIdx;
  return Math.min(steps.length - 1, Math.floor((topicIdx / Math.max(1, totalTopics)) * steps.length));
}
