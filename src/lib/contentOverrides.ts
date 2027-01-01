import { SUBJECTS } from '@/data/subjects';
import { TOPIC_CONTENT, UNIT_STORIES } from '@/data/topicContent';
import { WORKED } from '@/data/worked';
import { getExpandedQuestionsForUnit } from '@/data/expandedQuizBank';
import { prisma } from '@/lib/prisma';
import { TopicContent, UnitStory, QuizQuestion } from '@/types/syllabus';
import { AdminEntityType, AdminSubjectId, ADMIN_SUBJECT_IDS } from '@/lib/validations/admin';

export interface SerializedOverride {
  entityType: AdminEntityType;
  entityKey: string;
  subjectId: string;
  payload: Record<string, unknown>;
  revisionId: string | null;
  updatedAt: string;
}

export type OverrideDictionary = Record<string, Record<string, unknown>>;

export function isValidSubjectId(value: string): value is AdminSubjectId {
  return (ADMIN_SUBJECT_IDS as readonly string[]).includes(value);
}

/**
 * Validates that entityKey belongs to subjectId and exists in static src/data.
 * Returns the immutable baseline JSON object or null if not found.
 */
export function getBaselineEntity(
  subjectId: string,
  entityType: AdminEntityType,
  entityKey: string
): { label: string; data: Record<string, unknown> } | null {
  if (!entityKey.startsWith(`${subjectId}:`)) {
    return null;
  }

  const subject = SUBJECTS.find((s) => s.id === subjectId);
  if (!subject) return null;

  const parts = entityKey.split(':');

  if (entityType === 'topic') {
    if (parts.length !== 3) return null;
    const ui = Number.parseInt(parts[1], 10);
    const ti = Number.parseInt(parts[2], 10);
    const unit = subject.units[ui];
    if (!unit || !unit.topics[ti]) return null;
    const tc: TopicContent | undefined = TOPIC_CONTENT[entityKey];
    if (!tc) return null;
    return {
      label: `${subject.co} · U${ui + 1} · ${unit.topics[ti].replace(/^★\s*/, '')}`,
      data: {
        definition: tc.definition,
        explain: tc.explain,
        formula: tc.formula ?? '',
        steps: tc.steps ?? [],
        examAnswer: tc.examAnswer,
        slip: tc.slip,
      },
    };
  }

  if (entityType === 'unit_story') {
    if (parts.length !== 2) return null;
    const ui = Number.parseInt(parts[1], 10);
    const unit = subject.units[ui];
    if (!unit) return null;
    const story: UnitStory | undefined = UNIT_STORIES[entityKey];
    if (!story) return null;
    return {
      label: `${subject.co} · Unit ${ui + 1} Overview (${unit.t})`,
      data: {
        whatItIs: story.whatItIs,
        whyItMatters: story.whyItMatters,
        howItWorks: story.howItWorks,
      },
    };
  }

  if (entityType === 'worked') {
    if (parts.length !== 2) return null;
    const ui = Number.parseInt(parts[1], 10);
    const unit = subject.units[ui];
    if (!unit) return null;
    const text = WORKED[entityKey];
    if (!text) return null;
    return {
      label: `${subject.co} · Unit ${ui + 1} Worked Example`,
      data: { text },
    };
  }

  if (entityType === 'quiz') {
    if (parts.length !== 3) return null;
    const ui = Number.parseInt(parts[1], 10);
    const qi = Number.parseInt(parts[2], 10);
    const unitQuizzes = getExpandedQuestionsForUnit(subjectId, ui);
    const q: QuizQuestion | undefined = unitQuizzes[qi];
    if (!q) return null;
    return {
      label: `${subject.co} · Unit ${ui + 1} · Quiz Q${qi + 1}`,
      data: {
        question: q.question,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation,
      },
    };
  }

  return null;
}

/**
 * Fetches published ContentOverride records from PostgreSQL.
 * Safe fallback to empty dictionary if DB is unavailable or unconfigured.
 */
export async function getPublishedOverridesMap(subjectId?: string): Promise<OverrideDictionary> {
  try {
    const rows = await prisma.contentOverride.findMany({
      where: subjectId ? { subjectId } : undefined,
      select: {
        entityType: true,
        entityKey: true,
        payload: true,
      },
    });
    const dict: OverrideDictionary = {};
    for (const row of rows) {
      if (row.payload && typeof row.payload === 'object' && !Array.isArray(row.payload)) {
        dict[`${row.entityType}:${row.entityKey}`] = row.payload as Record<string, unknown>;
      }
    }
    return dict;
  } catch {
    return {};
  }
}

export function mergeTopicContent(
  base: TopicContent,
  override?: Record<string, unknown> | null
): TopicContent {
  if (!override) return base;
  return {
    ...base,
    definition: typeof override.definition === 'string' ? override.definition : base.definition,
    explain: Array.isArray(override.explain)
      ? (override.explain.filter((x) => typeof x === 'string') as string[])
      : base.explain,
    formula: typeof override.formula === 'string' ? override.formula : base.formula,
    steps: Array.isArray(override.steps)
      ? (override.steps.filter((x) => typeof x === 'string') as string[])
      : base.steps,
    examAnswer: Array.isArray(override.examAnswer)
      ? (override.examAnswer.filter((x) => typeof x === 'string') as string[])
      : base.examAnswer,
    slip: typeof override.slip === 'string' ? override.slip : base.slip,
  };
}

export function mergeUnitStory(
  base: UnitStory,
  override?: Record<string, unknown> | null
): UnitStory {
  if (!override) return base;
  return {
    whatItIs: typeof override.whatItIs === 'string' ? override.whatItIs : base.whatItIs,
    whyItMatters: typeof override.whyItMatters === 'string' ? override.whyItMatters : base.whyItMatters,
    howItWorks: typeof override.howItWorks === 'string' ? override.howItWorks : base.howItWorks,
  };
}

export function mergeWorkedExample(
  base: string,
  override?: Record<string, unknown> | null
): string {
  if (!override || typeof override.text !== 'string') return base;
  return override.text;
}

export function mergeQuizQuestion(
  base: QuizQuestion,
  override?: Record<string, unknown> | null
): QuizQuestion {
  if (!override) return base;
  const opts =
    Array.isArray(override.options) &&
    override.options.length === 4 &&
    override.options.every((o) => typeof o === 'string')
      ? (override.options as [string, string, string, string])
      : base.options;
  const ans =
    typeof override.answer === 'number' && override.answer >= 0 && override.answer <= 3
      ? override.answer
      : base.answer;
  return {
    ...base,
    question: typeof override.question === 'string' ? override.question : base.question,
    options: opts,
    answer: ans,
    explanation: typeof override.explanation === 'string' ? override.explanation : base.explanation,
  };
}
