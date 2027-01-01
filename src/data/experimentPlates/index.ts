import { PHY_OPTICS_PLATES } from './physicsOpticsPlates';
import { PHY_QUANTUM_SEMI_PLATES } from './physicsQuantumSemiPlates';
import { BEEE_CIRCUIT_PLATES } from './beeeCircuitPlates';
import { BEEE_DIGITAL_SAFETY_PLATES } from './beeeDigitalSafetyPlates';
import { PPS_CORE_PLATES } from './ppsCorePlates';
import { PPS_OOP_PLATES } from './ppsOopPlates';
import { ExperimentPlateSpec } from './types';

export const EXPERIMENT_PLATES: Record<string, ExperimentPlateSpec> = {
  ...PHY_OPTICS_PLATES,
  ...PHY_QUANTUM_SEMI_PLATES,
  ...BEEE_CIRCUIT_PLATES,
  ...BEEE_DIGITAL_SAFETY_PLATES,
  ...PPS_CORE_PLATES,
  ...PPS_OOP_PLATES,
};

export function getExperimentPlate(
  subjectId: string,
  unitIndex: number,
  topicIndex: number
): ExperimentPlateSpec | undefined {
  return EXPERIMENT_PLATES[`${subjectId}:${unitIndex}:${topicIndex}`];
}
