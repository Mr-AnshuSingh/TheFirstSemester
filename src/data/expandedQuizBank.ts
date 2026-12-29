import { QuizQuestion, SubjectId } from '@/types/syllabus';
import { QUIZ_BANK } from '@/data/quizBank';
import { SUBJECTS } from '@/data/subjects';
import { getTopicContent } from '@/data/topicContent';
import { getTopicDepth } from '@/data/depth';
import { CLASSICAL_AI_QUIZ } from '@/data/aiClassicalArchive';

/**
 * Expands every unit's concept check to 10-12 authentic questions using core QUIZ_BANK
 * paired with TopicDepth check-yourself cards & cross-topic definitions within the same unit.
 * Never alters core QUIZ_BANK length (86) checked by scripts/check-data.ts.
 */
export function getExpandedQuestionsForUnit(
  subjectId: string,
  unitIndex: number,
  options?: { isClassicalAiArchive?: boolean }
): QuizQuestion[] {
  if (subjectId === 'ai' && options?.isClassicalAiArchive) {
    const archCore = CLASSICAL_AI_QUIZ.filter((q) => q.unitIndex === unitIndex);
    if (archCore.length >= 2) return archCore;
    return CLASSICAL_AI_QUIZ;
  }

  const core = QUIZ_BANK.filter((q) => q.subjectId === subjectId && q.unitIndex === unitIndex);
  const subject = SUBJECTS.find((s) => s.id === subjectId);
  const unit = subject?.units[unitIndex];
  if (!subject || !unit) return core;

  const extra: QuizQuestion[] = [];
  const seenQuestions = new Set(core.map((q) => q.question.toLowerCase()));

  // Build candidate true/distractor definitions from unit topics & TopicDepth
  const topicEntries = unit.topics
    .map((rawTitle, tIdx) => {
      const cleanTitle = rawTitle.replace(/^★\s*/, '').trim();
      const tc = getTopicContent(subject.id, unitIndex, tIdx);
      const td = getTopicDepth(subject.id, unitIndex, tIdx);
      return { tIdx, cleanTitle, tc, td };
    })
    .filter((e) => Boolean(e.tc?.definition));

  // 1. Derive crisp definition-matching MCQs from unit topics
  for (let i = 0; i < topicEntries.length && core.length + extra.length < 12; i++) {
    const item = topicEntries[i];
    if (!item.tc) continue;
    const defText = item.tc.definition.trim();
    const shortDef = defText.length > 155 ? `${defText.slice(0, 152)}...` : defText;

    // Pick 3 distinct distractor definitions from sibling topics in same unit or fallback subject facts
    const siblingDefs = topicEntries
      .filter((other) => other.tIdx !== item.tIdx && other.tc)
      .map((other) => {
        const d = other.tc!.definition.trim();
        return d.length > 155 ? `${d.slice(0, 152)}...` : d;
      });

    const fallbackDistractors = [
      'A non-standard empirical rule that ignores unit conservation and boundary limits.',
      'An unconditional constant invariant across all temperature, frequency, and scale regimes.',
      'A deprecated manual procedure disallowed across all first-semester engineering labs.',
    ];

    const distPool = [...new Set([...siblingDefs, ...fallbackDistractors])].filter(
      (d) => d !== shortDef
    );
    if (distPool.length < 3) continue;

    const qText = `Which statement accurately describes "${item.cleanTitle}"?`;
    if (seenQuestions.has(qText.toLowerCase())) continue;
    seenQuestions.add(qText.toLowerCase());

    extra.push({
      id: `exp-${subject.id}-${unitIndex}-def-${item.tIdx}`,
      subjectId: subject.id as SubjectId,
      unitIndex,
      unitTitle: unit.t,
      question: qText,
      options: [shortDef, distPool[0], distPool[1], distPool[2]],
      answer: 0,
      explanation: `${item.tc.definition} ${item.tc.slip ? `Watch out: ${item.tc.slip}` : ''}`.trim(),
    });
  }

  // 2. Add Check-Yourself Q&A conversions where target count < 10
  for (let i = 0; i < topicEntries.length && core.length + extra.length < 10; i++) {
    const item = topicEntries[i];
    const checks = item.td?.checkYourself;
    if (!checks || checks.length === 0) continue;
    const c = checks[0];
    if (!c.q || !c.a || seenQuestions.has(c.q.toLowerCase())) continue;

    const siblingAns = topicEntries
      .flatMap((other) =>
        other.tIdx !== item.tIdx && other.td?.checkYourself?.[0]?.a
          ? [other.td.checkYourself[0].a]
          : []
      )
      .filter((a) => a !== c.a);

    const genericAlts = [
      'It depends purely on arbitrary sign convention and ignores physical boundary values.',
      'No conservation or governing check applies outside ideal laboratory assumptions.',
      'It doubles linearly regardless of limiting conditions or saturation.',
    ];
    const dPool = [...new Set([...siblingAns, ...genericAlts])].filter((d) => d !== c.a);
    if (dPool.length < 3) continue;

    seenQuestions.add(c.q.toLowerCase());
    extra.push({
      id: `exp-${subject.id}-${unitIndex}-cy-${item.tIdx}`,
      subjectId: subject.id as SubjectId,
      unitIndex,
      unitTitle: unit.t,
      question: c.q,
      options: [c.a, dPool[0], dPool[1], dPool[2]],
      answer: 0,
      explanation: c.a,
    });
  }

  return [...core, ...extra].slice(0, 12);
}
