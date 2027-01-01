import { SubjectId, TopicDepth } from '@/types/syllabus';
import { MATH_DEPTH } from './math';
import { PHY_DEPTH } from './phy';
import { BEEE_DEPTH } from './beee';
import { AI_DEPTH } from './ai';
import { CFET_DEPTH } from './cfet';
import { UHV_DEPTH } from './uhv';
import { PPS_DEPTH } from './pps';
import { EIC_DEPTH } from './eic';
import { DEPTH_WORKED_OVERLAY } from './workedOverlay';

const RAW_DEPTH: Record<string, TopicDepth> = {
  ...MATH_DEPTH,
  ...PHY_DEPTH,
  ...BEEE_DEPTH,
  ...AI_DEPTH,
  ...CFET_DEPTH,
  ...UHV_DEPTH,
  ...PPS_DEPTH,
  ...EIC_DEPTH,
};

export const TOPIC_DEPTH: Record<string, TopicDepth> = Object.fromEntries(
  Object.entries(RAW_DEPTH).map(([k, v]) => {
    const patch = DEPTH_WORKED_OVERLAY[k];
    if (patch && !v.workedExample) {
      return [k, { ...v, ...patch }];
    }
    return [k, v];
  })
);

export function getTopicDepth(
  subjectId: SubjectId,
  unitIndex: number,
  topicIndex: number
): TopicDepth | undefined {
  return TOPIC_DEPTH[`${subjectId}:${unitIndex}:${topicIndex}`];
}
