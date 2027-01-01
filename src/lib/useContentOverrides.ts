'use client';

import { useEffect, useState, useCallback } from 'react';
import { getTopicContent, getUnitStory } from '@/data/topicContent';
import { WORKED } from '@/data/worked';
import { QuizQuestion, TopicContent, UnitStory } from '@/types/syllabus';

export type OverrideMap = Record<string, Record<string, unknown>>;

let cachedOverrides: OverrideMap | null = null;
let inflightPromise: Promise<OverrideMap> | null = null;

async function fetchOverridesOnce(): Promise<OverrideMap> {
  if (cachedOverrides) return cachedOverrides;
  if (inflightPromise) return inflightPromise;
  inflightPromise = fetch('/api/content-overrides')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      const map =
        data?.ok && data?.overrides && typeof data.overrides === 'object'
          ? (data.overrides as OverrideMap)
          : {};
      cachedOverrides = map;
      return map;
    })
    .catch(() => ({}))
    .finally(() => {
      inflightPromise = null;
    });
  return inflightPromise;
}

export function invalidateContentOverridesCache() {
  cachedOverrides = null;
}

export function useContentOverrides() {
  const [overrides, setOverrides] = useState<OverrideMap>(() => cachedOverrides ?? {});

  useEffect(() => {
    let active = true;
    fetchOverridesOnce().then((map) => {
      if (active) setOverrides(map);
    });
    return () => {
      active = false;
    };
  }, []);

  const resolveTopicContent = useCallback(
    (subjectId: string, unitIndex: number, topicIndex: number): TopicContent | null => {
      const base = getTopicContent(subjectId, unitIndex, topicIndex);
      if (!base) return null;
      const ov = overrides[`topic:${subjectId}:${unitIndex}:${topicIndex}`];
      if (!ov) return base;
      return {
        ...base,
        definition: typeof ov.definition === 'string' ? ov.definition : base.definition,
        explain: Array.isArray(ov.explain)
          ? (ov.explain.filter((x) => typeof x === 'string') as string[])
          : base.explain,
        formula: typeof ov.formula === 'string' ? ov.formula : base.formula,
        steps: Array.isArray(ov.steps)
          ? (ov.steps.filter((x) => typeof x === 'string') as string[])
          : base.steps,
        examAnswer: Array.isArray(ov.examAnswer)
          ? (ov.examAnswer.filter((x) => typeof x === 'string') as string[])
          : base.examAnswer,
        slip: typeof ov.slip === 'string' ? ov.slip : base.slip,
      };
    },
    [overrides]
  );

  const resolveUnitStory = useCallback(
    (subjectId: string, unitIndex: number): UnitStory | null => {
      const base = getUnitStory(subjectId, unitIndex);
      if (!base) return null;
      const ov = overrides[`unit_story:${subjectId}:${unitIndex}`];
      if (!ov) return base;
      return {
        whatItIs: typeof ov.whatItIs === 'string' ? ov.whatItIs : base.whatItIs,
        whyItMatters: typeof ov.whyItMatters === 'string' ? ov.whyItMatters : base.whyItMatters,
        howItWorks: typeof ov.howItWorks === 'string' ? ov.howItWorks : base.howItWorks,
      };
    },
    [overrides]
  );

  const resolveWorkedExample = useCallback(
    (subjectId: string, unitIndex: number): string | undefined => {
      const key = `${subjectId}:${unitIndex}`;
      const base = WORKED[key];
      const ov = overrides[`worked:${key}`];
      if (ov && typeof ov.text === 'string') return ov.text;
      return base;
    },
    [overrides]
  );

  const resolveQuizQuestions = useCallback(
    (subjectId: string, unitIndex: number, baseQuestions: QuizQuestion[]): QuizQuestion[] => {
      return baseQuestions.map((q, qi) => {
        const ov = overrides[`quiz:${subjectId}:${unitIndex}:${qi}`];
        if (!ov) return q;
        const opts =
          Array.isArray(ov.options) &&
          ov.options.length === 4 &&
          ov.options.every((o) => typeof o === 'string')
            ? (ov.options as [string, string, string, string])
            : q.options;
        const ans =
          typeof ov.answer === 'number' && ov.answer >= 0 && ov.answer <= 3
            ? ov.answer
            : q.answer;
        return {
          ...q,
          question: typeof ov.question === 'string' ? ov.question : q.question,
          options: opts,
          answer: ans,
          explanation: typeof ov.explanation === 'string' ? ov.explanation : q.explanation,
        };
      });
    },
    [overrides]
  );

  return {
    overrides,
    resolveTopicContent,
    resolveUnitStory,
    resolveWorkedExample,
    resolveQuizQuestions,
  };
}
