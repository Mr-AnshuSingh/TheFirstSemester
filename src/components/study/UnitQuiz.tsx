'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Shuffle, RotateCcw } from 'lucide-react';
import { Subject, QuizQuestion } from '@/types/syllabus';
import { getQuestionsForUnit } from '@/data/quizBank';
import { KatexText } from './KatexRenderer';

interface UnitQuizProps {
  subject: Subject;
  unitIndex: number;
  questionsOverride?: QuizQuestion[];
  onLaunchMockTest: () => void;
  onRecordResult?: (questionId: string, isCorrect: boolean) => void;
}

function fisherYates<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randomizeOptions(q: QuizQuestion): QuizQuestion {
  const tagged = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.answer,
  }));
  const shuffled = fisherYates(tagged);
  const newAnswerIdx = shuffled.findIndex((item) => item.isCorrect);
  return {
    ...q,
    options: shuffled.map((item) => item.text) as [string, string, string, string],
    answer: newAnswerIdx >= 0 ? newAnswerIdx : 0,
  };
}

function formatQuizUnitLabel(subject: Subject, unitIndex: number): string {
  if ((subject.id === 'beee' || subject.id === 'phy') && unitIndex === 5) {
    return `${subject.co} Practical Lab`;
  }
  if (subject.id === 'pps') {
    return `${subject.co} · Set ${unitIndex + 1}`;
  }
  return `${subject.co} U${unitIndex + 1}`;
}

export const UnitQuiz: React.FC<UnitQuizProps> = ({
  subject,
  unitIndex,
  questionsOverride,
  onLaunchMockTest,
  onRecordResult,
}) => {
  const baseQuestions = React.useMemo(
    () => questionsOverride ?? getQuestionsForUnit(subject.id, unitIndex),
    [questionsOverride, subject.id, unitIndex]
  );

  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    baseQuestions.map(randomizeOptions)
  );
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showExplanations, setShowExplanations] = useState<Record<string, boolean>>({});
  const [wrongOnlyFilter, setWrongOnlyFilter] = useState(false);

  const rebuildQuiz = useCallback(
    (sourceList: QuizQuestion[], shuffleOrder: boolean) => {
      const ordered = shuffleOrder ? fisherYates(sourceList) : sourceList;
      setQuestions(ordered.map(randomizeOptions));
      setSelectedAnswers({});
      setShowExplanations({});
      setWrongOnlyFilter(false);
    },
    []
  );

  const quizIdentityKey = `${subject.id}:${unitIndex}:${baseQuestions.map((q) => q.id).join(',')}`;
  const baseQuestionsRef = React.useRef(baseQuestions);
  baseQuestionsRef.current = baseQuestions;

  useEffect(() => {
    rebuildQuiz(baseQuestionsRef.current, false);
  }, [quizIdentityKey, rebuildQuiz]);

  const handleSelect = (q: QuizQuestion, optIdx: number) => {
    if (selectedAnswers[q.id] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
    setShowExplanations((prev) => ({ ...prev, [q.id]: true }));
    const isCorrect = optIdx === q.answer;
    if (onRecordResult) {
      onRecordResult(q.id, isCorrect);
    }
  };

  const wrongQuestions = baseQuestions.filter((q) => {
    const displayed = questions.find((dq) => dq.id === q.id);
    const chosen = selectedAnswers[q.id];
    return chosen !== undefined && displayed && chosen !== displayed.answer;
  });

  const handleRetryWrongOnly = () => {
    if (wrongQuestions.length === 0) return;
    setWrongOnlyFilter(true);
    setQuestions(fisherYates(wrongQuestions).map(randomizeOptions));
    setSelectedAnswers({});
    setShowExplanations({});
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = questions.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.answer ? 1 : 0);
  }, 0);

  return (
    <div className="space-y-4 font-sans text-ink">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-dashed border-ink/20">
        <div>
          <h3 className="font-hand text-2xl font-bold leading-tight">
            Unit Concept Check · {formatQuizUnitLabel(subject, unitIndex)}
          </h3>
          <p className="text-sm text-dim">
            {wrongOnlyFilter
              ? `Retrying ${questions.length} missed question${questions.length === 1 ? '' : 's'} (randomized choices)`
              : `${questions.length} concept questions · option order randomized`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => rebuildQuiz(baseQuestions, true)}
            className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 border-[1.5px] border-ink rounded font-sans font-semibold bg-paper hover:bg-gold/20"
            title="Shuffle question and option order"
          >
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Shuffle Questions</span>
          </button>
          {wrongQuestions.length > 0 && (
            <button
              type="button"
              onClick={handleRetryWrongOnly}
              className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 border-[1.5px] border-accentRed text-accentRed rounded font-sans font-semibold bg-paper hover:bg-accentRed/10"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Retry Wrong ({wrongQuestions.length})</span>
            </button>
          )}
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => rebuildQuiz(baseQuestions, false)}
              className="text-xs px-2.5 py-1.5 border-[1.5px] border-ink rounded font-sans font-semibold bg-paper hover:bg-gold/20"
            >
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={onLaunchMockTest}
            className="text-xs px-2.5 py-1.5 border-[1.5px] border-accentRed bg-accentRed text-paper rounded font-bold hover:opacity-90"
          >
            Mock Test (20Q)
          </button>
        </div>
      </div>

      {answeredCount > 0 && (
        <div className="p-3 bg-paper border-[1.5px] border-ink rounded-lg shadow-sketchy flex items-center justify-between">
          <span className="font-hand text-lg font-bold">
            Score: {correctCount} / {questions.length} (
            {questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0}%)
          </span>
          <span className="text-xs font-mono uppercase tracking-wider text-dim">
            {correctCount === questions.length ? 'Unit Mastered' : 'Review Explanations Below'}
          </span>
        </div>
      )}

      {questions.map((q, idx) => {
        const userChoice = selectedAnswers[q.id];
        const isAnswered = userChoice !== undefined;
        const isCorrect = isAnswered && userChoice === q.answer;

        return (
          <div
            key={q.id}
            className={`p-3.5 bg-paper border-[1.5px] rounded-lg transition-colors ${
              !isAnswered
                ? 'border-ink shadow-sketchy'
                : isCorrect
                ? 'border-accentTeal/80 bg-accentTeal/5'
                : 'border-accentRed/80 bg-accentRed/5'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-dim font-mono">
                Q{idx + 1}
              </span>
              {isAnswered && (
                <span
                  className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${
                    isCorrect ? 'bg-accentTeal/20 text-accentTeal' : 'bg-accentRed/20 text-accentRed'
                  }`}
                >
                  {isCorrect ? 'Correct' : 'Needs Review'}
                </span>
              )}
            </div>

            <p className="font-medium text-sm text-ink mb-3 leading-relaxed">
              <KatexText htmlOrText={q.question} />
            </p>

            <div className="space-y-1.5">
              {q.options.map((opt, optIdx) => {
                const optLetter = String.fromCharCode(65 + optIdx);
                let optStyle = 'border-ink/30 hover:border-ink hover:bg-gold/10';

                if (isAnswered) {
                  if (optIdx === q.answer) {
                    optStyle = 'border-accentTeal bg-accentTeal/15 font-bold text-accentTeal';
                  } else if (optIdx === userChoice) {
                    optStyle = 'border-accentRed bg-accentRed/15 text-accentRed line-through';
                  } else {
                    optStyle = 'border-ink/20 opacity-50';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelect(q, optIdx)}
                    className={`w-full text-left p-2.5 rounded border-[1.5px] text-sm transition-all flex items-start gap-2.5 whitespace-normal break-words min-w-0 ${optStyle}`}
                  >
                    <span className="font-mono font-bold text-dim shrink-0">{optLetter}.</span>
                    <span className="flex-1 min-w-0 whitespace-normal break-words">
                      <KatexText htmlOrText={opt} />
                    </span>
                  </button>
                );
              })}
            </div>

            {showExplanations[q.id] && (
              <div className="mt-3 p-2.5 bg-paper border-t border-dashed border-ink/30 text-sm text-ink leading-relaxed font-sans min-w-0 break-words">
                <span className="font-bold text-accentRed block mb-0.5 uppercase tracking-wide font-sans text-xs">
                  Explanation &amp; Trap Check:
                </span>
                <KatexText htmlOrText={q.explanation} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
