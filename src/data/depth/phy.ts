import { TopicDepth } from '@/types/syllabus';
import { PHY_UNIT0_DEPTH } from './phyUnit0';
import { PHY_UNIT1_DEPTH } from './phyUnit1';
import { PHY_UNIT2_DEPTH } from './phyUnit2';
import { PHY_UNIT3_DEPTH } from './phyUnit3';
import { PHY_UNIT4_DEPTH } from './phyUnit4';
import { PHY_UNIT5_DEPTH } from './phyUnit5';

export const PHY_DEPTH: Record<string, TopicDepth> = {
  ...PHY_UNIT0_DEPTH,
  ...PHY_UNIT1_DEPTH,
  ...PHY_UNIT2_DEPTH,
  ...PHY_UNIT3_DEPTH,
  ...PHY_UNIT4_DEPTH,
  ...PHY_UNIT5_DEPTH,
};
