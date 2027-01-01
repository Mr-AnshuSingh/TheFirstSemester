import { z } from 'zod';

export const ADMIN_SUBJECT_IDS = [
  'math',
  'phy',
  'beee',
  'ai',
  'cfet',
  'eic',
  'uhv',
  'pps',
] as const;

export type AdminSubjectId = (typeof ADMIN_SUBJECT_IDS)[number];

export const ADMIN_ENTITY_TYPES = ['topic', 'unit_story', 'worked', 'quiz'] as const;
export type AdminEntityType = (typeof ADMIN_ENTITY_TYPES)[number];

export const subjectIdSchema = z.enum(ADMIN_SUBJECT_IDS);
export const entityTypeSchema = z.enum(ADMIN_ENTITY_TYPES);

export const entityKeySchema = z
  .string()
  .trim()
  .min(3)
  .max(64)
  .regex(/^[a-z]+:[0-9]+(?::[0-9]+)?$/, 'Invalid entity key format');

export const topicEditableSchema = z.object({
  definition: z.string().trim().min(1).max(3000),
  explain: z.array(z.string().trim().min(1).max(1500)).min(1).max(12),
  formula: z.string().trim().max(1000).optional().default(''),
  steps: z.array(z.string().trim().min(1).max(1000)).max(12).optional().default([]),
  examAnswer: z.array(z.string().trim().min(1).max(1500)).min(1).max(12),
  slip: z.string().trim().max(1500),
});

export const unitStoryEditableSchema = z.object({
  whatItIs: z.string().trim().min(1).max(2000),
  whyItMatters: z.string().trim().min(1).max(2000),
  howItWorks: z.string().trim().min(1).max(2000),
});

export const workedEditableSchema = z.object({
  text: z.string().trim().min(10).max(8000),
});

export const quizEditableSchema = z.object({
  question: z.string().trim().min(5).max(1000),
  options: z.tuple([
    z.string().trim().min(1).max(400),
    z.string().trim().min(1).max(400),
    z.string().trim().min(1).max(400),
    z.string().trim().min(1).max(400),
  ]),
  answer: z.number().int().min(0).max(3),
  explanation: z.string().trim().min(5).max(1500),
});

export function validateEntityPayload(entityType: AdminEntityType, data: unknown) {
  switch (entityType) {
    case 'topic':
      return topicEditableSchema.safeParse(data);
    case 'unit_story':
      return unitStoryEditableSchema.safeParse(data);
    case 'worked':
      return workedEditableSchema.safeParse(data);
    case 'quiz':
      return quizEditableSchema.safeParse(data);
  }
}

export const aiEditRequestSchema = z.object({
  subjectId: subjectIdSchema,
  entityType: entityTypeSchema,
  entityKey: entityKeySchema,
  instruction: z.string().trim().min(3, 'Enter a clear edit instruction').max(800),
  currentContent: z.record(z.string(), z.unknown()),
});

export const createRevisionSchema = z.object({
  subjectId: subjectIdSchema,
  entityType: entityTypeSchema,
  entityKey: entityKeySchema,
  aiPrompt: z.string().trim().max(800).optional(),
  summary: z.string().trim().min(3).max(240),
  afterJson: z.record(z.string(), z.unknown()),
});

export const reviewRevisionSchema = z.object({
  action: z.enum(['approve', 'reject', 'rollback']),
  reviewNote: z.string().trim().max(400).optional(),
});

export const activateInviteSchema = z.object({
  inviteCode: z.string().trim().min(6).max(64),
});

export const primeMemberActionSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('seed_defaults'),
  }),
  z.object({
    action: z.literal('regenerate_invite'),
    adminCode: z.string().trim().min(3).max(32),
  }),
  z.object({
    action: z.literal('update_member'),
    adminCode: z.string().trim().min(3).max(32),
    displayName: z.string().trim().min(2).max(100).optional(),
    email: z.string().trim().email().max(150).nullable().optional(),
    autoPublish: z.boolean().optional(),
    active: z.boolean().optional(),
    unlinkUser: z.boolean().optional(),
  }),
]);
