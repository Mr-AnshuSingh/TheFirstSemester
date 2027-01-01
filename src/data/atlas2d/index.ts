// @ts-nocheck
import { SUBJECTS } from '@/data/subjects';
import { CLASSICAL_AI_SUBJECT } from '@/data/aiClassicalArchive';
import { AtlasEntry, ATLAS_STYLES, drawAtlasScene } from './atlasEngine';
import { registerAtlasCatalogA } from './atlasCatalogA';
import { registerAtlasCatalogB } from './atlasCatalogB';

export type { AtlasEntry };
export { ATLAS_STYLES, drawAtlasScene };

const ATLAS: Record<string, AtlasEntry[]> = {};
registerAtlasCatalogA(ATLAS);
registerAtlasCatalogB(ATLAS);

/**
 * Maps each BEU [100105] AI (subjectId='ai') topic (39 total) onto matching entries
 * in ATLAS.iai (37 bespoke figures), giving 2–3 diagrams where multiple subtopic
 * visuals exist and 1 crisp diagram where single concepts apply.
 */
const BEU_AI_TOPIC_TO_ATLAS_INDICES: Record<string, number[]> = {
  // Unit 0 (7 topics)
  '0:0': [0, 1, 8],
  '0:1': [2, 3],
  '0:2': [4],
  '0:3': [5, 6],
  '0:4': [6],
  '0:5': [7],
  '0:6': [7],
  // Unit 1 (8 topics)
  '1:0': [9, 10, 11],
  '1:1': [12, 16],
  '1:2': [10],
  '1:3': [13],
  '1:4': [14],
  '1:5': [14],
  '1:6': [15],
  '1:7': [15],
  // Unit 2 (8 topics)
  '2:0': [17],
  '2:1': [18, 19],
  '2:2': [20],
  '2:3': [21],
  '2:4': [22],
  '2:5': [22],
  '2:6': [23],
  '2:7': [23],
  // Unit 3 (8 topics)
  '3:0': [24],
  '3:1': [25],
  '3:2': [26],
  '3:3': [28, 26],
  '3:4': [29, 26],
  '3:5': [27],
  '3:6': [27],
  '3:7': [28, 29],
  // Unit 4 (8 topics)
  '4:0': [30, 31],
  '4:1': [32],
  '4:2': [33, 34],
  '4:3': [35],
  '4:4': [36],
  '4:5': [36],
  '4:6': [36],
  '4:7': [35],
};

function computeFlatIndex(
  subjectId: string,
  unitIndex: number,
  topicIndex: number,
  isClassicalAiArchive: boolean
): number {
  const subj = isClassicalAiArchive
    ? CLASSICAL_AI_SUBJECT
    : SUBJECTS.find((s) => s.id === subjectId);
  if (!subj) return -1;
  let offset = 0;
  for (let u = 0; u < unitIndex && u < subj.units.length; u++) {
    offset += subj.units[u].topics.length;
  }
  if (!subj.units[unitIndex] || topicIndex >= subj.units[unitIndex].topics.length) {
    return -1;
  }
  return offset + topicIndex;
}

export interface AtlasDiagramRef {
  id: string;
  topicTitle: string;
  topicIndex: number;
  seed: number;
  entry: AtlasEntry;
}

/**
 * Resolves 1–3 bespoke 2D Atlas animated diagrams for a specific topic.
 */
export function getAtlasDiagramsForTopic(
  subjectId: string,
  unitIndex: number,
  topicIndex: number,
  options?: { isClassicalAiArchive?: boolean }
): AtlasDiagramRef[] {
  const isClassic = Boolean(options?.isClassicalAiArchive);
  if (subjectId === 'ai' && !isClassic) {
    const indices = BEU_AI_TOPIC_TO_ATLAS_INDICES[`${unitIndex}:${topicIndex}`] || [];
    const list = ATLAS.iai || [];
    const topicLabel =
      SUBJECTS.find((s) => s.id === 'ai')?.units?.[unitIndex]?.topics?.[topicIndex]?.replace(/^★\s*/, '') ||
      `AI Topic ${unitIndex + 1}.${topicIndex + 1}`;
    return indices
      .map((idx, subIdx) => {
        const entry = list[idx];
        if (!entry) return null;
        return {
          id: `iai:${unitIndex}:${topicIndex}:${subIdx}`,
          topicTitle: topicLabel,
          topicIndex,
          seed: 300 + idx * 7,
          entry,
        };
      })
      .filter(Boolean) as AtlasDiagramRef[];
  }

  const catalogKey = subjectId === 'ai' && isClassic ? 'ai' : subjectId;
  const flatIdx = computeFlatIndex(subjectId, unitIndex, topicIndex, isClassic);
  if (flatIdx < 0) return [];
  const entry = ATLAS[catalogKey]?.[flatIdx];
  if (!entry) return [];

  const subj = isClassic
    ? CLASSICAL_AI_SUBJECT
    : SUBJECTS.find((s) => s.id === subjectId);
  const topicLabel =
    subj?.units?.[unitIndex]?.topics?.[topicIndex]?.replace(/^★\s*/, '') ||
    `${subjectId.toUpperCase()} Topic ${flatIdx + 1}`;

  return [
    {
      id: `${catalogKey}:${unitIndex}:${topicIndex}:0`,
      topicTitle: topicLabel,
      topicIndex,
      seed: 131 + flatIdx * 7,
      entry,
    },
  ];
}

/**
 * Resolves all unique 2D Atlas diagrams for a given unit (for AI Tutor & unit galleries).
 */
export function getAtlasDiagramsForUnit(
  subjectId: string,
  unitIndex: number,
  options?: { isClassicalAiArchive?: boolean }
): AtlasDiagramRef[] {
  const isClassic = Boolean(options?.isClassicalAiArchive);
  const subj = isClassic
    ? CLASSICAL_AI_SUBJECT
    : SUBJECTS.find((s) => s.id === subjectId);
  const unit = subj?.units?.[unitIndex];
  if (!unit) return [];

  const seenCaps = new Set<string>();
  const out: AtlasDiagramRef[] = [];
  unit.topics.forEach((_, tIdx) => {
    const refs = getAtlasDiagramsForTopic(subjectId, unitIndex, tIdx, options);
    for (const r of refs) {
      if (!seenCaps.has(r.entry.cap)) {
        seenCaps.add(r.entry.cap);
        out.push(r);
      }
    }
  });
  return out;
}

export function getAtlasCatalogSummary(): Record<string, number> {
  return Object.fromEntries(Object.entries(ATLAS).map(([k, v]) => [k, v.length]));
}
