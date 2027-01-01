// @ts-nocheck
import { SceneDefinition, SceneBuilderAPI } from '@/types/syllabus';
import { V3PackStep, V3DynCallback } from './v3Helpers';
import { registerBeeeMathPhyPacks } from './packsBeeeMathPhy';
import { registerCfetEicPpsUhvAiPacks } from './packsCfetEicPpsUhvAi';
import { buildV3PackDyn } from './packsDyn';

export const V3_PACK: Record<string, V3PackStep[]> = {};
export const V3_PACKCAM: Record<string, { yaw?: number; pitch?: number; zoom?: number }> = {};

registerBeeeMathPhyPacks(V3_PACK, V3_PACKCAM);
registerCfetEicPpsUhvAiPacks(V3_PACK, V3_PACKCAM);

export const V3_PACKDYN: Record<string, Record<number, V3DynCallback>> = buildV3PackDyn();

/**
 * Remaps iai:0..4 HTML topic indices onto src/data/subjects.ts AI [100105] [7,8,8,8,8] topics.
 */
function remapIaiTopicIndex(unitIndex: number, step: V3PackStep): number {
  const title = step.t.toLowerCase();
  if (unitIndex === 0) {
    if (step.tp === 0) return 0;
    if (step.tp === 1) return 1;
    if (step.tp === 2) return 2;
    if (step.tp === 3) return title.includes('token') ? 4 : 3;
    if (step.tp === 4) return title.includes('drift') ? 6 : 5;
  }
  if (unitIndex === 1) {
    if (step.tp <= 4) return step.tp;
    if (step.tp === 5) return 6;
  }
  if (unitIndex === 2) {
    if (step.tp <= 4) return step.tp;
    if (step.tp === 5) return 7;
  }
  if (unitIndex === 3) {
    if (step.tp === 0) return 0;
    if (step.tp === 1) return 1;
    if (step.tp === 2) return 2;
    if (step.tp === 3) return 5;
    if (step.tp === 4) return 6;
  }
  if (unitIndex === 4) {
    return step.tp;
  }
  return step.tp;
}

for (let u = 0; u < 5; u++) {
  const key = `iai:${u}`;
  if (V3_PACK[key]) {
    V3_PACK[key] = V3_PACK[key].map((s) => ({
      ...s,
      tp: remapIaiTopicIndex(u, s),
    }));
  }
}

/**
 * Applies v3 PACKDYN animations onto base SC steps and appends all v3 PACK steps (with solo/only/tp).
 */
export function applyV3PackToScene(
  key: string,
  baseScene: SceneDefinition | undefined,
  packKey: string = key
): SceneDefinition {
  const extra = V3_PACK[packKey] || [];
  const dynMap = V3_PACKDYN[packKey];

  const baseSteps = baseScene ? baseScene.steps.map((s) => ({ ...s })) : [];
  const baseCount = baseSteps.length;
  const appendedSteps = extra.map((s) => ({
    t: s.t,
    d: s.d,
    only: true,
    solo: true,
    tp: s.tp,
  }));

  const cam =
    (baseScene?.cam && Object.keys(baseScene.cam).length > 0 ? baseScene.cam : undefined) ||
    V3_PACKCAM[packKey] ||
    { yaw: -0.45, pitch: 0.35 };

  return {
    cam,
    ...(baseScene?.params ? { params: baseScene.params } : {}),
    steps: [...baseSteps, ...appendedSteps],
    build(B: SceneBuilderAPI) {
      if (baseScene) {
        baseScene.build(B);
      }
      if (dynMap) {
        for (const [idxStr, fn] of Object.entries(dynMap)) {
          const idx = Number(idxStr);
          const p = baseSteps[idx];
          if (!p || p.solo) continue;
          try {
            B.s(idx);
            B.dyn(fn);
          } catch {
            // Keep static scene resilient
          }
        }
      }
      extra.forEach((s, j) => {
        B.s(baseCount + j);
        try {
          s.draw(B, baseCount + j);
        } catch {
          // Keep remaining steps intact if any sub-step fails
        }
      });
    },
  };
}
