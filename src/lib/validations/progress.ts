import { z } from 'zod';

/**
 * 1 MB maximum request body payload limit
 */
export const MAX_BODY_SIZE_BYTES = 1024 * 1024;

export const TOPIC_KEY_REGEX = /^(?:math|phy|beee|ai|cfet|uhv|pps|eic):\d{1,2}:\d{1,2}$/;
export const UNIT_KEY_REGEX = /^(?:math|phy|beee|ai|cfet|uhv|pps|eic):\d{1,2}$/;

/**
 * Strict schema for /api/progress synchronization requests
 */
export const progressSyncSchema = z.object({
  done: z
    .record(
      z.string().regex(TOPIC_KEY_REGEX, 'Invalid topicKey format (expected subject:unit:topic)'),
      z.union([z.boolean(), z.number().int().min(0).max(1)])
    )
    .refine((obj) => Object.keys(obj).length <= 500, 'Exceeded maximum topic progress keys per sync (500)')
    .default({}),
  customNotes: z
    .record(
      z.string().regex(UNIT_KEY_REGEX, 'Invalid unitKey format (expected subject:unit)'),
      z.string().max(50000, 'Custom note content exceeds 50,000 character limit')
    )
    .refine((obj) => Object.keys(obj).length <= 100, 'Exceeded maximum unit note keys per sync (100)')
    .default({}),
  lab: z.enum(['G1', 'G2']).default('G1'),
  exam: z.string().trim().max(100).default(''),
  confidence: z
    .record(
      z.string().regex(TOPIC_KEY_REGEX, 'Invalid confidence topicKey format'),
      z.union([z.number().int().min(0).max(3), z.enum(['low', 'med', 'high'])])
    )
    .refine((obj) => Object.keys(obj).length <= 500, 'Exceeded maximum confidence keys (500)')
    .optional()
    .default({}),
  starred: z
    .array(z.string().regex(TOPIC_KEY_REGEX, 'Invalid starred topicKey format'))
    .max(500, 'Exceeded maximum starred topics threshold')
    .optional()
    .default([]),
});

export type ProgressSyncInput = z.infer<typeof progressSyncSchema>;
