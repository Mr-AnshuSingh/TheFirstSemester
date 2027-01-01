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
 * Maps up to `maxPerTopic` (2–3) genuine 3D scene steps from `SC[unit].steps` to each
 * unit topic. Prefers explicit `step.tp` mappings from the v3 packs and supplements with
 * non-duplicate base/keyword matches where genuine overlap exists (never forcing unrelated diagrams).
 */
export function assignMultiStepsToTopics(
  topics: string[],
  steps: SceneStep[],
  maxPerTopic = 3
): number[][] {
  const result: number[][] = topics.map(() => []);
  if (!topics.length || !steps.length) return result;

  const usedSteps = new Set<number>();

  // 1. Attach explicit v3 pack topic assignments (`tp`) first
  for (let sIdx = 0; sIdx < steps.length; sIdx++) {
    const tp = steps[sIdx].tp;
    if (typeof tp === 'number' && tp >= 0 && tp < topics.length) {
      if (result[tp].length < maxPerTopic) {
        result[tp].push(sIdx);
      }
      usedSteps.add(sIdx);
    }
  }

  // 2. Assign remaining base SC steps (steps without `tp`) to their best matching topic (when < maxPerTopic)
  type Candidate = { tIdx: number; sIdx: number; score: number };
  const candidates: Candidate[] = [];
  for (let tIdx = 0; tIdx < topics.length; tIdx++) {
    for (let sIdx = 0; sIdx < steps.length; sIdx++) {
      if (usedSteps.has(sIdx)) continue;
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

  // Pass 2a: Prioritize topics that don't yet have any diagram
  for (const c of candidates) {
    if (usedSteps.has(c.sIdx)) continue;
    if (result[c.tIdx].length === 0) {
      result[c.tIdx].push(c.sIdx);
      usedSteps.add(c.sIdx);
    }
  }

  // Pass 2b: Attach remaining matching base steps to topics under maxPerTopic
  for (const c of candidates) {
    if (usedSteps.has(c.sIdx)) continue;
    if (result[c.tIdx].length < maxPerTopic) {
      result[c.tIdx].push(c.sIdx);
      usedSteps.add(c.sIdx);
    }
  }

  // 3. For any topic still empty, allow one high-confidence keyword match without forcing weak ones
  for (let tIdx = 0; tIdx < topics.length; tIdx++) {
    if (result[tIdx].length > 0) continue;
    let bestS = -1;
    let bestScore = 0;
    for (let sIdx = 0; sIdx < steps.length; sIdx++) {
      const sc = scoreTopicStepPair(topics[tIdx], steps[sIdx]);
      if (sc > bestScore) {
        bestScore = sc;
        bestS = sIdx;
      }
    }
    if (bestS !== -1 && bestScore >= 7) {
      result[tIdx].push(bestS);
    }
  }

  // Guarantee at least one topic hosts the unit's 3D model when no topic matched at all
  if (result.every((arr) => arr.length === 0)) {
    result[0].push(0);
  }

  return result;
}

/**
 * Primary step assignment per topic (used for default docking & deep-links).
 */
export function assignStepsToTopics(
  topics: string[],
  steps: SceneStep[]
): (number | null)[] {
  return assignMultiStepsToTopics(topics, steps, 3).map((arr) =>
    arr.length > 0 ? arr[0] : null
  );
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
