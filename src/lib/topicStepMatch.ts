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
]);

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/^★\s*/, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

/**
 * Deterministically maps any unit topic (across all 8 subjects and 291 topics)
 * to the closest matching interactive 3D scene step in SC[sceneKey].
 */
export function matchTopicToStepIndex(
  topicTitle: string,
  topicIdx: number,
  totalTopics: number,
  steps: SceneStep[]
): number {
  if (!steps || steps.length <= 1) return 0;

  const topicTokens = tokenize(topicTitle);
  if (topicTokens.length === 0) {
    return Math.min(steps.length - 1, Math.floor((topicIdx / Math.max(1, totalTopics)) * steps.length));
  }

  let bestIdx = -1;
  let bestScore = 0;

  steps.forEach((step, idx) => {
    const stepText = `${step.t} ${step.d}`.toLowerCase();
    const stepTokens = new Set(tokenize(stepText));
    let score = 0;
    for (const tok of topicTokens) {
      if (stepTokens.has(tok)) {
        score += 3;
      } else if (tok.length >= 4 && stepText.includes(tok)) {
        score += 1.5;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestIdx = idx;
    }
  });

  if (bestIdx !== -1 && bestScore > 0) {
    return bestIdx;
  }

  return Math.min(
    steps.length - 1,
    Math.floor((topicIdx / Math.max(1, totalTopics)) * steps.length)
  );
}
