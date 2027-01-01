import { z } from 'zod';

export const VALID_SUBJECT_IDS = [
  'math',
  'phy',
  'beee',
  'ai',
  'cfet',
  'uhv',
  'pps',
  'eic',
] as const;

export const MAX_IMAGE_PAYLOAD_BYTES = Math.floor(1.5 * 1024 * 1024); // 1.5 MB = 1,572,864 bytes
export const MAX_TUTOR_BODY_BYTES = 6 * 1024 * 1024; // 6 MB raw HTTP JSON transport cap (image field strictly capped at 1.5 MB via Zod)

// Strict image MIME allowlist — rejects SVG/HTML/arbitrary payloads
const ALLOWED_IMAGE_DATA_URL_RE = /^data:image\/(?:jpeg|jpg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/;

export const tutorTurnSchema = z.object({
  role: z.enum(['user', 'model']),
  text: z
    .string()
    .trim()
    .min(1, 'Turn text cannot be empty')
    .max(2000, 'Turn text exceeds limit of 2000 characters'),
});

export const tutorPreferencesSchema = z.object({
  language: z.enum(['auto', 'english', 'hindi', 'hinglish']).optional(),
  depth: z.enum(['auto', 'quick', 'simple', 'detailed', 'advanced', 'exam']).optional(),
  style: z.enum(['auto', 'paragraphs', 'bullets', 'table', 'formulas', 'notes']).optional(),
  visuals: z.enum(['auto', 'with_visuals', 'text_only']).optional(),
});

export const tutorRequestSchema = z.object({
  subjectId: z.enum(VALID_SUBJECT_IDS),
  unitIndex: z
    .number()
    .int('Unit index must be an integer')
    .min(0, 'Unit index cannot be negative')
    .max(15, 'Unit index exceeds maximum syllabus boundary'),
  question: z
    .string()
    .trim()
    .min(1, 'Question cannot be empty')
    .max(1000, 'Question exceeds maximum limit of 1000 characters'),
  // Strictly allow raster image data URIs <= 1.5 MB
  image: z
    .string()
    .max(MAX_IMAGE_PAYLOAD_BYTES, 'Image payload exceeds maximum limit of 1.5MB')
    .refine(
      (val) => ALLOWED_IMAGE_DATA_URL_RE.test(val.trim()),
      'Image must be a valid base64 data URI of type image/jpeg, image/png, or image/webp'
    )
    .optional(),
  // Optional previous conversation history: at most 6 turns, text only, each <= 2000 chars
  history: z
    .array(tutorTurnSchema)
    .max(6, 'History cannot exceed 6 turns')
    .optional(),
  // Optional user learning & formatting preferences
  preferences: tutorPreferencesSchema.optional(),
  // Accepted for backward compatibility but ignored completely
  topicIndex: z.number().int().optional(),
  stepIndex: z.number().int().optional(),
});

export type TutorRequestInput = z.infer<typeof tutorRequestSchema>;
